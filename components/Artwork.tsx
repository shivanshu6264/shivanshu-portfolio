import type { Project } from "@/lib/projects";

// All artwork is decorative. The project name and summary are separate text.
export default function Artwork({ slug }: { slug: Project["slug"] }) {
  const lens = slug === "careerlens-ai",
    gold = slug === "goldmate-ai";
  const colors = lens
    ? ["#b6f9ff", "#54bbff", "#2263f3", "#08183b"]
    : gold
      ? ["#fff6cd", "#ffc65a", "#b9630a", "#391b06"]
      : ["#f0dfff", "#c69bff", "#8244fe", "#240f4a"];
  const [edge, mid, low, base] = colors;
  return (
    <div className={"cover " + slug} aria-hidden="true">
      <svg viewBox="0 0 400 210" fill="none">
        <defs>
          <linearGradient id={slug} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor={edge} />
            <stop offset=".36" stopColor={mid} />
            <stop offset=".78" stopColor={low} />
            <stop offset="1" stopColor={base} />
          </linearGradient>
          <linearGradient id={slug + "-glass"} x2=".8" y2="1">
            <stop stopColor={mid} stopOpacity=".85" />
            <stop offset=".45" stopColor={low} stopOpacity=".54" />
            <stop offset="1" stopColor={base} stopOpacity=".7" />
          </linearGradient>
          <linearGradient id={slug + "-side"}>
            {[base, low, mid, edge, low, base, mid, low, base].map((c, i) => (
              <stop key={i} offset={i / 8} stopColor={c} />
            ))}
          </linearGradient>
        </defs>
        <g stroke={mid} strokeWidth=".65" opacity=".35">
          {[0, 1, 2, 3].map((i) => (
            <ellipse
              key={i}
              cx="200"
              cy="155"
              rx={87 + i * 49}
              ry={19 + i * 14}
              opacity={1 - i * 0.21}
            />
          ))}
        </g>
        <g className="object" strokeLinejoin="round">
          {lens ? (
            <g transform="translate(133 35) skewY(-8)">
              {[2, 1, 0].map((i) => (
                <rect
                  key={i}
                  x={-i * 9}
                  y={i * 3}
                  width="113"
                  height="145"
                  rx="11"
                  fill="url(#careerlens-ai-glass)"
                  stroke={i ? mid : edge}
                  opacity={1 - i * 0.25}
                />
              ))}
              <g stroke={edge} strokeLinecap="round">
                <circle cx="30" cy="28" r="9" fill={mid} />
                <path d="M15 48q15-21 30 0Z" fill={mid} />
                <path
                  d="M57 26h38M57 37h25M17 68h75M17 81h57M17 94h71M17 107h46M17 120h31"
                  strokeWidth="4"
                />
              </g>
              <g transform="translate(101 97) skewY(8) rotate(-10)">
                <path
                  d="M25 26l29 29"
                  stroke={base}
                  strokeWidth="17"
                  strokeLinecap="round"
                />
                <path
                  d="M25 26l29 29"
                  stroke="url(#careerlens-ai)"
                  strokeWidth="13"
                  strokeLinecap="round"
                />
                <circle
                  r="39"
                  fill="url(#careerlens-ai-glass)"
                  stroke={base}
                  strokeWidth="11"
                />
                <circle r="39" stroke="url(#careerlens-ai)" strokeWidth="8" />
                <circle r="35" stroke={edge} />
                <path
                  d="M-14 0l10 10 19-21"
                  stroke={edge}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </g>
            </g>
          ) : gold ? (
            <g>
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={i} transform={"translate(225 " + (154 - i * 15) + ")"}>
                  <path
                    d="M-66 0a66 22 0 0 0 132 0v-13H-66Z"
                    fill="url(#goldmate-ai-side)"
                    stroke={mid}
                  />
                  {Array.from({ length: 39 }, (_, j) => (
                    <path
                      key={j}
                      d={
                        "M" +
                        65 * Math.cos(j * 0.082) +
                        " " +
                        (21 * Math.sin(j * 0.082) - 11) +
                        "v10"
                      }
                      stroke={base}
                      opacity=".58"
                    />
                  ))}
                  <ellipse
                    cy="-13"
                    rx="66"
                    ry="22"
                    fill="url(#goldmate-ai)"
                    stroke={edge}
                  />
                  <ellipse cy="-13" rx="59" ry="18" stroke={low} />
                </g>
              ))}
              <g transform="translate(159 106) rotate(-24) scale(.83 1)">
                <circle
                  cx="11"
                  r="70"
                  fill="url(#goldmate-ai-side)"
                  stroke={mid}
                />
                <circle
                  r="70"
                  fill="url(#goldmate-ai)"
                  stroke={edge}
                  strokeWidth="2"
                />
                <circle r="62" stroke={low} strokeWidth="4" />
                <circle r="60" stroke={edge} strokeWidth="2" />
                <circle
                  r="54"
                  stroke={low}
                  strokeWidth="4"
                  strokeDasharray="1 5"
                />
                <path
                  d="M-21-28h46M-21-14h46M-16-28C14-28 14 3-16 3h-5l34 33"
                  stroke={low}
                  strokeWidth="8"
                />
                <path
                  d="M-23-30h46M-23-16h46M-18-30C12-30 12 1-18 1h-5l34 33"
                  stroke={edge}
                  strokeWidth="6"
                />
              </g>
            </g>
          ) : (
            <g>
              {[2, 1, 0].map((i) => (
                <g transform={"translate(200 " + (62 + i * 38) + ")"} key={i}>
                  <path
                    d="M-85 0v13l85 43 85-43V0"
                    fill="url(#ragscope-side)"
                    stroke={mid}
                  />
                  <path
                    d="M-85 0L0-42 85 0 0 43Z"
                    fill="url(#ragscope-glass)"
                    stroke={edge}
                    strokeWidth="1.6"
                  />
                  <path
                    d="M-64 0L0-32 64 0 0 32Z"
                    stroke={edge}
                    opacity=".65"
                  />
                  <path
                    d="M-42 0L0-21 42 0 0 21Z"
                    fill="url(#ragscope)"
                    stroke={edge}
                  />
                  <path d="M-85 0H85M0-42V43" stroke={edge} opacity=".58" />
                </g>
              ))}
              {[-1, 1].map((sign) => (
                <g
                  key={sign}
                  transform={"translate(200 0) scale(" + sign + " 1)"}
                >
                  <path d="M85 100h29l20-24h18M85 138h47l14 12" stroke={mid} />
                  <circle cx="152" cy="76" r="4" fill={edge} />
                  <circle cx="146" cy="150" r="3" fill={mid} />
                </g>
              ))}
            </g>
          )}
        </g>
        {[55, 96, 286, 332, 311, 78].map((x, i) => (
          <path
            key={x}
            d={"M" + x + " " + [103, 48, 29, 115, 63, 157][i] + "v8m-4-4h8"}
            stroke={edge}
            opacity=".8"
          />
        ))}
      </svg>
    </div>
  );
}
