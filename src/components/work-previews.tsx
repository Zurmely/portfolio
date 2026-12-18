export function CanvasPreview() {
  return (
    <svg
      viewBox="0 0 360 148"
      className="h-full w-full"
      aria-hidden="true"
      fill="none"
    >
      <rect width="360" height="148" fill="currentColor" className="text-muted/70" />
      <rect x="22" y="16" width="316" height="116" rx="8" className="stroke-preview-stroke fill-preview-tile/80" strokeWidth="1.25" />
      <rect x="34" y="28" width="292" height="10" rx="2" className="fill-preview-stroke/50" />
      <circle cx="42" cy="33" r="2.5" className="fill-primary/70" />
      <circle cx="52" cy="33" r="2.5" className="fill-preview-stroke" />
      <circle cx="62" cy="33" r="2.5" className="fill-preview-stroke" />
      <rect x="34" y="48" width="180" height="72" rx="4" className="stroke-preview-stroke" strokeWidth="1.25" fill="color-mix(in srgb, var(--primary) 8%, var(--preview-tile))" />
      <rect x="46" y="60" width="72" height="6" rx="1.5" className="fill-foreground/35" />
      <rect x="46" y="74" width="148" height="4" rx="1" className="fill-foreground/18" />
      <rect x="46" y="84" width="120" height="4" rx="1" className="fill-foreground/18" />
      <rect x="46" y="100" width="40" height="8" rx="4" className="fill-primary/50" />
      <rect x="224" y="48" width="90" height="32" rx="4" className="fill-preview-tile stroke-preview-stroke" strokeWidth="1.25" />
      <rect x="224" y="88" width="90" height="32" rx="4" className="fill-preview-tile stroke-preview-stroke" strokeWidth="1.25" />
      <rect x="234" y="58" width="48" height="4" rx="1" className="fill-foreground/22" />
      <rect x="234" y="98" width="36" height="4" rx="1" className="fill-foreground/22" />
    </svg>
  );
}

function ShiftKey({
  x,
  emphasized = false,
}: {
  x: number;
  emphasized?: boolean;
}) {
  return (
    <g transform={`translate(${x} 36)`}>
      <rect
        width="70"
        height="64"
        rx="12"
        className={emphasized ? "fill-preview-tile stroke-primary" : "fill-preview-tile stroke-preview-stroke"}
        strokeWidth={emphasized ? 1.75 : 1.35}
      />
      <path
        d="M35 16 L49 32 H41 V46 H29 V32 H21 Z"
        className={emphasized ? "fill-primary" : "fill-foreground"}
      />
      <text
        x="35"
        y="58"
        textAnchor="middle"
        fill="currentColor"
        className={emphasized ? "fill-primary" : "fill-muted-foreground"}
        style={{ fontFamily: "JetBrains Mono, ui-monospace, monospace", fontSize: "9px" }}
      >
        shift
      </text>
    </g>
  );
}

export function ZincPreview() {
  return (
    <svg
      viewBox="0 0 360 148"
      className="h-full w-full"
      aria-hidden="true"
      fill="none"
    >
      <rect width="360" height="148" fill="currentColor" className="text-muted/70" />
      <ShiftKey x={22} />
      <ShiftKey x={100} emphasized />
      <rect x="190" y="28" width="148" height="92" rx="8" className="fill-preview-tile stroke-preview-stroke" strokeWidth="1.25" />
      <text
        x="204"
        y="50"
        fill="currentColor"
        className="fill-foreground"
        style={{ fontFamily: "JetBrains Mono, ui-monospace, monospace", fontSize: "12px" }}
      >
        # later
      </text>
      <text
        x="204"
        y="70"
        fill="currentColor"
        className="fill-muted-foreground"
        style={{ fontFamily: "JetBrains Mono, ui-monospace, monospace", fontSize: "12px" }}
      >
        - capture
      </text>
      <text
        x="204"
        y="90"
        fill="currentColor"
        className="fill-muted-foreground"
        style={{ fontFamily: "JetBrains Mono, ui-monospace, monospace", fontSize: "12px" }}
      >
        - markdown
      </text>
      <text
        x="204"
        y="110"
        fill="currentColor"
        className="fill-primary"
        style={{ fontFamily: "JetBrains Mono, ui-monospace, monospace", fontSize: "12px" }}
      >
        saved.md
      </text>
    </svg>
  );
}

