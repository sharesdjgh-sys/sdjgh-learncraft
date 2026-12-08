// 학생용 소개 페이지 고정 데모 데이터 (AI 호출 없이 실제 앱 렌더러로 렌더링)

export type LandingLevel = "SUMMARY" | "FOUNDATION" | "STANDARD" | "ADVANCED";
export type LandingFollowUpId = "EASIER" | "DEEPER" | "REVEAL";

export const HERO_PROMPTS = [
  "이차함수 y = x² − 4x + 3 꼭짓점 구하는 법 알려줘",
  "5세기 후반 고구려·백제·신라 영토를 지도로 보여줘",
  "광합성과 세포 호흡의 에너지 순환을 그림으로 설명해 줘",
  "내가 푼 문제 사진에서 어디가 틀렸는지 찾아 줘",
];

export const LANDING_QUESTION = "이차함수 $y=x^2-4x+3$ 의 꼭짓점은 어떻게 구해?";

export const landingLevels: Array<{
  level: LandingLevel;
  label: string;
  description: string;
  when: string;
  heroSummary: string;
  heroFormula: string;
  answer: string;
}> = [
  {
    level: "SUMMARY",
    label: "빠른 요약",
    description: "핵심 답과 공식만 간결하게",
    when: "시험 직전, 공식만 다시 확인할 때",
    heroSummary: "표준형으로 고치면 꼭짓점 (2, −1)이 바로 읽혀요.",
    heroFormula: "y = (x − 2)² − 1  →  꼭짓점 (2, −1)",
    answer: [
      "**꼭짓점은 $(2,\\ -1)$ 이에요.**",
      "",
      "$y=(x-2)^2-1$ 로 바꾸면 꼭짓점 $(p,\\ q)$ 를 바로 읽을 수 있어요.",
    ].join("\n"),
  },
  {
    level: "FOUNDATION",
    label: "개념부터",
    description: "용어와 선수 개념부터 차근차근",
    when: "처음 배우거나 앞 내용이 기억나지 않을 때",
    heroSummary: "꼭짓점 뜻부터 시작해 완전제곱식 만드는 3단계를 천천히 짚어 줘요.",
    heroFormula: "x² − 4x + 4 − 4 + 3 = (x − 2)² − 1",
    answer: [
      "**꼭짓점**은 포물선이 방향을 바꾸는 가장 낮은(또는 가장 높은) 점이에요.",
      "",
      "이차함수를 $y=a(x-p)^2+q$ 꼴로 바꾸면 꼭짓점이 $(p,\\ q)$ 라는 게 보여요. 이 과정을 **완전제곱식 만들기**라고 해요.",
      "",
      "1. $x$ 의 계수 $-4$ 의 절반인 $-2$ 를 제곱하면 $4$",
      "2. $x^2-4x+4-4+3=(x-2)^2-1$",
      "3. 그래서 꼭짓점은 $(2,\\ -1)$",
    ].join("\n"),
  },
  {
    level: "STANDARD",
    label: "문제 적용",
    description: "대표 유형과 풀이 전략 중심",
    when: "문제를 빨리, 정확하게 풀어야 할 때",
    heroSummary: "완전제곱식과 꼭짓점 공식 두 전략을 비교하고 상황별 선택 기준을 알려 줘요.",
    heroFormula: "x = −b / 2a = 2,  y = f(2) = −1",
    answer: [
      "**유형: 일반형에서 꼭짓점 구하기**",
      "",
      "- 전략 ① 완전제곱식: $y=(x-2)^2-1$ 이므로 꼭짓점 $(2,\\ -1)$",
      "- 전략 ② 공식: 꼭짓점의 $x$ 좌표는 $-\\dfrac{b}{2a}=-\\dfrac{-4}{2}=2$, 대입하면 $y=4-8+3=-1$",
      "",
      "> 꼭짓점만 물으면 ②가 빠르고, 최댓값·최솟값 문제로 이어지면 ①의 꼴이 더 안전해요.",
    ].join("\n"),
  },
  {
    level: "ADVANCED",
    label: "원리 탐구",
    description: "이유·조건·개념 연결까지",
    when: "공식이 왜 성립하는지 궁금할 때",
    heroSummary: "실수의 제곱은 항상 0 이상이라는 성질에서 꼭짓점의 원리를 끌어내요.",
    heroFormula: "(x − 2)² ≥ 0  ⇒  y ≥ −1  (등호는 x = 2)",
    answer: [
      "왜 $(x-p)^2$ 꼴이 되면 꼭짓점이 보일까요?",
      "",
      "$(x-2)^2$ 은 **실수의 제곱이라 항상 $0$ 이상**이고, $x=2$ 일 때만 $0$ 이 돼요. 그래서 $y=(x-2)^2-1$ 은 $x=2$ 에서 가장 작은 값 $-1$ 을 가져요.",
      "",
      "즉 꼭짓점은 식의 값이 극값에 닿는 순간이고, $a<0$ 이면 같은 이유로 최댓값을 갖는 자리가 돼요.",
    ].join("\n"),
  },
];

