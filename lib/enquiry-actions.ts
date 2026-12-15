"use server";
// Enquiry form handling.
//
// submitEnquiry is public — anyone can send one, it's a contact form. It writes
// only on submit (never on page view), so it costs the database nothing at rest.
// The admin reads/updates are role-gated.

import { revalidatePath } from "next/cache";
import { desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { enquiries, type EnquiryRow } from "@/lib/db/schema";
import { requireAdminFresh, requireOwnerFresh } from "@/lib/auth-guards";
import { readSmtpStored, sendMail } from "@/lib/mailer";

export type EnquiryType = "course" | "private" | "plida" | "workshop" | "trial" | "placement" | "newsletter" | "general" | "special" | "training" | "event";
const TYPES: EnquiryType[] = ["course", "private", "plida", "workshop", "trial", "placement", "newsletter", "general", "special", "training", "event"];
const STATUSES = ["new", "contacted", "closed"] as const;
export type EnquiryStatus = (typeof STATUSES)[number];

export type SubmitState = { ok?: boolean; error?: string };

const clip = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().slice(0, max);

export async function submitEnquiry(_prev: SubmitState, formData: FormData): Promise<SubmitState> {
  // Honeypot: a hidden field real people never fill. Bots that fill everything
  // trip it. We answer 200-OK so the bot thinks it worked and doesn't retry.
  if (String(formData.get("company") ?? "").trim() !== "") return { ok: true };

  const rawType = String(formData.get("type") ?? "general");
  const type = (TYPES.includes(rawType as EnquiryType) ? rawType : "general") as EnquiryType;

  const name = clip(formData.get("name"), 120);
  const email = clip(formData.get("email"), 200);
  const phone = clip(formData.get("phone"), 40);
  const level = clip(formData.get("level"), 60);
  const timing = clip(formData.get("timing"), 200);
  const message = clip(formData.get("message"), 2000);
  const sourcePath = clip(formData.get("sourcePath"), 200);
  const country = clip(formData.get("country"), 120);
  const school = clip(formData.get("school"), 300);
  const consent = String(formData.get("consent") ?? "").trim() !== "";

  if (name.length < 2) return { error: "Please tell us your name." };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "That email doesn't look right." };

  // Teacher-training uses a fixed set of compulsory questions (per Dante, 14/12):
  // name, email, country, school/institution, plus an explicit privacy authorisation.
  if (type === "training") {
    if (country.length < 2) return { error: "Please tell us your country (Paese)." };
    if (school.length < 2) return { error: "Please tell us the school or institution where you teach." };
    if (!consent) return { error: "Please authorise the privacy policy to continue." };
  }

  // Country + institution are folded into the stored message so the office sees
  // them in the notification and in Admin → Enquiries without a schema change.
  const storedMessage = type === "training"
    ? [`Paese / Country: ${country}`, `Scuola o istituzione / School or institution: ${school}`, "Privacy policy: authorised"].join("\n")
    : message;

  try {
    await db.insert(enquiries).values({
      type, name, email,
      phone: phone || null,
      level: level || null,
      timing: timing || null,
      message: storedMessage || null,
      sourcePath: sourcePath || null,
    });
  } catch {
    return { error: "Something went wrong sending that — please try again, or email dantealighieri@ladante.cc." };
  }

  revalidatePath("/admin/enquiries");

  // Tell the office straight away — for every enquiry/subscribe/contact, not just
  // the placement test (per Dante, 09/12). Best effort: a missing SMTP setup or a
  // send failure never affects the visitor.
  await notifyOffice({ type, name, email, phone, level, timing, message: storedMessage, sourcePath }).catch(() => {});
  return { ok: true };
}

const escHtml = (v: string) =>
  v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const ENQUIRY_LABELS: Record<EnquiryType, string> = {
  course: "Course enquiry",
  private: "Private lessons enquiry",
  plida: "PLIDA enquiry",
  workshop: "Workshop enquiry",
  trial: "Trial class request",
  placement: "Placement test",
  newsletter: "Newsletter sign-up",
  general: "General enquiry",
  special: "Special offer enquiry",
  training: "Teacher-training enquiry",
  event: "Event enquiry",
};

// One office notification for any website enquiry, newsletter sign-up or contact
// submission. Sends to the staff inbox(es) in SMTP settings → notifyTo.
async function notifyOffice(p: {
  type: EnquiryType; name: string; email: string; phone: string;
  level: string; timing: string; message: string; sourcePath: string;
}) {
  const smtp = await readSmtpStored();
  const to = (smtp?.notifyTo ?? "")
    .split(/[,;]/)
    .map((s) => s.trim())
    .filter((s) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s));
  if (to.length === 0) return;
  const label = ENQUIRY_LABELS[p.type] ?? "Website enquiry";
  const when = new Date().toLocaleString("en-GB", { timeZone: "Asia/Hong_Kong", dateStyle: "medium", timeStyle: "short" });
  const isPlacement = p.type === "placement";
  const rows: [string, string][] = [
    ["Type", label],
    ["Name", p.name],
    ["Email", p.email],
    ["Phone", p.phone || "—"],
    ...(p.level ? [[isPlacement ? "Suggested level" : "Level", p.level] as [string, string]] : []),
    ...(p.timing ? [["Timing", p.timing] as [string, string]] : []),
    ...(p.message ? [[isPlacement ? "Result" : "Message", p.message] as [string, string]] : []),
    ...(p.sourcePath ? [["From page", p.sourcePath] as [string, string]] : []),
    ["Received", `${when} (HKT)`],
  ];
  const lead = isPlacement
    ? "Someone just finished the placement test on the website."
    : `New ${label.toLowerCase()} from the website.`;
  await sendMail({
    to: to.join(", "),
    subject: `${label}: ${p.name}${isPlacement && p.level ? ` (${p.level})` : ""}`,
    text: lead + "\n\n" + rows.map(([k, v]) => `${k}: ${v}`).join("\n") + "\n\nAlso saved in Admin → Enquiries.",
    html:
      `<p>${escHtml(lead)}</p>` +
      `<table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">` +
      rows.map(([k, v]) => `<tr><td style="color:#5f5e5e;vertical-align:top">${escHtml(k)}</td><td><strong>${escHtml(v).replace(/\n/g, "<br>")}</strong></td></tr>`).join("") +
      `</table><p style="color:#5f5e5e;font-size:13px">Also saved in Admin → Enquiries.</p>`,
  });
}

// -------- admin --------

export async function listEnquiries(): Promise<EnquiryRow[]> {
  await requireAdminFresh();
  return db.select().from(enquiries).orderBy(desc(enquiries.createdAt));
}

export async function setEnquiryStatus(id: string, status: EnquiryStatus): Promise<{ ok: boolean; error?: string }> {
  try { await requireAdminFresh(); } catch { return { ok: false, error: "Not authorised" }; }
  if (!STATUSES.includes(status)) return { ok: false, error: "Unknown status" };
  await db.update(enquiries).set({ status }).where(eq(enquiries.id, id));
  revalidatePath("/admin/enquiries");
  return { ok: true };
}

// Permanent deletion — for honouring a data-erasure request (PDPO). Owner only,
// since it destroys a record rather than just closing it.
export async function deleteEnquiry(id: string): Promise<{ ok: boolean; error?: string }> {
  try { await requireOwnerFresh(); } catch { return { ok: false, error: "Only the owner can delete an enquiry." }; }
  await db.delete(enquiries).where(eq(enquiries.id, id));
  revalidatePath("/admin/enquiries");
  return { ok: true };
}
