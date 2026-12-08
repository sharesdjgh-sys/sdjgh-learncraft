// 학생용 소개 페이지 데이터
// - 앱 화면은 실제 LearnCraft에서 AI 답변을 받아 캡처한 이미지입니다 (public/images/landing).
// - 시각 자료 전시의 일부 카드는 앱의 실제 렌더러로 고정 데이터를 그립니다 (AI 호출 없음).

export type LandingScreen = {
  src: string;
  width: number;
  height: number;
  alt: string;
  label: string;
};

export const screens = {
  answer: {
    src: "/images/landing/app-answer.webp",
    width: 2000,
    height: 1250,
    alt: "공통수학1 ‘이차함수의 최대, 최소’ 단원에서 최댓값 구하는 법을 질문하고 개념부터 단계로 답변을 받은 LearnCraft 학습 화면",
    label: "learncraft · 학습",
  },
  unit: {
    src: "/images/landing/app-unit.webp",
    width: 1800,
    height: 1204,
    alt: "교육과정 목차에서 공통수학1 2.2.2 단원을 고르면 단원 학습 목표, 학습 준비 확인, 답변 방식이 나오는 화면",
    label: "learncraft · 공통수학 1",
  },
  levels: {
    src: "/images/landing/app-levels.webp",
    width: 1200,
    height: 840,
    alt: "빠른 요약, 개념부터, 문제 적용, 원리 탐구 4가지 답변 방식과 단계별 질문 예시 화면",
    label: "learncraft · 답변 방식",
  },
  graph: {
    src: "/images/landing/app-graph.webp",
    width: 1200,
    height: 965,
    alt: "AI 답변 안에 그려진 y = −x² + 4x + 1 그래프. 꼭짓점 (2, 5), y절편, 대칭축 x = 2가 표시되어 있음",
    label: "learncraft · 답변 속 그래프",
  },
  quiz: {
    src: "/images/landing/app-quiz.webp",
    width: 1200,
    height: 1216,
    alt: "AI가 낸 확인 문제에 답 −5를 입력하고 힌트 1개를 연 뒤 ‘정답이에요!’ 채점과 풀이가 나온 화면",
    label: "learncraft · 확인 문제",
  },
  notebook: {
    src: "/images/landing/app-notebook.webp",
    width: 2000,
    height: 1250,
    alt: "과학·사회·수학 답변 3개가 과목과 단원별로 정리된 학습 북마크 화면",
    label: "learncraft · 학습 북마크",
  },
} satisfies Record<string, LandingScreen>;

/** 휴대폰(390px) 화면에서 캡처한 같은 장면 */
export const phoneScreens = {
  answer: {
    src: "/images/landing/phone-answer.webp",
    width: 780,
    height: 1688,
    alt: "휴대폰에서 이차함수 최댓값 질문에 개념부터 단계로 답변을 받은 LearnCraft 화면",
    label: "learncraft",
  },
  unit: {
    src: "/images/landing/phone-unit.webp",
    width: 780,
    height: 1688,
    alt: "휴대폰에서 공통수학1 2.2.2 단원의 학습 목표, 학습 준비 확인, 답변 방식을 보여 주는 화면",
    label: "learncraft",
  },
  notebook: {
    src: "/images/landing/phone-notebook.webp",
    width: 780,
    height: 1688,
    alt: "휴대폰에서 저장한 답변 3개가 보이는 학습 북마크 화면",
    label: "learncraft",
  },
} satisfies Record<string, LandingScreen>;

function block(language: string, value: unknown) {
  return ["```" + language, JSON.stringify(value), "```"].join("\n");
}

export type LandingVisualItem = {
  id: string;
  subject: string;
  label: string;
  caption: string;
  markdown?: string;
  image?: { src: string; alt: string; width: number; height: number };
};

export const landingVisuals: LandingVisualItem[] = [
  {
    id: "map",
    subject: "한국사",
    label: "시대 지도",
    caption: "“지도로 보여 줘” 한마디에 장수왕의 남진 경로와 평양·한성·충주 고구려비를 지도에 표시해요.",
    image: {
      src: "/images/landing/gallery-map.webp",
      alt: "5세기 후반 고구려의 전성기와 남진을 나타낸 시대 지도. 평양 천도, 한성 함락, 충주 고구려비가 표시되어 있음",
      width: 1200,
      height: 745,
    },
  },
  {
    id: "illustration",
    subject: "통합과학",
    label: "AI 개념 그림",
    caption: "“그림으로 설명해 줘”라고 하면 광합성과 세포 호흡의 물질 순환을 한 장의 그림으로 새로 그려요.",
    image: {
      src: "/images/landing/gallery-illustration.webp",
      alt: "광합성과 세포 호흡의 물질 순환과 에너지 흐름을 나타낸 AI 생성 개념 그림",
      width: 1200,
      height: 930,
    },
  },
  {
    id: "graph",
    subject: "수학",
    label: "함수 그래프",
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
    id: "figure",
    subject: "수학",
    label: "기하 도형",
    caption: "문제 속 직각·길이 조건을 정확한 도형으로 옮겨 무엇이 주어졌는지 바로 봐요.",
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
