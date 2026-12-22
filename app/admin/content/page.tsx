"use client";
import Link from "next/link";
import { ArrowRight, Image as ImageIcon, Images, Megaphone, Newspaper, PaintBucket, Sparkles, Type, ClipboardCheck, CircleDollarSign, Tag, IdCard, Shapes, FileText, GraduationCap, Languages, Plane, BookOpen, Presentation, Library, type LucideIcon } from "lucide-react";

const sections: { href: string; icon: LucideIcon; title: string; blurb: string; disabled?: boolean }[] = [
  { href: "/admin/content/hero",      icon: Type,        title: "Hero section",         blurb: "Headline, subhead, CTAs, and the trust strip on the homepage." },
  { href: "/admin/content/carousel",  icon: ImageIcon,   title: "Hero carousel",        blurb: "Add, remove, and reorder the slides behind the hero." },
  { href: "/admin/content/photos",    icon: Images,      title: "Section & banner photos", blurb: "Workshop card photos, the photo collage (per section), and the circle photo on each landing-page banner." },
  { href: "/admin/content/pagetext",  icon: FileText,    title: "PLIDA & Courses page text", blurb: "Edit the heading and subtitle on the PLIDA and Courses pages (incl. the nav drop-down pages)." },
  { href: "/admin/content/plida",     icon: GraduationCap, title: "PLIDA exam dates & FAQ", blurb: "The PLIDA exam calendar (dates, deadlines, levels, Junior sessions) and the FAQ. The “next exam date” updates automatically." },
  { href: "/admin/content/announcement", icon: Megaphone, title: "Announcement & pop-up", blurb: "Top banner text and the entry pop-up on first visit (English + 繁中)." },
  { href: "/admin/events",            icon: Sparkles,    title: "Happening at Dante",   blurb: "The homepage “Happening at Dante” cards pull automatically from your upcoming published events — add or edit them in Events." },
  { href: "/admin/content/sponsors",  icon: PaintBucket, title: "Sponsors",             blurb: "Classroom, gold & silver sponsor logos — add, edit and reorder." },
  { href: "/admin/content/pricing",   icon: CircleDollarSign, title: "Membership pricing", blurb: "Individual membership + sponsorship (Silver/Gold/Diamond) prices shown on the membership page." },
  { href: "/admin/content/membership", icon: IdCard,    title: "Membership & sponsorship copy", blurb: "Descriptions and benefit lists for the membership card, individual plan, sponsorship tiers and classroom add-on (English + 繁中)." },
  { href: "/admin/content/offers",     icon: Tag,         title: "Special offers",       blurb: "The discount cards on the Special Offers page — edit, add, reorder; supports bold / italic / line breaks." },
  { href: "/admin/content/adult-groups", icon: BookOpen, title: "Adult courses page",   blurb: "Course options and the A1–C2 syllabus (outcomes + grammar, English + 繁中), and the switch to hide the Chinese lines on the English page." },
  { href: "/admin/content/teacher-training", icon: Presentation, title: "Teacher training page", blurb: "The heading and description above the enquiry form (English + 繁中) — e.g. to announce the upcoming course." },
  { href: "/admin/content/study-italy", icon: Plane,     title: "Study in Italy box",   blurb: "The panel on the Study in Italy page — points (e.g. 2027 scholarships), label and the “I'm interested” button." },
  { href: "/admin/content/library",   icon: Library,     title: "Library page",         blurb: "Every text section of the Library page — intro, the Il Salotto di Dante book club, the three offerings, shelves and closing (English + 繁中)." },
  { href: "/admin/content/icons",    icon: Shapes,      title: "Icon library",         blurb: "Choose icons for the course circles and the feature points (Why Dante HK, Why study Italian…) from a curated set." },
  { href: "/admin/content/placement", icon: ClipboardCheck, title: "Placement test",     blurb: "Add, edit and remove the free placement-test questions and answers." },
  { href: "/admin/content/about",     icon: Newspaper,   title: "About page",            blurb: "Every section of the About page — banner, mural text & photo, 90-years timeline, and the team (English + 繁中)." },
  { href: "/admin/content/translations", icon: Languages, title: "Chinese translations", blurb: "The Chinese pages are auto-translated from English — correct any translation here with your own 繁體中文 wording (overrides win)." },
];

export default function ContentHub() {
  return (
    <div className="max-w-5xl">
      <p className="eyebrow">Admin · Content</p>
      <h1 className="mt-2 text-3xl md:text-4xl">Edit the website.</h1>
      <p className="mt-3 text-ink-muted max-w-xl">Update copy, images, and homepage sections without touching code. Changes go live instantly on <code className="font-mono text-xs bg-cream-2 px-1.5 py-0.5 rounded">ladante.cc</code>.</p>

      <div className="mt-8 grid md:grid-cols-2 gap-5">
        {sections.map((s) => {
          const card = (
            <>
              <div className="flex items-start justify-between gap-2">
                <s.icon size={22} className="text-azzurro-deep" aria-hidden />
                {s.disabled && <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-ink-muted bg-cream-2 border border-line rounded-full px-2 py-0.5">Coming soon</span>}
              </div>
              <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{s.blurb}</p>
              {!s.disabled && (
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-azzurro-deep">
                  Edit <ArrowRight size={14} />
                </span>
              )}
            </>
          );
          return s.disabled ? (
            <div key={s.href} className="frame p-6 bg-cream-2/50 opacity-60">{card}</div>
          ) : (
            <Link key={s.href} href={s.href} className="frame p-6 bg-white hover:-translate-y-1 transition-transform">{card}</Link>
          );
        })}
      </div>
    </div>
  );
}
