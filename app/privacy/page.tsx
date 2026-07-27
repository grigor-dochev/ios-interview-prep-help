import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "../components/SiteShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How the Interview Prep iPhone app stores and processes study data.",
};

const sections = [
  ["summary", "Summary"],
  ["data", "Data handled"],
  ["processing", "How it is used"],
  ["services", "Apple services"],
  ["retention", "Retention & deletion"],
  ["rights", "Your choices"],
  ["changes", "Policy changes"],
  ["contact", "Contact"],
] as const;

export default function PrivacyPolicy() {
  return (
    <SiteShell>
      <main>
        <header className="hero policy-hero">
          <p className="eyebrow">YOUR DATA</p>
          <h1>Privacy Policy</h1>
          <p className="lede">
            Interview Prep is designed so your learning activity stays on your
            devices and in your private iCloud database.
          </p>
          <p className="updated">Effective 26 July 2026</p>
        </header>

        <div className="content-layout">
          <nav className="page-index" aria-label="Privacy policy sections">
            <strong>On this page</strong>
            {sections.map(([id, title]) => (
              <a href={`#${id}`} key={id}>
                {title}
              </a>
            ))}
          </nav>

          <article className="document">
            <section className="callout" id="summary">
              <h2>Privacy at a glance</h2>
              <ul className="plain-list">
                <li>No advertising or third-party analytics SDKs.</li>
                <li>No account with the developer is required.</li>
                <li>Question Coach conversations are processed on device.</li>
                <li>CVs, job descriptions, and Career reviews stay on your iPhone.</li>
                <li>Study data syncs only through your private iCloud database.</li>
              </ul>
            </section>

            <section className="document-section" id="data">
              <h2>Data the app handles</h2>
              <h3>Study profile and progress</h3>
              <p>
                The app stores your target interview level, selected focus
                topics, onboarding status, bookmarks, knowledge ratings, review
                counts, and review dates. These records are used to personalize
                the curriculum and show your learning progress.
              </p>

              <h3>App preferences</h3>
              <p>
                Appearance and Question Coach preferences, together with whether
                the free coach conversation has been used, are stored locally on
                your device.
              </p>

              <h3>Question Coach prompts</h3>
              <p>
                Prompts and generated answers are held only for the active coach
                session. Interview Prep does not save a conversation history or
                send those messages to the developer.
              </p>

              <h3>Career tools</h3>
              <p>
                If you use Career tools, the app handles the CV text you import
                or paste, the target role and company you enter, an optional job
                description, and the generated review and interview questions.
                This content is stored locally on your iPhone and is not added to
                the app&apos;s iCloud database. Interview Prep does not send it to
                the developer.
              </p>

              <h3>Purchases</h3>
              <p>
                Purchases are handled by Apple through StoreKit. Interview Prep
                checks the verified entitlement needed to unlock Full Access; it
                does not receive or store your payment-card details.
              </p>
            </section>

            <section className="document-section" id="processing">
              <h2>How the data is used</h2>
              <p>The app uses this data only to provide its features:</p>
              <ul>
                <li>prioritize topics and question difficulty;</li>
                <li>display bookmarks, knowledge levels, and progress charts;</li>
                <li>configure the private Question Coach;</li>
                <li>
                  review a CV, compare it with a job description, suggest
                  evidence-based improvements, and prepare personalized interview
                  questions;
                </li>
                <li>sync your profile and progress between your Apple devices;</li>
                <li>restore access to a verified in-app purchase; and</li>
                <li>show relevant in-app feature tips.</li>
              </ul>
              <p>
                The developer does not sell this information, use it for
                advertising, or build a cross-app tracking profile.
              </p>
            </section>

            <section className="document-section" id="services">
              <h2>Apple services used by the app</h2>
              <p>
                Interview Prep relies on Apple platform services that may
                process information under Apple&apos;s own terms and privacy
                policies.
              </p>
              <ul>
                <li>
                  <strong>iCloud and CloudKit:</strong> study profile, progress,
                  and TipKit state can sync through your private iCloud account.
                </li>
                <li>
                  <strong>Foundation Models:</strong> Question Coach uses the
                  on-device Apple Intelligence language model. The same on-device
                  model powers CV review, role matching, and personalized Career
                  practice.
                </li>
                <li>
                  <strong>App Store and StoreKit:</strong> Apple processes the
                  Full Access purchase and supplies verified entitlement status.
                </li>
              </ul>
              <p>
                Learn more in Apple&apos;s{" "}
                <a href="https://www.apple.com/legal/privacy/" rel="noreferrer">
                  Privacy Policy
                </a>
                ,{" "}
                <a
                  href="https://www.apple.com/legal/privacy/data/en/appstore/"
                  rel="noreferrer"
                >
                  App Store &amp; Privacy notice
                </a>
                , and{" "}
                <a
                  href="https://www.apple.com/legal/internet-services/icloud/"
                  rel="noreferrer"
                >
                  iCloud terms
                </a>
                .
              </p>
            </section>

            <section className="document-section" id="retention">
              <h2>Retention and deletion</h2>
              <p>
                Local preferences remain until you change them, reset them in
                the app, or delete the app and its local data. Study profile and
                progress remain in the app&apos;s private iCloud database so they
                can sync across your devices.
              </p>
              <p>
                Imported CV text, optional job descriptions, and generated Career
                reviews remain locally on the iPhone until you delete the saved
                review from the Career tab or remove the app and its local data.
                Deleting a Career review does not affect study progress.
              </p>
              <p>
                Use <strong>Settings → Reset All Progress</strong> in Interview
                Prep to remove bookmarks, knowledge ratings, and review history
                from the synced database. You can also manage or delete data used
                by third-party apps from your Apple Account&apos;s iCloud storage
                settings. Deleting the app from one device does not necessarily
                delete records already stored in iCloud.
              </p>
            </section>

            <section className="document-section" id="rights">
              <h2>Your choices</h2>
              <ul>
                <li>You may use the bundled curriculum without creating an account.</li>
                <li>You can choose whether iCloud is enabled for the app.</li>
                <li>You can reset study progress from the app at any time.</li>
                <li>You can disable Apple Intelligence or avoid Question Coach.</li>
                <li>You can delete any locally stored CV review from the Career tab.</li>
                <li>You can choose whether to send an answer-issue report.</li>
              </ul>
              <p>
                Because the developer does not maintain a separate user account
                or server-side user profile, there is no developer-held account
                data to export or delete.
              </p>
            </section>

            <section className="document-section" id="changes">
              <h2>Changes to this policy</h2>
              <p>
                This policy may be updated when the app&apos;s features or data
                practices change. The effective date at the top of this page will
                be revised, and material changes will be reflected before the
                corresponding app update is released.
              </p>
            </section>

            <section className="document-section" id="contact">
              <h2>Questions or privacy requests</h2>
              <p>
                Interview Prep is developed and operated by Grigor Dochev. For
                questions about this policy, privacy requests, or the app&apos;s
                data handling, email{" "}
                <a href="mailto:gdoch9@gmail.com">gdoch9@gmail.com</a>. For
                troubleshooting and common questions, visit the{" "}
                <Link href="/support">support page</Link>.
              </p>
            </section>
          </article>
        </div>
      </main>
    </SiteShell>
  );
}
