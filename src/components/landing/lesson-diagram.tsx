import styles from "./visual-gallery.module.css";

const ink = "#302943";
const purple = "#6246ce";
const teal = "#107969";

function Pronunciation() {
  return <>
    <g fontSize="26" fill="#716782"><text x="140" y="72">쓰는 대로</text><text x="500" y="72">소리 나는 대로</text></g>
    <g fontSize="94" fontWeight="750">
      <text x="140" y="192">국물</text>
      <text x="500" y="192" fill={purple}>[궁물]</text>
    </g>
    <path d="M267 156h91m-24-22 24 22-24 22" fill="none" stroke={teal} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M59 212l73-4m277 4 72-4" fill="none" stroke="#ffb878" strokeWidth="10" strokeLinecap="round" className={styles.trace} pathLength="1"/>
    <g fontSize="29" fontWeight="600">
      <text x="320" y="304">뒤에 <tspan fill={teal}>ㅁ</tspan>이 오면</text>
      <text x="320" y="366">받침 ㄱ <tspan fill={teal}>→</tspan> <tspan fill={purple}>ㅇ</tspan></text>
    </g>
  </>;
}

function Vertex() {
  // One grid square represents one unit. The vertex (2,5) is at (320,96).
  return <>
    <defs><pattern id="vertex-grid" width="48" height="48" x="32" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#ded9ed" strokeWidth="2"/>
    </pattern></defs>
    <rect x="80" y="48" width="480" height="336" fill="url(#vertex-grid)"/>
    <path d="M48 336H595l-10-6m10 6-10 6M224 390V22l-6 10m6-10 6 10" fill="none" stroke="#78708d" strokeWidth="2.5"/>
    <g fontSize="23"><text x="612" y="343">x</text><text x="198" y="30">y</text><text x="203" y="364">0</text></g>
    <path d="M224 96H320V336" stroke={teal} strokeWidth="3" strokeDasharray="7 6" fill="none"/>
    <path d="M202.42 384Q320 -192 437.58 384" stroke={purple} strokeWidth="7" fill="none" strokeLinecap="round" pathLength="1" className={styles.trace}/>
    <circle cx="320" cy="96" r="11" fill={teal} stroke="white" strokeWidth="4"/>
    <g fontSize="28" fontWeight="700" fill={teal}>
      <text x="199" y="105">5</text><text x="320" y="370">2</text><text x="444" y="88">꼭짓점 (2, 5)</text>
    </g>
  </>;
}

function MovieCost() {
  return <>
    <g fontSize="26" fontWeight="650">
      <text x="140" y="84">영화표</text><text x="410" y="84">포기한 알바비</text>
    </g>
    <rect x="50" y="115" width="180" height="108" rx="8" fill={purple}/>
    <rect x="230" y="115" width="360" height="108" rx="8" fill={teal}/>
    <g fontWeight="700" fontSize="34" fill="white">
      <text x="140" y="182">1만 원</text><text x="410" y="182">2만 원</text>
    </g>
    <path d="M50 246v22h250l20 15 20-15h250v-22" fill="none" stroke="#9388b0" strokeWidth="4" pathLength="1" className={styles.trace}/>
    <text x="320" y="354" fontSize="40" fontWeight="700">기회비용 <tspan fill={purple}>3만 원</tspan></text>
  </>;
}

function Note({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}>
    <ellipse rx="14" ry="10" transform="rotate(-20)"/>
    <path d="M11 0V-72" stroke="currentColor" strokeWidth="5"/>
  </g>;
}

function Rhythm() {
  return <>
    {Array.from({ length: 4 }, (_, beat) => (
      <g key={beat} transform={`translate(${205 + beat * 116} 0)`}>
        <rect x="-52" y="22" width="104" height="372" rx="12" fill="#f4f1fc"/>
        <text y="75" fontSize="27" fontWeight="650">{beat + 1}박</text>
        <g color={purple} fill={purple}><Note x={0} y={198}/></g>
        <g color={teal} fill={teal}>
          <Note x={-25} y={350}/><Note x={25} y={350}/>
          <path d="M-16 277h55v10h-55Z"/>
        </g>
      </g>
    ))}
    <g fontSize="25" fontWeight="650">
      <text x="73" y="174" fill={purple}>4분음표</text>
      <text x="73" y="327" fill={teal}>8분음표</text>
    </g>
  </>;
}

const illustrations = { pronunciation: Pronunciation, vertex: Vertex, cost: MovieCost, rhythm: Rhythm };

export function LessonDiagram({ name }: { name: keyof typeof illustrations }) {
  const Illustration = illustrations[name];
  return <svg className={styles.diagram} viewBox="0 0 640 420" aria-hidden="true" textAnchor="middle" fill={ink}>
    <Illustration />
  </svg>;
}
