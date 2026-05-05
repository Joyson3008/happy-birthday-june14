// Avatar.jsx — Cartoon avatar modeled from uploaded reference image
// Dark bob hair, thick-frame glasses, white crop top, blue wide-leg jeans, white sneakers

export default function Avatar({ mood = "dance", size = 200 }) {
  const scale = size / 240;

  const moodClass = {
    dance: "avatar-dance",
    wave: "avatar-wave",
    spin: "avatar-spin",
    idle: "",
  }[mood] || "";

  return (
    <div
      className={`avatar-wrapper ${moodClass}`}
      style={{ width: size, height: size * 1.3, display: "inline-block" }}
    >
      <svg
        viewBox="0 0 240 310"
        width={size}
        height={size * 1.3}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ── SNEAKERS ── */}
        <ellipse cx="82" cy="297" rx="36" ry="12" fill="#e8e8e8" />
        <ellipse cx="158" cy="297" rx="36" ry="12" fill="#e8e8e8" />
        <rect x="48" y="283" width="68" height="18" rx="7" fill="#f5f5f5" />
        <rect x="124" y="283" width="68" height="18" rx="7" fill="#f5f5f5" />
        {/* sole stripe */}
        <rect x="50" y="295" width="28" height="4" rx="2" fill="#ddd" />
        <rect x="126" y="295" width="28" height="4" rx="2" fill="#ddd" />

        {/* ── JEANS ── */}
        {/* left leg */}
        <path d="M68 185 L58 295 L102 295 L104 185 Z" fill="#3d5c8a" />
        {/* right leg */}
        <path d="M136 185 L138 295 L182 295 L172 185 Z" fill="#3d5c8a" />
        {/* jeans highlights */}
        <path d="M75 200 L70 285" stroke="#4d6ea0" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
        <path d="M148 200 L155 285" stroke="#4d6ea0" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
        {/* crotch seam */}
        <path d="M104 185 Q120 200 136 185" stroke="#2d4c7a" strokeWidth="2" fill="none" />

        {/* ── BELT ── */}
        <rect x="56" y="174" width="128" height="14" rx="5" fill="#7a5520" />
        <rect x="108" y="175" width="24" height="12" rx="3" fill="#c9951a" />
        {/* belt buckle detail */}
        <rect x="113" y="178" width="14" height="6" rx="2" fill="#e8b830" />

        {/* ── WHITE CROP TOP ── */}
        <path d="M58 85 L44 180 L196 180 L182 85 Q160 75 120 72 Q80 75 58 85 Z" fill="#fff" />
        {/* subtle shirt folds */}
        <path d="M90 100 Q95 140 90 175" stroke="#f0f0f0" strokeWidth="2" fill="none" />
        <path d="M150 100 Q145 140 150 175" stroke="#f0f0f0" strokeWidth="2" fill="none" />
        {/* neckline scoop */}
        <path d="M88 85 Q120 100 152 85" stroke="#eee" strokeWidth="2" fill="none" />

        {/* ── ARMS (CROSSED) ── */}
        {/* right arm over left */}
        <path d="M182 90 Q210 110 200 145 Q190 155 170 148 L120 135 Q100 130 80 140 Q60 148 50 140 Q40 130 50 115 L82 90" fill="#c07848" />
        {/* white sleeve right */}
        <path d="M182 88 Q212 108 202 142 Q195 152 178 148 Q200 130 192 105 Z" fill="#fff" />
        {/* white sleeve left */}
        <path d="M58 88 Q28 108 38 142 Q45 152 62 148 Q40 130 48 105 Z" fill="#fff" />
        {/* arm overlap highlight */}
        <path d="M90 130 Q120 122 150 130" stroke="#b06838" strokeWidth="3" fill="none" opacity="0.5" />

        {/* ── NECK ── */}
        <rect x="103" y="68" width="34" height="28" rx="8" fill="#c87848" />

        {/* ── HEAD ── */}
        <ellipse cx="120" cy="48" rx="52" ry="54" fill="#c87848" />

        {/* ── EARS ── */}
        <ellipse cx="68" cy="52" rx="9" ry="13" fill="#b86838" />
        <ellipse cx="172" cy="52" rx="9" ry="13" fill="#b86838" />

        {/* ── HAIR (dark bob) ── */}
        {/* main hair mass */}
        <ellipse cx="120" cy="18" rx="54" ry="28" fill="#130808" />
        <rect x="66" y="10" width="108" height="42" fill="#130808" />
        <ellipse cx="120" cy="10" rx="54" ry="18" fill="#130808" />
        {/* side pieces flowing down */}
        <path d="M68 30 Q50 50 52 80 Q56 100 66 95 Q58 75 64 55 Z" fill="#130808" />
        <path d="M172 30 Q190 50 188 80 Q184 100 174 95 Q182 75 176 55 Z" fill="#130808" />
        {/* bottom hair line */}
        <path d="M66 95 Q90 108 120 105 Q150 108 174 95 Q165 115 120 112 Q75 115 66 95 Z" fill="#130808" />
        {/* hair highlights */}
        <path d="M85 14 Q105 8 120 12" stroke="#251515" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.7" />
        <path d="M72 35 Q68 55 70 75" stroke="#251515" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
        {/* hair part */}
        <path d="M100 8 Q110 5 120 8" stroke="#1a0a0a" strokeWidth="2" fill="none" />

        {/* ── FACE ── */}
        {/* eyebrows - strong and arched */}
        <path d="M84 35 Q96 30 108 34" stroke="#1a0808" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M132 34 Q144 30 156 35" stroke="#1a0808" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* ── GLASSES ── */}
        {/* thick frame */}
        <rect x="80" y="38" width="34" height="24" rx="7" fill="none" stroke="#111" strokeWidth="3.5" />
        <rect x="126" y="38" width="34" height="24" rx="7" fill="none" stroke="#111" strokeWidth="3.5" />
        {/* bridge */}
        <line x1="114" y1="50" x2="126" y2="50" stroke="#111" strokeWidth="3" />
        {/* temple arms */}
        <line x1="80" y1="50" x2="68" y2="52" stroke="#111" strokeWidth="3" strokeLinecap="round" />
        <line x1="160" y1="50" x2="172" y2="52" stroke="#111" strokeWidth="3" strokeLinecap="round" />
        {/* lens tint */}
        <rect x="81" y="39" width="32" height="22" rx="6" fill="#88aaff" opacity="0.08" />
        <rect x="127" y="39" width="32" height="22" rx="6" fill="#88aaff" opacity="0.08" />

        {/* ── EYES ── */}
        <ellipse cx="97" cy="50" rx="10" ry="8" fill="#fff" />
        <ellipse cx="143" cy="50" rx="10" ry="8" fill="#fff" />
        {/* iris */}
        <ellipse cx="98" cy="50" rx="6" ry="6" fill="#2a1408" />
        <ellipse cx="144" cy="50" rx="6" ry="6" fill="#2a1408" />
        {/* pupil highlight */}
        <circle cx="100" cy="48" r="2" fill="#fff" />
        <circle cx="146" cy="48" r="2" fill="#fff" />
        {/* lashes top */}
        <path d="M88 43 Q97 40 106 43" stroke="#111" strokeWidth="1.5" fill="none" />
        <path d="M134 43 Q143 40 152 43" stroke="#111" strokeWidth="1.5" fill="none" />

        {/* ── NOSE ── */}
        <path d="M115 62 Q120 68 125 62" stroke="#a06030" strokeWidth="2" fill="none" strokeLinecap="round" />
        <ellipse cx="115" cy="64" rx="3" ry="2" fill="#a06030" opacity="0.4" />
        <ellipse cx="125" cy="64" rx="3" ry="2" fill="#a06030" opacity="0.4" />

        {/* ── LIPS ── */}
        {/* upper lip */}
        <path d="M101 76 Q110 72 120 75 Q130 72 139 76 Q130 80 120 79 Q110 80 101 76 Z" fill="#a04060" />
        {/* lower lip */}
        <path d="M101 76 Q120 86 139 76 Q130 82 120 83 Q110 82 101 76 Z" fill="#c05070" />
        {/* cupid bow */}
        <path d="M104 75 Q112 70 120 74 Q128 70 136 75" stroke="#802040" strokeWidth="1" fill="none" />

        {/* ── BLUSH ── */}
        <ellipse cx="78" cy="62" rx="14" ry="8" fill="#ff8888" opacity="0.2" />
        <ellipse cx="162" cy="62" rx="14" ry="8" fill="#ff8888" opacity="0.2" />
      </svg>
    </div>
  );
}