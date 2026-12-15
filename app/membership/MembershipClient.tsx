"use client";
import { useState } from "react";
import { formatHKD } from "@/lib/utils";
import { Check, ArrowLeft, ArrowRight, Sparkles, Star } from "lucide-react";
import Link from "next/link";
import { usePricing } from "@/lib/use-pricing";
import { useMembershipContent } from "@/lib/use-membership-content";
import { fillTokens } from "@/lib/membership-content-shared";
import { pickLocale } from "@/lib/site-content-shared";
import { useT } from "@/lib/locale";
import { RichText } from "@/components/RichText";

type Step = 1 | 2 | 3 | 4;
type PlanId = "individual";

type Plan = {
  id: PlanId;
  name: string;
  priceHKD: number;
  cadence: string; // shown after the price, e.g. "first year"
  renewal?: string; // optional second line, e.g. "then HKD 600 / year"
  blurb: string;
  perks: string[];
  highlight?: boolean;
  badge?: string;
};

// Per Giulia: the website shows ONLY the Individual membership and the three
// sponsorship levels (SponsorshipSection). Student membership is not sold here —
// it's added to the course invoice automatically at enrolment. The plan copy
// (name, blurb, perks…) is editable at /admin/content/membership; prices at
// /admin/content/pricing.

// Interest + "heard" values are stored in English (demo form); the labels shown
// are localized by index via the arrays inside the component.
const interestOptions = ["Adult courses", "Latin", "Kids & teens", "Culture events", "Wine & food", "Cinema", "PLIDA", "Bookclub"];
const heardOptions = ["Instagram", "Friend referral", "Google search", "Work / colleague", "Italian Consulate", "Other"];

const UI_STRINGS = {
  en: {
    steps: ["Plan", "You", "Review", "Done"],
    chooseTitle: "Choose your membership.",
    chooseSub: "Join as an individual member, or support Dante as a sponsor. Enrolling in a course? Your student membership is added to your course invoice automatically.",
    silver: "Silver", gold: "Gold", diamond: "Diamond",
    seeSponsor: "See sponsorship levels",
    selected: "Selected:", cont: "Continue",
    aboutTitle: "About you.", aboutSub: "We keep this safe. No spam — ever.",
    firstName: "First name", lastName: "Last name", email: "Email", phone: "Phone",
    dob: "Date of birth", nationality: "Nationality", nationalityPh: "e.g. Hong Kong",
    heard: "How did you hear about us?", pleaseChoose: "Please choose",
    interestsQ: "What interests you? (select all that apply)",
    back: "Back", review: "Review",
    reviewTitle: "Quick review.", reviewSub: "Confirm and we'll send next steps to your email.",
    membership: "Membership", member: "Member", interests: "Interests:", none: "None",
    totalToday: "Total today", feeSuffix: "fee",
    agreeA: "I agree to the ", terms: "Terms", agreeMid: " and ", privacy: "Privacy policy", agreeB: ".",
    newsletter: "Send me news, courses, and events.",
    demoReview: "Demo mode: no payment is processed. We'll email payment details within 24 hours.",
    confirm: "Confirm membership", editDetails: "Edit details",
    doneGreet: "friend",
    doneBodyA: "We've received your membership request. Giulia will email you at ",
    doneBodyB: " within 24 hours with payment details and your digital member card.",
    demoDone: "Demo mode: no payment was processed.",
    browseCourses: "Browse courses", seeEvents: "See events",
    interestLabels: interestOptions,
    heardLabels: heardOptions,
  },
  zh: {
    steps: ["方案", "你的資料", "核對", "完成"],
    chooseTitle: "選擇你的會員方案。",
    chooseSub: "以個人會員身份加入,或以贊助形式支持但丁。正在報讀課程?學生會籍會自動加入你的課程費用之中。",
    silver: "銀級", gold: "金級", diamond: "鑽石級",
    seeSponsor: "查看贊助級別",
    selected: "已選擇:", cont: "繼續",
    aboutTitle: "你的資料。", aboutSub: "我們會妥善保管,絕不發送垃圾訊息。",
    firstName: "名字", lastName: "姓氏", email: "電郵", phone: "電話",
    dob: "出生日期", nationality: "國籍", nationalityPh: "例如 香港",
    heard: "你從何得知我們?", pleaseChoose: "請選擇",
    interestsQ: "你對甚麼感興趣?(可多選)",
    back: "返回", review: "核對",
    reviewTitle: "快速核對。", reviewSub: "確認後,我們會把下一步指示電郵給你。",
    membership: "會員方案", member: "會員", interests: "興趣:", none: "無",
    totalToday: "今日應付", feeSuffix: "費用",
    agreeA: "我同意", terms: "條款", agreeMid: "及", privacy: "私隱政策", agreeB: "。",
    newsletter: "向我發送最新消息、課程及活動資訊。",
    demoReview: "示範模式:不會處理任何付款。我們會在 24 小時內把付款詳情電郵給你。",
    confirm: "確認會籍", editDetails: "修改資料",
    doneGreet: "朋友",
    doneBodyA: "我們已收到你的會籍申請。Giulia 會在 24 小時內電郵至 ",
    doneBodyB: ",提供付款詳情及你的電子會員卡。",
    demoDone: "示範模式:不會處理任何付款。",
    browseCourses: "瀏覽課程", seeEvents: "查看活動",
    interestLabels: ["成人課程", "拉丁文", "兒童及青少年", "文化活動", "美酒佳餚", "電影", "PLIDA", "讀書會"],
    heardLabels: ["Instagram", "朋友推薦", "Google 搜尋", "工作 / 同事", "意大利領事館", "其他"],
  },
};

