import { ArrowDown, ArrowUp, ArrowUpRight, Calendar, ChevronDown, FileText } from 'lucide-react';
import { B } from '../../../_mockups/kit';

/*
 * The client portal dashboard behind Taspi (Figma "preview-dashboard", 1920x1080 design px).
 * Only the part left of the Taspi panel (x < ~1250) is ever visible, so only that is built.
 * `drawn` grows the bar charts and sweeps the donuts in.
 */

export const D = {
  bg: '#F9F8F6',
  card: '#FBFAF9',
  border: '#ECEAE4',
  line: '#E9E7E1',
  ink: '#262626',
  text: '#3F3F46',
  muted: '#77756F',
  brand: '#F26B4E',
  green: '#2FA05B',
  blue: '#3B82F6',
  orange: '#F5A524',
  grey: '#B9B6AE',
  red: '#E5484D',
};

const STATS = [
  { x: 310, title: 'Outstanding Balance', value: '$2,600', color: '#7C5CFC', down: true, change: 'decreased by 8.2%', bars: [40, 44, 36, 42, 30, 38, 26, 34, 22, 28, 24] },
  { x: 629, title: 'Total Project', value: '5 / 8', color: '#1BBC87', down: false, change: 'increased by +25%', bars: [18, 24, 16, 26, 22, 30, 28, 36, 32, 40, 44] },
  { x: 951, title: 'Total File', value: '42', color: '#14A89F', down: false, change: 'increased by +18%', bars: [26, 20, 30, 24, 34, 22, 30, 26, 36, 32, 38] },
];

function StatCard({ s, drawn, delay }: { s: (typeof STATS)[number]; drawn: boolean; delay: number }) {
  return (
    <>
      <B x={s.x} y={162} w={301} h={163} className="rounded-[10px] border" style={{ background: D.card, borderColor: D.border }} />
      <B x={s.x + 17} y={178} className="text-[14px] leading-[18px]" style={{ color: D.muted }}>
        {s.title}
      </B>
      <B x={s.x + 272} y={181}>
        <ArrowUpRight className="size-[12px]" style={{ color: D.muted }} strokeWidth={1.6} />
      </B>
      <B x={s.x + 17} y={207} className="text-[31px] leading-[40px] font-bold tracking-[-0.01em]" style={{ color: D.ink }}>
        {s.value}
      </B>
      <B x={s.x + 17} y={247} className="text-[14px] leading-[18px]" style={{ color: D.muted }}>
        This Year
      </B>
      <B x={s.x + 205} y={222} w={76} h={44} className="flex items-end gap-[4.4px]">
        {s.bars.map((h, i) => (
          <span
            key={i}
            className="w-[2.6px] origin-bottom rounded-t-[1px]"
            style={{
              height: h,
              background: s.color,
              transform: `scaleY(${drawn ? 1 : 0.08})`,
              transition: `transform .7s cubic-bezier(.3,1.4,.5,1) ${delay + i * 40}ms`,
            }}
          />
        ))}
      </B>
      <B x={s.x + 17} y={276} w={268} h={1} style={{ background: D.line }} />
      <B x={s.x + 17} y={290} className="flex items-center gap-[8px] text-[12.5px]" style={{ color: D.muted }}>
        {s.down ? <ArrowDown className="size-[12px]" style={{ color: '#EA7577' }} strokeWidth={2} /> : <ArrowUp className="size-[12px]" style={{ color: D.green }} strokeWidth={2} />}
        {s.change} <span className="font-semibold" style={{ color: D.ink }}>vs last year</span>
      </B>
    </>
  );
}

type Seg = { value: number; color: string };

