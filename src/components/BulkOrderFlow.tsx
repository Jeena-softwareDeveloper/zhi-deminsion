'use client';

import React, { useState, useEffect } from 'react';
import {
  Compass,
  Layers,
  Package,
  MessageSquare,
  PhoneCall,
  CheckCircle2,
  ChevronRight,
  ArrowDown,
  Rocket,
} from 'lucide-react';

const FLOW_STEPS = [
  {
    step: '01',
    title: 'Discover Brand',
    desc: 'Explore ZHI DIMENSION and our manufacturing focus.',
    Icon: Compass,
  },
  {
    step: '02',
    title: 'Explore Products',
    desc: 'Browse solutions by Agriculture, Home, or Industrial use.',
    Icon: Layers,
  },
  {
    step: '03',
    title: 'Select Product',
    desc: 'Review verified product details and specifications.',
    Icon: Package,
  },
  {
    step: '04',
    title: 'Enquire via WhatsApp',
    desc: 'Message our sales desk directly with one click.',
    Icon: MessageSquare,
  },
  {
    step: '05',
    title: 'Sales Discussion',
    desc: 'Confirm quantity requirements, pricing, and dispatch schedule.',
    Icon: PhoneCall,
  },
  {
    step: '06',
    title: 'Bulk Order Confirmation',
    desc: 'Direct manufacturer fulfilment for your bulk order.',
    Icon: CheckCircle2,
  },
];

/**
 * Interactive animated 6-step bulk ordering pipeline with flying rocket progress indicator across all viewports.
 */
export function BulkOrderFlow() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % FLOW_STEPS.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const progressPercent = (activeStep / (FLOW_STEPS.length - 1)) * 100;

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Animated Rocket Progress Track (Visible on Mobile, Tablet & Desktop) */}
      <div className="max-w-4xl mx-auto mb-8 sm:mb-10 px-4">
        <div className="flex items-center justify-between text-[11px] sm:text-xs font-semibold text-blue-100/90 mb-3">
          <span>Step {FLOW_STEPS[activeStep].step} of 06</span>
          <span className="text-white font-bold">{FLOW_STEPS[activeStep].title}</span>
        </div>

        <div className="relative h-2 bg-white/15 rounded-full flex items-center">
          {/* Glowing Animated Progress Fill */}
          <div
            className="h-full bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#25D366] rounded-full transition-all duration-700 ease-out"
            style={{ width: `${progressPercent}%` }}
          />

          {/* Milestone Dots */}
          <div className="absolute inset-0 flex items-center justify-between">
            {FLOW_STEPS.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                aria-label={`Go to Step ${item.step}: ${item.title}`}
                className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                  idx <= activeStep
                    ? 'bg-white scale-110 shadow-xs'
                    : 'bg-blue-200/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          {/* Flying Rocket Indicator Riding the Progress Tip */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-700 ease-out z-20 pointer-events-none"
            style={{ left: `${progressPercent}%` }}
          >
            <div className="relative flex items-center justify-center">
              <span className="absolute w-9 h-9 rounded-full bg-sky-400/40 animate-ping" />
              <span className="relative w-8 h-8 rounded-full bg-white text-[#0052CC] shadow-[0_0_16px_rgba(96,165,250,0.9)] border border-blue-200 flex items-center justify-center">
                <Rocket className="w-4 h-4 rotate-45" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Step Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3.5 relative z-10">
        {FLOW_STEPS.map((item, idx) => {
          const Icon = item.Icon;
          const isActive = idx === activeStep;
          const isCompleted = idx < activeStep;
          const isWhatsAppStep = idx === 3;

          return (
            <React.Fragment key={item.step}>
              <div
                onClick={() => setActiveStep(idx)}
                className={`relative rounded-xl p-4 border transition-all duration-500 flex flex-col cursor-pointer ${
                  isActive
                    ? 'bg-white border-sky-300 ring-2 ring-sky-300/70 shadow-xl shadow-black/25 -translate-y-1'
                    : isCompleted
                    ? 'bg-white border-blue-200 shadow-md shadow-black/15'
                    : 'bg-white/95 border-white/20 shadow-sm shadow-black/10 hover:bg-white'
                }`}
              >
                {/* Step Node Badge + Animated Pulse */}
                <div className="flex items-center justify-between mb-3">
                  <div className="relative flex items-center gap-2">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-500 ${
                        isActive
                          ? isWhatsAppStep
                            ? 'bg-[#25D366] text-white'
                            : 'bg-[#0052CC] text-white'
                          : isCompleted
                          ? 'bg-[#EFF6FF] text-[#0052CC]'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span
                      className={`text-[11px] font-extrabold tracking-wider transition-colors ${
                        isActive ? 'text-[#0052CC]' : 'text-slate-500'
                      }`}
                    >
                      STEP {item.step}
                    </span>
                  </div>

                  {isActive && (
                    <span className="relative flex h-2.5 w-2.5">
                      <span
                        className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                          isWhatsAppStep ? 'bg-[#25D366]' : 'bg-[#0052CC]'
                        }`}
                      />
                      <span
                        className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                          isWhatsAppStep ? 'bg-[#25D366]' : 'bg-[#0052CC]'
                        }`}
                      />
                    </span>
                  )}
                </div>

                <h3
                  className={`text-sm font-bold transition-colors ${
                    isActive ? 'text-[#0052CC]' : 'text-[#0B1320]'
                  }`}
                >
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {item.desc}
                </p>

                {/* Animated Connector Arrow on Desktop */}
                {idx < FLOW_STEPS.length - 1 && (
                  <ChevronRight
                    aria-hidden="true"
                    className={`hidden lg:block absolute -right-3 top-4 w-4 h-4 transition-all duration-500 ${
                      isActive
                        ? 'text-white translate-x-0.5 scale-110'
                        : isCompleted
                        ? 'text-blue-200'
                        : 'text-blue-300/60'
                    }`}
                  />
                )}
              </div>

              {/* Mobile Vertical Flow Arrow Connector Between Cards */}
              {idx < FLOW_STEPS.length - 1 && (
                <div className="flex sm:hidden items-center justify-center py-0.5">
                  <ArrowDown
                    aria-hidden="true"
                    className={`w-4 h-4 transition-all duration-500 ${
                      isActive
                        ? 'text-sky-300 animate-bounce'
                        : isCompleted
                        ? 'text-blue-200'
                        : 'text-white/35'
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
