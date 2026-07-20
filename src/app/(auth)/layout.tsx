import Link from "next/link";
import { Blob } from "@/components/marketing/blob";
import { BlobMark } from "@/components/marketing/blob-logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cloud px-6 py-10 text-sm">
      <Blob shape={3} className="-top-[120px] left-[-160px] h-[420px] w-[420px] bg-brand/[0.08]" />
      <Blob shape={4} className="-bottom-[160px] right-[-140px] h-[400px] w-[400px] bg-teal/10" />
      <Blob shape={2} className="right-[12%] top-[10%] h-[84px] w-[84px] bg-orange/[0.14]" />
      <div className="relative w-[420px] max-w-full">
        <Link
          href="/"
          className="mb-7 flex items-center justify-center gap-2.5"
        >
          <BlobMark size={34} />
          <span className="font-display text-[22px] font-bold text-navy">
            OrderFlow
          </span>
        </Link>
        <div className="rounded-[18px] bg-white p-9 shadow-pop">{children}</div>
        <div className="mt-[18px] text-center text-[12.5px] text-faint">
          Local demo account: demo@orderflow.io · demo1234
        </div>
      </div>
    </div>
  );
}
