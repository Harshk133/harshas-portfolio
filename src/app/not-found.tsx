import Link from "next/link";
import { Plug } from "@lucasmarkes/hairline/react";

export default function NotFound() {
  return (
    <main className="container-page grid min-h-[calc(100dvh-var(--nav-height)-8rem)] items-center gap-12 py-16 lg:grid-cols-12 lg:gap-8">
      <div className="flex flex-col gap-6 lg:col-span-5">
        <h1 className="text-display-s text-ink">Page not found</h1>
        <p className="text-lead max-w-[34ch] text-ink-2">
          <span className="measured text-cool">404</span>. The page you&apos;re
          looking for doesn&apos;t exist or may have been moved.
        </p>
        <div>
          <Link href="/" className="btn">
            Go to home
          </Link>
        </div>
      </div>
      <div className="figure-hairline overflow-hidden rounded-[10px] border border-rule bg-paper-2 p-4 lg:col-span-6 lg:col-start-7">
        <Plug
          intensity={0.6}
          label="A plug on the floor that rises toward its socket and falls short"
        />
      </div>
    </main>
  );
}
