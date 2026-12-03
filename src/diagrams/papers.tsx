import { Sketch } from './kit'

/**
 * Figures redrawn from the official papers. The coordinates are lifted straight from the vector
 * drawing in the scan (source/endsem-may-2023.pdf, page 1), so the proportions are the paper's own;
 * colours are theme tokens so the figure follows light and dark mode.
 */

const WALL = 'color-mix(in oklab, var(--muted) 60%, var(--surface))'
const MERCURY = 'color-mix(in oklab, var(--ink) 78%, var(--surface))'
const THIN = 0.62

/** Open "V" arrowhead with its tip at (x, y), pointing up, down or right. */
function Head({ x, y, dir }: { x: number; y: number; dir: 'up' | 'down' | 'right' }) {
  const d =
    dir === 'down'
      ? `M${x - 1.25},${y - 2.4} L${x},${y} L${x + 1.25},${y - 2.4}`
      : dir === 'up'
        ? `M${x - 1.25},${y + 2.4} L${x},${y} L${x + 1.25},${y + 2.4}`
        : `M${x - 2.5},${y - 1.25} L${x},${y} L${x - 2.5},${y + 1.25}`
  return <path d={d} fill="none" stroke="var(--ink)" strokeWidth={THIN} />
}

function Label({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text x={x} y={y} textAnchor="start" style={{ fontSize: 6.4 }}>
      {children}
    </text>
  )
}

/** May 2023 Q2(a): a large tank draining through a 5 cm tube with a mercury U-tube manometer. */
export function TankManometer2023() {
  return (
    <Sketch w={236} h={170} label="Large tank 4 m deep draining through a 5 cm tube; a mercury U-tube on the tube has a 75 cm water leg and a 15 cm mercury difference">
      <g transform="translate(-28,-12)" stroke="var(--ink)" strokeWidth={THIN}>
        {/* tank: wall, then liquid, then the air above the free surface */}
        <rect x={32.4} y={16.3} width={85.2} height={147.8} fill={WALL} stroke="none" />
        <rect x={39.5} y={16.3} width={71} height={140.7} fill="var(--surface)" stroke="none" />
        <rect x={39.5} y={33.4} width={71} height={123.6} fill="var(--water)" stroke="none" />
        {/* tube: wall, then the liquid in it (it opens into the tank through the wall) */}
        <rect x={117.6} y={103} width={113.7} height={8.5} fill={WALL} stroke="none" />
        <rect x={110.5} y={104.4} width={120.8} height={5.7} fill="var(--surface)" stroke="none" />
        <rect x={110.5} y={104.4} width={120.8} height={5.7} fill="var(--water)" stroke="none" />

        {/* free surface */}
        <line x1={39.5} y1={33.4} x2={110.5} y2={33.4} strokeWidth={0.5} />
        <path d="M57.9,31.6 L60.4,26.7 L55.5,26.7 Z" fill="var(--ink)" />

        {/* U-tube: liquid in the water limb, mercury in the bend and the right limb */}
        <rect x={142.3} y={111.5} width={4.6} height={35.6} fill="var(--water)" stroke="none" />
        <rect x={142.3} y={147.1} width={4.6} height={5.6} fill={MERCURY} stroke="none" />
        <rect x={165.1} y={131.4} width={4.5} height={21.3} fill={MERCURY} stroke="none" />
        <path d="M144.6,152.7 A11.4,11.4 0 0 0 167.3,152.7" fill="none" stroke={MERCURY} strokeWidth={4.6} />
        <path d="M142.3,152.7 A13.7,13.7 0 0 0 169.6,152.7" fill="none" />
        <path d="M146.9,152.7 A9.1,9.1 0 0 0 165.1,152.7" fill="none" />
        <line x1={142.3} y1={152.7} x2={142.3} y2={111.5} />
        <line x1={146.9} y1={152.7} x2={146.9} y2={111.5} />
        <line x1={165.1} y1={152.7} x2={165.1} y2={127.2} />
        <line x1={169.6} y1={152.7} x2={169.6} y2={127.2} />

        {/* level lines for the 15 cm mercury difference */}
        <line x1={119} y1={147.05} x2={185.8} y2={147.05} stroke="var(--muted)" strokeDasharray="0.6 1.3" />
        <line x1={167.3} y1={131.4} x2={185.8} y2={131.4} stroke="var(--muted)" strokeDasharray="0.6 1.3" />

        {/* dimensions */}
        <line x1={80.7} y1={35.3} x2={80.7} y2={105.3} />
        <Head x={80.7} y={35.3} dir="up" />
        <Head x={80.7} y={105.3} dir="down" />
        <line x1={121.9} y1={113.5} x2={121.9} y2={145.1} />
        <Head x={121.9} y={113.5} dir="up" />
        <Head x={121.9} y={145.1} dir="down" />
        <line x1={183} y1={133.3} x2={183} y2={145.1} />
        <Head x={183} y={133.3} dir="up" />
        <Head x={183} y={145.1} dir="down" />
        <line x1={217.1} y1={88.6} x2={217.1} y2={101.9} />
        <Head x={217.1} y={101.9} dir="down" />
        <line x1={217.1} y1={125.9} x2={217.1} y2={112.6} />
        <Head x={217.1} y={112.6} dir="up" />

        {/* flow direction and the mercury leader */}
        <line x1={238.2} y1={107.3} x2={260.6} y2={107.3} />
        <Head x={260.6} y={107.3} dir="right" />
        <line x1={127.3} y1={172.2} x2={150.6} y2={163.1} />

        <g stroke="none">
          <Label x={83.9} y={73.2}>4 m</Label>
          <Label x={125} y={128.6}>75 cm</Label>
          <Label x={186.7} y={141.4}>15 cm</Label>
          <Label x={211.1} y={84.6}>5 cm</Label>
          <Label x={240.3} y={121.5}>Flow</Label>
          <Label x={101.1} y={176.9}>Mercury</Label>
        </g>
      </g>
    </Sketch>
  )
}
