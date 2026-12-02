"use client";

import { motion } from "motion/react";
import type { BodyMark, Hotspot, Skin } from "@/lib/types";

const SKIN: Record<Skin, string> = {
  normal: "#ecd3b6",
  pale: "#f3eee7",
  flushed: "#efc3ab",
  jaundiced: "#ecd98c",
  "deep-jaundice": "#e3c656",
  ashen: "#e4dfd8",
};

const LINE = "#3f4864";

interface Props {
  skin: Skin;
  marks: BodyMark[];
  hotspots: Hotspot[];
  active: string | null;
  onPick: (id: string) => void;
  pinLabel: (h: Hotspot, i: number) => string;
}

export function BodyMap({ skin, marks, hotspots, active, onPick, pinLabel }: Props) {
  const has = (m: BodyMark) => marks.includes(m);
  const fill = SKIN[skin];

  return (
    <div className="relative mx-auto w-full max-w-[170px] sm:max-w-[220px] aspect-[200/320]">
      <svg viewBox="0 0 200 320" className="absolute inset-0 size-full" role="img" aria-hidden>
        {/* limbs: outline pass then fill pass */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g stroke={LINE} strokeWidth="19">
            <path d="M68 86 Q52 98 48 132 L42 194" />
            <path d="M132 86 Q148 98 152 132 L158 194" />
          </g>
          <g stroke={LINE} strokeWidth="25">
            <path d="M86 190 L83 300" />
            <path d="M114 190 L117 300" />
          </g>
          <g stroke={fill} strokeWidth="16">
            <path d="M68 86 Q52 98 48 132 L42 194" />
            <path d="M132 86 Q148 98 152 132 L158 194" />
          </g>
          <g stroke={fill} strokeWidth="22">
            <path d="M86 190 L83 300" />
            <path d="M114 190 L117 300" />
          </g>
        </g>

        {has("ankle-edema") && (
          <g fill={fill} stroke={LINE} strokeWidth="1.6">
            <ellipse cx="83" cy="294" rx="15" ry="10" />
            <ellipse cx="117" cy="294" rx="15" ry="10" />
            <path d="M74 290 q3 -3 6 0 M112 290 q3 -3 6 0" fill="none" opacity=".6" />
          </g>
        )}

        {/* torso */}
        <path d="M66 80 Q100 70 134 80 Q142 112 140 150 Q139 186 128 198 L72 198 Q61 186 60 150 Q58 112 66 80 Z" fill={fill} stroke={LINE} strokeWidth="1.6" />
        <rect x="92" y="60" width="16" height="14" rx="3" fill={fill} stroke={LINE} strokeWidth="1.6" />
        <path d="M66 80 Q100 70 134 80" fill="none" stroke={fill} strokeWidth="3" />
        {/* head */}
        <ellipse cx="100" cy="40" rx="21" ry="24" fill={skin === "pale" || has("pale-face") ? "#f5f1ea" : fill} stroke={LINE} strokeWidth="1.6" />

        {/* internal organs (dashed: under the skin) */}
        {has("lungs") || has("deep-breathing") ? (
          <g fill="#c9d6ef" fillOpacity=".55" stroke={LINE} strokeWidth="1.1" strokeDasharray="3 2.5">
            <path d="M96 92 Q80 90 76 110 Q74 128 80 134 Q92 136 96 126 Z" />
            <path d="M104 92 Q120 90 124 110 Q126 128 120 134 Q108 136 104 126 Z" />
          </g>
        ) : null}
        {has("heart") && (
          <motion.path
            d="M110 106 c-3 -6 -12 -5 -12 2 c0 6 8 10 12 14 c4 -4 12 -8 12 -14 c0 -7 -9 -8 -12 -2 z"
            fill="#e2604c"
            stroke="#8e2416"
            strokeWidth="1.2"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 1.15, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "110px 112px" }}
          />
        )}
        {has("liver") && (
          <path d="M70 132 Q86 124 104 132 Q100 146 84 150 Q72 150 70 140 Z" fill="#b8742a" fillOpacity=".55" stroke={LINE} strokeWidth="1.1" strokeDasharray="3 2.5" />
        )}
        {has("kidneys") && (
          <g fill="#b55a4a" fillOpacity=".45" stroke={LINE} strokeWidth="1.1" strokeDasharray="3 2.5">
            <path d="M84 150 q-8 2 -7 12 q1 10 8 10 q4 0 3 -6 q-3 -4 0 -8 q2 -8 -4 -8 z" />
            <path d="M116 150 q8 2 7 12 q-1 10 -8 10 q-4 0 -3 -6 q3 -4 0 -8 q-2 -8 4 -8 z" />
          </g>
        )}

        {/* face */}
        {has("icteric-eyes") && (
          <g fill="#e8c93a">
            <ellipse cx="92" cy="38" rx="4.6" ry="3.2" />
            <ellipse cx="108" cy="38" rx="4.6" ry="3.2" />
          </g>
        )}
        <circle cx="92" cy="38" r="1.9" fill={LINE} />
        <circle cx="108" cy="38" r="1.9" fill={LINE} />
        {has("flushed-face") && (
          <g fill="#e2604c" opacity=".35">
            <ellipse cx="87" cy="47" rx="5" ry="3" />
            <ellipse cx="113" cy="47" rx="5" ry="3" />
          </g>
        )}
        <path
          d={has("pale-face") ? "M94 52 Q100 50 106 52" : "M94 51 Q100 54 106 51"}
          fill="none"
          stroke={has("pale-face") ? "#9aa3b5" : LINE}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {has("gum-bleed") && <path d="M96 53 q1 4 0 6 q-1 -2 0 -6 M104 53 q1 4 0 5" stroke="#c8361f" strokeWidth="1.6" fill="none" strokeLinecap="round" />}

        {/* surface marks */}
        {has("petechiae-arms") && (
          <g fill="#c8361f">
            {[
              [46, 146], [44, 158], [48, 166], [43, 174], [46, 184], [41, 168], [49, 152],
              [154, 146], [156, 158], [152, 166], [157, 174], [154, 184], [159, 168], [151, 152],
            ].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" />
            ))}
          </g>
        )}
        {has("ecchymosis") && (
          <path d="M72 226 q6 -10 16 -6 q10 2 8 12 q4 10 -6 14 q-10 4 -16 -4 q-8 -6 -2 -16 z" fill="#6b3f9a" fillOpacity=".55" stroke="#4b2a70" strokeWidth="1" />
        )}
        {has("bleeding") && (
          <g fill="#c8361f">
            <path d="M98 250 q3 5 3 7 a3 3 0 0 1 -6 0 q0 -2 3 -7z" />
            <path d="M92 262 q2.5 4 2.5 6 a2.5 2.5 0 0 1 -5 0 q0 -2 2.5 -6z" />
          </g>
        )}
        {has("right-flank") && (
          <g stroke="#c8361f" strokeWidth="1.6" strokeLinecap="round" fill="none">
            <circle cx="66" cy="166" r="9" fill="#e2604c" fillOpacity=".25" />
            <path d="M52 158 l-6 -3 M51 168 l-7 0 M53 177 l-6 3" />
          </g>
        )}
        {has("epigastric") && (
          <g stroke="#c8361f" strokeWidth="1.6" fill="none" strokeLinecap="round">
            <circle cx="100" cy="140" r="9" fill="#e2604c" fillOpacity=".25" />
            <circle cx="100" cy="140" r="15" strokeDasharray="2 3" opacity=".7" />
          </g>
        )}
        {has("deep-breathing") && (
          <g stroke={LINE} strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".75">
            <path d="M100 66 q-6 -4 -12 0 q-6 4 -12 0" transform="translate(-30 -6)" />
            <path d="M100 66 q6 -4 12 0 q6 4 12 0" transform="translate(30 -6)" />
          </g>
        )}
        {has("confusion") && (
          <g stroke="#6b5aa8" strokeWidth="1.5" fill="none" strokeLinecap="round">
            <path d="M82 12 q-6 -4 -2 -8 q4 -3 6 1" />
            <path d="M100 6 q-4 -5 0 -6 q4 1 2 5" />
            <path d="M118 12 q6 -4 2 -8 q-4 -3 -6 1" />
          </g>
        )}
        {has("rigors") && (
          <g stroke="#6b5aa8" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".8">
            <path d="M28 110 l-4 4 4 4 -4 4 4 4" />
            <path d="M172 110 l4 4 -4 4 4 4 -4 4" />
            <path d="M24 150 l-4 4 4 4 -4 4" />
            <path d="M176 150 l4 4 -4 4 4 4" />
          </g>
        )}
        {has("catheter") && (
          <g fill="none" stroke={LINE} strokeWidth="1.3">
            <path d="M100 196 Q102 226 132 236" strokeDasharray="0" />
            <rect x="130" y="228" width="20" height="28" rx="4" fill="#efe1a8" />
            <rect x="132" y="242" width="16" height="12" rx="2" fill="#d8b24a" stroke="none" />
          </g>
        )}
      </svg>

      {/* hotspot pins */}
      {hotspots.map((h, i) => {
        const on = active === h.id;
        return (
          <button
            key={h.id}
            type="button"
            onClick={() => onPick(h.id)}
            aria-pressed={on}
            aria-label={pinLabel(h, i)}
            className="absolute -translate-x-1/2 -translate-y-1/2 grid place-items-center"
            style={{ left: `${(h.x / 200) * 100}%`, top: `${(h.y / 320) * 100}%` }}
          >
            <span
              className={`absolute rounded-full bg-ink-800/25 ${on ? "size-9" : "size-7 motion-safe:animate-ping"}`}
              aria-hidden
            />
            <span
              className={`relative grid place-items-center rounded-full font-mono text-[0.72rem] font-bold text-white border-2 border-white shadow-[0_2px_6px_rgba(21,28,54,.35)] transition-transform ${
                on ? "size-7 bg-ink-800 scale-110" : "size-6 bg-ink-800 hover:scale-110"
              }`}
            >
              {i + 1}
            </span>
          </button>
        );
      })}
    </div>
  );
}
