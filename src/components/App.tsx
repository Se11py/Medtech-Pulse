"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/hooks";
import { Header } from "./Header";
import { CheckIn } from "./checkin/CheckIn";
import { ShiftView } from "./shift/ShiftView";
import { ShiftReport } from "./report/ShiftReport";
import { Simulator } from "./sim/Simulator";
import { GlossarySheet } from "./GlossarySheet";

export function App() {
  const [ready, setReady] = useState(false);
  const view = useStore((s) => s.view);
  const locale = useStore((s) => s.locale);
  const { t } = useT();

  useEffect(() => {
    void Promise.resolve(useStore.persist.rehydrate()).then(() => setReady(true));
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main className="flex-1 w-full">
        {ready ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              {view === "checkin" && <CheckIn />}
              {view === "shift" && <ShiftView />}
              {view === "report" && <ShiftReport />}
              {view === "sim" && <Simulator />}
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="min-h-[60vh]" aria-busy="true" />
        )}
      </main>
      <footer className="border-t border-rule bg-paper">
        <p className="mx-auto max-w-[1280px] px-4 sm:px-6 py-5 text-[0.8rem] text-text-3">{t("footer")}</p>
      </footer>
      <GlossarySheet />
    </MotionConfig>
  );
}