export function EthicsPreview() {
  return (
    <svg
      viewBox="0 0 360 148"
      className="h-full w-full"
      aria-hidden="true"
      fill="none"
    >
      <rect width="360" height="148" fill="currentColor" className="text-muted/70" />
      <rect x="22" y="22" width="210" height="104" rx="8" className="fill-preview-tile stroke-preview-stroke" strokeWidth="1.25" />
      <rect x="36" y="36" width="120" height="8" rx="2" className="fill-foreground/30" />
      <rect x="36" y="54" width="182" height="22" rx="4" className="stroke-preview-stroke" strokeWidth="1.25" />
      <rect x="44" y="62" width="70" height="6" rx="1.5" className="fill-foreground/18" />
      <rect x="36" y="86" width="10" height="10" rx="2" className="fill-primary/70" />
      <path d="M38.5 91.2 40.6 93.2 44.2 88.8" className="stroke-primary-foreground" strokeWidth="1.2" />
      <rect x="52" y="88" width="110" height="6" rx="1.5" className="fill-foreground/25" />
      <rect x="36" y="106" width="92" height="10" rx="5" className="fill-foreground/80" />
      <rect x="134" y="106" width="70" height="10" rx="5" className="stroke-preview-stroke" strokeWidth="1.25" />
      <rect x="248" y="44" width="90" height="60" rx="30" className="fill-primary/15 stroke-primary/40" strokeWidth="1" />
      <text
        x="293"
        y="80"
        textAnchor="middle"
        className="fill-primary"
        style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: "20px", fontWeight: 600 }}
      >
        100/100
      </text>
    </svg>
  );
}

export function ZuiPreview() {
  return (
    <svg
      viewBox="0 0 360 148"
      className="h-full w-full"
      aria-hidden="true"
      fill="none"
    >
      <rect width="360" height="148" fill="currentColor" className="text-muted/70" />
      <rect x="24" y="24" width="64" height="44" rx="8" className="fill-primary" />
      <rect x="100" y="24" width="64" height="44" rx="8" className="fill-preview-tile stroke-preview-stroke" strokeWidth="1.35" />
      <rect x="176" y="24" width="64" height="44" rx="8" className="stroke-preview-stroke" strokeWidth="1.35" fill="color-mix(in srgb, var(--preview-tile) 78%, var(--foreground))" />
      <rect x="252" y="24" width="84" height="44" rx="8" className="fill-preview-tile stroke-preview-stroke" strokeWidth="1.35" />
      <rect x="24" y="80" width="148" height="44" rx="8" className="fill-preview-tile stroke-preview-stroke" strokeWidth="1.35" />
      <rect x="36" y="96" width="52" height="12" rx="6" className="fill-foreground" />
      <rect x="96" y="96" width="52" height="12" rx="6" className="stroke-preview-stroke" strokeWidth="1.25" />
      <rect x="184" y="80" width="68" height="44" rx="8" className="fill-preview-tile stroke-preview-stroke" strokeWidth="1.35" />
      <text
        x="218"
        y="108"
        textAnchor="middle"
        className="fill-foreground"
        style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: "18px" }}
      >
        Aa
      </text>
      <rect x="264" y="80" width="72" height="44" rx="8" className="fill-preview-tile stroke-preview-stroke" strokeWidth="1.35" />
      <circle cx="288" cy="102" r="8" className="stroke-primary" strokeWidth="1.5" />
      <path d="M284 102.5 287 105.5 293 98.5" className="stroke-primary" strokeWidth="1.5" />
      <text
        x="308"
        y="106"
        className="fill-muted-foreground"
        style={{ fontFamily: "JetBrains Mono, ui-monospace, monospace", fontSize: "9px" }}
      >
        AA
      </text>
    </svg>
  );
}
