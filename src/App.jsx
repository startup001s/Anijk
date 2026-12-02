import React, { useState } from 'react';
import {
  Activity,
  AlertOctagon,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  Compass,
  Cpu,
  GitBranch,
  Layers,
  Menu,
  Play,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Sparkles,
  TrendingUp,
  Users,
  X,
  Zap,
  Building2,
  Award
} from 'lucide-react';

export default function App() {
  const [heroEmail, setHeroEmail] = useState('');
  const [bottomEmail, setBottomEmail] = useState('');
  const [submittedHero, setSubmittedHero] = useState(false);
  const [submittedBottom, setSubmittedBottom] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero Live Onboarding Bottleneck Toggle (false = Current 17.0 Days | true = After AI Fix 11.4 Days)
  const [heroFixApplied, setHeroFixApplied] = useState(false);

  // Cross-Department Process Discovery Switcher ('onboarding' | 'procurement' | 'fulfillment' | 'claims')
  const [selectedProcessKey, setSelectedProcessKey] = useState('onboarding');

  // Interactive "What-If" Workflow Simulation Lab
  const [selectedScenarioKey, setSelectedScenarioKey] = useState('parallelCompliance');
  const [simStatus, setSimStatus] = useState('idle'); // 'idle' | 'running' | 'complete'

  // Operational Time & Cost Recovery Calculator
  const [monthlyCases, setMonthlyCases] = useState(450);

  // Interactive SLA Early-Warning Guardrail Toggle
  const [slaGuardActive, setSlaGuardActive] = useState(false);

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    if (heroEmail.trim()) setSubmittedHero(true);
  };

  const handleBottomSubmit = (e) => {
    e.preventDefault();
    if (bottomEmail.trim()) setSubmittedBottom(true);
  };

  const runWorkflowSimulation = () => {
    setSimStatus('running');
    setTimeout(() => {
      setSimStatus('complete');
    }, 1350);
  };

  const onboardingSteps = [
    {
      step: '01',
      name: 'Application Submitted',
      beforeDays: '0.8 Days',
      afterDays: '0.8 Days',
      isBottleneck: false,
      note: 'Digital intake form received'
    },
    {
      step: '02',
      name: 'Document Verification',
      beforeDays: '2.1 Days',
      afterDays: '1.4 Days',
      isBottleneck: false,
      note: 'Tax & business records checked'
    },
    {
      step: '03',
      name: 'Compliance Review',
      beforeDays: '6.2 Days Delay',
      afterDays: '1.3 Days',
      isBottleneck: true,
      note: 'Biggest bottleneck — manual handoff queue'
    },
    {
      step: '04',
      name: 'Account Provisioning',
      beforeDays: '4.4 Days',
      afterDays: '4.4 Days',
      isBottleneck: false,
      note: 'Workspace & permissions created'
    },
    {
      step: '05',
      name: 'Welcome & Go-Live',
      beforeDays: '3.5 Days',
      afterDays: '3.5 Days',
      isBottleneck: false,
      note: 'Kickoff call completed'
    }
  ];

  const discoveredProcesses = {
    onboarding: {
      title: 'Customer Onboarding',
      avgDuration: '17.0 Days',
      bottleneckStep: 'Compliance Review',
      avgDelay: '6.2 Days',
      rootCause:
        'Applications sit untouched in a shared compliance inbox for 4.5 days before assignment, and 38% bounce back due to missing signature pages.',
      aiRecommendation:
        'Auto-check required documents at submission and route clean files directly to senior reviewers—cutting onboarding from 17.0 days down to 11.4 days.'
    },
    procurement: {
      title: 'Vendor & Purchase Approvals',
      avgDuration: '22.4 Days',
      bottleneckStep: 'Security & Legal Sign-Off',
      avgDelay: '8.9 Days',
      rootCause:
        'Low-risk software renewals under $15K go through the exact same 7-person legal review chain as multi-million-dollar enterprise contracts.',
      aiRecommendation:
        'Create a fast-track approval lane for pre-approved renewals under $15K—saving 8.1 days per purchase request.'
    },
    fulfillment: {
      title: 'Enterprise Order Fulfillment',
      avgDuration: '13.6 Days',
      bottleneckStep: 'Custom Billing & Contract Sync',
      avgDelay: '4.8 Days',
      rootCause:
        'Operations waits nearly five days for sales agreements to be manually re-typed into billing before releasing warehouse dispatch orders.',
      aiRecommendation:
        'Sync signed contract terms straight to fulfillment queues automatically—accelerating customer delivery by 35%.'
    },
    claims: {
      title: 'Customer Escalation & Refunds',
      avgDuration: '9.5 Days',
      bottleneckStep: 'Supervisor Tier-2 Handoff',
      avgDelay: '3.9 Days',
      rootCause:
        'Frontline agents lack authority for adjustments over $250, creating a 4-day backlog waiting for regional manager sign-off.',
      aiRecommendation:
        'Raise frontline approval threshold to $750 for verified accounts—resolving 74% of escalations on the very first call.'
    }
  };

  const activeProcess = discoveredProcesses[selectedProcessKey];

  const simulationScenarios = {
    parallelCompliance: {
      name: 'Run Compliance & Account Setup in Parallel',
      targetProcess: 'Customer Onboarding (Currently 17.0 Days)',
      changeSummary:
        'Instead of waiting 6.2 days for Compliance Review to finish before starting Account Provisioning, both teams start simultaneously on Day 2.',
      newDuration: '10.8 Days',
      daysSaved: '6.2 Days Faster (-36%)',
      slaJump: '64% → 97% On-Time SLA',
      annualSavings: '$310,000 / yr in recovered staff capacity'
    },
    autoPrecheck: {
      name: 'Auto-Screen Missing Documents at Intake',
      targetProcess: 'Customer Onboarding (Currently 17.0 Days)',
      changeSummary:
        'Automatically catch incomplete tax and identity forms before they enter the Compliance queue—eliminating back-and-forth rework loops.',
      newDuration: '12.1 Days',
      daysSaved: '4.9 Days Faster (-29%)',
      slaJump: '64% → 93% On-Time SLA',
      annualSavings: '$245,000 / yr in eliminated rework'
    },
    smartEscalation: {
      name: 'Auto-Reassign Stalled Reviews at 24 Hours',
      targetProcess: 'Customer Onboarding (Currently 17.0 Days)',
      changeSummary:
        'Whenever any Compliance Review sits untouched for more than 24 hours, Anijk automatically reassigns it to an available specialist.',
      newDuration: '12.9 Days',
      daysSaved: '4.1 Days Faster (-24%)',
      slaJump: '64% → 91% On-Time SLA',
      annualSavings: '$198,000 / yr in avoided SLA penalties'
    }
  };

  const activeScenario = simulationScenarios[selectedScenarioKey];

  // Calculator Figures
  const daysReclaimedPerYear = Math.round(monthlyCases * 12 * 5.6);
  const staffHoursSaved = Math.round(monthlyCases * 12 * 3.4);
  const annualDollarValue = Math.round(staffHoursSaved * 68);

  return (
    <div className="min-h-screen bg-[#F6F7F4] text-[#12161E] blueprint-surface relative">

      {/* SECTION 1: OPERATIONAL TELEMETRY HEADER & NAVIGATION */}
      <div className="bg-[#12161E] text-white text-[11px] font-bold uppercase tracking-widest py-2.5 px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="text-sky-400 flex items-center">
            <span className="w-2 h-2 rounded-full bg-sky-400 mr-2 animate-ping"></span>
            Enterprise Process Intelligence &amp; Bottleneck Discovery
          </span>
          <div className="hidden md:flex items-center space-x-8 text-white/75">
            <span>Connected Tools: <strong className="text-white">CRM • ERP • Billing • Support • Ticketing</strong></span>
            <span>Time Wasted Found: <strong className="text-rose-400">Live X-Ray Active</strong></span>
          </div>
          <span className="text-white/55">Anijk.com • 2026</span>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-[#F6F7F4]/95 backdrop-blur-md border-b border-[#12161E]/12">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#12161E] text-white flex items-center justify-center rounded-xl">
              <GitBranch className="h-5 w-5 text-[#38BDF8]" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-[#12161E] block leading-none">
                Anijk<span className="text-[#0284C7]">.</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#12161E]/50">
                Process Intelligence Platform
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center space-x-8 text-xs font-bold uppercase tracking-widest text-[#12161E]/70">
            <a href="#bottleneck-xray" className="hover:text-[#0284C7] transition-colors">
              17-Day Bottleneck X-Ray
            </a>
            <a href="#process-discovery" className="hover:text-[#0284C7] transition-colors">
              Process Discovery
            </a>
            <a href="#workflow-simulator" className="hover:text-[#0284C7] transition-colors">
              Workflow Simulator
            </a>
            <a href="#process-comparison" className="hover:text-[#0284C7] transition-colors">
              Team Comparison
            </a>
          </nav>

          <div className="hidden sm:flex items-center">
            <a
              href="#early-access"
              className="px-6 py-3 bg-[#0284C7] hover:bg-[#12161E] text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-colors"
            >
              Join Private Testing
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-xl border border-[#12161E]/15 text-[#12161E]"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[#12161E]/15 px-6 py-6 space-y-4">
            <a href="#bottleneck-xray" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#12161E]">
              17-Day Customer Onboarding X-Ray
            </a>
            <a href="#process-discovery" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#12161E]">
              Automatic Process Discovery
            </a>
            <a href="#workflow-simulator" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#12161E]">
              What-If Workflow Simulator
            </a>
            <a href="#process-comparison" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#12161E]">
              Regional Process Comparison
            </a>
            <a
              href="#early-access"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 bg-[#0284C7] text-white text-xs font-bold uppercase tracking-widest rounded-xl"
            >
              Request Early Access
            </a>
          </div>
        )}
      </header>

      {/* SECTION 2: TWO-TIER ARCHITECTURAL BLUEPRINT HERO + LIVE 17-DAY ONBOARDING BOTTLENECK X-RAY */}
      <section id="bottleneck-xray" className="pt-14 pb-24 px-6 border-b border-[#12161E]/12">
        <div className="max-w-7xl mx-auto">
          
          {/* Upper Tier: 7/5 Split Headline + Early Access Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-[#0284C7] text-xs font-bold uppercase tracking-widest mb-6">
                <Sparkles className="h-3.5 w-3.5" />
                <span>X-Ray Vision for Your Entire Business Operations</span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-[#12161E] leading-[1.06] mb-5">
                Discover where your company is wasting days—and <span className="text-[#0284C7]">fix bottlenecks automatically.</span>
              </h1>

              <p className="text-lg text-[#12161E]/75 leading-relaxed max-w-2xl">
                Every company has critical workflows, yet leaders rarely see where work quietly stalls between departments. Anijk connects your everyday operational systems, pinpoints the exact step causing delays, and recommends proven fixes you can simulate before rolling out.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white p-7 rounded-3xl border-2 border-[#12161E] shadow-[8px_8px_0px_#12161E]">
                <span className="text-xs font-black uppercase tracking-widest text-[#0284C7] block mb-2">
                  Private Enterprise Pilot
                </span>
                <h2 className="text-xl font-black text-[#12161E] mb-2">
                  Map your first workflow in 24 hours.
                </h2>
                <p className="text-xs text-[#12161E]/65 mb-5 leading-relaxed">
                  Join COOs, VPs of Operations, and Process Excellence leaders testing Anijk on their live operational tools.
                </p>

                {!submittedHero ? (
                  <form onSubmit={handleHeroSubmit} className="space-y-3">
                    <input
                      type="email"
                      required
                      value={heroEmail}
                      onChange={(e) => setHeroEmail(e.target.value)}
                      placeholder="Enter your work email address..."
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F6F7F4] border border-[#12161E]/20 text-[#12161E] placeholder-[#12161E]/45 focus:outline-none focus:border-[#0284C7] text-sm font-semibold"
                    />
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-[#0284C7] hover:bg-[#12161E] text-white font-black uppercase tracking-widest text-xs rounded-xl transition-colors flex items-center justify-center cursor-pointer"
                    >
                      Request Early Access <ArrowRight className="ml-2 h-4 w-4" />
                    </button>
                  </form>
                ) : (
                  <div className="p-5 rounded-2xl bg-emerald-50 border-2 border-[#059669] flex items-start space-x-3">
                    <CheckCircle2 className="h-6 w-6 text-[#059669] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-black text-xs uppercase tracking-wider text-[#12161E]">
                        Private Testing Spot Reserved
                      </h4>
                      <p className="text-xs text-[#12161E]/80 mt-1 leading-relaxed">
                        Thank you for requesting early access to Anijk. Our implementation specialists will reach out to your team shortly.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Lower Tier: Full-Width Interactive 17-Day Customer Onboarding Bottleneck X-Ray */}
          <div className="bg-white rounded-3xl border-2 border-[#12161E] shadow-2xl overflow-hidden">
            <div className="bg-[#12161E] text-white px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-xs font-black uppercase tracking-widest text-sky-400">
                  Live Process Discovery • Customer Onboarding
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold">
                  Average Duration:{' '}
                  <strong className={heroFixApplied ? 'text-emerald-400' : 'text-amber-300'}>
                    {heroFixApplied ? '11.4 Days (-5.6 Days Saved!)' : '17.0 Days'}
                  </strong>
                </span>
              </div>

              <button
                onClick={() => setHeroFixApplied(!heroFixApplied)}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center ${
                  heroFixApplied
                    ? 'bg-emerald-500 text-[#12161E]'
                    : 'bg-[#0284C7] hover:bg-sky-500 text-white'
                }`}
              >
                <Zap className="h-3.5 w-3.5 mr-1.5" />
                {heroFixApplied ? 'AI Fix Applied (Click to Reset)' : 'Test AI Fix on Compliance Bottleneck'}
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {/* 5 Horizontal Workflow Stages */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
                {onboardingSteps.map((s) => (
                  <div
                    key={s.step}
                    className={`p-5 rounded-2xl border-2 transition-all ${
                      s.isBottleneck && !heroFixApplied
                        ? 'bg-rose-50/90 border-[#E11D48] shadow-md'
                        : s.isBottleneck && heroFixApplied
                        ? 'bg-emerald-50/90 border-[#059669] shadow-md'
                        : 'bg-[#F6F7F4] border-[#12161E]/12'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-black uppercase tracking-widest text-[#12161E]/50">
                        Step {s.step}
                      </span>
                      {s.isBottleneck && !heroFixApplied && (
                        <span className="px-2 py-0.5 rounded-full bg-[#E11D48] text-white text-[10px] font-black uppercase">
                          Bottleneck
                        </span>
                      )}
                      {s.isBottleneck && heroFixApplied && (
                        <span className="px-2 py-0.5 rounded-full bg-[#059669] text-white text-[10px] font-black uppercase">
                          Fixed
                        </span>
                      )}
                    </div>

                    <h3 className="font-black text-base text-[#12161E] mb-1">{s.name}</h3>
                    <p
                      className={`text-lg font-black mb-2 ${
                        s.isBottleneck && !heroFixApplied
                          ? 'text-[#E11D48]'
                          : s.isBottleneck && heroFixApplied
                          ? 'text-[#059669]'
                          : 'text-[#0284C7]'
                      }`}
                    >
                      {heroFixApplied ? s.afterDays : s.beforeDays}
                    </p>
                    <p className="text-xs text-[#12161E]/65">{s.note}</p>
                  </div>
                ))}
              </div>

              {/* Plain-English AI Diagnosis Footer */}
              <div
                className={`p-5 rounded-2xl border flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  heroFixApplied
                    ? 'bg-emerald-50 border-[#059669]'
                    : 'bg-rose-50/70 border-[#E11D48]/40'
                }`}
              >
                <div>
                  <span
                    className={`text-xs font-black uppercase tracking-wider block mb-1 ${
                      heroFixApplied ? 'text-[#059669]' : 'text-[#E11D48]'
                    }`}
                  >
                    {heroFixApplied
                      ? 'Simulated Outcome: 5.6 Days Shaved Off Every New Customer'
                      : 'Biggest Bottleneck Detected: Compliance Review (Average Delay: 6.2 Days)'}
                  </span>
                  <p className="text-sm text-[#12161E]/85 font-medium">
                    {heroFixApplied
                      ? 'By auto-verifying documents at intake and routing clean files directly to compliance specialists, average onboarding drops from 17.0 days to 11.4 days.'
                      : 'AI Recommendation: Automate missing-document checks at Step 01 and auto-assign compliance files within 2 hours to eliminate 4.9 days of queue waiting.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: INTERACTIVE CROSS-DEPARTMENT PROCESS DISCOVERY SWITCHER */}
      <section id="process-discovery" className="py-24 px-6 bg-white border-b border-[#12161E]/12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <span className="text-[#0284C7] text-xs font-bold uppercase tracking-widest block mb-3">
              Automatic Process Discovery Across Every Department
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#12161E] tracking-tight mb-4">
              Select any core business workflow to uncover hidden delays.
            </h2>
            <p className="text-lg text-[#12161E]/70">
              Anijk connects to your existing operational systems and maps how work actually moves—revealing bottlenecks nobody notices in weekly status meetings.
            </p>
          </div>

          {/* 4 Process Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {Object.entries(discoveredProcesses).map(([key, proc]) => (
              <button
                key={key}
                onClick={() => setSelectedProcessKey(key)}
                className={`p-5 rounded-2xl text-left border-2 transition-all cursor-pointer ${
                  selectedProcessKey === key
                    ? 'bg-[#12161E] text-white border-[#12161E] shadow-lg'
                    : 'bg-[#F6F7F4] text-[#12161E] border-[#12161E]/12 hover:border-[#0284C7]'
                }`}
              >
                <span className="text-xs font-black text-sky-400 block mb-1">
                  Avg: {proc.avgDuration}
                </span>
                <span className="font-black text-base block">{proc.title}</span>
              </button>
            ))}
          </div>

          {/* Active Process Diagnosis Card */}
          <div className="bg-[#F6F7F4] rounded-3xl border-2 border-[#12161E] p-8 sm:p-10 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 rounded-2xl bg-white border border-[#12161E]/12">
                <span className="text-xs font-bold uppercase tracking-wider text-[#12161E]/55 block mb-1">
                  Total Average Duration
                </span>
                <span className="text-3xl font-black text-[#12161E]">{activeProcess.avgDuration}</span>
              </div>

              <div className="p-5 rounded-2xl bg-rose-50 border-2 border-[#E11D48]">
                <span className="text-xs font-black uppercase tracking-wider text-[#E11D48] block mb-1">
                  Biggest Bottleneck ({activeProcess.avgDelay} Delay)
                </span>
                <span className="text-2xl font-black text-[#12161E]">{activeProcess.bottleneckStep}</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-[#E11D48] block mb-2">
                  Why Time Is Being Wasted
                </span>
                <p className="text-base sm:text-lg text-[#12161E]/85 leading-relaxed font-medium">
                  {activeProcess.rootCause}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border-2 border-[#059669]">
                <span className="text-xs font-black uppercase tracking-widest text-[#059669] block mb-2">
                  AI Recommended Change
                </span>
                <p className="text-base font-black text-[#12161E] leading-relaxed">
                  {activeProcess.aiRecommendation}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE "WHAT-IF" WORKFLOW SIMULATION LAB */}
      <section id="workflow-simulator" className="py-24 px-6 border-b border-[#12161E]/12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#0284C7] text-xs font-bold uppercase tracking-widest block mb-3">
              Risk-Free Workflow Simulation
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#12161E] tracking-tight mb-4">
              Test process changes before disrupting a single team.
            </h2>
            <p className="text-lg text-[#12161E]/70 max-w-2xl mx-auto">
              Pick a recommended change below and run Anijk’s digital workflow simulator to see exact turnaround speed, SLA reliability, and cost savings in advance.
            </p>
          </div>

          {/* 3 Scenario Selector Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {Object.entries(simulationScenarios).map(([key, scen]) => (
              <button
                key={key}
                onClick={() => {
                  setSelectedScenarioKey(key);
                  setSimStatus('idle');
                }}
                className={`p-5 rounded-2xl text-left border-2 transition-all cursor-pointer ${
                  selectedScenarioKey === key
                    ? 'bg-[#12161E] text-white border-[#12161E] shadow-lg'
                    : 'bg-white text-[#12161E] border-[#12161E]/12 hover:border-[#0284C7]'
                }`}
              >
                <span className="text-[11px] font-black uppercase tracking-wider text-sky-400 block mb-1">
                  {scen.daysSaved}
                </span>
                <span className="font-black text-base leading-snug block">{scen.name}</span>
              </button>
            ))}
          </div>

          {/* Simulation Console */}
          <div className="bg-white rounded-3xl border-2 border-[#12161E] shadow-xl overflow-hidden">
            <div className="bg-[#12161E] text-white px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-sky-400 block">
                  {activeScenario.targetProcess}
                </span>
                <h3 className="text-xl font-black">{activeScenario.name}</h3>
              </div>
              <span className="px-3.5 py-1 rounded-full bg-white/10 text-xs font-bold text-emerald-300">
                Digital Twin Ready
              </span>
            </div>

            <div className="p-6 sm:p-10">
              <p className="text-base text-[#12161E]/80 leading-relaxed mb-8 p-5 rounded-2xl bg-[#F6F7F4] border border-[#12161E]/10 font-medium">
                {activeScenario.changeSummary}
              </p>

              {simStatus === 'idle' && (
                <div className="text-center">
                  <button
                    onClick={runWorkflowSimulation}
                    className="px-8 py-4 bg-[#0284C7] hover:bg-[#12161E] text-white text-xs font-black uppercase tracking-widest rounded-xl transition-colors inline-flex items-center cursor-pointer shadow-lg"
                  >
                    <Play className="h-4 w-4 mr-2" /> Run Workflow Simulation
                  </button>
                </div>
              )}

              {simStatus === 'running' && (
                <div className="py-6 text-center">
                  <div className="max-w-md mx-auto h-2 bg-[#12161E]/10 rounded-full overflow-hidden mb-4">
                    <div className="w-1/2 h-full bg-[#0284C7] animate-flow-scan"></div>
                  </div>
                  <p className="text-sm font-black uppercase tracking-wider text-[#12161E]">
                    Simulating 1,000 Operational Cases Across Your Workflow...
                  </p>
                </div>
              )}

              {simStatus === 'complete' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-5 rounded-2xl bg-emerald-50 border-2 border-[#059669]">
                      <span className="text-xs font-bold uppercase text-[#059669] block mb-1">
                        New Average Duration
                      </span>
                      <span className="text-2xl font-black text-[#12161E]">{activeScenario.newDuration}</span>
                      <span className="text-xs font-bold text-[#059669] block mt-1">{activeScenario.daysSaved}</span>
                    </div>

                    <div className="p-5 rounded-2xl bg-sky-50 border-2 border-[#0284C7]">
                      <span className="text-xs font-bold uppercase text-[#0284C7] block mb-1">
                        SLA Performance
                      </span>
                      <span className="text-2xl font-black text-[#12161E]">{activeScenario.slaJump}</span>
                      <span className="text-xs font-bold text-[#0284C7] block mt-1">Deadline compliance surge</span>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#F6F7F4] border-2 border-[#12161E]/20">
                      <span className="text-xs font-bold uppercase text-[#12161E]/60 block mb-1">
                        Projected Impact
                      </span>
                      <span className="text-lg font-black text-[#12161E]">{activeScenario.annualSavings}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <button
                      onClick={() => setSimStatus('idle')}
                      className="text-xs font-black uppercase tracking-widest text-[#12161E] hover:text-[#0284C7] inline-flex items-center cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5 mr-1.5" /> Reset Simulation
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: SIDE-BY-SIDE PROCESS COMPARISON ARENA */}
      <section id="process-comparison" className="py-24 px-6 bg-white border-b border-[#12161E]/12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[#0284C7] text-xs font-bold uppercase tracking-widest block mb-3">
              Side-by-Side Process Comparison
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#12161E] tracking-tight mb-4">
              See why your fastest team finishes 8 days ahead of everyone else.
            </h2>
            <p className="text-lg text-[#12161E]/70">
              Anijk compares how different branches, regions, or product lines run the exact same process—turning your top-performing team’s workflow into a company-wide blueprint.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Fast Team */}
            <div className="p-8 rounded-3xl bg-emerald-50/70 border-2 border-[#059669]">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3.5 py-1 rounded-full bg-[#059669] text-white text-xs font-black uppercase">
                  Top-Performing Region
                </span>
                <span className="text-2xl font-black text-[#059669]">11.2 Days Avg</span>
              </div>
              <h3 className="text-2xl font-black text-[#12161E] mb-3">East Coast Operations Hub</h3>
              <ul className="space-y-2.5 text-sm text-[#12161E]/80 font-medium">
                <li>✓ Compliance review takes only <strong>1.8 days</strong> via pre-validated checklists</li>
                <li>✓ Zero manual spreadsheet handoffs between Sales and Legal</li>
                <li>✓ <strong>96%</strong> of customers go live ahead of promised SLA deadline</li>
              </ul>
            </div>

            {/* Slower Team */}
            <div className="p-8 rounded-3xl bg-rose-50/70 border-2 border-[#E11D48]">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3.5 py-1 rounded-full bg-[#E11D48] text-white text-xs font-black uppercase">
                  Bottlenecked Region
                </span>
                <span className="text-2xl font-black text-[#E11D48]">19.4 Days Avg</span>
              </div>
              <h3 className="text-2xl font-black text-[#12161E] mb-3">Midwest &amp; West Operations Hub</h3>
              <ul className="space-y-2.5 text-sm text-[#12161E]/80 font-medium">
                <li>✕ Compliance review averages <strong>7.9 days</strong> due to email-only approvals</li>
                <li>✕ 41% of cases require two extra back-and-forth clarification loops</li>
                <li>✕ Adopting East Coast’s workflow saves <strong>8.2 days</strong> immediately</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: INTERACTIVE OPERATIONAL TIME & COST RECOVERY CALCULATOR */}
      <section className="py-24 px-6 border-b border-[#12161E]/12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#0284C7] text-xs font-bold uppercase tracking-widest block mb-3">
              Interactive Efficiency &amp; Savings Estimator
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#12161E] tracking-tight mb-4">
              Calculate the days and dollars trapped inside your bottlenecks.
            </h2>
            <p className="text-lg text-[#12161E]/70 max-w-2xl mx-auto">
              Adjust your monthly volume of customer onboardings, orders, or approvals below to estimate the operational capacity Anijk recovers.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-[#12161E]/15 p-8 sm:p-10 shadow-xl">
            <div className="mb-10">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#12161E]/60">
                  Monthly Workflows Processed Across Teams
                </span>
                <span className="text-4xl font-black text-[#0284C7]">
                  {monthlyCases.toLocaleString()} cases / mo
                </span>
              </div>

              <input
                type="range"
                min="100"
                max="3000"
                step="50"
                value={monthlyCases}
                onChange={(e) => setMonthlyCases(Number(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0284C7]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#F6F7F4] border border-[#12161E]/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#12161E]/55 block mb-2">
                  Cycle Days Eliminated / Yr
                </span>
                <span className="text-3xl sm:text-4xl font-black text-[#059669]">
                  {daysReclaimedPerYear.toLocaleString()} Days
                </span>
                <span className="text-xs text-[#12161E]/65 font-semibold block mt-1">
                  Faster delivery to customers
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-[#F6F7F4] border border-[#12161E]/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#12161E]/55 block mb-2">
                  Staff Hours Reclaimed / Yr
                </span>
                <span className="text-3xl sm:text-4xl font-black text-[#12161E]">
                  {staffHoursSaved.toLocaleString()} hrs
                </span>
                <span className="text-xs text-[#0284C7] font-bold block mt-1">
                  Freed from manual chasing &amp; rework
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-[#F6F7F4] border border-[#12161E]/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#12161E]/55 block mb-2">
                  Annual Operational Value
                </span>
                <span className="text-3xl sm:text-4xl font-black text-[#0284C7]">
                  ${annualDollarValue.toLocaleString()}
                </span>
                <span className="text-xs text-[#12161E]/65 font-semibold block mt-1">
                  Saved without adding headcount
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: OVER-EXAGGERATED 8-PILLAR PROCESS INTELLIGENCE & AUTOMATION GRID */}
      <section className="py-24 px-6 bg-white border-b border-[#12161E]/12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <span className="text-[#0284C7] text-xs font-bold uppercase tracking-widest block mb-3">
              Built to Scale Into Enterprise Process Mining &amp; Automation
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#12161E] tracking-tight mb-4">
              Eight capabilities that turn hidden operational friction into speed.
            </h2>
            <p className="text-lg text-[#12161E]/70">
              Anijk gives operations leaders complete visibility today and lays the foundation for intelligent end-to-end workflow automation across your enterprise.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="blueprint-card p-7 rounded-3xl">
              <Compass className="h-8 w-8 text-[#0284C7] mb-5" />
              <h3 className="text-lg font-black text-[#12161E] mb-2">Process Discovery</h3>
              <p className="text-sm text-[#12161E]/75 leading-relaxed">
                Automatically maps how work truly flows across your tools—uncovering hidden detours, skipped steps, and unapproved workarounds.
              </p>
            </div>

            <div className="blueprint-card p-7 rounded-3xl">
              <Activity className="h-8 w-8 text-[#12161E] mb-5" />
              <h3 className="text-lg font-black text-[#12161E] mb-2">Workflow Analytics</h3>
              <p className="text-sm text-[#12161E]/75 leading-relaxed">
                Measures exact cycle times, handoff delays, and rework rates for every step in plain, easy-to-read visual timelines.
              </p>
            </div>

            <div className="blueprint-card p-7 rounded-3xl">
              <AlertOctagon className="h-8 w-8 text-[#E11D48] mb-5" />
              <h3 className="text-lg font-black text-[#12161E] mb-2">Bottleneck Detection</h3>
              <p className="text-sm text-[#12161E]/75 leading-relaxed">
                Pinpoints the single approval queue or team handoff causing the biggest slowdown—quantifying exact days lost per case.
              </p>
            </div>

            <div className="blueprint-card p-7 rounded-3xl">
              <ShieldCheck className="h-8 w-8 text-[#059669] mb-5" />
              <h3 className="text-lg font-black text-[#12161E] mb-2">SLA Monitoring</h3>
              <p className="text-sm text-[#12161E]/75 leading-relaxed">
                Watches active workflows in real time and alerts managers hours before a customer deadline or internal SLA is breached.
              </p>
            </div>

            <div className="blueprint-card p-7 rounded-3xl">
              <Layers className="h-8 w-8 text-[#0284C7] mb-5" />
              <h3 className="text-lg font-black text-[#12161E] mb-2">Process Comparison</h3>
              <p className="text-sm text-[#12161E]/75 leading-relaxed">
                Compares performance across regions, departments, and managers so you can replicate your fastest team’s habits everywhere.
              </p>
            </div>

            <div className="blueprint-card p-7 rounded-3xl">
              <Sparkles className="h-8 w-8 text-[#059669] mb-5" />
              <h3 className="text-lg font-black text-[#12161E] mb-2">AI Recommendations</h3>
              <p className="text-sm text-[#12161E]/75 leading-relaxed">
                Translates complex operational patterns into clear, practical next steps—telling leaders exactly what to streamline or automate.
              </p>
            </div>

            <div className="blueprint-card p-7 rounded-3xl">
              <Sliders className="h-8 w-8 text-[#12161E] mb-5" />
              <h3 className="text-lg font-black text-[#12161E] mb-2">Workflow Simulation</h3>
              <p className="text-sm text-[#12161E]/75 leading-relaxed">
                Lets you test staffing shifts, parallel steps, and automation rules virtually before changing how your teams operate.
              </p>
            </div>

            <div className="blueprint-card p-7 rounded-3xl">
              <BarChart3 className="h-8 w-8 text-[#0284C7] mb-5" />
              <h3 className="text-lg font-black text-[#12161E] mb-2">Performance Dashboards</h3>
              <p className="text-sm text-[#12161E]/75 leading-relaxed">
                Gives COOs and department heads a live executive command view of turnaround speed, bottleneck fixes, and efficiency gains.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: LIVE SLA EARLY-WARNING GUARDRAIL SHOWCASE */}
      <section className="py-24 px-6 border-b border-[#12161E]/12">
        <div className="max-w-5xl mx-auto bg-[#12161E] text-white rounded-3xl p-8 sm:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-400 block mb-3">
                Proactive SLA Monitoring &amp; Auto-Escalation
              </span>
              <h2 className="text-2xl sm:text-4xl font-black mb-4">
                Stop bottlenecks while they are hours old—not weeks late.
              </h2>
              <p className="text-base text-white/75 leading-relaxed mb-6">
                Instead of discovering at month-end that onboarding averaged 17 days, Anijk spots an unusually slow compliance file at Hour 24 and routes it immediately so your SLA stays intact.
              </p>

              {!slaGuardActive ? (
                <button
                  onClick={() => setSlaGuardActive(true)}
                  className="px-6 py-3.5 bg-[#0284C7] hover:bg-sky-500 text-white font-black uppercase tracking-widest text-xs rounded-xl transition-colors inline-flex items-center cursor-pointer"
                >
                  <Clock className="h-4 w-4 mr-2" /> Simulate Live SLA Early-Warning Alert
                </button>
              ) : (
                <div className="p-4 rounded-xl bg-white/10 border border-emerald-400/50 text-xs text-emerald-200 font-semibold">
                  ✓ Compliance Review for “Horizon Enterprise Corp” hit 24 hours without action — Anijk automatically notified the Compliance Lead and prevented a 5-day SLA breach.
                </div>
              )}
            </div>

            <div className="lg:col-span-5 bg-white text-[#12161E] rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#12161E]/10 pb-3">
                <span className="text-xs font-black uppercase tracking-wider">Live SLA Watchlist</span>
                <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-[#0284C7] text-[11px] font-black">
                  Real-Time
                </span>
              </div>
              <div className="text-xs space-y-3">
                <div className="p-3 rounded-xl bg-[#F6F7F4]">
                  <div className="flex justify-between font-black">
                    <span>Customer Onboarding SLA</span>
                    <span className="text-[#059669]">Target: &lt; 12 Days</span>
                  </div>
                  <span className="text-[#12161E]/60">Auto-escalates any step stalled &gt; 24 hrs</span>
                </div>
                <div className="p-3 rounded-xl bg-[#F6F7F4]">
                  <div className="flex justify-between font-black">
                    <span>Vendor Contract SLA</span>
                    <span className="text-[#059669]">Target: &lt; 7 Days</span>
                  </div>
                  <span className="text-[#12161E]/60">Fast-tracks renewals under $15K automatically</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: STATUS MEETINGS VS. ANIJK TABLE + BUILT FOR OPERATIONS LEADERSHIP */}
      <section className="py-24 px-6 bg-white border-b border-[#12161E]/12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#0284C7] text-xs font-bold uppercase tracking-widest block mb-3">
              Why Operational Leaders Upgrade
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#12161E] tracking-tight">
              Manual status meetings vs. Anijk process intelligence.
            </h2>
          </div>

          <div className="overflow-x-auto rounded-3xl border-2 border-[#12161E] shadow-xl mb-20">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#12161E] text-white text-xs uppercase tracking-widest">
                  <th className="p-5 font-bold">Operational Dimension</th>
                  <th className="p-5 font-bold text-rose-300">Guesswork &amp; Manual Spreadsheets</th>
                  <th className="p-5 font-bold text-emerald-300">With Anijk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#12161E]/10 bg-white">
                <tr>
                  <td className="p-5 font-black text-[#12161E]">Finding Bottlenecks</td>
                  <td className="p-5 text-[#12161E]/65">Weeks of interviews and subjective finger-pointing</td>
                  <td className="p-5 font-bold text-[#059669]">Pinpointed automatically down to the exact step &amp; delay</td>
                </tr>
                <tr className="bg-[#F6F7F4]">
                  <td className="p-5 font-black text-[#12161E]">Testing Process Changes</td>
                  <td className="p-5 text-[#12161E]/65">Risky live rollouts with unknown side effects</td>
                  <td className="p-5 font-bold text-[#059669]">Simulated digitally before changing a single workflow</td>
                </tr>
                <tr>
                  <td className="p-5 font-black text-[#12161E]">SLA Deadlines</td>
                  <td className="p-5 text-[#12161E]/65">Discovered after customers complain about delays</td>
                  <td className="p-5 font-bold text-[#059669]">Early alerts prevent delays before deadlines pass</td>
                </tr>
                <tr className="bg-[#F6F7F4]">
                  <td className="p-5 font-black text-[#12161E]">Long-Term Enterprise Path</td>
                  <td className="p-5 text-[#12161E]/65">Disconnected tools and repetitive manual handoffs</td>
                  <td className="p-5 font-bold text-[#059669]">Unified process mining &amp; intelligent automation</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 4 Executive Personas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="blueprint-card p-8 rounded-3xl bg-[#F6F7F4]">
              <Cpu className="h-8 w-8 text-[#0284C7] mb-5" />
              <h3 className="text-lg font-black text-[#12161E] mb-2">Chief Operating Officers</h3>
              <p className="text-sm text-[#12161E]/70 leading-relaxed">
                See where time and margin leak across every department and unlock faster company-wide execution.
              </p>
            </div>

            <div className="blueprint-card p-8 rounded-3xl bg-[#F6F7F4]">
              <Users className="h-8 w-8 text-[#059669] mb-5" />
              <h3 className="text-lg font-black text-[#12161E] mb-2">VPs of Operations</h3>
              <p className="text-sm text-[#12161E]/70 leading-relaxed">
                Eliminate cross-team handoff bottlenecks and scale customer volume without linear headcount growth.
              </p>
            </div>

            <div className="blueprint-card p-8 rounded-3xl bg-[#F6F7F4]">
              <Award className="h-8 w-8 text-[#E11D48] mb-5" />
              <h3 className="text-lg font-black text-[#12161E] mb-2">Process Excellence Leads</h3>
              <p className="text-sm text-[#12161E]/70 leading-relaxed">
                Replace months of manual process mapping with live workflow discovery and instant what-if simulations.
              </p>
            </div>

            <div className="blueprint-card p-8 rounded-3xl bg-[#F6F7F4]">
              <Building2 className="h-8 w-8 text-[#12161E] mb-5" />
              <h3 className="text-lg font-black text-[#12161E] mb-2">Enterprise Transformation</h3>
              <p className="text-sm text-[#12161E]/70 leading-relaxed">
                Identify the highest-ROI bottlenecks to automate first with measurable before-and-after proof.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: BOTTOM PRIVATE TESTING INVITATION & FOOTER */}
      <section id="early-access" className="py-28 px-6 bg-[#12161E] text-white relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 border border-sky-400/30 text-sky-400 text-xs font-bold uppercase tracking-widest mb-8">
            <TrendingUp className="h-4 w-4" />
            <span>Private Early Access Program</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black tracking-tight mb-6">
            Stop guessing where time is wasted. See your operations clearly.
          </h2>

          <p className="text-lg text-white/75 mb-12 max-w-xl mx-auto">
            Join COOs, VPs of Operations, and Business Transformation leaders in our private testing cohort. Connect your operational systems and uncover your biggest bottlenecks first.
          </p>

          <div className="max-w-lg mx-auto">
            {!submittedBottom ? (
              <form onSubmit={handleBottomSubmit} className="flex flex-col space-y-4">
                <input
                  type="email"
                  required
                  value={bottomEmail}
                  onChange={(e) => setBottomEmail(e.target.value)}
                  placeholder="Enter your work email address..."
                  className="w-full px-6 py-4 rounded-2xl bg-white text-[#12161E] placeholder-[#12161E]/45 font-bold text-center text-base focus:outline-none focus:ring-4 focus:ring-[#0284C7]"
                />
                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-[#0284C7] hover:bg-sky-500 text-white font-black uppercase tracking-widest text-sm transition-colors flex items-center justify-center cursor-pointer shadow-xl"
                >
                  Join Private Testing <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </form>
            ) : (
              <div className="p-8 rounded-3xl bg-white text-[#12161E] text-center border-2 border-[#059669] shadow-2xl">
                <CheckCircle2 className="h-12 w-12 text-[#059669] mx-auto mb-4" />
                <h4 className="font-black text-xl uppercase tracking-wide mb-2">
                  Private Testing Spot Reserved
                </h4>
                <p className="text-sm text-[#12161E]/80">
                  Thank you for requesting early access to Anijk. Our implementation specialists will reach out to your team shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 bg-[#F6F7F4] border-t border-[#12161E]/12 text-xs text-[#12161E]/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2.5">
            <GitBranch className="h-4 w-4 text-[#0284C7]" />
            <span className="font-black uppercase tracking-widest text-[#12161E]">Anijk</span>
          </div>
          <p className="font-medium">
            &copy; 2026 Anijk Inc. Business Process Intelligence, Bottleneck Discovery &amp; Workflow Simulation.
          </p>
        </div>
      </footer>

    </div>
  );
}