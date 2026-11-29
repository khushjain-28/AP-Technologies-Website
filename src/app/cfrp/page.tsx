import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Settings, ArrowRight, ShieldAlert, Layers } from "lucide-react";
import { cfrpConfig } from "@/config/cfrp";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { RevealAnimation } from "@/components/ui/RevealAnimation";

export const metadata: Metadata = {
  title: "CFRP Reinforcement & Structural Strengthening - AP Technologies",
  description: cfrpConfig.description,
};

export default function CFRPPage() {
  return (
    <div className="flex flex-col w-full bg-brand-graphite">
      {/* HEADER WITH REAL CFRP BEAM & SLAB STRENGTHENING SITE PHOTO */}
      <section className="relative pt-40 pb-24 lg:pt-52 lg:pb-32 overflow-hidden border-b border-brand-border">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/ap/cfrp-mumbai-beam.jpg"
            alt="Real CFRP beam and slab external strengthening site application"
            fill
            priority
            className="object-cover object-center opacity-100 brightness-90 dark:brightness-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F8F9FA] via-[#F8F9FA]/75 to-[#F8F9FA]/35 dark:hidden" />
          <div className="hidden dark:block absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/70 to-[#08090B]/30" />
        </div>
        <div className="absolute inset-0 bg-grid opacity-25 z-10 pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-8 bg-brand-amber" />
              <span className="text-xs font-bold font-mono uppercase tracking-widest text-brand-amber">
                {"Main Division II // Structural Strengthening & CFRP Systems"}
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-brand-offwhite mb-6 leading-[0.9]">
              {cfrpConfig.title}
            </h1>
            <p className="text-2xl lg:text-3xl text-brand-amber font-semibold tracking-tight mb-6">
              {cfrpConfig.subtitle}
            </p>
            <p className="text-lg lg:text-xl text-brand-offwhite/90 max-w-2xl font-medium leading-relaxed mb-8">
              {cfrpConfig.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/strengthening"
                className="inline-flex items-center border border-brand-amber/60 bg-brand-graphite/80 px-5 py-3 text-xs font-mono font-bold uppercase tracking-widest text-brand-amber hover:bg-brand-amber hover:text-brand-graphite transition-colors"
              >
                Main Division II Overview
              </Link>
              <Link
                href="/strengthening/cfrp-rebars"
                className="inline-flex items-center border border-brand-border-strong bg-brand-graphite/80 px-5 py-3 text-xs font-mono font-bold uppercase tracking-widest text-brand-offwhite hover:border-brand-amber transition-colors"
              >
                Category A: CFRP Rebars
              </Link>
              <Link
                href="/strengthening/services"
                className="inline-flex items-center border border-brand-border-strong bg-brand-graphite/80 px-5 py-3 text-xs font-mono font-bold uppercase tracking-widest text-brand-offwhite hover:border-brand-amber transition-colors"
              >
                Category B: Building Repair &amp; Strengthening Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SUBCATEGORY A: CFRP REINFORCEMENT PRODUCTS */}
      <section className="py-32 bg-brand-graphite border-b border-brand-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealAnimation>
            <div className="flex items-center gap-3 mb-4">
              <Layers className="h-4 w-4 text-brand-amber" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-amber">
                Subcategory A // Material & Reinforcement Products
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-brand-offwhite mb-6">
              CFRP Bars, Sheets, Laminates & Plates
            </h2>
            <p className="text-lg text-brand-gray max-w-3xl font-medium mb-16">
              Distinct carbon composite reinforcement profiles—from internal / near-surface mounted CFRP rebars and grooved laminates to unidirectional sheets and structural plates.
            </p>
          </RevealAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cfrpConfig.reinforcementProducts.map((item) => (
              <SpotlightCard
                key={item.id}
                spotlightColor="rgba(245, 158, 11, 0.08)"
                borderColor="rgba(245, 158, 11, 0.35)"
                className="border border-brand-border bg-brand-steel flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/10] bg-brand-graphite border-b border-brand-border-subtle overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 bg-brand-graphite/90 border border-brand-border font-mono text-[9px] font-bold uppercase tracking-widest text-brand-amber">
                    {item.category}
                  </span>
                </div>
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-black uppercase tracking-tight text-brand-offwhite mb-3">
                      {item.name}
                    </h3>
                    <p className="text-sm text-brand-gray font-medium leading-relaxed mb-6">
                      {item.summary}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-brand-border text-xs font-mono text-brand-offwhite/90">
                    <span className="text-brand-amber font-bold uppercase">Use Context: </span>
                    {item.useContext}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* SUBCATEGORY B: WHY CFRP STRENGTHENING IS USED */}
      <section className="py-32 bg-brand-steel border-b border-brand-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealAnimation>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-brand-amber" />
              <span className="text-xs font-bold font-mono uppercase tracking-widest text-brand-amber">
                Subcategory B // Existing Structure Rehabilitation
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-brand-offwhite mb-6">
              Strengthening Structures Without Rebuilding Them.
            </h2>
            <p className="text-lg text-brand-gray max-w-3xl font-medium mb-16">
              External CFRP wrapping restores and upgrades existing columns, beams, shear walls, and slabs—distinct from internal reinforcement in new construction.
            </p>
          </RevealAnimation>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cfrpConfig.whyItIsUsed.map((item, idx) => (
              <SpotlightCard
                key={idx}
                spotlightColor="rgba(245, 158, 11, 0.08)"
                borderColor="rgba(245, 158, 11, 0.4)"
                className="border border-brand-border bg-brand-graphite p-8"
              >
                <div className="h-11 w-11 bg-brand-steel border border-brand-border-strong flex items-center justify-center mb-6">
                  <Check className="h-5 w-5 text-brand-amber" />
                </div>
                <h3 className="text-lg font-black uppercase tracking-wider text-brand-offwhite mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-brand-gray font-medium leading-relaxed">
                  {item.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5-STEP PROCESS WITH AUTHENTIC STEP PHOTOS */}
      <section className="py-32 bg-brand-graphite border-b border-brand-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealAnimation>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-brand-offwhite mb-6">
              5-Stage Strengthening Process
            </h2>
            <p className="text-xl text-brand-gray mb-16 max-w-2xl font-medium leading-relaxed">
              Systematic field execution following structural audit and SP 149:2026 guidelines.
            </p>
          </RevealAnimation>

          <div className="space-y-10">
            {cfrpConfig.processSteps.map((step) => (
              <SpotlightCard
                key={step.step}
                spotlightColor="rgba(245, 158, 11, 0.08)"
                borderColor="rgba(245, 158, 11, 0.35)"
                className="border border-brand-border bg-brand-steel overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:h-72 bg-brand-graphite overflow-hidden">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="lg:col-span-7 p-8 sm:p-12">
                    <div className="inline-flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 border border-brand-amber/60 bg-brand-graphite text-brand-amber font-mono text-xs font-bold">
                        STEP 0{step.step}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-brand-offwhite mb-4">
                      {step.title}
                    </h3>
                    <p className="text-base text-brand-gray font-medium leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* TARGET MEMBERS, ASSOCIATED METHODS & STRUCTURAL ASSESSMENT DISCLAIMER */}
      <section className="py-28 bg-brand-steel border-b border-brand-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
            <SpotlightCard className="border border-brand-border p-10 bg-brand-graphite">
              <h3 className="text-2xl font-black uppercase tracking-tight text-brand-offwhite mb-8 border-b border-brand-border pb-4">
                Target Structural Applications
              </h3>
              <ul className="space-y-4">
                {cfrpConfig.targetMembersAndSectors.map((item, idx) => (
                  <li key={idx} className="flex items-center text-brand-offwhite font-medium text-base">
                    <div className="h-7 w-7 bg-brand-steel border border-brand-border-strong flex items-center justify-center mr-4 shrink-0">
                      <Check className="h-3.5 w-3.5 text-brand-amber" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            <SpotlightCard className="border border-brand-border p-10 bg-brand-graphite">
              <h3 className="text-2xl font-black uppercase tracking-tight text-brand-offwhite mb-8 border-b border-brand-border pb-4">
                Complementary & Conventional Methods
              </h3>
              <ul className="space-y-4">
                {cfrpConfig.associatedMethods.map((tech, idx) => (
                  <li key={idx} className="flex items-center text-brand-offwhite font-medium text-base">
                    <div className="h-7 w-7 bg-brand-steel border border-brand-border-strong flex items-center justify-center mr-4 shrink-0">
                      <Settings className="h-3.5 w-3.5 text-brand-gray" />
                    </div>
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </div>

          <div className="p-8 border border-brand-amber/40 bg-brand-graphite space-y-3">
            <div className="flex items-center gap-2 text-brand-amber font-mono text-xs font-bold uppercase tracking-widest">
              <ShieldAlert className="h-4 w-4" />
              <span>Mandatory Engineering Consultation</span>
            </div>
            <p className="text-sm text-brand-offwhite/90 font-medium leading-relaxed">
              {cfrpConfig.engineeringDisclaimer}
            </p>
            <p className="text-xs font-mono text-brand-gray leading-relaxed">
              {cfrpConfig.associatedAgenciesNote}
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 bg-brand-graphite text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-brand-offwhite mb-10">
            Discuss a Structural Strengthening Project
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact?product=cfrp"
              className="group inline-flex items-center justify-center bg-brand-amber px-10 py-5 text-xs font-mono font-bold uppercase tracking-widest text-brand-graphite transition-all hover:bg-brand-offwhite shadow-xl"
            >
              <span>Discuss a Strengthening Project</span>
              <ArrowRight className="ml-3 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center border border-brand-border-strong px-8 py-5 text-xs font-mono font-bold uppercase tracking-widest text-brand-offwhite hover:border-brand-amber transition-colors"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
