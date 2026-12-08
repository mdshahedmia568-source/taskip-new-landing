'use client';

import { useRef, useState, useEffect, createContext, useContext } from 'react';
import {
  Zap, Play, Pencil, Save, ZoomIn, ZoomOut, Maximize2, GripVertical,
  Mail, FileText, Link2, Bell, Clock, GitBranch,
} from 'lucide-react';

const VisCtx = createContext(false);

const SIDEBAR_NODES = [
  { label: 'Trigger',   sub: 'Start Point of the flow',     Icon: Zap,       iconBg: '#EDE9FE', iconColor: '#7C3AED' },
  { label: 'Condition', sub: 'Yes condition only',           Icon: GitBranch, iconBg: '#FFEDD5', iconColor: '#EA580C' },
  { label: 'Delay',     sub: 'Pause the workflow',           Icon: Clock,     iconBg: '#DBEAFE', iconColor: '#2563EB' },
  { label: 'Action',    sub: 'Perform action based on t...', Icon: Play,      iconBg: '#FCE7F3', iconColor: '#DB2777' },
];

/* Layout constants — centered in ~800px canvas */
const NW  = 195;   // node width
const NH  = 70;    // node card height
const LCX = 268;   // left col center-x
const RCX = 533;   // right col center-x  (pair total: 195+70+195=460, padded 170 each side)
const MCX = 401;   // row-3 single node center-x (midpoint of LCX+RCX)

type CNode = {
  id: string; label: string; sub: string;
  Icon: React.ElementType;
  iconBg: string; iconColor: string; border: string; dotColor: string;
  top: number; cx: number;
};

const NODES: CNode[] = [
  {
    id: 'trigger', label: 'Service Order Placed', sub: 'Client submits a new service order',
    Icon: Zap, iconBg: '#EDE9FE', iconColor: '#7C3AED', border: '#C4B5FD', dotColor: '#7C3AED',
    top: 36, cx: LCX,
  },
  {
    id: 'email', label: 'Send Confirmation Email', sub: 'Order summary & next steps to client',
    Icon: Mail, iconBg: '#FCE7F3', iconColor: '#DB2777', border: '#F9A8D4', dotColor: '#DB2777',
    top: 36, cx: RCX,
  },
  {
    id: 'portal', label: 'Invite to Client Portal', sub: 'Auto-generate login & send access link',
    Icon: Link2, iconBg: '#DBEAFE', iconColor: '#2563EB', border: '#93C5FD', dotColor: '#2563EB',
    top: 210, cx: LCX,
  },
  {
    id: 'invoice', label: 'Create & Send Invoice', sub: 'Generate invoice and email to client',
    Icon: FileText, iconBg: '#FEF3C7', iconColor: '#D97706', border: '#FCD34D', dotColor: '#D97706',
    top: 210, cx: RCX,
  },
  {
    id: 'project', label: 'Create Project + Notify Team', sub: 'Workspace ready; Slack alert sent to team',
    Icon: Bell, iconBg: '#D1FAE5', iconColor: '#059669', border: '#6EE7B7', dotColor: '#059669',
    top: 384, cx: MCX,
  },
];

/* Row center y (mid of card) */
const ROW1_Y  = 36  + NH / 2;   // 71
const ROW2_Y  = 210 + NH / 2;   // 245
const ROW1_B  = 36  + NH;       // 106  — bottom of row1 cards
const ROW2_B  = 210 + NH;       // 280  — bottom of row2 cards

/* H-line x edges */
const L_RIGHT = LCX + NW / 2;   // right edge of left node
const R_LEFT  = RCX - NW / 2;   // left edge of right node

/* SVG paths */
type Connector = { d: string; len: number; delay: number };
const CONNECTORS: Connector[] = [
  // → Row 1: left → right (horizontal)
  { d: `M ${L_RIGHT} ${ROW1_Y} L ${R_LEFT} ${ROW1_Y}`, len: R_LEFT - L_RIGHT, delay: 200 },
  // ↙ S-curve: row1-right bottom → row2-left top
  { d: `M ${RCX} ${ROW1_B} C ${RCX} ${ROW1_B + 80} ${LCX} ${210 - 80} ${LCX} ${210}`, len: 480, delay: 420 },
  // → Row 2: left → right (horizontal)
  { d: `M ${L_RIGHT} ${ROW2_Y} L ${R_LEFT} ${ROW2_Y}`, len: R_LEFT - L_RIGHT + 10, delay: 640 },
  // ↓ Curve: row2-right bottom → row3-center top
  { d: `M ${RCX} ${ROW2_B} C ${RCX} ${ROW2_B + 70} ${MCX} ${384 - 70} ${MCX} ${384}`, len: 380, delay: 860 },
];

