import type { Metadata } from "next";
import { SiteShell } from "../components/SiteShell";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Help with Interview Prep, including iCloud sync, Question Coach, purchases, and answer feedback.",
};

export default function Support() {
  return (
    <SiteShell>
      <main>
        <header className="hero policy-hero">
          <p className="eyebrow">HOW CAN WE HELP?</p>
          <h1>Interview Prep Support</h1>
          <p className="lede">
            Quick fixes for the most common questions, plus a direct path for
            reporting content that needs attention.
          </p>
        </header>

        <section className="support-grid" aria-label="Common support topics">
          <article className="support-card">
            <h2>Question Coach is unavailable</h2>
            <ol className="steps">
              <li>Confirm your iPhone supports Apple Intelligence.</li>
              <li>Enable Apple Intelligence in the Settings app.</li>
              <li>Allow the on-device model to finish downloading.</li>
              <li>Reopen Interview Prep and try the coach again.</li>
            </ol>
          </article>

          <article className="support-card">
            <h2>Progress is not syncing</h2>
            <ol className="steps">
              <li>Use the same Apple Account on both iPhones.</li>
              <li>Check that iCloud is enabled for Interview Prep.</li>
              <li>Connect both devices to the internet.</li>
              <li>Allow a short time for the private database to reconcile.</li>
            </ol>
          </article>

          <article className="support-card">
            <h2>Restore Full Access</h2>
            <p>
              Open <strong>Settings → Full Access → Restore Purchases</strong>.
              Use the Apple Account that made the original one-time purchase.
              Interview Prep does not use a subscription.
            </p>
            <div className="action-row">
              <a
                className="secondary-link"
                href="https://reportaproblem.apple.com/"
                rel="noreferrer"
              >
                Apple purchase support
              </a>
            </div>
          </article>

          <article className="support-card">
            <h2>Reset study progress</h2>
            <p>
              Open <strong>Settings → Progress → Reset All Progress</strong>.
              The confirmation explains exactly what will be deleted from the
              private iCloud database before anything changes.
            </p>
          </article>

          <article className="support-card wide">
            <h2>CV review and Career tools</h2>
            <ol className="steps">
              <li>Open Career and choose Review My CV.</li>
              <li>Import a text-based PDF or paste the CV text directly.</li>
              <li>Add a target role and, optionally, a job description.</li>
              <li>
                Keep Interview Prep open while the on-device review, role match,
                and personalized questions are prepared.
              </li>
            </ol>
            <p>
              Scanned PDFs without selectable text are not supported yet. Career
              tools also require Apple Intelligence to be available on the
              iPhone. Saved CVs and reviews remain local to that iPhone and can
              be deleted from the menu beside each saved review.
            </p>
          </article>

          <article className="support-card wide">
            <h2>Report an answer issue</h2>
            <p>
              Open the affected question, scroll to the bottom, and tap
              <strong> Report an issue with this answer</strong>. Choose the
              closest category, add any useful details, and share the prepared
              report through Mail or another app. The report includes the
              question ID and app version, but not your profile or progress.
            </p>
          </article>

          <article className="support-card wide">
            <h2>Contact support</h2>
            <p>
              Still need help? Email Grigor Dochev at{" "}
              <a href="mailto:gdoch9@gmail.com">gdoch9@gmail.com</a>. Please
              include the app version, your iOS version, and a brief description
              of what happened. Do not include passwords or payment information.
            </p>
            <div className="action-row">
              <a className="primary-link" href="mailto:gdoch9@gmail.com">
                Email Support
              </a>
            </div>
          </article>
        </section>

        <section className="document" aria-labelledby="faq-title">
          <div className="document-section">
            <h2 id="faq-title">Frequently asked questions</h2>
            <div className="faq-list">
              <details>
                <summary>Does Question Coach send my prompts to a server?</summary>
                <p>
                  No. The coach uses Apple&apos;s on-device Foundation Model, and
                  Interview Prep does not save your conversation after the coach
                  session ends.
                </p>
              </details>

              <details>
                <summary>Can I use the app without iCloud?</summary>
                <p>
                  The curriculum and on-device features remain available. iCloud
                  is used to keep your profile and study progress synchronized
                  between devices.
                </p>
              </details>

              <details>
                <summary>Is Full Access a subscription?</summary>
                <p>
                  No. Full Access is a single non-consumable in-app purchase.
                  StoreKit restores it for the Apple Account that bought it.
                </p>
              </details>

              <details>
                <summary>Does my CV sync through iCloud?</summary>
                <p>
                  No. Imported CV text, job descriptions, and generated Career
                  reviews remain locally on the iPhone where they were created.
                  They are not included in the app&apos;s private iCloud study-data
                  sync.
                </p>
              </details>

              <details>
                <summary>Why might an answer change in a future update?</summary>
                <p>
                  Swift and Apple platform APIs evolve. Answers may be revised to
                  improve clarity, correct an issue, or reflect a newer SDK while
                  preserving the intent of the interview question.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
