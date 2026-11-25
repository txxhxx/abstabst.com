import Link from "next/link";

export function AnnouncementBar({
  message,
  linkLabel,
  href,
}: {
  message: string;
  linkLabel: string;
  href: string;
}) {
  return (
    <div className="bg-black text-white">
      <div className="page-x flex min-h-[30px] flex-wrap items-center justify-center gap-x-2 gap-y-0.5 py-1.5 text-center text-[13px] leading-[1.4]">
        <span>{message}</span>
        <Link href={href} className="py-1 underline underline-offset-[3px]">
          {linkLabel}
        </Link>
      </div>
    </div>
  );
}
