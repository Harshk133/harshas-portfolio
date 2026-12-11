import { DATA } from "@/data/resume";

const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const say = (n: number) => WORDS[n] ?? String(n);

/* A trail: one row per event on a hairline spine. The date is a record
   (cool), the prize is the person's (amber). */
export default function HackathonsSection() {
  const events = DATA.hackathons;
  const years = events
    .map((event) => Number(event.dates.match(/\d{4}/)?.[0]))
    .filter((year) => !Number.isNaN(year));
  const firstYear = Math.min(...years);
  const wins = events.filter((event) => "win" in event && event.win).length;

  return (
    <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-8">
      <div className="flex flex-col gap-4 lg:col-span-4">
        <h2 className="text-section text-ink">Hackathons</h2>
        <p className="text-lead text-ink-2">
          {say(events.length)} competitions since {firstYear}
          {wins > 0 && `, ${say(wins).toLowerCase()} first prize`}
        </p>
      </div>

      <ol className="relative lg:col-span-8">
        {events.map((event) => (
          <li
            key={event.title + event.dates}
            className="relative grid gap-x-8 gap-y-2 border-l border-rule-2 py-6 pl-6 first:pt-0 last:pb-0 sm:grid-cols-[9rem_minmax(0,1fr)] sm:pl-8"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[4.5px] top-8 size-2 rounded-full border border-rule-2 bg-paper in-[li:first-child]:top-2"
            />
            <time className="measured pt-0.5 text-sm text-cool">
              {event.dates}
            </time>
            <div className="flex min-w-0 flex-col gap-2">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-lg font-medium leading-snug text-ink">
                  {event.title}
                </h3>
                {"win" in event && event.win && (
                  <span className="chip h-6 border-transparent bg-signal-soft text-signal-text">
                    {event.win}
                  </span>
                )}
              </div>
              <p className="text-sm text-dim">{event.location}</p>
              <p className="max-w-[60ch] leading-relaxed text-ink-2">
                {event.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
