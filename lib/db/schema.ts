// Database schema (Drizzle / Postgres) for authentication + staff leave.
import { pgTable, pgEnum, uuid, text, integer, doublePrecision, date, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import type { CustomQuestion } from "@/lib/event-registration";
import type { EventZh, WorkshopZh } from "@/lib/content-i18n";

export const roleEnum = pgEnum("role", ["owner", "manager", "teacher"]);
export const leaveTypeEnum = pgEnum("leave_type", ["annual", "sick"]);
export const leaveStatusEnum = pgEnum("leave_status", ["pending", "approved", "declined", "cancelled"]);

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: roleEnum("role").notNull().default("teacher"),
  // yearly leave entitlements (days)
  annualEntitlement: integer("annual_entitlement").notNull().default(14),
  sickEntitlement: integer("sick_entitlement").notNull().default(14),
  // Part-time staff — a plain flag for the office; leave entitlements stay the
  // numbers an admin sets (not auto-prorated). Additive, defaults false.
  partTime: boolean("part_time").notNull().default(false),
  // Weekly rest day(s) as weekday numbers 1=Mon … 6=Sat (Sunday is everyone's
  // day off and never stored here). Used for the holiday-in-lieu rule.
  restDays: jsonb("rest_days").$type<number[]>(),
  startDate: date("start_date"),   // employment start date (when they started working), "YYYY-MM-DD"
  designation: text("designation"), // job title / designation, free text
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const leaveRequests = pgTable("leave_requests", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  type: leaveTypeEnum("type").notNull(),
  startDate: date("start_date").notNull(),   // "YYYY-MM-DD"
  endDate: date("end_date").notNull(),
  days: doublePrecision("days").notNull(),   // working days requested (0.5 for a half day)
  reason: text("reason"),
  status: leaveStatusEnum("status").notNull().default("pending"),
  decidedBy: uuid("decided_by").references(() => users.id),
  decidedAt: timestamp("decided_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Role = (typeof roleEnum.enumValues)[number];
export type LeaveType = (typeof leaveTypeEnum.enumValues)[number];
export type LeaveStatus = (typeof leaveStatusEnum.enumValues)[number];
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type LeaveRequest = typeof leaveRequests.$inferSelect;

// -------------------- Courses --------------------
// The public catalogue. Mirrors the Course shape the site already uses; enum-ish
// fields are plain text so adding a level or course type never needs a migration.
// `seats` is capacity and `enrolled` is taken — "seats left" is the difference,
// which is what staff edit and what students see.
export const courses = pgTable("courses", {
  id: text("id").primaryKey(),
  language: text("language").notNull(),          // "italian" | "latin"
  type: text("type").notNull(),                  // "adult-group" | "kids" | ...
  level: text("level").notNull(),
  title: text("title").notNull(),
  dayLabel: text("day_label").notNull(),
  startISO: text("start_iso").notNull(),         // "YYYY-MM-DD"
  endISO: text("end_iso").notNull(),
  hours: integer("hours").notNull().default(0),
  location: text("location").notNull(),
  teacher: text("teacher").notNull(),
  priceHKD: integer("price_hkd").notNull().default(0),
  seats: integer("seats").notNull().default(0),
  enrolled: integer("enrolled").notNull().default(0),
  status: text("status").notNull().default("Published"),  // "Published" | "Draft"
  // optional scheduling / continuation fields
  courseCode: text("course_code"),
  weekday: integer("weekday"),
  weekdays: jsonb("weekdays").$type<number[]>(),           // all weekly class days (twice-a-week/intensive)
  startTime: text("start_time"),
  endTime: text("end_time"),
  lessons: integer("lessons"),
  lessonDates: jsonb("lesson_dates").$type<string[]>(),    // manual per-lesson date overrides
  earlyBirdDueISO: text("early_bird_due_iso"),
  earlyBirdFeeHKD: integer("early_bird_fee_hkd"),
  archived: boolean("archived").notNull().default(false),
  // When true, this class also skips its sessions that fall on PLIDA exam days
  // (not every class does — some carry on as normal). Nullable + default false so
  // it is a purely additive migration; existing courses read as "don't skip".
  skipPlida: boolean("skip_plida").default(false),
  continuationOf: text("continuation_of"),
  description: text("description"),                        // public course description (auto-fill editable in Course defaults)
  textbook: text("textbook"),                             // course textbook, e.g. "Nuovo Espresso 1 Plus"
  coverImage: text("cover_image"),                        // optional course graphic (Media Library URL), e.g. for special courses
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type CourseRow = typeof courses.$inferSelect;
export type NewCourseRow = typeof courses.$inferInsert;

// -------------------- Closures --------------------
// The days the course scheduler skips, shared across every computer (replacing
// the old per-browser store). kind = "holiday" (public holidays + school
// closures, which may span a range via endDate) or "plida" (exam days).
export const closures = pgTable("closures", {
  id: uuid("id").primaryKey().defaultRandom(),
  kind: text("kind").notNull(),                 // "holiday" | "plida"
  date: text("date").notNull(),                 // "YYYY-MM-DD" (start day)
  endDate: text("end_date"),                    // last day, inclusive, for a multi-day break
  name: text("name").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type ClosureRow = typeof closures.$inferSelect;
export type NewClosureRow = typeof closures.$inferInsert;

// -------------------- Enquiries --------------------
// One inbox for every "I'm interested" form on the site — course, private, PLIDA,
// workshop, trial class. `type` is plain text so a new form never needs a
// migration; the app validates it. This is what lets the office see and sort
// requests instead of them scattering across inboxes and Excel sheets.
export const enquiries = pgTable("enquiries", {
  id: uuid("id").primaryKey().defaultRandom(),
  type: text("type").notNull(),              // course | private | plida | workshop | trial | general
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  level: text("level"),                      // CEFR level they're after, if given
  timing: text("timing"),                    // preferred days/times, if given
  message: text("message"),
  sourcePath: text("source_path"),           // the page the form was on
  status: text("status").notNull().default("new"),  // new | contacted | closed
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type EnquiryRow = typeof enquiries.$inferSelect;
export type NewEnquiryRow = typeof enquiries.$inferInsert;

// -------------------- Event registrations --------------------
// Replaces the Google Form for event sign-ups. Keeps a snapshot of the event
// (title + date) alongside the registrant, so an answer sheet stays readable
// even though events themselves live elsewhere. Age group and student status are
// captured because the office wants yearly stats from them; repeat attendance is
// derived from the email across events.
export const eventRegistrations = pgTable("event_registrations", {
  id: uuid("id").primaryKey().defaultRandom(),
  eventId: text("event_id").notNull(),
  eventTitle: text("event_title").notNull(),
  eventDate: text("event_date"),             // "YYYY-MM-DD" snapshot
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  ageGroup: text("age_group"),               // optional age band from the sign-up form ("Under 6" | "6–11" | "12–17" | "18+"); filtered on in admin
  isStudent: boolean("is_student").notNull().default(false),
  answers: jsonb("answers").$type<Record<string, string>>(),  // custom registration answers (source, member, newsletter, consent, …)
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type EventRegistrationRow = typeof eventRegistrations.$inferSelect;
export type NewEventRegistrationRow = typeof eventRegistrations.$inferInsert;

// -------------------- Member privileges --------------------
// The partner directory behind the membership "member perks" section. Each row is
// one partner brand and the discount members get there. `category` is plain text
// (Dining, E-Shop, Wines…) so staff can invent a new category any time — it just
// becomes a new filter tab on the site, no migration needed. `logo` holds an
// uploaded image as a data URL. `socials` is a free list of {platform, url} so any
// number/kind of social link can be attached. Everything but brand/discount is
// optional so a partner can be added with as little as a name + discount.
export type Social = { platform: string; url: string };

export const privileges = pgTable("privileges", {
  id: uuid("id").primaryKey().defaultRandom(),
  brand: text("brand").notNull(),
  category: text("category").notNull().default("Dining"),
  discount: text("discount").notNull(),      // the headline offer
  note: text("note"),                        // fine print (e.g. "cannot be combined")
  logo: text("logo"),                         // uploaded logo image as a data URL (initials shown if blank)
  address: text("address"),
  phone: text("phone"),
  website: text("website"),
  socials: jsonb("socials").$type<Social[]>(),  // [{ platform: "Facebook", url: "https://…" }, …]
  active: boolean("active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type PrivilegeRow = typeof privileges.$inferSelect;
export type NewPrivilegeRow = typeof privileges.$inferInsert;

// -------------------- Events (the catalogue) --------------------
// The cultural events shown on the site. Moved off localStorage so an event an
// admin adds is seen by every visitor — and so registrations point at a real,
// shared event. `kind` is plain text (Bookclub / Film / Workshop / ...).
export const events = pgTable("events", {
  id: text("id").primaryKey(),
  date: text("date").notNull(),              // "YYYY-MM-DD"
  title: text("title").notNull(),
  kind: text("kind").notNull().default("Other"),
  location: text("location").notNull().default(""),
  description: text("description"),
  bookingUrl: text("booking_url"),
  image: text("image"),                      // event graphic URL (Media Library); placeholder shown if blank
  published: boolean("published").notNull().default(true),
  regFields: jsonb("reg_fields").$type<string[]>(),  // which registration questions this event shows (null = default set)
  regLabels: jsonb("reg_labels").$type<Record<string, string>>(),  // per-event wording overrides for the standard questions (null = defaults)
  regSourceOptions: jsonb("reg_source_options").$type<string[]>(),  // per-event "how did you find out" dropdown options (null = default SOURCE_OPTIONS)
  customQuestions: jsonb("custom_questions").$type<CustomQuestion[]>(),
  zh: jsonb("zh").$type<EventZh>(),  // manual Traditional-Chinese text (null = English only)  // admin-written extra registration questions (null = none)
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type EventRow = typeof events.$inferSelect;
export type NewEventRow = typeof events.$inferInsert;

// -------------------- Site config (singletons) --------------------
// Editable homepage content that used to live in localStorage (so edits were
// invisible to real visitors). One row per config key ('content' = hero +
// carousel), holding the whole object as JSON so the shape can evolve freely.
export const siteConfig = pgTable("site_config", {
  key: text("key").primaryKey(),
  data: jsonb("data").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type SiteConfigRow = typeof siteConfig.$inferSelect;

// -------------------- Reviews & Workshops (public content) --------------------
export const reviews = pgTable("reviews", {
  id: text("id").primaryKey(),
  quote: text("quote").notNull(),
  name: text("name").notNull(),
  level: text("level").notNull().default(""),
  year: integer("year").notNull(),
  published: boolean("published").notNull().default(true),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
export type ReviewRow = typeof reviews.$inferSelect;

export const workshopsTable = pgTable("workshops", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  status: text("status").notNull().default("interest"),  // "planned" | "interest"
  dateLabel: text("date_label"),
  interested: integer("interested"),
  image: text("image").notNull().default(""),   // icon key OR uploaded photo URL
  timeLabel: text("time_label"),                 // e.g. "7–9pm"
  fee: text("fee"),                              // free text, e.g. "HK$450"
  enrollUrl: text("enroll_url"),                 // per-workshop "Book a seat" link; null falls back to the shared ScuolaSemplice page
  sortOrder: integer("sort_order").notNull().default(0),  // admin ordering; homepage shows the first N
  zh: jsonb("zh").$type<WorkshopZh>(),  // manual Traditional-Chinese text (null = English only)
  published: boolean("published").notNull().default(true),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
export type WorkshopRow = typeof workshopsTable.$inferSelect;

// Media Library — files uploaded to Vercel Blob, tracked here so staff can
// browse, reuse, and delete them from the admin. `url` is the public Blob URL
// rendered on the site; `pathname` is what Vercel Blob's del() needs.
export const media = pgTable("media", {
  id: uuid("id").primaryKey().defaultRandom(),
  url: text("url").notNull(),
  pathname: text("pathname").notNull(),
  filename: text("filename").notNull(),         // original display name
  alt: text("alt").notNull().default(""),        // accessibility / editable caption
  contentType: text("content_type").notNull().default(""),
  size: integer("size").notNull().default(0),    // bytes
  uploadedBy: text("uploaded_by").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
export type MediaRow = typeof media.$inferSelect;
