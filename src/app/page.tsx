import { getRepoStars } from "@/utils/github";

export const revalidate = 3600; // Cache and revalidate stars every hour

export default async function HomePage() {
  const [starQueries, starHackintosh, starTui] = await Promise.all([
    getRepoStars("akarsh1995", "leetcode-graphql-queries"),
    getRepoStars("akarsh1995", "ASUS-TUF-Gaming-B460-Plus-i5-10400-Opencore-Hackintosh-Build"),
    getRepoStars("akarsh1995", "leetcode-tui"),
  ]);

  return (
    <div className="space-y-12 text-[15px] leading-relaxed text-[#374151]">
      {/* Me Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">Me</h2>
        <p>
          Hi, I&apos;m Akarsh. Together with my wife, we live in Bengaluru, India.
        </p>
        <p>
          I love to program, read about science and tech and spend money on things that improve quality of life.
        </p>
        <p>
          I also build keyboards by designing PCBs, sourcing components and getting stuff 3-d printed. Hope you&apos;d love to have{" "}
          <a
            href="https://github.com/akarsh1995/zmk-config-corne-xiao-ble"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="text-[#2563eb] hover:text-[#1d4ed8] underline underline-offset-2"
          >
            this
          </a>{" "}
          on your desk.
        </p>
        <p>
          I enjoy passing on the experience I gained particularly to interns or the folks who are going through initial stage of their career.
        </p>
        <p>
          I work remotely for{" "}
          <a
            href="https://app.defx.com/"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="text-[#2563eb] hover:text-[#1d4ed8] underline underline-offset-2"
          >
            DEFX, Singapore
          </a>
          , in a team of eight engineers distributed across the globe.
        </p>
      </section>

      {/* Projects Section */}
      <section className="space-y-5">
        <h2 className="text-xl font-semibold tracking-tight text-[#111827]">Projects</h2>
        <ul className="space-y-4 list-disc pl-5">
          <li className="space-y-1">
            <div>
              <a
                href="https://github.com/akarsh1995/leetcode-tui"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-[#2563eb] hover:text-[#1d4ed8] underline underline-offset-2 font-medium"
              >
                LeetCode Terminal User Interface (Rust)
              </a>{" "}
              <span className="text-xs text-neutral-500 font-mono">
                (⭐️ {starTui ?? 15})
              </span>
            </div>
            <p className="text-[#4b5563] text-sm pl-1">
              I&apos;m fond of minimalist terminal applications that have a low memory footprint and are fast. Couldn&apos;t find any application that would let me solve LeetCode problems in terminal, so I built one.
            </p>
          </li>

          <li className="space-y-1">
            <div>
              <a
                href="https://github.com/akarsh1995/leetcode-graphql-queries"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-[#2563eb] hover:text-[#1d4ed8] underline underline-offset-2 font-medium"
              >
                LeetCode GraphQL API Collection
              </a>{" "}
              <span className="text-xs text-neutral-500 font-mono">
                (⭐️ {starQueries ?? 28})
              </span>
            </div>
            <p className="text-[#4b5563] text-sm pl-1">
              Opensourced the GraphQL queries I use in my LeetCode TUI. This is a collection of queries that can be used to fetch problems, contests, submissions, and more from LeetCode&apos;s GraphQL API.
            </p>
          </li>

          <li className="space-y-1">
            <div>
              <a
                href="https://github.com/akarsh1995/ASUS-TUF-Gaming-B460-Plus-i5-10400-Opencore-Hackintosh-Build"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-[#2563eb] hover:text-[#1d4ed8] underline underline-offset-2 font-medium"
              >
                Hackintosh
              </a>{" "}
              <span className="text-xs text-neutral-500 font-mono">
                (⭐️ {starHackintosh ?? 12})
              </span>
            </div>
            <p className="text-[#4b5563] text-sm pl-1">
              Lost my MacBook Pro to the screen flickering issue. Built a Hackintosh with an ASUS TUF Gaming B460 Plus motherboard and an Intel i5-10400 CPU. This is a guide to help you build your own Hackintosh with the same hardware.
            </p>
          </li>
        </ul>
      </section>

      <hr className="border-t border-neutral-200 my-8" />

      {/* Quality of Life Utilities */}
      <section className="space-y-4">
        <h3 className="text-lg font-semibold tracking-tight text-[#111827]">
          Quality of Life Utilities
        </h3>
        <p className="italic text-[#4b5563] text-sm">
          I have a few more command line utility functions that came out right after loosing my files that I had not backed up. I vibecoded them up and put them on GitHub. I don&apos;t trust the cloud storage so use my own encryption utilities.
        </p>

        <ul className="space-y-4 list-disc pl-5">
          <li className="space-y-1">
            <div>
              <a
                href="https://github.com/akarsh1995/fish-pwstore"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-[#2563eb] hover:text-[#1d4ed8] underline underline-offset-2 font-medium"
              >
                fish-pwstore
              </a>
            </div>
            <p className="text-[#4b5563] text-sm pl-1">
              Tried using{" "}
              <a
                href="https://www.passwordstore.org/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-[#2563eb] hover:text-[#1d4ed8] underline underline-offset-2"
              >
                pass
              </a>{" "}
              to store my passwords but it was too complex for my needs. So built one that does not leave filesystem footprint.
            </p>
          </li>

          <li className="space-y-1">
            <div>
              <a
                href="https://github.com/akarsh1995/fish-secretstore"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-[#2563eb] hover:text-[#1d4ed8] underline underline-offset-2 font-medium"
              >
                fish-secretstore
              </a>
            </div>
            <p className="text-[#4b5563] text-sm pl-1">
              A few environment variables that you cannot commit to your repository unencrypted, like API keys, database passwords, etc. This utility helps you encrypt secrets in a simple way and loads them in runtime.
            </p>
          </li>

          <li className="space-y-1">
            <div>
              <a
                href="https://github.com/akarsh1995/fish-filecrypt"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-[#2563eb] hover:text-[#1d4ed8] underline underline-offset-2 font-medium"
              >
                fish-filecrypt
              </a>
            </div>
            <p className="text-[#4b5563] text-sm pl-1">
              A simple utility that gives you ability to backup your secret files to version control and restore them when needed to the same path.
            </p>
          </li>
        </ul>
      </section>
    </div>
  );
}
