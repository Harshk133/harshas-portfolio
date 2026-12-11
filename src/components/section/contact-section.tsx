import Link from "next/link";
import { DATA } from "@/data/resume";

/* The close: the address set large, because writing to it is the one
   thing this page asks for. */
export default function ContactSection() {
  return (
    <div className="container-page flex flex-col gap-8">
      <div className="flex flex-col gap-6">
        <h2 className="text-section text-ink">Get in touch</h2>
        <a
          href={DATA.contact.social.email.url}
          className="text-display-s w-fit max-w-full font-medium tracking-[-0.03em] text-ink underline decoration-rule-2 decoration-1 underline-offset-[0.18em] transition-colors duration-(--dur-micro) hover:text-signal-text hover:decoration-current"
        >
          {DATA.contact.email.split("@")[0]}@
          <wbr />
          {DATA.contact.email.split("@")[1]}
        </a>
      </div>
      <p className="text-lead text-ink-2 max-w-[44ch]">
        For a short question, a direct message{" "}
        <Link
          href={DATA.contact.social.X.url}
          target="_blank"
          rel="noopener noreferrer"
          className="link text-ink"
        >
          on X
        </Link>{" "}
        works too. I reply when I can.
      </p>
    </div>
  );
}
