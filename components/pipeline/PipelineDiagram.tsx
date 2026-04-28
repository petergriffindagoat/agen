'use client'
import { motion } from 'framer-motion'

/* ── Node data ───────────────────────────────────────────── */
const INPUTS = [
  { id: 'email',   label: 'Email',       color: '#ea4444', dot: '#ef4444', y: 55  },
  { id: 'slack',   label: 'Slack',       color: '#ECB22E', dot: '#f59e0b', y: 140 },
  { id: 'shopify', label: 'Shopify',     color: '#95BF47', dot: '#22c55e', y: 225 },
  { id: 'api',     label: 'REST API',    color: '#818cf8', dot: '#6366f1', y: 310 },
  { id: 'drive',   label: 'Google Drive',color: '#60a5fa', dot: '#3b82f6', y: 395 },
]

const OUTPUTS = [
  { id: 'crm',      label: 'CRM',       color: '#a78bfa', dot: '#8b5cf6', y: 85  },
  { id: 'invoice',  label: 'Invoice',   color: '#34d399', dot: '#10b981', y: 185 },
  { id: 'alert',    label: 'Slack Alert',color: '#fbbf24', dot: '#f59e0b', y: 285 },
  { id: 'report',   label: 'Report PDF', color: '#f87171', dot: '#ef4444', y: 385 },
]

const STAGES = ['INGEST', 'PARSE', 'ANALYZE', 'ROUTE', 'EXEC']

/* ── Coordinates ─────────────────────────────────────────── */
const VW      = 960
const VH      = 470
const INX     = 72        // input node center-x
const OUTX    = VW - 72   // output node center-x
const ENG_X   = 310       // engine left edge
const ENG_W   = 340       // engine width
const ENG_Y   = 70        // engine top
const ENG_H   = 330       // engine height
const ENG_CX  = ENG_X + ENG_W / 2
const ENG_CY  = ENG_Y + ENG_H / 2

/* bezier from (x0,y0) to (x1,y1) with midpoint at engineCY */
const inPath  = (y: number) =>
  `M ${INX + 28} ${y} C ${INX + 110} ${y} ${ENG_X - 80} ${ENG_CY} ${ENG_X} ${ENG_CY}`

const outPath = (y: number) =>
  `M ${ENG_X + ENG_W} ${ENG_CY} C ${ENG_X + ENG_W + 80} ${ENG_CY} ${OUTX - 110} ${y} ${OUTX - 28} ${y}`

