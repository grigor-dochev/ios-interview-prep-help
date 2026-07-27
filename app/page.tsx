import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "./components/SiteShell";

export const metadata: Metadata = {
  title: "Help & Privacy",
  description:
    "Official support and privacy information for the Interview Prep iPhone app.",
};

export default function Home() {
  return (
    <SiteShell>
      <main>
        <section className="hero compact-hero" aria-labelledby="home-title">
          <p className="eyebrow">INTERVIEW PREP</p>
          <h1 id="home-title">Help and privacy, without the fine-print fog.</h1>
          <p className="lede">
            Find practical support for the app or review exactly how your study
            and Career data is handled.
          </p>
        </section>

        <section className="choice-grid" aria-label="Information pages">
          <Link className="choice-card" href="/support">
            <span className="choice-icon" aria-hidden="true">
              ?
            </span>
            <span>
              <strong>Support</strong>
              <small>
                Troubleshoot iCloud sync, Question Coach, Career tools,
                purchases, and app content.
              </small>
            </span>
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </Link>

          <Link className="choice-card" href="/privacy">
            <span className="choice-icon" aria-hidden="true">
              ✓
            </span>
            <span>
              <strong>Privacy Policy</strong>
              <small>
                Understand local Career storage, private iCloud sync, and
                on-device AI features.
              </small>
            </span>
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </section>

        <aside className="trust-note">
          <span className="trust-dot" aria-hidden="true" />
          Interview Prep contains no advertising or third-party analytics SDKs.
        </aside>
      </main>
    </SiteShell>
  );
}
