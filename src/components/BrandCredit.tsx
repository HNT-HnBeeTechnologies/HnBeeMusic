"use client";

interface BrandCreditProps {
  className?: string;
}

export function BrandCredit({ className = "" }: BrandCreditProps) {
  return (
    <div
      className={`space-y-0.5 text-[10px] leading-relaxed text-[#A8B2C1]/80 ${className}`}
    >
      <p className="font-display font-semibold text-[#F4F6FA]/90">
        Powered by{" "}
        <a
          href="https://hnt-ecosystem-hub.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#00E5FF] underline-offset-2 hover:underline"
        >
          HNT
        </a>{" "}
        <span className="text-[#A8B2C1]/60">&amp;</span>{" "}
        <span className="text-[#8B5CF6]">HNM</span>
      </p>
      <p className="text-[9.5px] text-[#A8B2C1]/70">
        <a
          href="https://hng-hypernextgenerationgroup.vercel.app/#overview"
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-2 transition-colors hover:text-[#F4F6FA] hover:underline"
        >
          HNG &mdash; Hyper Next Generation Group
        </a>
      </p>
      <p className="text-[9.5px]">
        <a
          href="https://hnt-ecosystem-hub.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#A8B2C1]/80 underline-offset-2 transition-colors hover:text-[#00E5FF] hover:underline"
        >
          HNT Ecosystem
        </a>{" "}
        <span className="mx-0.5 text-[#A8B2C1]/40">&bull;</span>{" "}
        <a
          href="https://hng-hypernextgenerationgroup.vercel.app/#overview"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#A8B2C1]/80 underline-offset-2 transition-colors hover:text-[#F4F6FA] hover:underline"
        >
          HNG
        </a>{" "}
        <span className="mx-0.5 text-[#A8B2C1]/40">&bull;</span>{" "}
        <a
          href="https://hng-donate.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#8B5CF6] underline-offset-2 transition-colors hover:text-[#00E5FF] hover:underline"
        >
          Donate
        </a>{" "}
        <span className="mx-0.5 text-[#A8B2C1]/40">&bull;</span>{" "}
        <a
          href="https://github.com/HnguynbeeIT"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#A8B2C1]/80 underline-offset-2 transition-colors hover:text-[#F4F6FA] hover:underline"
        >
          HnguynbeeIT
        </a>
      </p>
    </div>
  );
}