export function PipelineDiagram() {
  return (
    <motion.div
      className="w-full select-none"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.5, ease: [0.19, 1, 0.22, 1] }}
    >
      <svg
        viewBox={`0 0 ${VW} ${VH}`}
        className="w-full"
        style={{ overflow: 'visible' }}
        aria-label="AgentForge pipeline diagram"
      >
        <defs>
          {/* Soft glow */}
          <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          {/* Engine inner glow */}
          <filter id="engGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          {/* Pulse ring */}
          <filter id="ring" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>

          {/* Engine gradient */}
          <linearGradient id="engGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#0f0e1e" />
          </linearGradient>

          {/* Clip engine content */}
          <clipPath id="engClip">
            <rect x={ENG_X} y={ENG_Y} width={ENG_W} height={ENG_H} rx="20" />
          </clipPath>
        </defs>

        {/* ── Ghost traces (static, very dim) ── */}
        {INPUTS.map((n) => (
          <path key={`gt-${n.id}`} d={inPath(n.y)} fill="none"
            stroke="rgba(255,255,255,0.03)" strokeWidth="1.5" />
        ))}
        {OUTPUTS.map((n) => (
          <path key={`gt-out-${n.id}`} d={outPath(n.y)} fill="none"
            stroke="rgba(255,255,255,0.03)" strokeWidth="1.5" />
        ))}

        {/* ── Live traces (coloured, dim) ── */}
        {INPUTS.map((n, i) => (
          <path
            key={`lt-${n.id}`}
            id={`inp-${i}`}
            d={inPath(n.y)}
            fill="none"
            stroke={n.color}
            strokeWidth="1.5"
            strokeOpacity="0.25"
          />
        ))}
        {OUTPUTS.map((n, i) => (
          <path
            key={`lt-out-${n.id}`}
            id={`out-${i}`}
            d={outPath(n.y)}
            fill="none"
            stroke={n.color}
            strokeWidth="1.5"
            strokeOpacity="0.25"
          />
        ))}

        {/* ── Animated particles → engine ── */}
        {INPUTS.map((n, i) => (
          [0, 0.38, 0.68].map((off, j) => (
            <circle key={`p-in-${i}-${j}`} r={3.5} fill={n.color} filter="url(#glow)">
              <animateMotion
                dur={`${2.4 + i * 0.22}s`}
                repeatCount="indefinite"
                begin={`${-off * (2.4 + i * 0.22)}s`}
              >
                <mpath href={`#inp-${i}`} />
              </animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" dur={`${2.4 + i * 0.22}s`}
                repeatCount="indefinite" begin={`${-off * (2.4 + i * 0.22)}s`} />
            </circle>
          ))
        ))}

        {/* ── Animated particles engine → output ── */}
        {OUTPUTS.map((n, i) => (
          [0, 0.5].map((off, j) => (
            <circle key={`p-out-${i}-${j}`} r={3.5} fill={n.color} filter="url(#glow)">
              <animateMotion
                dur={`${2.6 + i * 0.18}s`}
                repeatCount="indefinite"
                begin={`${-off * (2.6 + i * 0.18) + 0.6}s`}
              >
                <mpath href={`#out-${i}`} />
              </animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" dur={`${2.6 + i * 0.18}s`}
                repeatCount="indefinite" begin={`${-off * (2.6 + i * 0.18) + 0.6}s`} />
            </circle>
          ))
        ))}

        {/* ── INPUT NODES ── */}
        {INPUTS.map((n) => (
          <g key={n.id}>
            {/* Card */}
            <rect x={INX - 34} y={n.y - 22} width="68" height="44" rx="10"
              fill="#0a0c14" stroke={n.color} strokeWidth="1" strokeOpacity="0.5" />
            {/* Status dot */}
            <circle cx={INX + 24} cy={n.y - 14} r="3.5" fill={n.dot}>
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
            </circle>
            {/* Icon dot */}
            <circle cx={INX} cy={n.y} r="5" fill={n.color} filter="url(#glow)" />
            {/* Label */}
            <text x={INX} y={n.y + 36} fill="#64748b" fontSize="9" textAnchor="middle"
              fontFamily="'Plus Jakarta Sans',sans-serif" fontWeight="700"
              style={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {n.label}
            </text>
          </g>
        ))}

        {/* ── ENGINE FRAME ── */}
        {/* Outer aura */}
        <rect x={ENG_X - 12} y={ENG_Y - 12} width={ENG_W + 24} height={ENG_H + 24} rx="28"
          fill="none" stroke="#6366f1" strokeWidth="1" strokeOpacity="0.18" filter="url(#ring)" />

        {/* Engine body */}
        <rect x={ENG_X} y={ENG_Y} width={ENG_W} height={ENG_H} rx="20"
          fill="url(#engGrad)" stroke="#6366f1" strokeWidth="1.5" />

        {/* Top label */}
        <text x={ENG_CX} y={ENG_Y + 30} fill="rgba(255,255,255,0.3)" fontSize="8.5"
          textAnchor="middle" fontFamily="'Plus Jakarta Sans',sans-serif"
          fontWeight="800" letterSpacing="0.28em">
          AGENTFORGE
        </text>

        {/* Big ENGINE wordmark */}
        <text x={ENG_CX} y={ENG_Y + 54} fill="white" fontSize="18"
          textAnchor="middle" fontFamily="'Clash Display',sans-serif"
          fontWeight="700" letterSpacing="-0.03em">
          ENGINE
        </text>

        {/* Divider */}
        <line x1={ENG_X + 20} y1={ENG_Y + 66} x2={ENG_X + ENG_W - 20} y2={ENG_Y + 66}
          stroke="rgba(99,102,241,0.2)" strokeWidth="1" />

        {/* Processing stage rows */}
        {STAGES.map((stage, i) => (
          <g key={stage}>
            <rect x={ENG_X + 18} y={ENG_Y + 78 + i * 46} width={ENG_W - 36} height="34"
              rx="6" fill="rgba(99,102,241,0.07)" stroke="rgba(99,102,241,0.15)" strokeWidth="1" />

            {/* Stage label */}
            <text x={ENG_X + 34} y={ENG_Y + 78 + i * 46 + 22} fill="rgba(255,255,255,0.65)"
              fontSize="10" fontFamily="'Plus Jakarta Sans',sans-serif"
              fontWeight="800" letterSpacing="0.15em">
              {stage}
            </text>

            {/* Progress bar inside stage */}
            <rect x={ENG_X + 105} y={ENG_Y + 78 + i * 46 + 12} width={ENG_W - 155} height="4"
              rx="2" fill="rgba(99,102,241,0.12)" />
            <rect x={ENG_X + 105} y={ENG_Y + 78 + i * 46 + 12} width={ENG_W - 155} height="4"
              rx="2" fill="rgba(99,102,241,0.6)">
              <animate
                attributeName="width"
                values={`${(ENG_W - 155) * 0.3};${ENG_W - 155};${(ENG_W - 155) * 0.3}`}
                dur={`${3 + i * 0.6}s`}
                repeatCount="indefinite"
              />
            </rect>

            {/* Status dot (right edge) */}
            <circle cx={ENG_X + ENG_W - 30} cy={ENG_Y + 78 + i * 46 + 17} r="4" fill="#10b981">
              <animate attributeName="opacity" values="0.3;1;0.3" dur="1.8s"
                repeatCount="indefinite" begin={`${i * 0.35}s`} />
            </circle>
          </g>
        ))}

        {/* Central pulse ring (top-right corner of engine) */}
        <circle cx={ENG_X + ENG_W - 20} cy={ENG_Y + 20} r="6" fill="#6366f1" filter="url(#glow)">
          <animate attributeName="r" values="4;7;4" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
        </circle>

        {/* ── OUTPUT NODES ── */}
        {OUTPUTS.map((n) => (
          <g key={n.id}>
            <rect x={OUTX - 34} y={n.y - 22} width="68" height="44" rx="10"
              fill="#0a0c14" stroke={n.color} strokeWidth="1" strokeOpacity="0.5" />
            <circle cx={OUTX - 24} cy={n.y - 14} r="3.5" fill={n.dot}>
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2.2s" repeatCount="indefinite" />
            </circle>
            <circle cx={OUTX} cy={n.y} r="5" fill={n.color} filter="url(#glow)" />
            <text x={OUTX} y={n.y + 36} fill="#64748b" fontSize="9" textAnchor="middle"
              fontFamily="'Plus Jakarta Sans',sans-serif" fontWeight="700"
              style={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {n.label}
            </text>
          </g>
        ))}

        {/* ── Throughput badge ── */}
        <g>
          <rect x={ENG_CX - 48} y={ENG_Y + ENG_H + 14} width="96" height="24" rx="12"
            fill="rgba(99,102,241,0.12)" stroke="rgba(99,102,241,0.3)" strokeWidth="1" />
          <circle cx={ENG_CX - 30} cy={ENG_Y + ENG_H + 26} r="3" fill="#10b981">
            <animate attributeName="opacity" values="0.4;1;0.4" dur="1.5s" repeatCount="indefinite" />
          </circle>
          <text x={ENG_CX - 18} y={ENG_Y + ENG_H + 30} fill="rgba(255,255,255,0.5)"
            fontSize="9" fontFamily="'Plus Jakarta Sans',sans-serif" fontWeight="700" letterSpacing="0.1em">
            4.2K TASKS / DAY
          </text>
        </g>
      </svg>
    </motion.div>
  )
}
