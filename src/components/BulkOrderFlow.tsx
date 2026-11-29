'use client';

import React, { useState, useEffect } from 'react';
import {
  Compass,
  Layers,
  Package,
  PhoneCall,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  Rocket,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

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
    Icon: WhatsAppIcon,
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
 * Interactive animated 6-step bulk ordering pipeline with rocket indicator pulling downward through each step.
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
      {/* Desktop Animated Connector Track Behind Cards */}
      <div className="hidden lg:block absolute top-6 left-[8%] right-[8%] h-0.5 bg-white/20 z-0 overflow-hidden rounded-full">
        <div
          className="h-full bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#25D366] transition-all duration-700 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Step Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 sm:gap-3.5 relative z-10">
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
                    ? 'bg-white border-sky-300 ring-2 ring-sky-300/70 shadow-xl shadow-black/25 -translate-y-0.5'
                    : isCompleted
                    ? 'bg-white border-blue-200 shadow-md shadow-black/15'
                    : 'bg-white/95 border-white/20 shadow-sm shadow-black/10 hover:bg-white'
                }`}
              >
                {/* Step Node Badge + Rocket Animation in Dot Position */}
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

                  {/* Rocket Indicator Placed Directly Where the Dot Was */}
                  {isActive ? (
                    <span className="relative flex items-center justify-center w-7 h-7 animate-rocket-down">
                      <span
                        className={`animate-ping absolute inline-flex h-6 w-6 rounded-full opacity-50 ${
                          isWhatsAppStep ? 'bg-[#25D366]' : 'bg-[#0052CC]'
                        }`}
                      />
                      <span
                        className={`relative inline-flex items-center justify-center w-7 h-7 rounded-full shadow-sm ${
                          isWhatsAppStep
                            ? 'bg-[#25D366] text-white'
                            : 'bg-[#0052CC] text-white'
                        }`}
                      >
                        <Rocket className="w-3.5 h-3.5 rotate-[135deg] lg:rotate-45" />
                      </span>
                    </span>
                  ) : isCompleted ? (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0052CC]/30" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-slate-200" />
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

              {/* Mobile Vertical Downward Flow Trail Pulling Down Step-by-Step */}
              {idx < FLOW_STEPS.length - 1 && (
                <div className="flex sm:hidden flex-col items-center justify-center py-0.5">
                  <div
                    className={`w-0.5 h-3 rounded-full transition-colors duration-500 ${
                      isActive
                        ? 'bg-sky-300'
                        : isCompleted
                        ? 'bg-blue-200/80'
                        : 'bg-white/25'
                    }`}
                  />
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 -mt-1 transition-all duration-500 ${
                      isActive
                        ? 'text-sky-300 animate-rocket-down'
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
