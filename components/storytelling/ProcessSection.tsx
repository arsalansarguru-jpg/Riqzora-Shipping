import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DepthStage } from "@/components/motion/DepthStage";

const MILESTONE_STAGES = [
  {
    step: "01",
    title: "Requirement Evaluation",
    description:
      "We review your cargo specifications, origin, destination, Incoterms, and target schedule to define the coordination scope.",
  },
  {
    step: "02",
    title: "Vetted Partner Matching",
    description:
      "Riqzora aligns suitable external ocean carriers, air freight forwarders, customs brokers, or warehousing partners for your shipment.",
  },
  {
    step: "03",
    title: "Coordinated Execution",
    description:
      "The selected logistics partner executes cargo handling, vessel or airlift movement, and regulatory clearance under agreed terms.",
  },
  {
    step: "04",
    title: "Proactive Delivery Updates",
    description:
      "Riqzora maintains clear single-point communication and shares milestone updates through to final destination handoff.",
  },
] as const;

export function ProcessSection() {
  return (
    <DepthStage
      id="how-riqzora-works"
      imageSrc="/images/ocean-horizon.jpg"
      imageAlt="Twilight ocean horizon backdrop"
      imageOpacity={0.18}
      className="py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 40 / 60 Asymmetric Split Screen */}
        <div className="grid gap-12 lg:grid-cols-10 lg:items-start">
          {/* Left Pane (40%): Bold Stacked Display Heading + Enquiry-Based CTA */}
          <div className="depth-front-panel glass-surface-base rounded-3xl p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_28px_70px_rgba(2,8,16,0.65)] sm:p-9 lg:sticky lg:top-8 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C7A66B]">
              Partner-Coordinated Execution
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold leading-[1.1] tracking-tight text-[#F4F5F6] sm:text-4xl lg:text-5xl">
              CLARITY
              <br />
              AT EVERY
              <br />
              <span className="text-[#C7A66B]">MILESTONE</span>
            </h2>
            <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-[#8793A0]">
              Riqzora Shipping coordinates cargo movements through established
              external shipping and logistics partners, giving your team a
              single, accountable point of contact from intake to delivery
              without claiming owned fleets or proprietary tracking platforms.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C7A66B] px-6 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-[#091827] transition-colors hover:bg-[#d9be8d]"
              >
                Request Shipment Update
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Pane (60%): Vertical Architectural Milestone Panels */}
          <div className="depth-front-panel space-y-4 lg:col-span-6">
            {MILESTONE_STAGES.map((stage) => (
              <article
                key={stage.step}
                className="glass-surface-elevated rounded-3xl p-7 transition-transform duration-200 sm:p-8"
              >
                <div className="flex items-start gap-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C7A66B]/40 bg-[#091827]/75 font-heading text-xs font-semibold tracking-wider text-[#C7A66B]">
                    {stage.step}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-[#F4F5F6]">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-[#8793A0]">
                      {stage.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </DepthStage>
  );
}