function block(language: string, value: unknown) {
  return ["```" + language, JSON.stringify(value), "```"].join("\n");
}

export const LANDING_VERTEX_GRAPH = block("learncraft-graph", {
  title: "꼭짓점이 보이는 포물선",
  xRange: [-2, 6],
  yRange: [-1.5, 3.5],
  curves: [{ expression: "x^2-4*x+3", label: "y = x^2 - 4x + 3" }],
  points: [{ x: 2, y: -1, label: "꼭짓점 (2, -1)" }],
});

export const landingLevelFollowUps: Array<{
  id: LandingFollowUpId;
  label: string;
  description: string;
  markdown: string;
}> = [
  {
    id: "EASIER",
    label: "더 쉽게",
    description: "비유와 작은 예제로 다시",
    markdown: [
      "**비유로 더 쉽게 볼게요.**",
      "",
      "놀이터 그네가 내려갔다가 다시 올라가는 **가장 낮은 지점**이 바로 포물선의 꼭짓점이에요.",
      "",
      "- 기본 그래프 $y = x^2$ 의 꼭짓점은 $(0,\\ 0)$",
      "- $y = (x - 2)^2 - 1$ 은 오른쪽으로 $2$ 칸, 아래로 $1$ 칸 옮긴 것이라 꼭짓점도 $(2,\\ -1)$ 로 따라가요.",
    ].join("\n"),
  },
  {
    id: "DEEPER",
    label: "더 깊게",
    description: "조건과 판별식 연결까지",
    markdown: [
      "**조건이 바뀌면 어떻게 연결될까요?**",
      "",
      "일반형 $y = ax^2 + bx + c\\ (a \\neq 0)$ 를 묶으면 꼭짓점의 $y$ 좌표 분자에 **판별식 $D = b^2 - 4ac$** 가 나타나요.",
      "",
      "$$y = a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2 - 4ac}{4a}$$",
      "",
      "그래서 꼭짓점이 $x$축보다 아래에 있는지 위에 있는지가 곧 실근의 개수를 결정해요.",
    ].join("\n"),
  },
  {
    id: "REVEAL",
    label: "풀이 보기",
    description: "검산까지 중간 과정 전부",
    markdown: [
      "**검산까지 포함한 단계별 풀이**",
      "",
      "1. 일차항 계수 $-4$ 의 절반은 $-2$, 제곱하면 $4$",
      "2. $y = (x^2 - 4x + 4) - 4 + 3 = (x - 2)^2 - 1$",
      "3. 원래 식에 $x = 2$ 를 대입해 검산: $2^2 - 4(2) + 3 = -1$ (일치!)",
    ].join("\n"),
  },
];

