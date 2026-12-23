import { ArrowRight, Clock, FileText, Users } from "lucide-react";
import { Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const OVERVIEW_ITEMS = [
  { label: "Time & Attendance", icon: Clock, isActive: true },
  { label: "HR & Leave", icon: Users, isActive: false },
  { label: "Work Records", icon: FileText, isActive: false },
];

// Bar heights as a percentage of the chart area.
const CHART_BARS = [15, 23, 30, 42, 57, 35, 48, 61, 81];

const LEGEND = [
  { label: "On Time", color: "bg-[#09aa3a]" },
  { label: "Pending", color: "bg-[#fac311]" },
  { label: "Attention", color: "bg-[#b7c0c9]" },
];

/*
  Sized in em so the whole card scales with the photo. It must keep covering
  the photo's lower-left area, which has no usable image detail behind it.
*/
function WorkforceOverviewCard() {
  return (
    <div
      role="img"
      aria-label="Illustrative Workforce Overview panel showing time and attendance, HR and leave, and work records"
      className="relative mx-3 -mt-[30cqw] text-[calc((100cqw-24px)/37.2)] @min-[560px]:absolute @min-[560px]:bottom-[3.5cqw] @min-[560px]:left-[1.9cqw] @min-[560px]:m-0 @min-[560px]:text-[1.466cqw]"
    >
      <div className="h-[17.1em] w-[37.2em] rounded-[1.2em] bg-[#fbfbfb] text-[#111827] shadow-[0_0.6em_2em_rgba(2,32,60,0.18)]">
        <p className="absolute left-[1em] top-[0.65em] text-[1.75em] font-semibold leading-[1.5] tracking-tight">
          Workforce Overview
        </p>

        <div className="absolute left-[1.4em] top-[4.4em] w-[14.8em]">
          {OVERVIEW_ITEMS.map(({ label, icon: Icon, isActive }) => (
            <div
              key={label}
              className={`flex h-[2.95em] items-center rounded-[0.4em] pl-[0.9em] ${
                isActive ? "bg-[#d8f1e3]" : ""
              }`}
            >
              <Icon className="size-[1.7em] shrink-0" strokeWidth={1.75} />
              <span className="ml-[0.65em] whitespace-nowrap text-[1.28em] font-medium tracking-tight">
                {label}
              </span>
            </div>
          ))}
        </div>

        <div className="absolute left-[17.1em] top-[4.4em] h-[9.6em] w-px bg-[#dfe3e6]" />

        <div className="absolute left-[18.5em] top-[4.4em] h-[5.4em] w-[16.7em]">
          <div className="absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2, 3].map((line) => (
              <span key={line} className="h-px bg-[#e5e7eb]" />
            ))}
          </div>
          <div className="absolute inset-0 flex items-end justify-between px-[0.7em]">
            {CHART_BARS.map((height, index) => (
              <span
                key={index}
                className="w-[0.9em] rounded-t-[0.1em] bg-[#67cb95]"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>

        <div className="absolute left-[18.5em] top-[11.8em] flex gap-[0.6em]">
          {LEGEND.map(({ label, color }) => (
            <span key={label} className="flex items-center gap-[0.5em]">
              <span className={`size-[1em] rounded-full ${color}`} />
              <span className="whitespace-nowrap text-[1.08em] font-medium leading-[1.5] tracking-tight">
                {label}
              </span>
            </span>
          ))}
        </div>

        <p className="absolute bottom-[0.9em] left-[1.6em] text-[1.08em] italic leading-[1.5] text-[#4b5563]">
          Illustrative view
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      className={`${inter.className} bg-[#faf9f7] py-10 lg:pb-[50px] lg:pt-[38px] dark:bg-gray-900`}
    >
      <div className="mx-auto grid w-full max-w-[1299px] grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2 lg:gap-6 lg:px-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,55.2%)]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-tight text-[#075a30] sm:text-[17px] sm:leading-6 dark:text-emerald-400">
            Workforce Management &amp; Time Intelligence
          </p>

          <h1 className="mt-5 text-[clamp(1.875rem,8.6vw,3.25rem)] font-bold leading-[1.14] tracking-[-0.055em] text-[#02203c] sm:text-[52px] lg:mt-6 lg:text-[42px] xl:text-[clamp(2.875rem,3.6vw,3.25rem)] dark:text-white">
            <span className="block sm:whitespace-nowrap">Manage your workforce.</span>
            <span className="block text-[#046832] sm:whitespace-nowrap dark:text-emerald-400">
              Trust your time records.
            </span>
          </h1>

          <p className="mt-5 max-w-[510px] text-lg leading-[30px] tracking-tight text-[#2a2a2c] sm:text-xl dark:text-gray-300">
            Bring time tracking, attendance, HR, and workforce analytics
            together with evidence-backed records for payroll, billing, and
            governance.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/start-free"
              className="flex h-[54px] items-center justify-center gap-3.5 whitespace-nowrap rounded-[10px] bg-[#046832] px-[25px] text-lg font-semibold tracking-tight text-white transition-colors hover:bg-[#03522a]"
            >
              Start Free Trial
              <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
            <Link
              href="/request-a-demo"
              className="flex h-[54px] items-center justify-center whitespace-nowrap rounded-[10px] border-[1.5px] border-[#02203c] bg-white px-[26px] text-lg font-semibold tracking-tight text-[#02203c] transition-colors hover:bg-slate-50 dark:border-gray-500 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
            >
              Request a Demo
            </Link>
          </div>

          <p className="mt-4 flex flex-wrap items-center gap-x-3 text-base tracking-tight text-[#4b4b4f] dark:text-gray-400">
            <span>14-day free trial</span>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
            <span>No credit card required</span>
          </p>
        </div>

        <div className="@container relative w-full">
          <Image
            className="h-auto w-full"
            width={683}
            height={513}
            src="/home/hero-colleagues-reviewing-laptop.webp"
            alt="Two colleagues reviewing work together at a laptop in an office"
            preload
          />
          <WorkforceOverviewCard />
        </div>
      </div>
    </section>
  );
}
