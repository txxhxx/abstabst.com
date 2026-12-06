import type { Locale } from "@/lib/i18n";

/** Shared by server and client code: no Node or database imports here. */

export const STAGE_IDS = [
  "consult",
  "quote",
  "contract",
  "design",
  "develop",
  "qa",
  "deploy",
  "marketing",
  "maintain",
] as const;
export type StageId = (typeof STAGE_IDS)[number];
export type StageStatus = "done" | "active" | "upcoming";
export type FileKind = "pdf" | "figma" | "doc" | "sheet" | "link";
export type ActivityKind = "update" | "file" | "approval" | "meeting";
export type PaymentStatus = "paid" | "due" | "scheduled";

export const STAGE_STATUSES: StageStatus[] = ["done", "active", "upcoming"];
export const FILE_KINDS: FileKind[] = ["pdf", "figma", "doc", "sheet", "link"];
export const ACTIVITY_KINDS: ActivityKind[] = ["update", "file", "approval", "meeting"];
export const PAYMENT_STATUSES: PaymentStatus[] = ["paid", "due", "scheduled"];

export const isStageId = (v: unknown): v is StageId =>
  typeof v === "string" && (STAGE_IDS as readonly string[]).includes(v);

/** Share of the whole project each stage stands for. Sums to 100. */
export const STAGE_WEIGHT: Record<StageId, number> = {
  consult: 3,
  quote: 3,
  contract: 2,
  design: 20,
  develop: 40,
  qa: 10,
  deploy: 5,
  marketing: 7,
  maintain: 10,
};

export function overallProgress(stages: { stage: StageId; progress: number }[]): number {
  return Math.round(stages.reduce((sum, s) => sum + STAGE_WEIGHT[s.stage] * s.progress, 0) / 100);
}

/** Starting checklist and summary for each stage of a new project. Staff edit them freely. */
export const STAGE_TEMPLATES: Record<Locale, Record<StageId, { summary: string; checklist: string[] }>> = {
  kr: {
    consult: {
      summary: "프로젝트의 목표와 사용자, 첫 출시에 꼭 필요한 기능을 함께 정리합니다.",
      checklist: ["킥오프 미팅", "요구사항 브리프 작성", "범위 확정"],
    },
    quote: {
      summary: "확정된 범위를 기능 단위로 나누어 일정과 비용을 산정합니다.",
      checklist: ["기능별 공수 산정", "견적서 발행", "견적 승인"],
    },
    contract: {
      summary: "일정, 대금 지급 조건, 하자보수 범위를 담아 계약을 체결합니다.",
      checklist: ["계약서 서명", "계약금 입금 확인"],
    },
    design: {
      summary: "사용자 플로우와 와이어프레임, 비주얼 시스템을 설계하고 리뷰를 거쳐 확정합니다.",
      checklist: ["사용자 플로우", "와이어프레임", "비주얼 시스템", "최종 디자인 승인"],
    },
    develop: {
      summary: "짧은 스프린트로 개발하며, 스테이징 빌드로 진행 상황을 공유합니다.",
      checklist: ["개발 환경 구성", "핵심 기능 개발", "관리자 기능 개발", "스테이징 배포"],
    },
    qa: {
      summary: "기기별 테스트와 고객 인수 테스트로 출시 전 문제를 바로잡습니다.",
      checklist: ["테스트 계획", "디바이스 테스트", "고객 인수 테스트"],
    },
    deploy: {
      summary: "운영 서버를 구성하고 스토어 심사와 출시일 체크리스트를 진행합니다.",
      checklist: ["운영 서버 구성", "스토어 심사 제출", "정식 출시"],
    },
    marketing: {
      summary: "스토어 등록 정보와 분석 도구를 준비하고, 첫 달 지표를 함께 리뷰합니다.",
      checklist: ["스토어 등록 정보", "분석 도구 설정", "첫 달 지표 리뷰"],
    },
    maintain: {
      summary: "출시 후 무상 하자보수 기간을 거쳐, 선택형 월 유지보수로 이어집니다.",
      checklist: ["하자보수 기간", "월 유지보수 플랜 결정"],
    },
  },
  en: {
    consult: {
      summary: "We map the goals, the people using it and what the first release must do.",
      checklist: ["Kick-off call", "Requirements brief", "Scope sign-off"],
    },
    quote: {
      summary: "The agreed scope, split by feature, with a schedule and a price.",
      checklist: ["Feature estimate", "Quote issued", "Quote accepted"],
    },
    contract: {
      summary: "A contract with the schedule, payment milestones and the warranty period.",
      checklist: ["Contract signed", "Deposit received"],
    },
    design: {
      summary: "Flows, wireframes and the visual system, settled in review rounds.",
      checklist: ["User flows", "Wireframes", "Visual system", "Final design approval"],
    },
    develop: {
      summary: "Built in short sprints, with staging builds to follow along.",
      checklist: ["Environment set-up", "Core features", "Admin features", "Staging release"],
    },
    qa: {
      summary: "Device testing and client acceptance, so problems are fixed before launch.",
      checklist: ["Test plan", "Device testing", "Client acceptance"],
    },
    deploy: {
      summary: "Production servers, store review and the launch-day checklist.",
      checklist: ["Production servers", "Store submission", "Launch"],
    },
    marketing: {
      summary: "Store listing, analytics set-up and a review of the first month's numbers.",
      checklist: ["Store listing", "Analytics set-up", "Month-one review"],
    },
    maintain: {
      summary: "Free defect fixes after launch, then an optional monthly maintenance plan.",
      checklist: ["Warranty period", "Monthly plan decision"],
    },
  },
};

export const DEFAULT_PAYMENTS: Record<Locale, { label: string; share: number }[]> = {
  kr: [
    { label: "계약금", share: 30 },
    { label: "중도금", share: 40 },
    { label: "잔금", share: 30 },
  ],
  en: [
    { label: "Deposit", share: 30 },
    { label: "Interim", share: 40 },
    { label: "Balance", share: 30 },
  ],
};

export const DEFAULT_MAINTENANCE: Record<Locale, { plan: string; scope: string[] }> = {
  kr: {
    plan: "하자보수 종료 전 월 유지보수 플랜 선택",
    scope: ["하자 접수 후 2영업일 내 대응", "OS · 라이브러리 업데이트", "월간 가동률 · 오류 리포트"],
  },
  en: {
    plan: "Monthly plan, chosen before the warranty ends",
    scope: ["Defect fixes within 2 working days", "OS and library updates", "Monthly uptime and crash report"],
  },
};
