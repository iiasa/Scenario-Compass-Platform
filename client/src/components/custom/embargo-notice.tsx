import Link from "next/link";
import { LongCitation } from "@/components/custom/citation";
import { INTERNAL_PATHS } from "@/lib/paths";
import { CONTENT_LINK_CLASS } from "@/lib/utils";

export const EMBARGO_NOTICE_HEADING = "Embargo Notification";

export function EmbargoTermsText({ className }: { className?: string }) {
  return (
    <p className={className}>
      The SCI scenario ensemble is currently under embargo while the associated manuscript is under
      review. The data may be used for scientific research purposes. However, it is not allowed to
      redistribute the scenario data, and users must strictly adhere to the applicable{" "}
      <Link
        href="https://www.nature.com/nature-portfolio/editorial-policies/press-and-embargo-policies"
        target="_blank"
        rel="noopener noreferrer"
        className={CONTENT_LINK_CLASS}
      >
        Nature editorial policies and embargo rules
      </Link>{" "}
      until the manuscript has been formally published.
    </p>
  );
}

export function EmbargoNoticeText({ showLicenseLink = false }: { showLicenseLink?: boolean }) {
  return (
    <>
      <EmbargoTermsText />
      {showLicenseLink && (
        <p>
          See the{" "}
          <Link href={INTERNAL_PATHS.LICENSE} className={CONTENT_LINK_CLASS}>
            license page
          </Link>{" "}
          for the full terms of use.
        </p>
      )}
      <p className="text-black">Please use the following citation when using the data:</p>

      <LongCitation />
    </>
  );
}
