import type { PreviewKey } from "@/lib/schemas";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 640 320" className="h-full w-full" aria-hidden="true" fill="none">
      <rect width="640" height="320" className="fill-muted" />
      {children}
    </svg>
  );
}

export function CanvasPreview() {
  return (
    <Frame>
      <rect x="36" y="28" width="568" height="264" rx="12" className="fill-card stroke-border" />
      <rect x="52" y="44" width="536" height="18" rx="3" className="fill-muted-foreground/20" />
      <circle cx="64" cy="53" r="4" className="fill-foreground/70" />
      <circle cx="78" cy="53" r="4" className="fill-muted-foreground/40" />
      <circle cx="92" cy="53" r="4" className="fill-muted-foreground/40" />
      <rect x="52" y="78" width="340" height="190" rx="8" className="fill-muted stroke-border" />
      <rect x="72" y="102" width="140" height="10" rx="2" className="fill-foreground/40" />
      <rect x="72" y="126" width="280" height="8" rx="2" className="fill-muted-foreground/25" />
      <rect x="72" y="144" width="220" height="8" rx="2" className="fill-muted-foreground/25" />
      <rect x="72" y="228" width="72" height="18" rx="4" className="fill-foreground/80" />
      <rect x="412" y="78" width="160" height="84" rx="8" className="fill-card stroke-border" />
      <rect x="412" y="178" width="160" height="90" rx="8" className="fill-card stroke-border" />
    </Frame>
  );
}

export function ZincPreview() {
  return (
    <Frame>
      <rect x="48" y="88" width="120" height="108" rx="16" className="fill-card stroke-border" />
      <rect x="188" y="88" width="120" height="108" rx="16" className="fill-card stroke-foreground/40" />
      <path d="M248 118 L270 144 H258 V168 H218 V144 H206 Z" className="fill-foreground" />
      <rect x="348" y="64" width="244" height="192" rx="12" className="fill-card stroke-border" />
      <text x="372" y="108" className="fill-foreground" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "18px" }}>
        # later
      </text>
      <text x="372" y="142" className="fill-muted-foreground" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "16px" }}>
        - capture
      </text>
      <text x="372" y="172" className="fill-muted-foreground" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "16px" }}>
        - markdown
      </text>
      <text x="372" y="210" className="fill-foreground" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "16px" }}>
        saved.md
      </text>
    </Frame>
  );
}

export function ZuiPreview() {
  return (
    <Frame>
      <rect x="48" y="48" width="120" height="88" rx="12" className="fill-foreground" />
      <rect x="188" y="48" width="120" height="88" rx="12" className="fill-card stroke-border" />
      <rect x="328" y="48" width="120" height="88" rx="12" className="fill-muted stroke-border" />
      <rect x="468" y="48" width="124" height="88" rx="12" className="fill-card stroke-border" />
      <rect x="48" y="164" width="260" height="96" rx="12" className="fill-card stroke-border" />
      <rect x="72" y="200" width="88" height="24" rx="6" className="fill-foreground" />
      <rect x="176" y="200" width="88" height="24" rx="6" className="stroke-border" />
      <rect x="328" y="164" width="124" height="96" rx="12" className="fill-card stroke-border" />
      <text x="390" y="222" textAnchor="middle" className="fill-foreground" style={{ fontFamily: "Inter, sans-serif", fontSize: "28px" }}>
        Aa
      </text>
      <rect x="468" y="164" width="124" height="96" rx="12" className="fill-card stroke-border" />
      <circle cx="508" cy="212" r="12" className="stroke-foreground" strokeWidth="2" />
      <text x="528" y="218" className="fill-muted-foreground" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "14px" }}>
        AA
      </text>
    </Frame>
  );
}

export function EthicsPreview() {
  return (
    <Frame>
      <rect x="40" y="40" width="380" height="240" rx="12" className="fill-card stroke-border" />
      <rect x="64" y="68" width="200" height="14" rx="3" className="fill-foreground/35" />
      <rect x="64" y="102" width="332" height="40" rx="8" className="stroke-border" />
      <rect x="64" y="162" width="18" height="18" rx="4" className="fill-foreground" />
      <rect x="94" y="165" width="200" height="12" rx="2" className="fill-muted-foreground/40" />
      <rect x="64" y="220" width="140" height="28" rx="6" className="fill-foreground" />
      <rect x="216" y="220" width="120" height="28" rx="6" className="stroke-border" />
      <rect x="448" y="96" width="152" height="128" rx="76" className="fill-muted stroke-border" />
      <text x="524" y="172" textAnchor="middle" className="fill-foreground" style={{ fontFamily: "Inter, sans-serif", fontSize: "22px", fontWeight: 600 }}>
        100/100
      </text>
    </Frame>
  );
}

export function InterAuthPreview() {
  return (
    <Frame>
      <rect x="160" y="28" width="320" height="264" rx="24" className="fill-card stroke-border" />
      <rect x="188" y="56" width="80" height="10" rx="5" className="fill-muted-foreground/30" />
      <rect x="188" y="92" width="200" height="16" rx="3" className="fill-foreground/50" />
      <rect x="188" y="132" width="264" height="36" rx="8" className="stroke-border" />
      <rect x="188" y="180" width="264" height="36" rx="8" className="stroke-border" />
      <rect x="188" y="232" width="264" height="32" rx="8" className="fill-foreground" />
    </Frame>
  );
}

export function InterAppPreview() {
  return (
    <Frame>
      <rect x="48" y="40" width="544" height="240" rx="16" className="fill-card stroke-border" />
      <rect x="72" y="64" width="160" height="12" rx="3" className="fill-foreground/40" />
      <rect x="72" y="100" width="496" height="64" rx="10" className="fill-muted" />
      <rect x="72" y="180" width="152" height="72" rx="10" className="stroke-border" />
      <rect x="244" y="180" width="152" height="72" rx="10" className="stroke-border" />
      <rect x="416" y="180" width="152" height="72" rx="10" className="stroke-border" />
    </Frame>
  );
}

export function GamingPreview() {
  return (
    <Frame>
      <rect x="48" y="48" width="544" height="224" rx="16" className="fill-card stroke-border" />
      <rect x="80" y="80" width="220" height="16" rx="3" className="fill-foreground/45" />
      <rect x="80" y="116" width="160" height="10" rx="2" className="fill-muted-foreground/30" />
      <rect x="80" y="160" width="200" height="72" rx="10" className="fill-muted" />
      <text x="100" y="204" className="fill-foreground" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "16px" }}>
        4000+ members
      </text>
      <rect x="360" y="160" width="196" height="72" rx="10" className="fill-muted" />
      <text x="380" y="204" className="fill-foreground" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "16px" }}>
        ARR R$ 240.000+
      </text>
    </Frame>
  );
}

const previews: Record<PreviewKey, () => React.JSX.Element> = {
  canvas: CanvasPreview,
  zinc: ZincPreview,
  zui: ZuiPreview,
  ethics: EthicsPreview,
  "inter-auth": InterAuthPreview,
  "inter-app": InterAppPreview,
  gaming: GamingPreview,
};

export function ProjectPreview({
  preview,
  cover,
  title,
}: {
  preview?: PreviewKey;
  cover?: string;
  title: string;
}) {
  if (cover) {
    return (
      <img src={cover} alt="" className="h-full w-full object-cover" />
    );
  }
  const Preview = preview ? previews[preview] : InterAppPreview;
  return (
    <div className="h-full w-full text-foreground" role="img" aria-label={`${title} preview`}>
      <Preview />
    </div>
  );
}
