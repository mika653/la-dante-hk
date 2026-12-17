"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Volume2, GraduationCap } from "lucide-react";
import { submitEnquiry } from "@/lib/enquiry-actions";
import { PLACEMENT_V2_BLOCKS, PLACEMENT_V2_TOP_LEVEL, type V2Block } from "@/lib/placement-v2-data";
import { useT, localizePath } from "@/lib/locale";

// The test itself (questions, "Inizia il test", "Livello", "Avanti", the result
// line) is deliberately in Italian on both locales. The chrome around it
// (intro text, form, result message) is localised here. The enquiry sent to the office is NOT localised.
const COPY = {
  en: {
    ready: "Ready?",
    almost: "Almost there.",
    leaveDetails: "Leave your name, surname and email to see your recommended level. Our office may follow up with a class that fits.",
    intro: "Answer questions that get progressively harder. The test stops on its own when they're too tough, then recommends the course that fits you.",
    firstName: "First name",
    surname: "Surname",
    email: "Email",
    seeLevel: "See my level",
    forwarded: "Your score has been forwarded to our office. One of our team members will contact you soon to suggest the best Italian class for you.",
    seeCourses: "See Italian courses",
    bookTrial: "Book a trial class",
    skip: "Skip — I'm done",
  },
  zh: {
    ready: "準備好了嗎？",
    almost: "差不多完成了！",
    leaveDetails: "留下你的名字、姓氏及電郵，即可查看建議級別。我們的辦公室或會與你聯絡，為你介紹合適的班級。",
    intro: "回答逐步變難的選擇題。當題目太難時測試會自動停止，並為你推薦最合適的課程。",
    firstName: "名字",
    surname: "姓氏",
    email: "電郵",
    seeLevel: "查看我的級別",
    forwarded: "你的成績已轉交我們的辦公室。我們的團隊成員將盡快與你聯絡，為你推薦最合適的意大利文課程。",
    seeCourses: "查看意大利文課程",
    bookTrial: "預約試堂",
    skip: "跳過 — 結束測試",
  },
};

// The CEFR ladder shown above the intro box, one brand colour per band.
const LEVEL_STEPS: { lv: string; cls: string }[] = [
  { lv: "A1", cls: "bg-sole text-ink" },
  { lv: "A2", cls: "bg-sole text-ink" },
  { lv: "B1", cls: "bg-azzurro text-ink" },
  { lv: "B2", cls: "bg-azzurro text-ink" },
  { lv: "C1", cls: "bg-azzurro-deep text-white" },
  { lv: "C2", cls: "bg-azzurro-deep text-white" },
];

type Stage = "intro" | "testing" | "email" | "result";
type Prepared = { prompt: string; audio?: boolean; audioSrc?: string; opts: string[]; correct: number };

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Prepare a block for the taker: shuffle the question order, and shuffle each
// question's 3 options while remembering where the correct one (options[0]) landed.
function prepareBlock(block: V2Block): Prepared[] {
  return shuffle(block.questions).map((q) => {
    const order = shuffle([0, 1, 2]);
    return {
      prompt: q.prompt,
      audio: q.audio,
      audioSrc: q.audioSrc,
      opts: order.map((i) => q.options[i]),
      correct: order.indexOf(0),
    };
  });
}

