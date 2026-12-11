"use client";

import { useState } from "react";
import { site, waLink } from "@/lib/site";

const interests = ["Mutual Funds", "SIP", "Bonds", "PMS", "AIF", "Insurance", "Income Tax", "Retirement", "Child Education", "NRI Investing"];
const input = "mt-1.5 w-full rounded-xl border bg-white px-4 py-3 outline-none transition focus:ring-2";

function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1800); } catch { /* clipboard unavailable */ }
      }}
      className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-forest-800 ring-1 ring-black/10 transition hover:bg-gold-500 hover:text-forest-900"
      aria-label={`Copy ${label}`}
    >
      {done ? "Copied ✓" : "Copy"}
    </button>
  );
}

export default function ContactExperience() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [mail, setMail] = useState("");
  const [msg, setMsg] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);

  const errors = {
    name: name.trim().length < 2 ? "Please enter your name" : "",
    phone: !/^[6-9]\d{9}$/.test(phone.replace(/\D/g, "").slice(-10)) ? "Enter a valid 10-digit mobile number" : "",
    mail: mail && !/^\S+@\S+\.\S+$/.test(mail) ? "Enter a valid email address" : "",
  };
  const valid = !errors.name && !errors.phone && !errors.mail;
  const topics = picked.length ? picked.join(", ") : "General enquiry";
  const field = (k: keyof typeof errors) => `${input} ${touched && errors[k] ? "border-red-400 focus:ring-red-200" : "border-black/15 focus:border-gold-500 focus:ring-gold-500/30"}`;
  const err = (k: keyof typeof errors) => touched && errors[k] && <span className="mt-1 block text-xs text-red-600">{errors[k]}</span>;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    window.open(
      waLink(`Hello KPS Prime Wealth,\nName: ${name}\nPhone: ${phone}${mail ? `\nEmail: ${mail}` : ""}\nInterested in: ${topics}${msg ? `\n${msg}` : ""}`),
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-3">
        {sent ? (
          <div className="py-10 text-center" role="status">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-forest-50 text-forest-800">
              <svg aria-hidden viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
            </span>
            <h2 className="mt-5 text-2xl font-bold text-forest-800">Thank you, {name.split(" ")[0]}!</h2>
            <p className="mx-auto mt-2 max-w-md text-ink/70">WhatsApp should have opened with your message ready — please press send and our advisor will reply shortly.</p>
            <button type="button" onClick={() => { setSent(false); setTouched(false); }} className="mt-6 rounded-full border-2 border-forest-800 px-6 py-2.5 font-semibold text-forest-800 hover:bg-gold-500 hover:text-forest-900">Send another message</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 className="text-2xl font-bold text-forest-800">Send us a message</h2>
            <p className="mt-1 text-ink/65">Tell us a little about what you need and we’ll get back to you.</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium">Full name
                <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={!!(touched && errors.name)} className={field("name")} />
                {err("name")}
              </label>
              <label className="block text-sm font-medium">Mobile number
                <input type="tel" inputMode="numeric" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="98XXXXXXXX" aria-invalid={!!(touched && errors.phone)} className={field("phone")} />
                {err("phone")}
              </label>
              <label className="block text-sm font-medium sm:col-span-2">Email <span className="font-normal text-ink/50">(optional)</span>
                <input type="email" value={mail} onChange={(e) => setMail(e.target.value)} autoComplete="email" aria-invalid={!!(touched && errors.mail)} className={field("mail")} />
                {err("mail")}
              </label>
            </div>

            <fieldset className="mt-6">
              <legend className="text-sm font-medium">What are you interested in? <span className="font-normal text-ink/50">(pick any)</span></legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {interests.map((i) => {
                  const on = picked.includes(i);
                  return (
                    <button key={i} type="button" aria-pressed={on} onClick={() => setPicked((p) => (on ? p.filter((x) => x !== i) : [...p, i]))} className={`rounded-full border px-4 py-2 text-sm transition ${on ? "border-forest-800 bg-gold-500 text-forest-900" : "border-black/15 bg-white hover:border-gold-500"}`}>
                      {on && "✓ "}{i}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label className="mt-6 block text-sm font-medium">Your message <span className="font-normal text-ink/50">(optional)</span>
              <textarea value={msg} onChange={(e) => setMsg(e.target.value.slice(0, 500))} rows={4} className={`${input} border-black/15 focus:border-gold-500 focus:ring-gold-500/30`} />
              <span className="mt-1 block text-right text-xs text-ink/50">{msg.length}/500</span>
            </label>

            <button type="submit" className="mt-6 w-full rounded-full bg-gold-500 py-4 text-lg font-semibold text-forest-900 transition hover:bg-[#d9b866]">Send message</button>
            <p className="mt-3 text-center text-xs text-ink/55">Your message opens in WhatsApp so you stay in control. We never share your details.</p>
          </form>
        )}
      </div>

      <aside className="space-y-5 lg:col-span-2">
        <div className="rounded-3xl bg-[#f1ebdd] p-7 text-forest-800 ring-1 ring-gold-500/30">
          <h2 className="text-xl font-bold text-gold-600">Prefer to reach us directly?</h2>
          <dl className="mt-5 space-y-4 text-sm">
            <div className="flex items-center justify-between gap-3 rounded-xl bg-white p-4 ring-1 ring-black/5">
              <div><dt className="text-ink/60">Call</dt><dd><a href={site.phoneHref} className="text-lg font-semibold hover:text-gold-600">{site.phone}</a></dd></div>
              <CopyButton text={site.phone} label="phone number" />
            </div>
            <div className="flex items-center justify-between gap-3 rounded-xl bg-white p-4 ring-1 ring-black/5">
              <div className="min-w-0"><dt className="text-ink/60">Email</dt><dd><a href={`mailto:${site.email}`} className="block truncate font-semibold hover:text-gold-600">{site.email}</a></dd></div>
              <CopyButton text={site.email} label="email address" />
            </div>
          </dl>
        </div>
        <div className="rounded-3xl bg-cream p-7">
          <h2 className="text-xl font-bold text-forest-800">Our office</h2>
          <address className="mt-3 not-italic leading-relaxed text-ink/80">
            {site.address.map((l) => (<span key={l} className="block">{l}</span>))}
            <span className="mt-2 block text-sm">GSTIN: {site.gstin}</span>
          </address>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest-800 hover:text-gold-600">Get directions ↗</a>
            <a href={site.gbpUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest-800 hover:text-gold-600">Google Business Profile ↗</a>
          </div>
        </div>
      </aside>
    </div>
  );
}
