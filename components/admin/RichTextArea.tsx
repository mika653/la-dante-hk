"use client";
import { useId, useRef, type ReactNode } from "react";
import { Bold, Italic } from "lucide-react";

// A textarea with Bold / Italic buttons. The buttons wrap the current selection
// in the same markers the public RichText renderer understands (**bold**,
// *italic*), so what's stored stays plain markdown — no new data format.
//
// Works for BOTH controlled (value + onChange, e.g. the offers editor) and
// uncontrolled (name + defaultValue in a <form>, e.g. the privileges Field)
// textareas: we set the value through the native setter and fire a bubbling
// "input" event, which drives React's onChange for controlled fields and is
// read straight off the DOM for uncontrolled form submits.

function setNativeValue(el: HTMLTextAreaElement, value: string) {
  const desc = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value");
  desc?.set?.call(el, value);
}

type Props = {
  label?: ReactNode;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>;
  placeholder?: string;
  rows?: number;
  required?: boolean;
  className?: string;        // on the <textarea>
  wrapperClassName?: string; // on the outer wrapper
  hint?: string;
};

export default function RichTextArea({
  label, name, value, defaultValue, onChange, placeholder, rows = 3, required, className, wrapperClassName, hint,
}: Props) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const id = useId();

  function wrap(marker: string, placeholderWord: string) {
    const el = ref.current;
    if (!el) return;
    const s = el.selectionStart ?? el.value.length;
    const e = el.selectionEnd ?? el.value.length;
    const v = el.value;
    const chosen = v.slice(s, e) || placeholderWord; // nothing selected -> drop in a placeholder to replace
    const next = v.slice(0, s) + marker + chosen + marker + v.slice(e);
    setNativeValue(el, next);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    const start = s + marker.length;
    // after the value settles, re-focus and select the wrapped text
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(start, start + chosen.length); });
  }

  const btn = "w-7 h-7 rounded-md border border-line bg-white hover:bg-cream-2 inline-flex items-center justify-center text-ink-muted hover:text-ink";

  return (
    <div className={wrapperClassName}>
      {label != null && <label htmlFor={id} className="block">{label}</label>}
      <div className="mt-1 mb-1 flex items-center gap-1">
        {/* preventDefault on mousedown keeps the textarea's selection while the button is clicked */}
        <button type="button" onMouseDown={(ev) => ev.preventDefault()} onClick={() => wrap("**", "bold text")} title="Bold" aria-label="Bold" className={btn}><Bold size={13} /></button>
        <button type="button" onMouseDown={(ev) => ev.preventDefault()} onClick={() => wrap("*", "italic text")} title="Italic" aria-label="Italic" className={btn}><Italic size={13} /></button>
        <span className="ml-1 text-[11px] font-normal text-ink-muted">{hint ?? "Select text, then Bold or Italic. Enter starts a new line."}</span>
      </div>
      <textarea
        ref={ref}
        id={id}
        name={name}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required={required}
        className={className}
      />
    </div>
  );
}
