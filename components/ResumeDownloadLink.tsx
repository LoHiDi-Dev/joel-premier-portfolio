"use client";

import type { ComponentProps, ReactNode } from "react";
import { RESUME_DOWNLOAD_NAME, RESUME_PDF_URL } from "@/lib/professional";
import { trackRecruitmentEvent } from "@/lib/analytics/client";

type ResumeDownloadLinkProps = Omit<ComponentProps<"a">, "href" | "download"> & {
  children: ReactNode;
  placement: string;
};

export function ResumeDownloadLink({
  children,
  placement,
  onClick,
  ...props
}: ResumeDownloadLinkProps) {
  return (
    <a
      href={RESUME_PDF_URL}
      download={RESUME_DOWNLOAD_NAME}
      onClick={(event) => {
        trackRecruitmentEvent(
          "resume_download_click",
          { placement, pageId: typeof window !== "undefined" ? window.location.pathname : undefined },
          { onceKey: `resume_download_click:${placement}` },
        );
        onClick?.(event);
      }}
      {...props}
    >
      {children}
    </a>
  );
}
