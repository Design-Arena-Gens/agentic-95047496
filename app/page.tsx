import Moon from "@/components/Moon";
import SantaSleighs from "@/components/SantaSleighs";
import SnowfallCanvas from "@/components/SnowfallCanvas";
import SparklingStars from "@/components/SparklingStars";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#020617] via-[#0b1120] to-[#0f172a] text-white">
      <SparklingStars />
      <Moon />
      <SantaSleighs />
      <SnowfallCanvas />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#020617] via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#0f172a] via-[#0b1120]/70 to-transparent" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 pb-12 pt-14 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-sky-200/70">
              Polar Express Society
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-sky-100 sm:text-4xl">
              Santa&apos;s Moonlit Sleepover
            </h1>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-sky-500/40 bg-sky-950/60 px-5 py-2 text-xs uppercase tracking-[0.35em] text-sky-200/70 shadow-[0_0_25px_rgba(56,189,248,0.25)] backdrop-blur">
            Limited Seats · Dec 20-23
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-24 px-6 pb-24">
          <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-8">
              <div className="rounded-3xl bg-white/5 p-8 shadow-[0_30px_60px_rgba(14,116,144,0.25)] backdrop-blur">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-200/80">
                  For Adventurous Elves Ages 7–11
                </p>
                <h2 className="mt-5 text-4xl font-bold leading-tight text-sky-50 sm:text-5xl">
                  A last-minute dash to the North Pole with Santa as your
                  bedtime storyteller.
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-slate-200/80 sm:text-xl">
                  Board the midnight sleigh to Santa&apos;s own sparkling
                  quarters for three unforgettable nights of cocoa, carols, and
                  secret toy-lab adventures designed especially for curious,
                  big-hearted kids from coast to coast.
                </p>
              </div>

              <div className="grid gap-6 text-slate-200/90 sm:grid-cols-3">
                {[
                  {
                    title: "Moonlit Sleigh Glides",
                    detail: "Zip across aurora skies with Santa and friends before cozy fireside tuck-ins.",
                  },
                  {
                    title: "Toymaker Missions",
                    detail: "Solve frosty clues, craft keepsakes, and unlock the secret candy vault.",
                  },
                  {
                    title: "Storybook Suites",
                    detail: "Luxury bunk nooks, hot cocoa taps, and personalized snowflake nightlights.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-[0_20px_40px_rgba(14,116,144,0.2)] backdrop-blur"
                  >
                    <h3 className="text-lg font-semibold text-sky-100">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-200/80">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mb-16 lg:mb-0">
              <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-sky-500/20 via-cyan-400/10 to-indigo-500/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2.5rem] border border-sky-200/10 bg-sky-950/70 p-8 shadow-[0_35px_70px_rgba(30,64,175,0.35)] backdrop-blur">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">
                  Midnight Magic Agenda
                </p>
                <ul className="mt-6 space-y-5 text-sm text-sky-100/90">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" />
                    <span>
                      <strong className="font-semibold text-cyan-200">
                        Day 1
                      </strong>
                      : Polar welcome party, moonbow ice skating, Santa&apos;s
                      legendary bedtime story.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-sky-300" />
                    <span>
                      <strong className="font-semibold text-cyan-200">
                        Day 2
                      </strong>
                      : Reindeer flight school, cookie chemistry, secret
                      workshop badge ceremony.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-indigo-300" />
                    <span>
                      <strong className="font-semibold text-cyan-200">
                        Day 3
                      </strong>
                      : Aurora treasure hunt, royal cocoa tasting, farewell
                      sparkle ball.
                    </span>
                  </li>
                </ul>
                <div className="mt-8 rounded-2xl border border-white/10 bg-white/10 p-6 shadow-inner">
                  <p className="text-sm font-semibold text-sky-100">
                    Parents Lounge Perks
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200/80">
                    Fireside suite access, stargazer terrace, and concierge
                    updates after every magical mission.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-10 md:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-10 shadow-[0_30px_60px_rgba(79,70,229,0.25)] backdrop-blur">
              <h3 className="text-2xl font-semibold text-sky-100">
                Let curiosity lead the sleigh.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-200/85">
                Each child is paired with a North Pole buddy for small-group
                quests that blend creativity, science, and kindness. Expect
                snowflake STEM labs, kindness missions around Santa&apos;s
                village, and couture elf uniform fittings with glittering name
                badges.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {[
                  {
                    label: "VIP Sleigh Suites",
                    value: "8 children",
                    detail: "per enchanted wing, supervised 24/7",
                  },
                  {
                    label: "Parent Retreat",
                    value: "Skyline Igloo",
                    detail: "heated domes, private tasting menu",
                  },
                  {
                    label: "Keepsakes",
                    value: "Handcrafted",
                    detail: "personalized toy workshop creations",
                  },
                  {
                    label: "Travel Concierge",
                    value: "Door-to-Pole",
                    detail: "white-glove, charter-ready departures",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-[#111a2c]/70 p-4"
                  >
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-200/60">
                      {item.label}
                    </p>
                    <p className="mt-3 text-xl font-semibold text-sky-100">
                      {item.value}
                    </p>
                    <p className="mt-2 text-sm text-slate-200/70">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="rounded-[2.5rem] border border-white/10 bg-[#0c1426]/80 p-10 shadow-[0_25px_50px_rgba(14,165,233,0.25)] backdrop-blur">
                <h3 className="text-2xl font-semibold text-sky-100">
                  Kid-Tested Wonder, Parent-Approved Ease
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-200/80">
                  From gourmet snowman pancakes to bedtime mindfulness with Mrs.
                  Claus, every detail is designed for discerning families who
                  love last-minute adventures without losing luxury.
                </p>
                <div className="mt-6 space-y-4 text-sm text-slate-200/80">
                  <p>✔️ Pediatric wellness team on-site</p>
                  <p>✔️ Secure daily updates to your phone</p>
                  <p>✔️ Allergy-aware menus crafted by elf chefs</p>
                </div>
              </div>
              <div className="rounded-[2.5rem] border border-white/10 bg-white/5 p-10 shadow-[0_25px_60px_rgba(59,130,246,0.25)] backdrop-blur">
                <h3 className="text-lg font-semibold uppercase tracking-[0.35em] text-cyan-200/80">
                  Ready to dash through the snow?
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-200/80">
                  One of our North Pole concierges will reach out within the
                  hour to customize flights, select suite themes, and prep your
                  child&apos;s welcome letter from Santa.
                </p>
                <a
                  href="https://polar-express.example.com/reserve"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-300 px-8 py-4 text-base font-semibold text-slate-950 shadow-[0_25px_45px_rgba(56,189,248,0.35)] transition-transform hover:scale-[1.02]"
                >
                  Reserve the Last Seats
                </a>
                <p className="mt-4 text-xs text-slate-200/70">
                  Complimentary Santa hotline call included with every booking.
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