/** Donut drawn from segments (clockwise from 12 o'clock); a mask sweeps it in when `drawn`. */
function Donut({ cx, cy, segs, total, label, drawn, id }: { cx: number; cy: number; segs: Seg[]; total: string; label: string; drawn: boolean; id: string }) {
  const r = 80;
  const C = 2 * Math.PI * r;
  const sum = segs.reduce((a, s) => a + s.value, 0);
  let start = 0;
  return (
    <B x={cx - 100} y={cy - 100} w={200} h={200}>
      <svg viewBox="0 0 200 200" className="size-full -rotate-90" aria-hidden>
        <defs>
          <mask id={id}>
            <circle cx="100" cy="100" r={r} fill="none" stroke="#fff" strokeWidth="34" strokeDasharray={C} style={{ strokeDashoffset: drawn ? 0 : C, transition: drawn ? 'stroke-dashoffset 1.3s cubic-bezier(.45,.05,.25,1)' : 'none' }} />
          </mask>
        </defs>
        <g mask={`url(#${id})`}>
          {segs.map((s, i) => {
            const len = (s.value / sum) * C;
            const el = <circle key={i} cx="100" cy="100" r={r} fill="none" stroke={s.color} strokeWidth="28" strokeDasharray={`${len - 3} ${C}`} strokeDashoffset={-start} />;
            start += len;
            return el;
          })}
        </g>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[38px] leading-[44px] font-bold" style={{ color: D.ink }}>
          {total}
        </span>
        <span className="text-[14px]" style={{ color: D.muted }}>
          {label}
        </span>
      </div>
    </B>
  );
}

function Legend({ x, y, color, label, n, nx }: { x: number; y: number; color: string; label: string; n: string; nx: number }) {
  return (
    <>
      <B x={x} y={y - 4} w={8} h={8} className="rounded-full" style={{ background: color }} />
      <B x={x + 20} y={y - 10} className="text-[14px] leading-[20px]" style={{ color: D.text }}>
        {label}
      </B>
      <B x={nx} y={y - 10} className="text-[14px] leading-[20px] font-semibold" style={{ color: D.ink }}>
        {n}
      </B>
    </>
  );
}

function Panel({ x, y, w, h, title }: { x: number; y: number; w: number; h: number; title: string }) {
  return (
    <>
      <B x={x} y={y} w={w} h={h} className="rounded-[12px] border" style={{ background: D.card, borderColor: D.border }} />
      <B x={x + 22} y={y + 28} className="text-[18px] leading-[24px] font-semibold" style={{ color: D.ink }}>
        {title}
      </B>
    </>
  );
}

function Select({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <B x={x} y={y} w={w} h={35} className="flex items-center justify-between rounded-[6px] border bg-white px-[12px] text-[13px]" style={{ borderColor: D.border, color: D.ink }}>
      This Month <ChevronDown className="size-[12px]" style={{ color: D.muted }} strokeWidth={1.6} />
    </B>
  );
}