export const LANDING_QUIZ_MARKDOWN = [
  "**확인 문제** · 이차함수 $y = (x - 3)^2 + 2$ 의 그래프의 꼭짓점의 좌표는 무엇일까요?",
  "",
  block("learncraft-quiz", {
    type: "choice",
    choices: ["$(-3,\\ 2)$", "$(3,\\ 2)$", "$(3,\\ -2)$", "$(-3,\\ -2)$"],
    answer: "2",
    hints: [
      "$y = a(x - p)^2 + q$ 에서 괄호 안을 $0$ 으로 만드는 $x$ 값이 꼭짓점의 $x$ 좌표 $p$ 예요.",
      "$(x - 3)^2 = 0$ 이 되는 $x = 3$ 이고, 그때 남는 상수항 $+2$ 가 $y$ 좌표예요.",
    ],
    concepts: ["이차함수의 표준형", "꼭짓점의 부호"],
    explanation: "$(x - 3)^2$ 은 $x = 3$ 일 때 $0$ 이 되어 최솟값을 가지므로 꼭짓점은 $(3,\\ 2)$ 예요. 괄호 안의 부호만 반대로 읽는 점에 주의하세요.",
  }),
].join("\n");

export const unitVocabularyItems = [
  {
    term: "판별식",
    meaning: "이차방정식의 근이 서로 다른 두 실근인지, 중근인지, 허근인지 가려 주는 식 $D = b^2 - 4ac$ 예요.",
    example: "이 단원에서는 $D > 0$ 이면 이차함수의 그래프가 $x$축과 서로 다른 두 점에서 만난다고 연결해요.",
  },
  {
    term: "꼭짓점",
    meaning: "포물선이 내려가다 올라가거나, 올라가다 내려가며 방향이 바뀌는 기준점이에요.",
    example: "$y = a(x - p)^2 + q$ 꼴로 고치면 꼭짓점의 좌표 $(p, q)$ 와 대칭축 $x = p$ 를 한 번에 읽을 수 있어요.",
  },
  {
    term: "최댓값",
    meaning: "주어진 $x$ 의 범위 안에서 함숫값 $y$ 가 가질 수 있는 가장 큰 값이에요.",
    example: "제한된 범위가 있으면 꼭짓점이 그 범위 안에 들어오는지부터 먼저 확인해야 실수하지 않아요.",
  },
  {
    term: "교점",
    meaning: "두 그래프가 만나서 생기는 공통된 점으로, 연립방정식의 실근과 같은 뜻이에요.",
    example: "포물선과 직선의 교점 개수는 두 식을 연립한 이차방정식의 판별식 부호로 바로 구해요.",
  },
];

export type CompareScenario = {
  id: string;
  tag: string;
  question: string;
  genericLabel: string;
  genericWarn: string;
  genericLines: string[];
  genericFoot: string;
  lcUnit: string;
  lcBadge: string;
  lcLead: string;
  lcSteps: string[];
  lcCallout: string;
  lcActions: string[];
  visualHint: "parabola" | "map" | "notebook";
};

