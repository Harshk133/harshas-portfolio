import { DATA } from "@/data/resume";

/* Colophon: who and where on one side, every profile on the other. */
export default function SiteFooter() {
  const socials = Object.values(DATA.contact.social).filter(
    (social) => social.navbar
  );

  return (
    <footer className="border-t border-rule">
      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-dim">
          {DATA.name},{" "}
          <a
            href={DATA.locationLink}
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            {DATA.location}
          </a>
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {socials.map((social) => {
            const isExternal = social.url.startsWith("http");
            return (
              <li key={social.name}>
                <a
                  href={social.url}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="link text-ink-2"
                >
                  {social.name === "Send Email" ? "Email" : social.name}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
