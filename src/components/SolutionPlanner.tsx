import { useState } from "react";
import { WorkflowPlan } from "../types";
import { BookOpen, Copy, Check, FileCode, Award, Archive, Cpu } from "lucide-react";

interface SolutionPlannerProps {
  plan: WorkflowPlan | null;
}

export default function SolutionPlanner({ plan }: SolutionPlannerProps) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'crawler' | 'rag' | 'model'>('crawler');

  if (!plan) {
    return (
      <div className="border border-slate-800 bg-slate-900/40 rounded-xl p-8 text-center text-slate-500 h-full flex flex-col justify-center items-center font-mono text-xs">
        <BookOpen className="w-8 h-8 text-slate-600 mb-2 animate-bounce" />
        No simulation runtime compiled yet. Analyze a target to generate production-grade crawlers and real-time ingestion blueprints.
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(plan.crawlerCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="border border-slate-800/80 bg-slate-950 rounded-xl overflow-hidden shadow-2xl h-full flex flex-col" id="planner-panel">
      {/* Blueprint Header */}
      <div className="bg-slate-900/50 p-4 border-b border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-400" />
            <h3 className="text-sm font-semibold text-white tracking-wide">{plan.title}</h3>
          </div>
          <p className="text-[11px] font-mono text-slate-400 mt-0.5">Goal: {plan.runtimeGoal}</p>
        </div>
        
        {/* Technology Stack Badges */}
        <div className="flex flex-wrap gap-1.5" id="tech-stack-badges">
          {plan.technologyStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-[9px] font-mono bg-indigo-950/60 text-indigo-300 border border-indigo-800/55"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Selector Tabs */}
      <div className="flex bg-slate-900 border-b border-slate-800 overflow-x-auto">
        <button
          onClick={() => setActiveTab('crawler')}
          className={`px-4 py-2 text-xs font-mono border-b-2 transition-colors flex items-center gap-2 shrink-0 ${
            activeTab === 'crawler'
              ? 'border-indigo-500 bg-slate-950 text-indigo-300'
              : 'border-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-800/40'
          }`}
          id="tab-crawler"
        >
          <FileCode className="w-3.5 h-3.5" />
          Autonomous Crawler Code
        </button>
        <button
          onClick={() => setActiveTab('rag')}
          className={`px-4 py-2 text-xs font-mono border-b-2 transition-colors flex items-center gap-2 shrink-0 ${
            activeTab === 'rag'
              ? 'border-indigo-500 bg-slate-950 text-indigo-300'
              : 'border-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-800/40'
          }`}
          id="tab-rag"
        >
          <Archive className="w-3.5 h-3.5" />
          Semantic Vector & RAG Plan
        </button>
        <button
          onClick={() => setActiveTab('model')}
          className={`px-4 py-2 text-xs font-mono border-b-2 transition-colors flex items-center gap-2 shrink-0 ${
            activeTab === 'model'
              ? 'border-indigo-500 bg-slate-950 text-indigo-300'
              : 'border-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-800/40'
          }`}
          id="tab-model"
        >
          <Cpu className="w-3.5 h-3.5" />
          Simulation Core Model
        </button>
      </div>

      {/* Code / Content Area */}
      <div className="flex-1 p-4 overflow-y-auto bg-slate-950 max-h-[400px] sm:max-h-none">
        {activeTab === 'crawler' && (
          <div className="relative h-full flex flex-col justify-between">
            <div className="absolute top-2 right-2">
              <button
                onClick={handleCopy}
                className="p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-705 text-slate-400 hover:text-slate-100 rounded-lg transition-all flex items-center gap-1.5"
                title="Copy Code"
                id="copy-code-btn"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-[10px] text-emerald-400 font-mono font-medium">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-mono font-medium">Copy</span>
                  </>
                )}
              </button>
            </div>
            
            <pre className="text-xs font-mono text-slate-300 bg-slate-950 p-4 rounded-lg overflow-x-auto leading-relaxed border border-slate-900 select-text max-h-[360px]">
              <code>{plan.crawlerCode}</code>
            </pre>
            
            <p className="text-[10px] font-mono text-slate-500 mt-2 bg-slate-900/40 px-3 py-2 rounded border border-slate-800/60">
              ⚡ *To run this locally, install Playwright:* <code className="text-violet-400 bg-black/40 px-1 py-0.5 rounded">npm i playwright</code> and execute using Node.js directly.
            </p>
          </div>
        )}

        {activeTab === 'rag' && (
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-semibold text-indigo-400 uppercase tracking-wider">Semantic Parsing & Embeddings Infrastructure</h4>
            <div className="bg-[#090d16] p-4 rounded-xl border border-indigo-950/60 leading-relaxed text-slate-300">
              <div className="whitespace-pre-wrap font-sans text-xs sm:text-sm">
                {plan.ragIngestionPlan}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-slate-800 p-3.5 rounded-xl bg-slate-900/20">
                <span className="text-[10px] font-mono text-indigo-400 font-semibold uppercase block mb-1">Vector DB Target</span>
                <p className="text-xs text-slate-300">
                  By default, index hashes are synchronized against Weaviate and Qdrant database namespaces, allowing high-speed cosine relevancy validations.
                </p>
              </div>
              <div className="border border-slate-800 p-3.5 rounded-xl bg-slate-900/20">
                <span className="text-[10px] font-mono text-indigo-400 font-semibold uppercase block mb-1">RAG Context Threshold</span>
                <p className="text-xs text-slate-300">
                  Minimum similarity bounds configured at <code className="text-indigo-400 bg-indigo-950/50 px-1 py-0.5 rounded font-mono">0.78</code>, preventing out-of-distribution queries from bleeding into pipelines.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'model' && (
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-wider">State Model & Simulation Metrics</h4>
            <div className="bg-[#090d16] p-4 rounded-xl border border-emerald-950/60 text-slate-300 text-xs sm:text-sm leading-relaxed">
              <p className="mb-2 font-mono text-indigo-300">Runtime Orchestration Flow:</p>
              <p className="text-slate-300 leading-relaxed">
                {plan.simulationModel}
              </p>
            </div>

            <div className="border border-slate-800 bg-slate-900/20 p-4 rounded-xl space-y-2">
              <h5 className="text-xs font-mono font-semibold text-slate-200">Stimulation Matrix Loop:</h5>
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800/80">
                  <span className="block text-indigo-400 font-bold mb-0.5">INPUT</span>
                  <span className="text-[10.5px] text-slate-400">Query Payload</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800/80">
                  <span className="block text-emerald-400 font-bold mb-0.5">SIMULATED</span>
                  <span className="text-[10.5px] text-slate-400">Dynamic Behavior</span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800/80">
                  <span className="block text-cyan-400 font-bold mb-0.5">PLAN</span>
                  <span className="text-[10.5px] text-slate-400">Workflow Solution</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
