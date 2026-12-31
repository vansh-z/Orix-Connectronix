import Image from "next/image";
import Link from "next/link";

const items = [
  { slug: "two-wheeler", label: "Two-wheeler", wire: "#ff4d4d" },
  { slug: "automobile", label: "Bus, car or truck", wire: "#ffd23f" },
  { slug: "refrigerator", label: "Refrigerator", wire: "#3ddc84" },
  { slug: "mixer", label: "Mixer grinder", wire: "#ffffff" },
  { slug: "water-filter", label: "Water filter", wire: "#5cb8ff" },
  { slug: "generator", label: "Generator", wire: "#ff7a3d" },
];

// Geometry in pixels. ROW must match the .picker li height in globals.css.
const ROW = 76;
const GAP = 12;
const END = 92;
const BEND = 16;

/** A wiring loom used as a menu: each wire runs from one plug to one product. */
export function WirePicker() {
  return (
    <div className="picker">
      <ul>
        {items.map(({ slug, label, wire }, i) => {
          const x = 8 + i * GAP;
          const height = (items.length - i) * ROW + 8;
          const mid = ROW / 2;
          return (
            <li key={slug} style={{ zIndex: items.length - i }}>
              <svg className="wire" width={END} height={height} viewBox={`0 0 ${END} ${height}`} aria-hidden="true">
                <path
                  pathLength={1}
                  d={`M${x} ${height}V${mid + BEND}Q${x} ${mid} ${x + BEND} ${mid}H${END}`}
                  stroke={wire}
                  style={{ animationDelay: `${i * 90}ms` }}
                />
              </svg>
              <Link href={`/products/${slug}`}>
                <Image src={`/picker/${slug}.svg`} alt="" width={48} height={48} priority />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
      <svg className="plug" width="80" height="66" viewBox="0 0 80 66" aria-hidden="true">
        <rect width="80" height="66" rx="6" fill="#c9cef2" />
        <rect y="48" width="80" height="18" rx="6" fill="#7d85d3" />
        <rect x="28" y="60" width="24" height="6" rx="2" fill="#15173f" />
        {items.map(({ slug }, i) => (
          <rect key={slug} x={5 + i * GAP} y="12" width="8" height="24" rx="2" fill="#fff" />
        ))}
      </svg>
    </div>
  );
}
