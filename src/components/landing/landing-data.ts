// 학생용 소개 페이지 데이터
// - videos와 캡처는 실제 LearnCraft에서 질문하고 받은 화면입니다
//   (public/videos/landing, public/images/landing).
// - studyFlowFilm은 원래 노트 일러스트를 Gemini API로 애니메이션화한 영상입니다.
// - 시각 자료 전시의 일부 카드는 앱의 실제 렌더러로 고정 데이터를 그립니다 (AI 호출 없음).

export type LandingScreen = {
  src: string;
  width: number;
  height: number;
  alt: string;
  label: string;
};

export type LandingVideo = {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
  /** 화면 낭독기용 설명 */
  description: string;
};

function video(name: string, width: number, height: number, label: string, description: string): LandingVideo {
  return { src: `/videos/landing/${name}.mp4`, poster: `/videos/landing/${name}.webp`, width, height, label, description };
}

export const studyFlowFilm: LandingVideo = video(
  "photosynthesis-notebook-readable", 1280, 720, "광합성, 그림으로 쉽게 이해해요.",
  "노트의 복잡한 광합성 설명에서 빛·물·이산화탄소를 골라내면 종이 식물이 펼쳐집니다. 빛이 잎에 닿고, 물은 뿌리에서 잎으로, 이산화탄소는 공기에서 잎으로 이동한 뒤 양분이 만들어지는 일러스트 애니메이션",
);

export const videos = {
  askDesktop: video(
    "ask-desktop",
    1920,
    1248,
    "learncraft · 공통수학 1",
    "이차함수 단원에서 최솟값을 그래프와 함께 알려 달라고 입력하자, 교과서 단원에 맞춘 풀이가 작성되고 꼭짓점이 표시된 그래프가 그려지는 실제 화면 녹화",
  ),
  askPhone: video(
    "ask-phone",
    780,
    1688,
    "learncraft",
    "휴대폰에서 이차함수 최댓값을 그래프로 보여 달라고 입력하자 풀이가 작성되는 실제 화면 녹화",
  ),
  selection: video(
    "selection-tour",
    1280,
    832,
    "learncraft · 학년·과목·단원 선택",
    "1학년을 선택한 뒤 교과 목록에서 수학, 수강 과목에서 공통수학 1을 고르고 교과서 목차의 이차함수의 최대, 최소 단원으로 들어가는 실제 PC 화면 녹화",
  ),
  phoneSelection: video(
    "phone-selection-tour",
    390,
    844,
    "learncraft · 학년·과목·단원 선택",
    "휴대폰의 수강 과목 선택 창에서 1학년과 수학, 공통수학 1을 고른 뒤 학습 주제 선택에서 이차함수의 최대, 최소 단원으로 들어가는 실제 화면 녹화",
  ),
  unit: video(
    "unit",
    1920,
    1248,
    "learncraft · 교육과정",
    "교과서 목차에서 단원을 고르면 학습 목표와 학습 준비 확인이 나오고, 답변 방식을 바꿀 때마다 질문 예시가 달라지는 실제 화면 녹화",
  ),
  easier: video(
    "easier",
    1920,
    1248,
    "learncraft · 이어서 학습하기",
    "답변 아래 ‘더 쉽게 설명’을 누르자 쉬운 말과 비유로 다시 설명하는 답변이 작성되는 실제 화면 녹화",
  ),
  quiz: video(
    "quiz",
    1920,
    1248,
    "learncraft · 확인 문제",
    "‘확인 문제 풀기’로 그래프가 포함된 문제를 받고, 힌트를 연 뒤 답 8을 입력해 ‘정답이에요!’ 채점을 받는 실제 화면 녹화",
  ),
  bookmark: video(
    "bookmark",
    1920,
    1248,
    "learncraft · 학습 북마크",
    "답변을 북마크한 뒤 학습 북마크로 이동하면 과목·단원별로 정리된 저장 목록이 보이는 실제 화면 녹화",
  ),
  phoneUnit: video(
    "phone-unit",
    780,
    1688,
    "learncraft",
    "휴대폰에서 목차 시트를 열어 단원을 고르고, 답변 방식을 바꾸면 질문 예시가 달라지는 실제 화면 녹화",
  ),
  phoneEasier: video(
    "phone-easier",
    780,
    1688,
    "learncraft",
    "휴대폰에서 ‘더 쉽게 설명’을 누르자 시소와 엘리베이터 비유로 다시 설명하는 실제 화면 녹화",
  ),
  phoneQuiz: video(
    "phone-quiz",
    780,
    1688,
    "learncraft",
    "휴대폰에서 확인 문제를 받고 힌트를 연 뒤 답 6을 입력해 ‘정답이에요!’ 채점을 받는 실제 화면 녹화",
  ),
  phoneBookmark: video(
    "phone-bookmark",
    780,
    1688,
    "learncraft",
    "휴대폰에서 답변을 북마크하고 아래 메뉴의 학습 북마크로 이동해 저장 목록을 보는 실제 화면 녹화",
  ),
} satisfies Record<string, LandingVideo>;

