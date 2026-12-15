import { AgentApplicationForm } from "@/components/forms/agent-application-form";
import { PublicShell } from "@/components/layout/public-shell";
import { Eyebrow, Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Life Insurance Agent Careers | Apply to Rare Legacy Life Group",
  description:
    "Licensed or getting licensed? Apply to join Rare Legacy Life Group and get license review, carrier and state setup, and a modern lead CRM.",
  path: "/apply-as-agent",
});

export default function ApplyAsAgentPage() {
  return (
    <PublicShell>
      <main className="bg-canvas">
        <Section className="light-hero-bg text-ink">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <Eyebrow>Apply as agent</Eyebrow>
              <h1 className="font-premium mt-4 text-4xl font-semibold leading-tight text-ink sm:text-6xl">
                Submit your Rare Legacy Life agent application.
              </h1>
              <p className="mt-5 text-base leading-8 text-ink-soft">
                Complete the application form so the team can review your license status,
                state availability, experience, and fit for the Rare Legacy Life platform.
              </p>
              <div className="mt-8 grid gap-3 text-sm text-ink-soft sm:grid-cols-2">
                {["Licensed agent review", "CRM access approval", "Carrier and state setup", "Lead workflow readiness"].map((item) => (
                  <div key={item} className="surface-card rounded-xl px-4 py-3">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-4 rounded-card border border-line bg-canvas p-4 text-ink">
                <p className="text-sm font-semibold text-brand">Agent Application Form</p>
                <p className="mt-1 text-xs leading-5 text-ink-soft">
                  This form is for agents applying to join or access the Rare Legacy Life platform.
                </p>
              </div>
              <AgentApplicationForm />
            </div>
          </div>
        </Section>
      </main>
    </PublicShell>
  );
}
