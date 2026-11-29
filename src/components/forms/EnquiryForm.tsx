"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function EnquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      (e.target as HTMLFormElement).reset();

      setTimeout(() => setIsSuccess(false), 5000);
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label htmlFor="name" className="block text-[10px] font-bold font-mono uppercase tracking-widest text-brand-gray mb-3">
            Full Name *
          </label>
          <input
            required
            type="text"
            id="name"
            name="name"
            className="w-full border-b border-brand-border-strong bg-transparent px-0 py-3 text-lg font-medium text-brand-offwhite placeholder:text-brand-gray/40 focus:border-brand-green focus:outline-none transition-colors"
            placeholder="Your Name"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-[10px] font-bold font-mono uppercase tracking-widest text-brand-gray mb-3">
            Organization / Consultancy
          </label>
          <input
            type="text"
            id="company"
            name="company"
            className="w-full border-b border-brand-border-strong bg-transparent px-0 py-3 text-lg font-medium text-brand-offwhite placeholder:text-brand-gray/40 focus:border-brand-green focus:outline-none transition-colors"
            placeholder="Company or Structural Firm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label htmlFor="phone" className="block text-[10px] font-bold font-mono uppercase tracking-widest text-brand-gray mb-3">
            Phone / WhatsApp *
          </label>
          <input
            required
            type="tel"
            id="phone"
            name="phone"
            className="w-full border-b border-brand-border-strong bg-transparent px-0 py-3 text-lg font-medium text-brand-offwhite placeholder:text-brand-gray/40 focus:border-brand-green focus:outline-none transition-colors"
            placeholder="+91 98765 43210"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-[10px] font-bold font-mono uppercase tracking-widest text-brand-gray mb-3">
            Email *
          </label>
          <input
            required
            type="email"
            id="email"
            name="email"
            className="w-full border-b border-brand-border-strong bg-transparent px-0 py-3 text-lg font-medium text-brand-offwhite placeholder:text-brand-gray/40 focus:border-brand-green focus:outline-none transition-colors"
            placeholder="name@company.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label htmlFor="city" className="block text-[10px] font-bold font-mono uppercase tracking-widest text-brand-gray mb-3">
            Project Location
          </label>
          <input
            type="text"
            id="city"
            name="city"
            className="w-full border-b border-brand-border-strong bg-transparent px-0 py-3 text-lg font-medium text-brand-offwhite placeholder:text-brand-gray/40 focus:border-brand-green focus:outline-none transition-colors"
            placeholder="City, State"
          />
        </div>
        <div>
          <label htmlFor="interest" className="block text-[10px] font-bold font-mono uppercase tracking-widest text-brand-gray mb-3">
            Product / Engineering Division *
          </label>
          <select
            required
            id="interest"
            name="interest"
            className="w-full border-b border-brand-border-strong bg-transparent px-0 py-3 text-base font-medium text-brand-offwhite focus:border-brand-green focus:outline-none transition-colors appearance-none cursor-pointer"
          >
            <option value="" className="bg-brand-steel">Select division / product</option>
            <option value="gfrp-rebars" className="bg-brand-steel">Division I-A: GFRP Rebars, Mesh, Coils & Bends</option>
            <option value="gfrp-profiles" className="bg-brand-steel">Division I-B: GFRP Profiles (Angles, Channels, Beams, Sheds, Pallets, Scaffolding)</option>
            <option value="gfrp-surfaces" className="bg-brand-steel">Sand-Coated / Custom Surface GFRP Rebars</option>
            <option value="fire-resistant-gfrp" className="bg-brand-steel">Fire-Resistant GFRP Technical Data</option>
            <option value="basalt-rebars" className="bg-brand-steel">Basalt Fibre (BFRP) Rebars</option>
            <option value="cfrp-products" className="bg-brand-steel">Division II-A: CFRP Rebars (Carbon Reinforcement Bars)</option>
            <option value="ndt-audit-services" className="bg-brand-steel">Division II-B: NDT Testing, Structural Audit & Repair Consultancy</option>
            <option value="cfrp-strengthening" className="bg-brand-steel">Division II-B: Turnkey CFRP Structural Strengthening & Execution</option>
            <option value="vertical-buildings" className="bg-brand-steel">Vertical Building GFRP Consultation</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-[10px] font-bold font-mono uppercase tracking-widest text-brand-gray mb-3">
          Project Details & Bar / Structural Requirements *
        </label>
        <textarea
          required
          id="message"
          name="message"
          rows={3}
          className="w-full border-b border-brand-border-strong bg-transparent px-0 py-3 text-lg font-medium text-brand-offwhite placeholder:text-brand-gray/40 focus:border-brand-green focus:outline-none transition-colors resize-none"
          placeholder="Describe structure type, diameters/quantities, or strengthening scope..."
        ></textarea>
      </div>

      <div className="pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="group inline-flex items-center justify-center bg-brand-offwhite px-10 py-5 text-xs font-mono font-bold uppercase tracking-widest text-brand-graphite transition-all hover:bg-brand-green disabled:opacity-70 disabled:hover:bg-brand-offwhite cursor-pointer w-full md:w-auto"
        >
          {isSubmitting ? "Transmitting..." : "Submit Engineering Enquiry"}
          {!isSubmitting && <ArrowRight className="ml-3 h-4 w-4 transition-transform group-hover:translate-x-1" />}
        </button>
      </div>

      {isSuccess && (
        <div className="mt-6 flex items-start p-4 bg-brand-green/10 border border-brand-green">
          <CheckCircle2 className="h-5 w-5 text-brand-green mr-3 shrink-0 mt-0.5" />
          <p className="text-brand-green font-medium text-sm">
            Enquiry recorded. For immediate technical support, please also reach us via WhatsApp or call {`+91 8180821364`}.
          </p>
        </div>
      )}
    </form>
  );
}