export default function MembershipClient() {
  const [step, setStep] = useState<Step>(1);
  const [planId, setPlanId] = useState<PlanId | null>("individual");
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [nationality, setNationality] = useState("");
  const [heard, setHeard] = useState("");
  const [interests, setInterests] = useState<string[]>(["Adult courses"]);
  const [terms, setTerms] = useState(false);
  const [newsletter, setNewsletter] = useState(true);
  const [done, setDone] = useState(false);

  const pricing = usePricing();
  const content = useMembershipContent();
  const { locale } = useT();
  const UI = UI_STRINGS[locale];
  const L = (b: Parameters<typeof pickLocale>[0]) => pickLocale(b, locale);
  // Show the localized label for a stored (English) interest value.
  const interestLabel = (v: string) => UI.interestLabels[interestOptions.indexOf(v)] ?? v;
  const tokens = {
    firstYear: formatHKD(pricing.individualFirstYear),
    renewal: formatHKD(pricing.individualRenewal),
    silver: formatHKD(pricing.sponsorSilver),
    gold: formatHKD(pricing.sponsorGold),
    diamond: formatHKD(pricing.sponsorDiamond),
  };
  // Office-editable copy + prices for the individual plan.
  const ind = content.individual;
  const renewal = fillTokens(L(ind.renewal), tokens).trim();
  const plans: Plan[] = [
    {
      id: "individual",
      name: L(ind.name),
      priceHKD: pricing.individualFirstYear,
      cadence: L(ind.cadence),
      renewal: renewal || undefined,
      blurb: fillTokens(L(ind.blurb), tokens),
      perks: ind.perks.map((x) => fillTokens(L(x), tokens)),
      highlight: true,
      badge: L(ind.badge) || undefined,
    },
  ];
  const sc = content.sponsorCard;
  const plan = plans.find((p) => p.id === planId);

  function toggleInterest(i: string) {
    setInterests((list) => (list.includes(i) ? list.filter((x) => x !== i) : [...list, i]));
  }

  function submit() { setDone(true); setStep(4); }

  if (done) {
    return (
      <section className="bg-cream py-16 md:py-24">
        <div className="container-xl max-w-xl">
          <div className="frame p-10 md:p-14 bg-white text-center">
            <div className="w-16 h-16 rounded-full bg-sole mx-auto inline-flex items-center justify-center"><Sparkles size={26} aria-hidden /></div>
            <h2 className="mt-6 text-3xl md:text-4xl">Benvenuto, {first || UI.doneGreet}.</h2>
            <p className="mt-4 text-ink-muted max-w-md mx-auto">
              {UI.doneBodyA}<strong>{email}</strong>{UI.doneBodyB}
            </p>
            <p className="mt-6 text-xs text-ink-muted italic">{UI.demoDone}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href={locale === "zh" ? "/zh/courses/italian/adult-groups" : "/courses/italian/adult-groups"} className="btn btn-primary">{UI.browseCourses}</Link>
              <Link href={locale === "zh" ? "/zh/culture" : "/culture"} className="btn btn-ghost">{UI.seeEvents}</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-cream py-12 md:py-20">
      <div className="container-xl max-w-4xl">
        {/* Stepper */}
        <ol className="flex items-center gap-2 md:gap-3 mb-10 text-xs md:text-sm">
          {UI.steps.map((label, i) => {
            const n = (i + 1) as Step;
            const active = n === step;
            const past = n < step;
            return (
              <li key={label} className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
                <span className={`w-8 h-8 rounded-full inline-flex items-center justify-center font-heading font-bold shrink-0 ${active ? "bg-ink text-cream" : past ? "bg-sole text-ink" : "border border-line text-ink-muted"}`}>{past ? <Check size={14} /> : n}</span>
                <span className={`font-medium hidden sm:inline ${active ? "text-ink" : "text-ink-muted"}`}>{label}</span>
                {i < 3 && <span className="flex-1 h-px bg-line min-w-[12px]" aria-hidden />}
              </li>
            );
          })}
        </ol>

        {step === 1 && (
          <div>
            <h2 className="text-2xl md:text-3xl text-balance">{UI.chooseTitle}</h2>
            <p className="mt-2 text-ink-muted">{UI.chooseSub}</p>
            <div className="mt-8 grid sm:grid-cols-2 gap-5 max-w-3xl">
              {plans.map((p) => {
                const selected = planId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setPlanId(p.id)}
                    className={`relative text-left frame p-6 transition-all ${selected ? "ring-2 ring-azzurro-deep bg-white -translate-y-1" : "bg-white hover:-translate-y-0.5"}`}
                  >
                    {/* Selected check badge */}
                    <span
                      aria-hidden
                      className={`absolute top-4 right-4 w-7 h-7 rounded-full inline-flex items-center justify-center transition-all ${selected ? "bg-azzurro-deep text-cream scale-100" : "bg-transparent border border-line text-transparent scale-90"}`}
                    >
                      <Check size={15} />
                    </span>
                    {p.badge && (
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium uppercase tracking-wider ${p.highlight ? "bg-sole text-ink" : "bg-sole-soft text-ink-muted"}`}>
                        {p.highlight && <Star size={10} className="inline -mt-0.5 mr-1" />}{p.badge}
                      </span>
                    )}
                    <h3 className="mt-3 text-xl font-heading font-bold">{p.name}</h3>
                    <p className="mt-2 text-ink-muted text-sm"><RichText text={p.blurb} /></p>
                    <div className="mt-4">
                      <p className="text-3xl font-heading font-extrabold">
                        {formatHKD(p.priceHKD)}<span className="text-sm font-medium text-ink-muted"> {p.cadence}</span>
                      </p>
                      {p.renewal && <p className="text-xs text-ink-muted mt-1">{p.renewal}</p>}
                    </div>
                    <ul className="mt-4 space-y-1.5 text-sm">
                      {p.perks.map((x, i) => (
                        <li key={i} className="flex gap-2"><Check size={14} className="text-azzurro-deep mt-1 shrink-0" /><span><RichText text={x} /></span></li>
                      ))}
                    </ul>
                  </button>
                );
              })}

              {/* Sponsorship — chosen in the dedicated section below */}
              <a href="#sponsorship" className="relative text-left frame p-6 bg-white hover:-translate-y-0.5 transition-all flex flex-col">
                {L(sc.badge) && <span className="inline-block self-start px-2.5 py-1 rounded-full text-xs font-medium uppercase tracking-wider bg-azzurro text-ink">{L(sc.badge)}</span>}
                <h3 className="mt-3 text-xl font-heading font-bold">{L(sc.title)}</h3>
                <p className="mt-2 text-ink-muted text-sm"><RichText text={fillTokens(L(sc.blurb), tokens)} /></p>
                <dl className="mt-4 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3 border-b border-line/70 pb-1"><dt className="text-sm font-medium">{UI.silver}</dt><dd className="font-heading font-bold">{formatHKD(pricing.sponsorSilver)}</dd></div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-line/70 pb-1"><dt className="text-sm font-medium">{UI.gold}</dt><dd className="font-heading font-bold">{formatHKD(pricing.sponsorGold)}</dd></div>
                  <div className="flex items-baseline justify-between gap-3"><dt className="text-sm font-medium">{UI.diamond}</dt><dd className="font-heading font-bold">{formatHKD(pricing.sponsorDiamond)}</dd></div>
                </dl>
                <span className="mt-auto pt-6 inline-flex items-center gap-2 text-sm font-medium text-azzurro-deep">{UI.seeSponsor} <ArrowRight size={14} /></span>
              </a>
            </div>
            <div className="mt-8 flex items-center justify-end gap-4">
              {plan && <p className="text-sm text-ink-muted">{UI.selected} <strong className="text-ink">{plan.name}</strong></p>}
              <button type="button" onClick={() => setStep(2)} disabled={!planId} className="btn btn-primary disabled:opacity-40">{UI.cont} <ArrowRight size={16} /></button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-2xl md:text-3xl">{UI.aboutTitle}</h2>
            <p className="mt-2 text-ink-muted">{UI.aboutSub}</p>
            <form onSubmit={(e) => { e.preventDefault(); setStep(3); }} className="mt-8 grid md:grid-cols-2 gap-4">
              <label className="text-sm font-medium">{UI.firstName}<input required value={first} onChange={(e) => setFirst(e.target.value)} className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" /></label>
              <label className="text-sm font-medium">{UI.lastName}<input required value={last} onChange={(e) => setLast(e.target.value)} className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" /></label>
              <label className="text-sm font-medium">{UI.email}<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" /></label>
              <label className="text-sm font-medium">{UI.phone}<input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+852 ..." className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" /></label>
              <label className="text-sm font-medium">{UI.dob}<input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" /></label>
              <label className="text-sm font-medium">{UI.nationality}<input value={nationality} onChange={(e) => setNationality(e.target.value)} placeholder={UI.nationalityPh} className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" /></label>
              <label className="text-sm font-medium md:col-span-2">{UI.heard}
                <select value={heard} onChange={(e) => setHeard(e.target.value)} className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink">
                  <option value="">{UI.pleaseChoose}</option>
                  {heardOptions.map((o, i) => <option key={o} value={o}>{UI.heardLabels[i]}</option>)}
                </select>
              </label>
              <div className="md:col-span-2">
                <p className="text-sm font-medium mb-2">{UI.interestsQ}</p>
                <div className="flex flex-wrap gap-2">
                  {interestOptions.map((i, idx) => {
                    const on = interests.includes(i);
                    return (
                      <button key={i} type="button" onClick={() => toggleInterest(i)} className={`px-4 py-2 rounded-full border text-sm transition-colors ${on ? "bg-azzurro text-cream border-azzurro-deep" : "border-line hover:border-ink-muted"}`}>
                        {UI.interestLabels[idx]}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="md:col-span-2 flex items-center justify-between mt-4">
                <button type="button" onClick={() => setStep(1)} className="btn btn-ghost"><ArrowLeft size={16} /> {UI.back}</button>
                <button type="submit" className="btn btn-primary">{UI.review} <ArrowRight size={16} /></button>
              </div>
            </form>
          </div>
        )}

        {step === 3 && plan && (
          <div>
            <h2 className="text-2xl md:text-3xl">{UI.reviewTitle}</h2>
            <p className="mt-2 text-ink-muted">{UI.reviewSub}</p>
            <div className="mt-8 grid md:grid-cols-[2fr_1fr] gap-6">
              <div className="frame p-6 bg-white">
                <p className="eyebrow">{UI.membership}</p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <span className="text-lg font-heading font-bold text-right">{formatHKD(plan.priceHKD)} <span className="text-sm font-medium text-ink-muted">{plan.cadence}</span></span>
                </div>
                {plan.renewal && <p className="text-xs text-ink-muted text-right">{plan.renewal}</p>}
                <ul className="mt-4 grid grid-cols-2 gap-y-1.5 text-sm">
                  {plan.perks.map((p, i) => <li key={i} className="flex gap-2"><Check size={13} className="text-azzurro-deep mt-1 shrink-0" /><span><RichText text={p} /></span></li>)}
                </ul>

                <hr className="my-6 border-line" />
                <p className="eyebrow">{UI.member}</p>
                <p className="mt-2 text-sm">{first} {last} · {email}</p>
                {phone && <p className="text-sm text-ink-muted">{phone}</p>}
                <p className="mt-2 text-sm text-ink-muted">{UI.interests} {interests.map(interestLabel).join(", ") || UI.none}</p>
              </div>
              <div className="frame p-6 bg-sole-soft">
                <p className="eyebrow">{UI.totalToday}</p>
                <p className="mt-2 text-3xl font-heading font-extrabold">{formatHKD(plan.priceHKD)}</p>
                <p className="text-xs text-ink-muted">{plan.renewal ?? `${plan.cadence} ${UI.feeSuffix}`}</p>
                <label className="flex items-start gap-2 mt-5 text-sm cursor-pointer">
                  <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} className="mt-1 accent-azzurro" />
                  <span>{UI.agreeA}<Link className="underline" href={locale === "zh" ? "/zh/terms" : "/terms"}>{UI.terms}</Link>{UI.agreeMid}<Link className="underline" href={locale === "zh" ? "/zh/privacy" : "/privacy"}>{UI.privacy}</Link>{UI.agreeB}</span>
                </label>
                <label className="flex items-start gap-2 mt-3 text-sm cursor-pointer">
                  <input type="checkbox" checked={newsletter} onChange={(e) => setNewsletter(e.target.checked)} className="mt-1 accent-azzurro" />
                  <span>{UI.newsletter}</span>
                </label>
                <p className="mt-4 text-xs text-ink-muted italic">{UI.demoReview}</p>
                <button type="button" onClick={submit} disabled={!terms} className="btn btn-primary w-full mt-5 disabled:opacity-40">{UI.confirm}</button>
                <button type="button" onClick={() => setStep(2)} className="btn btn-ghost w-full mt-2"><ArrowLeft size={16} /> {UI.editDetails}</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