export default function ClientDashboard({ drawn }: { drawn: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden text-left" style={{ background: D.bg }}>
      {/* Left rail (covered by the expanded menu) and top bar */}
      <B x={0} y={0} w={287} h={1080} style={{ background: '#EAE8E1' }} />
      <B x={287} y={72} w={1633} h={1} style={{ background: D.line }} />

      <B x={308} y={94} className="text-[20px] leading-[26px] font-semibold" style={{ color: D.ink }}>
        Welcome back, Dana Mercer
      </B>
      <B x={308} y={123} className="text-[14px] leading-[18px]" style={{ color: D.muted }}>
        Here&rsquo;s what&rsquo;s happening with your project
      </B>

      {STATS.map((s, i) => (
        <StatCard key={s.title} s={s} drawn={drawn} delay={i * 120} />
      ))}

      {/* Project progress */}
      <Panel x={310} y={355} w={508} h={523} title="Project Progress" />
      <Select x={683} y={377} w={112} />
      <Donut
        id="donut-projects"
        cx={564}
        cy={557}
        total="8"
        label="Projects"
        drawn={drawn}
        segs={[
          { value: 2, color: D.green },
          { value: 3, color: D.blue },
          { value: 2, color: D.orange },
          { value: 1, color: D.grey },
        ]}
      />
      <Legend x={357} y={691} color={D.green} label="Completed" n="2" nx={517} />
      <Legend x={573} y={691} color={D.blue} label="In Progress" n="3" nx={733} />
      <Legend x={357} y={728} color={D.orange} label="Pending" n="2" nx={517} />
      <Legend x={573} y={728} color={D.grey} label="On Hold" n="1" nx={733} />
      <B x={503} y={804} w={126} h={35} className="flex items-center justify-center rounded-[6px] border bg-white text-[13.5px]" style={{ borderColor: D.border, color: D.ink }}>
        Go to Projects
      </B>

      {/* Ticket overview */}
      <Panel x={846} y={355} w={508} h={523} title="Ticket Overview" />
      <Select x={1221} y={377} w={112} />
      <Donut
        id="donut-tickets"
        cx={1100}
        cy={557}
        total="7"
        label="Tickets"
        drawn={drawn}
        segs={[
          { value: 2, color: D.red },
          { value: 2, color: D.blue },
          { value: 3, color: D.green },
        ]}
      />
      <Legend x={893} y={691} color={D.red} label="Open" n="2" nx={1053} />
      <Legend x={1107} y={691} color={D.blue} label="In Progress" n="2" nx={1267} />
      <Legend x={893} y={728} color={D.green} label="Resolved" n="3" nx={1053} />
      <B x={1035} y={804} w={127} h={35} className="flex items-center justify-center rounded-[6px] border bg-white text-[13.5px]" style={{ borderColor: D.border, color: D.ink }}>
        View Tickets
      </B>

      {/* Quotes & proposals */}
      <Panel x={310} y={908} w={508} h={300} title="Quotes & Proposals" />
      <B x={755} y={938} className="text-[13px] font-medium" style={{ color: D.brand }}>
        See All
      </B>
      <B x={334} y={973} w={461} h={140} className="rounded-[10px] border bg-white" style={{ borderColor: D.border }} />
      <B x={352} y={991} w={20} h={20} className="flex items-center justify-center rounded-[5px]" style={{ background: '#FDE8E4' }}>
        <FileText className="size-[12px]" style={{ color: D.brand }} strokeWidth={1.8} />
      </B>
      <B x={386} y={992} className="text-[12px]" style={{ color: D.muted }}>
        Quo-2026-Nov-0018
      </B>
      <B x={522} y={991} w={66} h={20} className="flex items-center justify-center rounded-full text-[11.5px] font-medium" style={{ background: '#FBEBC8', color: '#B7791F' }}>
        Pending
      </B>
      <B x={700} y={990} w={78} className="text-right text-[16px] font-semibold" style={{ color: D.ink }}>
        $1,200
      </B>
      <B x={386} y={1017} className="text-[15px]" style={{ color: D.ink }}>
        Mobile App MVP – Phase 2
      </B>
      <B x={352} y={1068} className="flex items-center gap-[6px] text-[12px]" style={{ color: D.muted }}>
        <Calendar className="size-[11px]" strokeWidth={1.6} /> Due: 30 Nov, 2026
      </B>

      {/* Recent discussions */}
      <Panel x={846} y={908} w={508} h={300} title="Recent Discussions" />
      <B x={864} y={965} w={480} h={92} className="rounded-[10px] border" style={{ background: '#DCE7FB', borderColor: '#C9DAF8' }} />
      <B x={876} y={975} w={20} h={20} className="flex items-center justify-center rounded-full text-[11px] font-semibold" style={{ background: '#F6D774', color: '#7A5A10' }}>
        M
      </B>
      <B x={907} y={975} className="flex items-center gap-[10px] text-[13.5px] font-semibold" style={{ color: D.ink }}>
        Maya Collins
        <span className="rounded-[4px] px-[8px] py-[1px] text-[10px] font-medium" style={{ background: '#ECEAE4', color: D.muted }}>
          Admin
        </span>
        <span className="text-[11px] font-normal" style={{ color: D.muted }}>
          Nov 4, 2026 • 9:14 AM
        </span>
      </B>
      <B x={876} y={1004} className="text-[12px]" style={{ color: D.text }}>
        https://figma.com/proto/nw-brand-refresh/homepage-v3
      </B>
    </div>
  );
}