export const compareScenarios: CompareScenario[] = [
  {
    id: "scope",
    tag: "01 교과서 범위",
    question: "이차함수 y = −x² + 4x + 1의 최댓값은 어떻게 구해?",
    genericLabel: "범용 AI (ChatGPT · Gemini)",
    genericWarn: "교육과정 범위 이탈 · 미분 사용",
    genericLines: [
      "주어진 함수 f(x) = −x² + 4x + 1을 x에 대해 미분하면 f'(x) = −2x + 4입니다.",
      "극값을 구하기 위해 f'(x) = 0을 풀면 x = 2가 되고, 이계도함수 f''(2) = −2 < 0이므로 x = 2에서 극대이자 최대가 됩니다.",
      "따라서 최댓값은 f(2) = 5입니다.",
    ],
    genericFoot: "고1 공통수학1 단원인데 아직 배우지 않은 미분으로 풀어 버려요.",
    lcUnit: "공통수학1 · Ⅱ. 이차방정식과 이차함수",
    lcBadge: "범위 보호 · 미분은 이후 과목",
    lcLead: "완전제곱식으로 표준형을 만들면 꼭짓점에서 최댓값이 바로 보여요.",
    lcSteps: [
      "1. 음수 계수로 묶기: y = −(x² − 4x) + 1",
      "2. 완전제곱식 만들기: y = −(x − 2)² + 5",
      "3. −(x − 2)² ≤ 0 이므로 x = 2 일 때 최댓값 5",
    ],
    lcCallout: "우리 학교 교과서 범위 안에서만 설명해요",
    lcActions: ["더 쉽게", "더 깊게", "확인 문제", "북마크 저장"],
    visualHint: "parabola",
  },
  {
    id: "visual",
    tag: "02 그림으로 이해",
    question: "5세기 후반 고구려·백제·신라 세력 범위가 헷갈려",
    genericLabel: "범용 AI (ChatGPT · Gemini)",
    genericWarn: "줄글 설명 위주 · 공간 감각 부족",
    genericLines: [
      "5세기 후반 장수왕 시기 고구려는 남진 정책을 추진하여 수도를 평양으로 천도하고 한강 유역을 점령했습니다.",
      "이에 백제는 웅진으로 천도했으며 나제 동맹을 통해 신라와 연합해 고구려의 남하에 대응했습니다. 가야 연맹은 낙동강 하류 지역을 중심으로 세력을 유지했습니다...",
    ],
    genericFoot: "긴 문단만 읽다 보면 한강 유역과 세 나라 경계가 머릿속에 잘 안 그려져요.",
    lcUnit: "한국사1 · Ⅰ. 전근대 한국사의 이해",
    lcBadge: "시대 지도 자동 첨부 · 5세기 후반",
    lcLead: "고구려가 한강 유역까지 내려온 5세기 후반 시대 지도를 함께 띄워 줘요.",
    lcSteps: [
      "고구려: 만주~한강 유역까지 최대 판도 확보",
      "백제·신라: 나제 동맹으로 한강 이남 경계 유지",
      "지도에서 지명과 국경을 크게 확대해 바로 확인",
    ],
    lcCallout: "지도·그래프·악보가 필요한 자리에 자동 첨부!",
    lcActions: ["크게 보기", "연표 정리", "확인 문제", "PDF 저장"],
    visualHint: "map",
  },
  {
    id: "retention",
    tag: "03 수준 맞춤 · 복습",
    question: "어제 물어봤던 공식이랑 틀렸던 문제만 다시 보고 싶어",
    genericLabel: "범용 AI (ChatGPT · Gemini)",
    genericWarn: "흩어지는 채팅 · 매번 조건 다시 입력",
    genericLines: [
      "사이드바 채팅 목록: '수학 질문', '이거 풀어줘', '개념 설명', '새로운 채팅 42'...",
      "어디에 무슨 과목 설명이 있는지 스크롤로 한참 찾아야 하고, 질문할 때마다 \"쉽게 설명해 줘, 답은 바로 말하지 말고 힌트부터 줘\"라고 매번 적어야 해요.",
    ],
    genericFoot: "시험 전날이면 채팅방이 뒤섞여 복습 노트로 쓰기 어려워요.",
    lcUnit: "학습 북마크 · 오답 기록 · 학습 성찰",
    lcBadge: "과목·단원별 자동 정리",
    lcLead: "저장한 설명과 틀린 확인 문제가 과목·단원 목차로 자동 정리돼요.",
    lcSteps: [
      "답변 방식 4단계 선택 + ‘더 쉽게 / 더 깊게’ 원클릭 전환",
      "오답 기록: 막힌 이유를 남기고 다시 맞히면 ‘복습 필요 → 해결함’",
      "그림까지 들어간 답변을 깔끔한 PDF 노트로 저장",
    ],
    lcCallout: "시험 전날엔 내 복습 노트만 딱 펼쳐요",
    lcActions: ["단원별 목차", "오답 다시 풀기", "PDF 저장", "나만 보는 분석"],
    visualHint: "notebook",
  },
];