export const graphShot: LandingScreen = {
  src: "/images/landing/app-graph.webp",
  width: 1200,
  height: 965,
  alt: "AI 답변 안에 그려진 y = −x² + 4x + 1 그래프. 꼭짓점 (2, 5), y절편, 대칭축 x = 2가 표시되어 있음",
  label: "learncraft · 답변 속 그래프",
};

export type LandingVisualItem = {
  id: string;
  subject: string;
  label: string;
  caption: string;
  image: { src: string; alt: string; width: number; height: number };
};

/** 첫 줄: 크게 보여 줄 그림 */
export const featuredVisuals: LandingVisualItem[] = [
  {
    id: "map",
    subject: "한국사",
    label: "시대 지도",
    caption: "“지도로 보여 줘” 한마디에 장수왕의 남진 경로와 평양·한성·충주 고구려비를 표시해요.",
    image: {
      src: "/images/landing/viz-map.webp",
      alt: "5세기 후반 고구려의 전성기와 남진을 나타낸 시대 지도. 평양 천도, 한성 함락, 충주 고구려비가 표시되어 있음",
      width: 1200,
      height: 746,
    },
  },
  {
    id: "illustration",
    subject: "통합과학",
    label: "AI 개념 그림",
    caption: "“그림으로 설명해 줘”라고 하면 광합성과 세포 호흡의 순환을 한 장으로 새로 그려요.",
    image: {
      src: "/images/landing/viz-illustration.webp",
      alt: "광합성과 세포 호흡의 물질 순환과 에너지 흐름을 나타낸 AI 생성 개념 그림",
      width: 1200,
      height: 940,
    },
  },
];

/** 둘째 줄: 같은 크기 카드 */
export const moreVisuals: LandingVisualItem[] = [
  {
    id: "graph",
    subject: "수학",
    label: "함수 그래프",
    caption: "진폭이 다른 두 곡선을 한 좌표평면에 겹쳐 비교해요.",
    image: {
      src: "/images/landing/viz-sine.webp",
      alt: "y = sin x와 y = 2 sin x를 한 좌표평면에 그리고 최댓값 1과 2를 표시한 그래프",
      width: 1200,
      height: 993,
    },
  },
  {
    id: "figure",
    subject: "수학",
    label: "기하 도형",
    caption: "문제 속 직각·길이 조건을 정확한 도형으로 옮겨요.",
    image: {
      src: "/images/landing/viz-figure.webp",
      alt: "B에서 직각이고 AB는 3, BC는 4인 직각삼각형 ABC",
      width: 1116,
      height: 874,
    },
  },
  {
    id: "flow",
    subject: "통합사회",
    label: "흐름도",
    caption: "원인과 결과가 이어지는 과정을 단계별 흐름도로 정리해요.",
    image: {
      src: "/images/landing/viz-flow.webp",
      alt: "수요 증가, 초과 수요 발생, 가격 상승, 공급량 증가와 수요량 감소, 새로운 균형 가격 순으로 이어지는 흐름도",
      width: 1200,
      height: 950,
    },
  },
];
