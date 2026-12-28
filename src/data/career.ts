import type { Activity, Award } from "./types";

export const activities: Activity[] = [
  {
    name: "The Hackerton",
    period: "현재 활동 중",
    org: "서울대학교·연세대학교·고려대학교·KAIST 연합 창업·바이브코딩 학회",
    role: "고려대학교 지부 부회장 겸 교육 담당 운영진",
    note: "바이브코딩 강의 (에이전트 환경 세팅, Git·GitHub 협업, MCP, 배포)",
    logo: { kind: "image", src: "/assets/logo-hackerton.webp", width: 320, height: 199, alt: "The Hackerton 로고", variant: "dark" },
  },
  {
    name: "지느러미",
    period: "2026/3 ~ 2026/10",
    org: "고려대학교 창업동아리",
    role: "SW·AI 개발자",
    logo: { kind: "image", src: "/assets/logo-jinuremi.webp", width: 200, height: 200, alt: "지느러미 로고", variant: "fill" },
  },
  {
    name: "코드베이커리",
    period: "고교 재학 중",
    org: "한국디지털미디어고등학교 코딩 교육봉사 동아리",
    role: "부원",
    logo: { kind: "image", src: "/assets/logo-codebakery.webp", width: 240, height: 240, alt: "코드베이커리 로고", variant: "fill" },
  },
];

export const awards: Award[] = [
  {
    title: "THE해커톤 : CAMPUS × Groble 연합 해커톤",
    subtitle: "대학사주",
    subtitleStyle: "track",
    results: [{ year: "2026", prize: "1위" }],
    logo: { kind: "image", src: "/assets/logo-hackerton.webp", width: 320, height: 199, alt: "The Hackerton 로고", variant: "dark" },
  },
  {
    title: "한국정보올림피아드 본선",
    subtitle: "Korea Olympiad in Informatics",
    subtitleStyle: "english",
    results: [
      { year: "2022", prize: "동상" },
      { year: "2023", prize: "장려상" },
    ],
    logo: { kind: "image", src: "/assets/logo-koi.webp", width: 240, height: 240, alt: "한국정보올림피아드 로고", variant: "round" },
  },
  {
    title: "NYPC",
    subtitle: "Nexon Youth Programming Challenge",
    subtitleStyle: "english",
    results: [{ year: "2022 · 2023 · 2024", prize: "특별상" }],
    logo: { kind: "image", src: "/assets/logo-nypc.webp", width: 214, height: 62, alt: "NYPC 로고", variant: "wide" },
  },
  {
    title: "대한민국학생창업주간",
    subtitle: "리버스 BMC 트랙",
    subtitleStyle: "track",
    honor: "한국연구재단 이사장상",
    results: [{ year: "2026", prize: "최우수상" }],
    logo: { kind: "image", src: "/assets/logo-startup-week.webp", width: 240, height: 240, alt: "대한민국학생창업주간 로고" },
  },
  {
    title: "CPS Festival",
    subtitle: "Creative Problem Solving Festival",
    subtitleStyle: "english",
    honor: "대구광역시장상",
    results: [{ year: "2024", prize: "금상" }],
    logo: { kind: "image", src: "/assets/logo-cps.webp", width: 208, height: 232, alt: "CPS Festival 로고" },
  },
  {
    title: "goorm Highschool Algorithm Challenge",
    honor: "교육부·한국과학창의재단 주최",
    results: [{ year: "2023", prize: "대상" }],
    logo: { kind: "image", src: "/assets/logo-goorm.webp", width: 421, height: 108, alt: "goorm 로고", variant: "wide" },
  },
];