function FadeSlide({ delay, children, className = '', style }: {
  delay: number; children: React.ReactNode; className?: string; style?: React.CSSProperties;
}) {
  const visible = useContext(VisCtx);
  return (
    <div className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(10px)',
      transition: `opacity 0.4s ease ${delay}ms, transform 0.4s ease ${delay}ms`,
      ...style,
    }}>
      {children}
    </div>
  );
}

function CanvasNode({ node, delay }: { node: CNode; delay: number }) {
  const visible = useContext(VisCtx);
  return (
    <div style={{
      position: 'absolute',
      top: node.top,
      left: node.cx - NW / 2,
      width: NW,
      zIndex: 2,
      opacity: visible ? 1 : 0,
      transform: visible ? 'scale(1)' : 'scale(0.93)',
      transition: `opacity 0.4s ease ${delay}ms, transform 0.4s ease ${delay}ms`,
    }}>
      <div
        className="rounded-2xl bg-white px-3.5 py-3"
        style={{ border: `1.5px solid ${node.border}`, boxShadow: `0 4px 20px ${node.border}55` }}
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: node.iconBg }}>
            <node.Icon size={15} style={{ color: node.iconColor }} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-gray-900 leading-snug">{node.label}</p>
            <p className="text-[8.5px] text-gray-400 leading-snug mt-0.5">{node.sub}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WorkflowMockup() {
  const ref   = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [drawn,   setDrawn]   = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setDrawn(true), 280);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <VisCtx.Provider value={visible}>
      <div ref={ref} className="flex flex-col overflow-hidden bg-white" style={{ minHeight: 580 }}>

        {/* Top bar */}
        <FadeSlide delay={0} className="flex items-center gap-3 border-b border-gray-100 px-4 py-2.5 shrink-0">
          <div className="flex h-6 w-6 items-center justify-center rounded-md shrink-0" style={{ backgroundColor: '#1DB894' }}>
            <Zap size={12} className="text-white" />
          </div>
          <div className="flex items-center gap-1.5 flex-1 min-w-0">
            <span className="text-[12px] font-semibold text-gray-900 truncate">
              Service Order → Full Client Onboarding Flow
            </span>
            <Pencil size={10} className="text-gray-400 shrink-0" />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-[10px] font-medium text-gray-600">
              <Play size={9} /> Active
            </button>
            <button className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[10px] font-semibold text-white" style={{ backgroundColor: '#1DB894' }}>
              <Save size={9} /> Save Changes
            </button>
          </div>
        </FadeSlide>

        {/* Body */}
        <div className="flex flex-1 overflow-hidden">

          {/* Sidebar */}
          <div className="hidden w-[180px] shrink-0 border-r border-gray-100 md:flex md:flex-col overflow-hidden bg-white">
            <div className="px-4 pt-4 pb-2 shrink-0">
              <FadeSlide delay={60}>
                <p className="text-[11px] font-bold text-gray-900">Workflow Nodes</p>
              </FadeSlide>
            </div>
            <div className="flex-1 overflow-hidden px-3 pb-3 space-y-1.5">
              {SIDEBAR_NODES.map(({ label, sub, Icon, iconBg, iconColor }, i) => (
                <FadeSlide key={label} delay={100 + i * 65}>
                  <div className="flex items-center gap-2 rounded-xl border border-gray-100 bg-white px-2.5 py-2.5 hover:border-gray-200 transition-colors cursor-grab">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: iconBg }}>
                      <Icon size={13} style={{ color: iconColor }} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold text-gray-800 leading-none mb-0.5">{label}</p>
                      <p className="text-[8.5px] text-gray-400 truncate">{sub}</p>
                    </div>
                    <GripVertical size={11} className="text-gray-300 ml-auto shrink-0" />
                  </div>
                </FadeSlide>
              ))}
            </div>
            <FadeSlide delay={340} className="mx-3 mb-3 shrink-0 rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5">
              <p className="mb-1 text-[10px] font-bold text-gray-800">Help</p>
              <p className="mb-1.5 text-[8.5px] leading-relaxed text-gray-500">Drag nodes to the canvas and connect them to build your automation.</p>
              <button className="text-[8.5px] font-semibold" style={{ color: '#1DB894' }}>View Documentation</button>
            </FadeSlide>
          </div>

          {/* Canvas */}
          <div className="relative flex-1 overflow-hidden" style={{ backgroundColor: '#F8FAFC' }}>

            <div className="h-full w-full overflow-auto">
              <div className="relative h-full" style={{ width: 700, minWidth: 700 }}>

                {/* Dot grid */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.4 }}>
                  <defs>
                    <pattern id="wf-dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                      <circle cx="1" cy="1" r="1" fill="#CBD5E1" />
                    </pattern>
                    <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
                      <path d="M 0 0 L 8 4 L 0 8 z" fill="#CBD5E1" />
                    </marker>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#wf-dots)" />
                </svg>

                {/* Connectors */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
                  <defs>
                    <marker id="wf-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4" markerHeight="4" orient="auto">
                      <path d="M 0 1 L 7 4 L 0 7 z" fill="#94A3B8" />
                    </marker>
                  </defs>
                  {CONNECTORS.map((c, i) => (
                    <path
                      key={i}
                      d={c.d}
                      fill="none"
                      stroke="#94A3B8"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeDasharray={`${c.len}`}
                      strokeDashoffset={drawn ? 0 : c.len}
                      markerEnd="url(#wf-arrow)"
                      style={{ transition: `stroke-dashoffset 1.1s ease-in-out ${c.delay}ms` }}
                    />
                  ))}
                </svg>

                {/* Nodes */}
                {NODES.map((node, i) => (
                  <CanvasNode key={node.id} node={node} delay={120 + i * 140} />
                ))}

                {/* Step labels */}
                {NODES.map((node, i) => {
                  const visible2 = true;
                  return (
                    <div
                      key={`step-${node.id}`}
                      style={{
                        position: 'absolute',
                        top: node.top - 18,
                        left: node.cx - NW / 2,
                        zIndex: 2,
                        opacity: drawn ? 1 : 0,
                        transition: `opacity 0.3s ease ${i * 140 + 200}ms`,
                      }}
                    >
                      <span className="text-[8px] font-semibold uppercase tracking-wide text-gray-400">Step {i + 1}</span>
                    </div>
                  );
                })}

              </div>
            </div>

            {/* Zoom controls */}
            <FadeSlide delay={900} className="absolute bottom-4 left-4 flex flex-col gap-1" style={{ zIndex: 3 }}>
              {[ZoomIn, ZoomOut, Maximize2].map((Icon, i) => (
                <button key={i} className="flex h-7 w-7 items-center justify-center rounded-lg border border-gray-200 bg-white shadow-sm hover:bg-gray-50">
                  <Icon size={12} className="text-gray-500" />
                </button>
              ))}
            </FadeSlide>

            {/* Mini-map */}
            <FadeSlide delay={950} className="absolute bottom-4 right-4 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm" style={{ width: 96, height: 78, zIndex: 3 }}>
              <div className="relative w-full h-full" style={{ backgroundColor: '#F8FAFC' }}>
                {[
                  { t: 8,  l: 10, w: 30, c: '#C4B5FD' },
                  { t: 8,  l: 56, w: 30, c: '#F9A8D4' },
                  { t: 34, l: 10, w: 30, c: '#93C5FD' },
                  { t: 34, l: 56, w: 30, c: '#FCD34D' },
                  { t: 60, l: 33, w: 30, c: '#6EE7B7' },
                ].map((r, i) => (
                  <div key={i} style={{ position: 'absolute', top: r.t, left: r.l, width: r.w, height: 8, borderRadius: 3, backgroundColor: r.c, opacity: 0.8 }} />
                ))}
              </div>
            </FadeSlide>

          </div>
        </div>
      </div>
    </VisCtx.Provider>
  );
}