export type LandingIllustrationDemo = {
  title: string;
  description: string;
  src: string;
  sections: Array<{ heading: string; explanation: string }>;
  connections: string[];
};

export type LandingVisualItem = {
  id: string;
  subject: string;
  label: string;
  summary: string;
  caption: string;
  markdown?: string;
  illustration?: LandingIllustrationDemo;
};

export const landingVisuals: LandingVisualItem[] = [
  {
    id: "graph",
    subject: "수학",
    label: "함수 그래프",
    summary: "두 곡선의 진폭·교점·꼭짓점을 좌표평면 위에 그려요",
    caption: "식만 보면 헷갈리는 진폭의 차이를 좌표평면 위에서 한눈에 비교해요.",
    markdown: block("learncraft-graph", {
      title: "진폭이 다른 두 사인 곡선",
      xRange: [-0.5, 6.8],
      yRange: [-2.5, 2.5],
      curves: [
        { expression: "sin(x)", label: "y = \\sin x" },
        { expression: "2*sin(x)", label: "y = 2\\sin x" },
      ],
      points: [
        { x: 1.5708, y: 1, label: "최댓값 1" },
        { x: 1.5708, y: 2, label: "최댓값 2" },
      ],
    }),
  },
  {
    id: "map",
    subject: "한국사",
    label: "시대 지도",
    summary: "고구려 전성기부터 근현대까지 시대 경계와 지점을 봐요",
    caption: "고구려가 한강 유역까지 내려온 5세기 후반, 삼국과 가야의 범위를 지도에서 확인해요.",
    markdown: block("learncraft-visual", {
      kind: "map",
      title: "5세기 후반 삼국과 가야",
      description: "고구려가 한강 유역까지 내려온 5세기 후반의 삼국과 가야를 칠한 시대 지도입니다.",
      focus: "korea",
      era: "500",
      regions: ["고구려", "백제", "신라", "가야"],
      countries: [],
      markers: [{ at: [126.97, 37.55], label: "한강 유역" }],
      routes: [],
      dataNote: "시대 경계는 대략적인 범위이며 시기에 따라 달라졌어요.",
    }),
  },
  {
    id: "illustration",
    subject: "통합과학",
    label: "AI 개념 그림",
    summary: "“그림으로 설명해 줘”라고 하면 핵심 구조를 새로 그려요",
    caption: "글로만 외우면 헷갈리는 물질 순환과 에너지 흐름을 한 장의 그림으로 정리해요. 클릭해 크게 보고 JPG로 저장할 수 있어요.",
    illustration: {
      title: "광합성과 세포 호흡의 물질·에너지 순환",
      description: "엽록체의 광합성과 미토콘드리아의 세포 호흡 사이에서 물질이 순환하고 에너지가 전환되는 과정을 나타낸 학습용 개념 그림입니다.",
      src: "/images/landing-concept-illustration.webp",
      sections: [
        { heading: "엽록체 (광합성)", explanation: "빛에너지를 흡수해 이산화 탄소와 물로 포도당과 산소를 합성하며 에너지를 화학 에너지 형태로 저장해요." },
        { heading: "미토콘드리아 (세포 호흡)", explanation: "포도당과 산소를 분해해 이산화 탄소와 물을 내놓고, 생명 활동에 쓰이는 ATP와 열에너지를 방출해요." },
      ],
      connections: [
        "광합성 산물(포도당·산소)이 세포 호흡의 반응물로 쓰여요.",
        "세포 호흡 산물(이산화 탄소·물)은 다시 광합성의 재료로 순환하지만, 에너지는 빛 → 화학 에너지 → 생명 활동·열로 흐르며 순환하지 않아요.",
      ],
    },
  },
  {
    id: "figure",
    subject: "수학",
    label: "기하 도형",
    summary: "문제 속 직각·길이·각도 조건을 정확한 도형으로 옮겨요",
    caption: "문장 속 조건을 정확한 도형으로 옮겨 놓고 무엇이 주어졌는지 바로 파악해요.",
    markdown: block("learncraft-figure", {
      kind: "diagram",
      title: "직각삼각형 ABC",
      description: "B에서 직각인 삼각형 ABC. AB는 3, BC는 4이다.",
      xRange: [-1, 5],
      yRange: [-1, 4],
      shapes: [
        { type: "polygon", points: [[0, 3], [0, 0], [4, 0]] },
        { type: "point", at: [0, 3], label: "A" },
        { type: "point", at: [0, 0], label: "B" },
        { type: "point", at: [4, 0], label: "C" },
        { type: "rightAngle", vertex: [0, 0], from: [0, 3], to: [4, 0], size: 0.25 },
        { type: "text", at: [-0.4, 1.5], text: "3" },
        { type: "text", at: [2, -0.4], text: "4" },
      ],
    }),
  },
  {
    id: "music",
    subject: "음악",
    label: "오선 악보",
    summary: "음정·화음·박자를 실제 오선 악보로 바로 그려 비교해요",
    caption: "장3도와 단3도가 오선 위에서 어떻게 다른지 음 하나 차이로 비교해요.",
    markdown: block("learncraft-visual", {
      kind: "music",
      title: "장3도와 단3도",
      description: "첫 화음은 도와 미의 장3도, 둘째 화음은 도와 미♭의 단3도입니다. 두 화음은 각각 2분음표입니다.",
      clef: "treble",
      time: "4/4",
      measures: [[{ keys: ["c/4", "e/4"], duration: "h" }, { keys: ["c/4", "eb/4"], duration: "h" }]],
    }),
  },
];

