import { useState } from "react";
import { StimulationStep } from "../types";
import { Zap, Play, CheckCircle, AlertTriangle, Disc, ArrowRightLeft, ShieldMinus } from "lucide-react";

interface StimulatorSandboxProps {
  steps: StimulationStep[];
  onTriggerGlobalSim: () => void;
}

export default function StimulatorSandbox({ steps, onTriggerGlobalSim }: StimulatorSandboxProps) {
  const [activeStepId, setActiveStepId] = useState<string | null>(null);
  const [firingStepId, setFiringStepId] = useState<string | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Record<string, 'success' | 'failed' | 'rate-limited'>>({});

  const startStimulation = (step: StimulationStep) => {
    setFiringStepId(step.id);
    setActiveStepId(step.id);
    
    setTimeout(() => {
      setFiringStepId(null);
      let outcome: 'success' | 'failed' | 'rate-limited' = 'success';
      if (step.outcomeType === 'rate-limited') outcome = 'rate-limited';
      if (step.outcomeType === 'blocked') outcome = 'failed';
      
      setCompletedSteps(prev => ({
        ...prev,
        [step.id]: outcome
      }));
    }, step.expectedResponseTime);
  };

  const getStatusIcon = (step: StimulationStep) => {
    const status = completedSteps[step.id];
    if (firingStepId === step.id) {
      return <Disc className="w-4 h-4 text-indigo-400 animate-spin" />;
    }
    if (!status) {
      return <Play className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-400 group-hover:scale-110 transition-transform" />;
    }
    if (status === 'success') {
      return <CheckCircle className="w-4 h-4 text-emerald-400" />;
    }
    if (status === 'rate-limited') {
      return <AlertTriangle className="w-4 h-4 text-amber-400 animate-bounce" />;
    }
    return <ShieldMinus className="w-4 h-4 text-rose-400" />;
  };

  const getOutcomeStyle = (type: string) => {
    switch (type) {
      case 'success':
      case 'processed':
        return 'text-emerald-400 border-emerald-950/40 bg-emerald-950/20';
      case 'rate-limited':
        return 'text-amber-400 border-amber-950/40 bg-amber-950/20';
      default:
        return 'text-rose-400 border-rose-950/40 bg-rose-950/20';
    }
  };

  return (
    <div className="border border-slate-800/80 bg-slate-950 rounded-xl overflow-hidden shadow-2xl h-full flex flex-col" id="sandbox-panel">
      {/* Sandbox Header */}
      <div className="p-4 bg-slate-900/40 border-b border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400 animate-pulse" />
            <h3 className="text-sm font-semibold text-white tracking-wide">Real-Time Stimulation Controller</h3>
          </div>
          <p className="text-[11px] font-mono text-slate-400 mt-0.5">Simplify the target workspace by dispatching live transactional signals.</p>
        </div>

        <button
          onClick={onTriggerGlobalSim}
          className="text-xs font-mono font-medium text-amber-300 hover:text-slate-900 bg-amber-500/10 hover:bg-amber-400 border border-amber-500/30 hover:border-transparent px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 shrink-0"
          id="trigger-all-simulation"
        >
          <Zap className="w-3.5 h-3.5" />
          DISPATCH GLOBAL WAVE
        </button>
      </div>

      {/* Main Interactive Grid */}
      <div className="flex-1 p-4 overflow-y-auto max-h-[460px] sm:max-h-none space-y-3">
        {steps.length === 0 ? (
          <div className="text-center p-8 text-xs font-mono text-slate-500 h-[180px] flex flex-col justify-center items-center">
            <ArrowRightLeft className="w-6 h-6 text-slate-700 mb-1.5" />
            No stimulation coordinates configured. Ingest a layout structure to generate interactive sandboxes.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Left Steps List (5 cols) */}
            <div className="md:col-span-6 space-y-2">
              <span className="text-[10px] font-mono font-bold text-slate-500 tracking-wider block mb-1">STRENGTH WAVELENGTHS</span>
              
              {steps.map((step) => {
                const isActive = activeStepId === step.id;
                const completed = completedSteps[step.id];

                return (
                  <div
                    key={step.id}
                    onClick={() => startStimulation(step)}
                    className={`p-3 rounded-lg border text-left cursor-pointer transition-all duration-200 group flex items-center justify-between gap-3 ${
                      isActive
                        ? 'border-indigo-500 bg-indigo-950/25 shadow-md shadow-indigo-950/50'
                        : 'border-slate-800/70 hover:border-slate-700 bg-slate-900/40 hover:bg-slate-900/80'
                    }`}
                    id={`step-card-${step.id}`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] font-mono font-bold text-indigo-400 py-0.5 px-1 bg-indigo-950/60 rounded max-w-[50px] truncate">
                          {step.id}
                        </span>
                        <h4 className="text-xs font-semibold text-slate-200 truncate group-hover:text-white">
                          {step.action}
                        </h4>
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-[10px] text-slate-400 font-mono">
                        <span>Latency: <code className="text-slate-300">{step.expectedResponseTime}ms</code></span>
                        <span>•</span>
                        <span className="capitalize">Route: {step.outcomeType}</span>
                      </div>
                    </div>

                    <div className="p-1.5 bg-slate-950 group-hover:bg-slate-900 rounded-md border border-slate-850">
                      {getStatusIcon(step)}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Detailed Inspector Output (7 cols) */}
            <div className="md:col-span-6 flex flex-col">
              <span className="text-[10px] font-mono font-bold text-slate-500 tracking-wider block mb-1">STIMULATION ANALYZER SIGNAL</span>
              
              {activeStepId ? (
                (() => {
                  const selectedStep = steps.find(s => s.id === activeStepId);
                  if (!selectedStep) return null;
                  const isFiring = firingStepId === selectedStep.id;
                  const status = completedSteps[selectedStep.id];

                  return (
                    <div className="border border-slate-850 p-4 rounded-xl bg-[#090d16] flex-1 flex flex-col justify-between space-y-3" id="live-analyzer">
                      <div>
                        {/* Title Row */}
                        <div className="flex items-center justify-between border-b border-slate-900 pb-2.5">
                          <span className="text-[11px] font-semibold text-indigo-300 font-mono">
                            Trace: {selectedStep.id}
                          </span>
                          <span className={`text-[9px] py-0.5 px-1.5 rounded-full border font-mono font-bold ${getOutcomeStyle(selectedStep.outcomeType)}`}>
                            {selectedStep.outcomeType.toUpperCase()}
                          </span>
                        </div>

                        {/* Interactive Execution Details */}
                        <div className="mt-3 space-y-2.5">
                          <div>
                            <span className="text-[10px] font-mono text-slate-500 uppercase block">Action Intercepted</span>
                            <span className="text-xs font-semibold text-slate-200">{selectedStep.action}</span>
                          </div>

                          <div>
                            <span className="text-[10px] font-mono text-slate-500 uppercase block">Payload Schema dispatched</span>
                            <pre className="text-[10.5px] font-mono text-emerald-400 bg-slate-950 p-2 rounded-lg border border-slate-900 overflow-x-auto select-all select-text max-h-[85px]">
                              <code>{selectedStep.payload}</code>
                            </pre>
                          </div>

                          <div>
                            <span className="text-[10px] font-mono text-slate-500 uppercase block">Real-time Plan Explanation</span>
                            <p className="text-xs text-slate-300 leading-relaxed font-sans mt-0.5">
                              {selectedStep.explanation}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Execution feedback log */}
                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-900/60 mt-4">
                        {isFiring ? (
                          <div className="space-y-1.5 animate-pulse">
                            <div className="flex justify-between text-[10px] font-mono text-slate-400">
                              <span>TRANSCEIVER PULSING SIGNAL...</span>
                              <span>{selectedStep.expectedResponseTime}ms limit</span>
                            </div>
                            <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-indigo-500 h-full rounded-full animate-[loading_1s_ease-in-out_infinite]" style={{ width: '60%' }}></div>
                            </div>
                          </div>
                        ) : status ? (
                          <div className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${status === 'success' ? 'bg-emerald-400' : 'bg-rose-500'}`}></span>
                            <span className="text-xs font-mono text-slate-300">
                              Transaction resolved in <strong className="text-white">{selectedStep.expectedResponseTime}ms</strong>. Trace logs stored to semantic vector index.
                            </span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-slate-600 animate-ping"></span>
                            <span className="text-[11px] font-mono text-slate-500">
                              Standing by. Click "DISPATCH" or run individual commands to stimulate target endpoints.
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()
              ) : (
                <div className="border border-dashed border-slate-800 p-6 rounded-xl flex-1 flex flex-col justify-center items-center text-center text-slate-500 font-mono text-xs">
                  <Play className="w-8 h-8 text-slate-700 mb-2 animate-pulse" />
                  Select any active wavelength pathway sequence to investigate payload schemas, response latencies, and transaction logs.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
