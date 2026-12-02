"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { useStore, CASE_TIME } from "@/lib/store";
import { useT } from "@/lib/hooks";
import { sfx } from "@/lib/sound";
import { ROLES, ROLE_BY_ID, type RoleId } from "@/lib/data/reference";
import { PrimaryButton } from "../ui/bits";
import { CaseBank } from "./CaseBank";
import { History } from "./History";

export function CheckIn() {
  const { t, tl } = useT();
  const name = useStore((s) => s.name);
  const roleId = useStore((s) => s.roleId);
  const setName = useStore((s) => s.setName);
  const setRole = useStore((s) => s.setRole);
  const startShift = useStore((s) => s.startShift);

  const start = () => {
    sfx.analyzerStart();
    startShift();
  };

  return (
    <div>
      {/* night band */}
      <section className="on-ink bg-ink-900 text-ink-text">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16 grid gap-10 lg:grid-cols-[1.25fr_1fr] items-end">
          <div className="max-w-[40rem]">
            <h1 className="text-[2rem] sm:text-[2.6rem] font-semibold leading-[1.15] tracking-[-0.02em] text-balance">
              {t("checkinTitle")}
            </h1>
            <p className="mt-4 text-[1.02rem] sm:text-[1.08rem] text-ink-text-2 leading-relaxed text-pretty">{t("checkinLede")}</p>
          </div>
          <ShiftTimeline />
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 -mt-6 pb-16 grid gap-6 lg:grid-cols-[1.25fr_1fr] items-start">
        {/* sign-in sheet */}
        <section className="sheet" aria-labelledby="signin-head">
          <div className="sheet-head">
            <h2 id="signin-head" className="text-[0.95rem] font-semibold">
              {t("navShift")} · {t("station")}
            </h2>
            <span className="font-mono text-[0.72rem] text-text-3">FORM MT-NS/01</span>
          </div>
          <form
            className="p-5 sm:p-6 grid gap-6"
            onSubmit={(e) => {
              e.preventDefault();
              start();
            }}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="text-[0.8rem] font-medium text-text-2">{t("fieldName")}</span>
                <input
                  type="text"
                  value={name}
                  maxLength={48}
                  autoComplete="name"
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("fieldNamePh")}
                  className="field-line h-10 text-[1.05rem] font-hand text-ballpoint placeholder:font-sans placeholder:text-text-3/70 placeholder:text-[0.95rem]"
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-[0.8rem] font-medium text-text-2">{t("fieldRole")}</span>
                <span className="relative">
                  <select
                    value={roleId}
                    onChange={(e) => {
                      sfx.tap();
                      setRole(e.target.value as RoleId);
                    }}
                    className="field-line h-10 w-full appearance-none pr-7 text-[0.98rem] text-text cursor-pointer"
                  >
                    {ROLES.map((r) => (
                      <option key={r.id} value={r.id}>
                        {tl(r.name)}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 size-4 text-text-3" aria-hidden />
                </span>
              </label>
            </div>

            <p className="rounded-[4px] bg-canary-soft border border-canary px-3.5 py-2.5 text-[0.88rem] text-text-2">
              <span className="font-semibold text-text">{tl(ROLE_BY_ID[roleId].name)}</span> — {tl(ROLE_BY_ID[roleId].focus)}
            </p>

            <div>
              <h3 className="text-[0.8rem] font-medium text-text-2 mb-3">{t("howItWorks")}</h3>
              <ol className="grid sm:grid-cols-3 gap-4 sm:gap-0">
                {(
                  [
                    ["step1", "step1d"],
                    ["step2", "step2d"],
                    ["step3", "step3d"],
                  ] as const
                ).map(([k, d], i) => (
                  <li key={k} className="relative flex sm:block gap-3 sm:pr-5">
                    <div className="flex items-center sm:mb-2.5">
                      <span className="relative z-10 grid place-items-center size-7 rounded-full border-2 border-ink-800 bg-paper-2 text-ink-800 text-[0.8rem] font-bold tnum">
                        {i + 1}
                      </span>
                      {i < 2 && <span className="hidden sm:block flex-1 h-[2px] bg-rule-strong/60 ml-0" aria-hidden />}
                    </div>
                    <div>
                      <div className="font-semibold text-[0.95rem]">{t(k)}</div>
                      <div className="text-[0.84rem] text-text-3 leading-snug mt-0.5">{t(d)}</div>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-[0.8rem] text-text-3">{t("perCase").replace("75", String(CASE_TIME))}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <PrimaryButton type="submit" size="lg" className="w-full sm:w-auto">
                {t("startShift")}
                <ArrowRight className="size-[18px]" strokeWidth={2.2} aria-hidden />
              </PrimaryButton>
            </div>
          </form>
        </section>

        <div className="grid gap-6">
          <CaseBank />
          <History />
        </div>
      </div>
    </div>
  );
}

/** 23:30 → 07:00 with the five case slots marked along the night. */
function ShiftTimeline() {
  const { locale } = useT();
  const slots = [0, 1, 2, 3, 4].map((i) => 23 * 60 + 30 + i * 85);
  const start = 23 * 60 + 30;
  const span = 7.5 * 60;
  const fmt = (m: number) => {
    const x = m % 1440;
    return `${String(Math.floor(x / 60)).padStart(2, "0")}:${String(x % 60).padStart(2, "0")}`;
  };
  return (
    <div aria-hidden className="w-full">
      <div className="flex items-baseline justify-between font-mono tnum">
        <span className="text-[2.4rem] sm:text-[3rem] font-medium tracking-[-0.03em] text-white leading-none">23:30</span>
        <span className="text-[1.1rem] text-ink-text-2">07:00</span>
      </div>
      <div className="relative mt-5 h-8">
        <div className="absolute inset-x-0 top-1/2 h-px bg-ink-700" />
        {slots.map((m, i) => {
          const left = ((m - start) / span) * 100;
          return (
            <div
              key={m}
              className={`absolute top-0 flex flex-col ${i === 0 ? "items-start -translate-x-[5px]" : "items-center -translate-x-1/2"}`}
              style={{ left: `${left}%` }}
            >
              <span className="mt-[11px] size-2.5 rounded-full border-2 border-[#9fb0ff] bg-ink-900" />
              <span className="mt-2 font-mono text-[0.68rem] text-ink-text-2 whitespace-nowrap">
                {fmt(m)}
              </span>
            </div>
          );
        })}
        <div className="absolute right-0 top-[11px] size-2.5 rounded-full bg-ink-text-2" />
      </div>
      <p className="mt-7 text-[0.8rem] text-ink-text-2">
        {locale === "th" ? "5 เคส · ส่งเวรตอนเช้า 07:00" : "5 cases · hand over at 07:00"}
      </p>
    </div>
  );
}