export const notebookPreviewBySubject: Record<
  string,
  {
    count: number;
    bookmarkTag: string;
    bookmarkTitle: string;
    bookmarkUnit: string;
    mistakePrompt: string;
    mistakeReason: string;
    reflectionNote: string;
  }
> = {
  "공통수학1": {
    count: 4,
    bookmarkTag: "저장한 답변 · 문제 적용",
    bookmarkTitle: "꼭짓점을 구하는 두 가지 방법 비교",
    bookmarkUnit: "Ⅱ. 이차방정식과 이차함수",
    mistakePrompt: "이차함수 y = −x² + 2x + 5의 최댓값은?",
    mistakeReason: "음수 계수로 묶을 때 상수항 부호에서 실수했어요",
    reflectionNote: "표준형으로 고친 뒤 꼭짓점 x좌표가 주어진 범위 안인지 먼저 확인하기",
  },
  "통합과학1": {
    count: 3,
    bookmarkTag: "저장한 답변 · 개념 그림 포함",
    bookmarkTitle: "광합성과 세포 호흡의 물질·에너지 순환",
    bookmarkUnit: "Ⅲ. 시스템과 상호작용",
    mistakePrompt: "물질과 에너지 중 생태계에서 순환하는 것은?",
    mistakeReason: "에너지도 순환한다고 착각해 틀렸어요",
    reflectionNote: "물질은 순환, 에너지는 한 방향 흐름이라는 기준을 그림으로 기억하기",
  },
  "한국사1": {
    count: 2,
    bookmarkTag: "저장한 답변 · 시대 지도 포함",
    bookmarkTitle: "5세기 후반 장수왕의 남진 정책과 나제 동맹",
    bookmarkUnit: "Ⅰ. 전근대 한국사의 이해",
    mistakePrompt: "고구려가 한강 유역을 차지한 시기의 백제 도읍은?",
    mistakeReason: "한성·웅진·사비 천도 순서가 헷갈렸어요",
    reflectionNote: "4세기 백제 → 5세기 고구려 → 6세기 신라 순으로 한강 주인 정리",
  },
};
