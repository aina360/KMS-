"use client";

import Image from "next/image";
import { useState } from "react";
import { waLink } from "@/lib/site";

const tabs = [
  {
    id: "bio",
    label: "Bio",
    body: (
      <>
        <p>Krishna Prasad Singh brings over 20 years of experience in wealth management, banking, insurance, and investment planning as Founder & Managing Partner of KPS Prime Wealth.</p>
        <p className="mt-4">With expertise in mutual funds, insurance planning, portfolio management, and wealth management solutions, he is committed to helping clients achieve long-term financial growth through personalized strategies, transparency, and trusted relationships.</p>
      </>
    ),
  },
  {
    id: "background",
    label: "Background",
    body: (
      <ul className="space-y-4">
        <li className="flex gap-4"><span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-100 text-forest-800">🎓</span><span><b className="block text-forest-800">B.Com — University of Delhi</b>Graduate foundation in commerce and finance.</span></li>
        <li className="flex gap-4"><span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-100 text-forest-800">🏛️</span><span><b className="block text-forest-800">Executive Management Program — IIM Calcutta</b>Advanced management and leadership training.</span></li>
      </ul>
    ),
  },
  {
    id: "track",
    label: "Track record",
    body: (
      <>
        <p>Over two decades of experience working with leading financial institutions:</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {["HSBC Bank", "HDFC Life", "Bajaj Allianz Life Insurance"].map((x) => (
            <div key={x} className="rounded-xl bg-white p-4 text-center font-semibold text-forest-800 shadow-sm ring-1 ring-black/5">{x}</div>
          ))}
        </div>
        <p className="mt-5">Now leading KPS Prime Wealth — an AMFI Registered Mutual Fund Distributor.</p>
      </>
    ),
  },
  {
    id: "why",
    label: "Why us",
    body: (
      <ul className="space-y-3">
        {["Experienced advisory across banking, insurance and investments", "Personalized strategies — never one-size-fits-all", "Transparent, jargon-free and pressure-free guidance", "Mutual Funds, Bonds, PMS, AIF, Insurance and Tax under one roof"].map((x) => (
          <li key={x} className="flex gap-3"><span className="mt-1 text-gold-600">✓</span>{x}</li>
        ))}
      </ul>
    ),
  },
] as const;

export default function AdvisorTabs() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("bio");
  const active = tabs.find((t) => t.id === tab)!;
  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="group relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl shadow-xl ring-4 ring-white">
            <Image src="/images/founder-photo.jpg" alt="Krishna Prasad Singh, Founder & Managing Partner of KPS Prime Wealth" fill priority sizes="(min-width:1024px) 40vw, 90vw" className="object-cover object-[center_20%] transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1f2328]/90 to-transparent p-6 pt-20 text-white">
              <p className="text-xl font-bold">Krishna Prasad Singh</p>
              <p className="text-sm text-white/80">Founder & Managing Partner</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-3">
          <p className="text-sm font-semibold tracking-[0.2em] text-gold-600 uppercase">Meet Your Advisor</p>
          <h2 className="mt-2 text-3xl font-bold text-forest-800 sm:text-4xl">20+ years of trusted guidance</h2>
          <div role="tablist" aria-label="About the advisor" className="mt-6 inline-flex flex-wrap gap-1 rounded-full bg-white p-1.5 shadow-sm">
            {tabs.map((t) => (
              <button key={t.id} role="tab" id={`adv-${t.id}`} aria-selected={tab === t.id} aria-controls="adv-panel" onClick={() => setTab(t.id)} className={`rounded-full px-5 py-2 text-sm font-semibold transition ${tab === t.id ? "bg-gold-500 text-forest-900" : "text-ink/70 hover:text-forest-800"}`}>
                {t.label}
              </button>
            ))}
          </div>
          <div id="adv-panel" role="tabpanel" aria-labelledby={`adv-${tab}`} key={tab} className="reveal in mt-6 min-h-[200px] rounded-2xl bg-white/60 p-6 text-lg leading-relaxed text-ink/80">
            {active.body}
          </div>
          <a href={waLink("Hello KPS Prime Wealth, I would like to schedule a meeting with Krishna Prasad Singh.")} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-full bg-gold-500 px-7 py-3.5 font-semibold text-forest-900 transition hover:bg-[#d9b866]">
            Schedule a meeting
          </a>
        </div>
      </div>
    </section>
  );
}