export default function PlacementV2Client() {
  const { locale } = useT();
  const t = COPY[locale];
  const total = PLACEMENT_V2_BLOCKS.length;
  const [stage, setStage] = useState<Stage>("intro");
  const [blockIndex, setBlockIndex] = useState(0);
  const [prepared, setPrepared] = useState<Prepared[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [resultLevel, setResultLevel] = useState<string>("");
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function start() {
    setBlockIndex(0);
    setPrepared(prepareBlock(PLACEMENT_V2_BLOCKS[0]));
    setQIndex(0); setCorrect(0); setWrong(0); setSelected(null);
    setStage("testing");
  }

  function finish(level: string) {
    setResultLevel(level);
    setStage("email");
  }

  // "Skip — I'm done": stop the test now and recommend the level of the block the
  // taker is currently on (the one they couldn't finish), mirroring the stop rule.
  function skipTest() {
    finish(PLACEMENT_V2_BLOCKS[blockIndex].level);
  }

  function advanceBlock() {
    const nextIndex = blockIndex + 1;
    if (nextIndex >= total) { finish(PLACEMENT_V2_TOP_LEVEL); return; } // passed the final block
    setBlockIndex(nextIndex);
    setPrepared(prepareBlock(PLACEMENT_V2_BLOCKS[nextIndex]));
    setQIndex(0); setCorrect(0); setWrong(0); setSelected(null);
  }

  function submitAnswer() {
    if (selected === null) return;
    const q = prepared[qIndex];
    const isCorrect = selected === q.correct;
    const newCorrect = correct + (isCorrect ? 1 : 0);
    const newWrong = wrong + (isCorrect ? 0 : 1);
    setCorrect(newCorrect); setWrong(newWrong); setSelected(null);

    // Block decided as soon as 3 right (pass) or 3 wrong (stop) — otherwise next Q.
    if (newCorrect >= 3) { advanceBlock(); return; }
    if (newWrong >= 3) { finish(PLACEMENT_V2_BLOCKS[blockIndex].level); return; }
    if (qIndex + 1 < prepared.length) { setQIndex(qIndex + 1); return; }
    // Shouldn't reach here (5 Qs always decide), but guard: pass if >=3, else stop.
    if (newCorrect >= 3) advanceBlock(); else finish(PLACEMENT_V2_BLOCKS[blockIndex].level);
  }

  async function sendLead(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    const fd = new FormData();
    fd.set("type", "placement");
    const fullName = [name.trim(), surname.trim()].filter(Boolean).join(" ");
    fd.set("name", fullName || "Placement test");
    fd.set("email", email.trim());
    fd.set("level", resultLevel);
    fd.set("message", `Risultato del test di livello: ${resultLevel}\nNome: ${name.trim()}\nCognome: ${surname.trim()}`);
    fd.set("sourcePath", "/placement-test");
    submitEnquiry({}, fd).catch(() => { /* best effort — never block the result */ });
    setSubmitting(false);
    setStage("result");
  }

  const answeredInBlock = correct + wrong;

  return (
    <section className="bg-cream py-14 md:py-20">
      <div className="container-xl max-w-2xl">

        {stage === "intro" && (
          <>
          <ol className="flex flex-wrap items-center justify-center gap-2 mb-6" aria-label="CEFR levels A1 to C2">
            {LEVEL_STEPS.map((s, i) => (
              <li key={s.lv} className="flex items-center gap-2">
                <span className={`w-11 h-11 md:w-12 md:h-12 rounded-full font-heading font-extrabold inline-flex items-center justify-center shadow-sm ${s.cls}`}>{s.lv}</span>
                {i < LEVEL_STEPS.length - 1 && <span className="w-3 md:w-4 h-px bg-ink-muted" aria-hidden />}
              </li>
            ))}
          </ol>
          <div className="frame bg-white p-8 md:p-10 text-center">
            <GraduationCap size={30} className="mx-auto text-azzurro-deep" aria-hidden />
            <h2 className="mt-4 text-2xl md:text-3xl">Pronti? / {t.ready}</h2>
            <p className="mt-3 text-ink-muted max-w-md mx-auto">
              {t.intro}
            </p>
            <button type="button" onClick={start} className="btn btn-primary mt-6">Inizia il test <ArrowRight size={16} /></button>
          </div>
          </>
        )}

        {stage === "testing" && prepared[qIndex] && (
          <div>
            <div className="flex items-center justify-between text-sm text-ink-muted">
              <span className="font-heading font-bold text-ink">Livello {blockIndex + 1} <span className="text-ink-muted font-normal">/ {total}</span></span>
              <span>Domanda {answeredInBlock + 1}</span>
            </div>
            {/* progress across the 16 blocks */}
            <div className="mt-2 h-1.5 w-full rounded-full bg-ink/10 overflow-hidden">
              <div className="h-full bg-azzurro-deep transition-all" style={{ width: `${(blockIndex / total) * 100}%` }} />
            </div>

            <div className="mt-6 frame bg-white p-6 md:p-8">
              {prepared[qIndex].audio && (
                <div className="mb-4">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-azzurro-deep"><Volume2 size={14} aria-hidden /> Comprensione orale</p>
                  {prepared[qIndex].audioSrc && (
                    <audio controls preload="none" src={prepared[qIndex].audioSrc} className="mt-2 w-full">
                      Your browser does not support the audio element.
                    </audio>
                  )}
                </div>
              )}
              <p className="text-lg md:text-xl font-medium whitespace-pre-line leading-relaxed">{prepared[qIndex].prompt}</p>

              <div className="mt-5 space-y-2.5">
                {prepared[qIndex].opts.map((opt, i) => {
                  const on = selected === i;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSelected(i)}
                      className={`w-full text-left px-4 py-3 rounded-xl border transition-colors ${on ? "border-azzurro-deep bg-azzurro-soft" : "border-line bg-white hover:border-ink"}`}
                    >
                      <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full mr-3 text-xs font-semibold ${on ? "bg-azzurro-deep text-white" : "bg-cream-2 text-ink"}`}>{String.fromCharCode(65 + i)}</span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <button type="button" onClick={submitAnswer} disabled={selected === null} className="btn btn-primary disabled:opacity-40">
                  Avanti <ArrowRight size={16} />
                </button>
                <button type="button" onClick={skipTest} title="Stop the test and see your recommended level" className="text-sm text-ink-muted hover:text-ink underline underline-offset-2 shrink-0">
                  {t.skip}
                </button>
              </div>
            </div>
          </div>
        )}

        {stage === "email" && (
          <div className="frame bg-white p-8 md:p-10">
            <h2 className="text-2xl md:text-3xl">Ci siamo! / {t.almost}</h2>
            <p className="mt-3 text-ink-muted">{t.leaveDetails}</p>
            <form onSubmit={sendLead} className="mt-6 space-y-4">
              <label className="block text-sm font-medium">{t.firstName}
                <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" />
              </label>
              <label className="block text-sm font-medium">{t.surname}
                <input required value={surname} onChange={(e) => setSurname(e.target.value)} autoComplete="family-name" className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" />
              </label>
              <label className="block text-sm font-medium">{t.email}
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full h-12 px-4 rounded-xl border border-line bg-white focus:outline-none focus:border-ink" />
              </label>
              <button type="submit" disabled={submitting} className="btn btn-primary w-full disabled:opacity-50">{submitting ? "…" : t.seeLevel} <ArrowRight size={16} /></button>
            </form>
          </div>
        )}

        {stage === "result" && (
          <div className="frame bg-white p-8 md:p-10 text-center">
            <div className="w-12 h-12 rounded-full bg-azzurro-soft text-azzurro-deep mx-auto inline-flex items-center justify-center"><Check size={24} /></div>
            <p className="eyebrow mt-4">Il tuo risultato</p>
            <h2 className="mt-2 text-2xl md:text-3xl text-balance">Ti consigliamo il corso di livello <span className="text-azzurro-deep">{resultLevel}</span>.</h2>
            <p className="mt-3 text-ink-muted max-w-md mx-auto">
              {name.trim() ? `Grazie ${name.trim()}! ` : "Grazie! "}{t.forwarded}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href={localizePath("/courses/italian/adult-groups", locale)} className="btn btn-primary">{t.seeCourses} <ArrowRight size={16} /></Link>
              <Link href={localizePath("/book-trial", locale)} className="btn btn-ghost">{t.bookTrial}</Link>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
