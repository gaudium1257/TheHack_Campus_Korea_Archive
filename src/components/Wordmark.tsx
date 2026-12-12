"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { scrollToPageTop } from "@/lib/scroll";
import { LOGO_CAMPUS, LOGO_HACK, LOGO_THE, LOGO_VIEWBOX } from "./logoPaths";

/**
 * THE해커톤 CAMPUS 로고 (THE · 해커톤 · CAMPUS 세 줄).
 * THE와 CAMPUS는 분홍(--rose), 해커톤은 글자색(currentColor)이라 밝은 화면에서도 보입니다.
 */
export function CampusLogo({ className, title = "THE해커톤 CAMPUS" }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox={LOGO_VIEWBOX} role="img" aria-label={title}>
      <path fill="var(--rose)" fillRule="evenodd" d={LOGO_THE} />
      <path fill="currentColor" fillRule="evenodd" d={LOGO_HACK} />
      <path fill="var(--rose)" fillRule="evenodd" d={LOGO_CAMPUS} />
    </svg>
  );
}

export function Wordmark() {
  const pathname = usePathname();
  return (
    <Link
      href="/"
      className="wordmark"
      aria-label="THE해커톤 CAMPUS 아카이브 홈"
      onClick={(e) => {
        // 홈에서는 Next의 이동 대신 직접 맨 위(0)까지 올립니다. Next는 본문 시작점까지만 올려 머리글 높이만큼 덜 올라가기 때문
        if (pathname !== "/") return;
        e.preventDefault();
        scrollToPageTop();
      }}
    >
      <CampusLogo className="wordmark__logo" />
      <span className="wordmark__text">
        <span className="wordmark__sub">Korea University</span>
        <span className="wordmark__sub">Archive</span>
      </span>
    </Link>
  );
}
