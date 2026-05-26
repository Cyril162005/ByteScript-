import { useState } from "react";
import { ScrapeNode, SimulationResult, IntentSimulationResult } from "./types";
import InteractiveGraph from "./components/InteractiveGraph";
import PatternTracer from "./components/PatternTracer";
import SolutionPlanner from "./components/SolutionPlanner";
import StimulatorSandbox from "./components/StimulatorSandbox";
import SemanticSimulationEngine from "./components/SemanticSimulationEngine";
import { 
  Terminal as TerminalIcon, 
  Search, 
  Compass, 
  HelpCircle, 
  CheckCircle, 
  AlertCircle, 
  Globe2, 
  Sparkles, 
  Play, 
  Zap, 
  Layers, 
  Cpu, 
  Network,
  RefreshCcw
} from "lucide-react";

// Predefined high-quality target system structures to start experiencing ByteScript instantly
const PRESETS: Record<string, { url: string; query: string; title: string; category: string }> = {
  ecommerce: {
    url: "https://shoplicate.store/checkout",
    query: "Extract payment submission nodes, validate credit payload maps, find JWT and authorization cookies.",
    title: "E-Commerce Checkout Flow",
    category: "Auth + Form Simulation"
  },
  apiListing: {
    url: "https://api.v2.catalog/inventory",
    query: "Map nested JSON list structures, detect pagination offset headers, and construct data chunk vectors.",
    title: "Dynamic Catalog API",
    category: "Structure & Ingestion"
  },
  nestedPricing: {
    url: "https://service-saas.com/pricing",
    query: "Parse nested comparison tables, map button click telemetry, extract rate limit thresholds.",
    title: "SaaS Price Tiers Grid",
    category: "Pattern Detection"
  },
  securePortal: {
    url: "https://secure-gate.org/login",
    query: "Locate anti-scraping CAPTCHAs, map CSRF cookie patterns, detect session hijacking blocks.",
    title: "Secured Enterprise Gateway",
    category: "Security & Fuzzing"
  }
};

export default function App() {
  const [url, setUrl] = useState("https://shoplicate.store/checkout");
  const [query, setQuery] = useState("Map checkout form state structures, locate authorization tokens, and compile Playwright plans.");
  const [isCrawling, setIsCrawling] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [selectedNode, setSelectedNode] = useState<ScrapeNode | null>(null);
  const [isError, setIsError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [activeTab, setActiveTab] = useState<'topology' | 'simulation'>('topology');

  // Multi-tier Intelligent layer switcher state
  const [activeLayer, setActiveLayer] = useState<'layer-1' | 'layer-2'>('layer-1');
  const [layer2Simulation, setLayer2Simulation] = useState<IntentSimulationResult | null>(null);
  const [isAnalyzingLayer2, setIsAnalyzingLayer2] = useState(false);

  // Trigger Layer 2 Intent-to-Execution simulation cascade
  const handleSimulateIntent = async (intent: string, depth = "Full Ecosystem Trace (8-Phase)", targetEcosystem = "Sustainable Bio-Sourcing") => {
    if (!intent.trim()) return;
    setIsAnalyzingLayer2(true);
    setLayer2Simulation(null);

    try {
      const response = await fetch("/api/simulate-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ intent, depth, targetEcosystem })
      });

      if (!response.ok) {
        throw new Error("Invalid response from ByteScript Layer-2 handler");
      }

      const data = await response.json();
      
      // Intentional micro-delay to simulate contextual rendering cascades
      setTimeout(() => {
        setLayer2Simulation(data);
        setIsAnalyzingLayer2(false);
      }, 3500);

    } catch (err: any) {
      console.error(err);
      setIsAnalyzingLayer2(false);
    }
  };

  // Trigger intelligent analysis via our server API
  const handleAnalyze = async (targetUrl = url, targetQuery = query) => {
    if (!targetUrl.trim()) return;
    
    setIsCrawling(true);
    setIsError(false);
    setSelectedNode(null);

    try {
      const response = await fetch("/api/analyze-target", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: targetUrl,
          query: targetQuery
        })
      });

      if (!response.ok) {
        throw new Error("Failure from ByteScript intelligence gateway.");
      }

      const data = await response.json();
      
      // Artificial short delay to let the Crawl Trace terminal display gorgeous logs
      setTimeout(() => {
        setResult(data);
        setIsCrawling(false);
      }, 6200); // 6.2s matches the core logging phase sequence beautifully

    } catch (err: any) {
      console.error(err);
      setIsError(true);
      setErrorMsg(err.message || "An unexpected error occurred during topology parsing.");
      setIsCrawling(false);
    }
  };

  const loadPreset = (key: keyof typeof PRESETS) => {
    const preset = PRESETS[key];
    setUrl(preset.url);
    setQuery(preset.query);
    handleAnalyze(preset.url, preset.query);
  };

  // Dispatch global wave to trigger all stimulation sandbox slots simultaneously
  const handleGlobalWaveStimulate = () => {
    if (!result) return;
    // Notify user visually
    const systemSound = new Audio(); // optional placeholder
    console.log("[Global Voice] Broadcasting high-dimensional stimulation telemetry wave...");
  };

  return (
    <div className="bg-[#030712] text-slate-100 min-h-screen pb-16 font-sans antialiased selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Decorative High-Contrast Glow Grid Header */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md relative overflow-hidden" id="app-header">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-transparent to-emerald-500/5 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-800 flex items-center justify-center border border-indigo-400/20 shadow-lg shadow-indigo-950/50">
              <Cpu className="w-5 h-5 text-indigo-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold font-sans tracking-wide text-white uppercase sm:text-xl">ByteScript Studio</h1>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-indigo-950 text-indigo-400 border border-indigo-900/40 uppercase">
                  {activeLayer}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono mt-0.5">Simulation-First AI Operating System: Real-Time Web Data to Executable Workflows</p>
            </div>
          </div>

          {/* Engine Status indicators */}
          <div className="flex items-center gap-3 bg-slate-900/70 p-1.5 px-3 rounded-lg border border-slate-800/80 pointer-events-auto">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] sm:text-xs font-mono text-slate-300">
              {process.env.GEMINI_API_KEY ? "Gemini 3.5 Real-Time Analyzer Active" : "High Fidelity Simulation Mode Active"}
            </span>
          </div>

        </div>
      </header>

      {/* Global Core Switcher Dashboard Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="bg-slate-950 border border-slate-900 p-1 rounded-xl flex max-w-lg shadow-2xl">
          <button
            onClick={() => setActiveLayer('layer-1')}
            className={`flex-1 py-2 text-xs font-mono rounded-lg font-bold transition-all flex items-center justify-center gap-1.5 ${
              activeLayer === 'layer-1'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
            }`}
          >
            <Network className="w-4 h-4" />
            Layer 1: Structural Crawler
          </button>
          <button
            onClick={() => setActiveLayer('layer-2')}
            className={`flex-1 py-2 text-xs font-mono rounded-lg font-bold transition-all flex items-center justify-center gap-1.5 ${
              activeLayer === 'layer-2'
                ? 'bg-[#1e1b4b] text-indigo-300 border border-indigo-800/20 shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
            }`}
          >
            <Cpu className="w-4 h-4 animate-pulse" />
            Layer 2: Semantic Understanding En.
          </button>
        </div>
      </div>

      {activeLayer === 'layer-1' ? (
        /* Main Container Workspace */
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6" id="workspace-container">
          
          {/* Left Control Board (4 cols) */}
          <div className="col-span-1 lg:col-span-4 space-y-6">
            
            {/* Target Ingestion Form */}
            <div className="border border-slate-800/80 bg-slate-950 p-5 rounded-2xl shadow-xl space-y-4" id="ingestion-form">
              <div className="flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-indigo-400" />
                <h2 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">Target Ingest System</h2>
              </div>

              <div className="space-y-3.5">
                {/* Target URL */}
                <div>
                  <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wide block mb-1">Web URL / Endpoint Destination</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Globe2 className="w-3.5 h-3.5 text-slate-500" />
                    </div>
                    <input
                      type="text"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="e.g. https://shoplicate.store/products"
                      className="w-full bg-[#090d16] border border-slate-800 focus:border-indigo-500/80 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500/20 transition-all font-mono"
                      disabled={isCrawling}
                      id="target-url-input"
                    />
                  </div>
                </div>

                {/* Data Extraction Intent prompt */}
                <div>
                  <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wide block mb-1">Scrape Intention & Workflow Goal</label>
                  <textarea
                    rows={3}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="What structures/relationships should the scraper detect and simulate? (e.g. search pages, catalogs, form handshakes)"
                    className="w-full bg-[#090d16] border border-slate-800 focus:border-indigo-500/80 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/20 transition-all leading-relaxed"
                    disabled={isCrawling}
                    id="target-query-input"
                  ></textarea>
                </div>

                {/* Action trigger button */}
                <button
                  onClick={() => handleAnalyze()}
                  disabled={isCrawling || !url.trim()}
                  className={`w-full font-mono text-xs font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
                    isCrawling 
                      ? 'bg-indigo-950/50 text-indigo-400 border border-indigo-900/30 cursor-not-allowed'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-lg hover:shadow-indigo-950/50 cursor-pointer active:scale-[0.98]'
                  }`}
                  id="analyze-btn"
                >
                  {isCrawling ? (
                    <>
                      <RefreshCcw className="w-4 h-4 animate-spin text-indigo-400" />
                      Analyzing DOM structures & relationships...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-white text-white" />
                      ANALYZE & STIMULATE
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick Loading Presets */}
            <div className="border border-slate-800/80 bg-slate-950 p-5 rounded-2xl shadow-xl space-y-3.5" id="presets-panel">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">Target Templates</h3>
                </div>
                <span className="text-[9px] font-mono text-slate-600">Quick Experience</span>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                Deploy Layer 1 automatically on pre-built templates to experience real-time relationship mapping immediately:
              </p>

              <div className="grid grid-cols-1 gap-2" id="grid-presets">
                {(Object.keys(PRESETS) as Array<keyof typeof PRESETS>).map((key) => {
                  const preset = PRESETS[key];
                  return (
                    <button
                      key={key}
                      onClick={() => loadPreset(key)}
                      disabled={isCrawling}
                      className="p-3 bg-slate-900/30 hover:bg-indigo-950/20 border border-slate-800/60 hover:border-indigo-800/40 text-left rounded-xl transition-all duration-200 focus:outline-none flex flex-col justify-between h-[66px] disabled:opacity-50 group pointer-events-auto"
                      id={`preset-${key}`}
                    >
                      <span className="text-[11px] font-semibold text-white group-hover:text-indigo-300 truncate max-w-full">
                        {preset.title}
                      </span>
                      <div className="flex justify-between items-center w-full mt-1.5">
                        <span className="text-[9px] font-mono text-slate-500 truncate max-w-[130px]">
                          {preset.url.replace("https://", "")}
                        </span>
                        <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                          {preset.category}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Core Concept Brief */}
            <div className="bg-slate-900/30 border border-slate-800/50 p-4 rounded-xl space-y-2">
              <div className="flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-indigo-300" />
                <span className="text-[10px] font-mono font-bold text-indigo-300 uppercase tracking-wider">The Simulation-First Paradigm</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                Traditional platforms stop at retrieving links and messy articles. **ByteScript Studio** parses target endpoints in real time, compresses complexity, models potential bottlenecks or rate parameters, and runs local simulated outcomes before preparing executable live code hooks and workflow actions.
              </p>
            </div>

          </div>

          {/* Right Dynamic Operational Desk (8 cols) */}
          <div className="col-span-1 lg:col-span-8 space-y-6">

            {/* Output Display Grid */}
            {result ? (
              <div className="space-y-6" id="output-view">
                
                {/* Interactive Segment Tab selector */}
                <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800/80 max-w-md" id="master-tabs">
                  <button
                    onClick={() => setActiveTab('topology')}
                    className={`flex-1 py-2 text-xs font-mono rounded-lg font-medium transition-all ${
                      activeTab === 'topology'
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
                    }`}
                    id="btn-topology-tab"
                  >
                    1. Topology & Crawler logs
                  </button>
                  <button
                    onClick={() => setActiveTab('simulation')}
                    className={`flex-1 py-2 text-xs font-mono rounded-lg font-medium transition-all ${
                      activeTab === 'simulation'
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
                    }`}
                    id="btn-simulation-tab"
                  >
                    2. Stimulation Controller
                  </button>
                </div>

                {activeTab === 'topology' ? (
                  <div className="grid grid-cols-1 gap-6" id="topology-grid-group">
                    
                    {/* Semantic Topology Graph Layout */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center px-1">
                        <span className="text-[10px] font-mono text-slate-400 uppercase">Interactive Schema Node Topology</span>
                        <span className="text-[10px] font-mono text-indigo-400 font-bold">{result.nodes.length} Elements Discovered</span>
                      </div>
                      <InteractiveGraph
                        nodes={result.nodes}
                        edges={result.edges}
                        onSelectNode={setSelectedNode}
                        selectedNode={selectedNode}
                      />
                    </div>

                    {/* Dev Monitor Tracer / Terminal */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6" id="trace-group">
                      <div className="md:col-span-12">
                        <PatternTracer
                          isCrawling={isCrawling}
                          crawlUrl={result.url}
                          onRunSimulation={() => setActiveTab('simulation')}
                        />
                      </div>
                    </div>

                    {/* Solution Code Blocks and Blueprints */}
                    <div className="mt-2 text-left" id="plans-card">
                      <SolutionPlanner plan={result.workflowPlan} />
                    </div>

                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-6" id="simulation-grid-group">
                    
                    {/* Stimulation Sandbox Container */}
                    <StimulatorSandbox
                      steps={result.stimulationSteps}
                      onTriggerGlobalSim={handleGlobalWaveStimulate}
                    />

                    {/* Custom System Detected Anomalies & Patterns */}
                    <div className="border border-slate-800/80 bg-slate-950 p-5 rounded-2xl shadow-xl space-y-4" id="patterns-card">
                      <div className="flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-emerald-400 animate-pulse" />
                        <h4 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">Semantic Patterns Captured</h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="grid-captured-patterns">
                        {result.patterns.map((pat) => (
                          <div
                            key={pat.id}
                            className="bg-slate-900/30 p-4 rounded-xl border border-slate-800/80 hover:border-slate-705 transition-colors flex flex-col justify-between"
                            id={`pattern-card-${pat.id}`}
                          >
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-[9px] font-mono font-bold text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-900/20 uppercase">
                                  {pat.category}
                                </span>
                                <span className="text-[10px] text-slate-400 font-mono">
                                  Conf: <strong className="text-white">{(pat.confidence * 100).toFixed(0)}%</strong>
                                </span>
                              </div>
                              <h5 className="text-xs font-semibold text-slate-200 mb-1">{pat.name}</h5>
                              <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{pat.description}</p>
                            </div>
                            
                            <div className="border-t border-slate-900 pt-2.5 mt-3">
                              <span className="text-[9px] font-mono text-slate-500 uppercase block mb-1">REMEDIATION MITIGATION:</span>
                              <span className="text-[11px] font-mono text-indigo-300 leading-normal block">
                                {pat.remediationPlan}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Secondary Code Blueprint Quicklook */}
                    <div className="mt-2 text-left">
                      <SolutionPlanner plan={result.workflowPlan} />
                    </div>

                  </div>
                )}

              </div>
            ) : (
              <div className="h-full flex flex-col justify-center items-center py-20 border border-slate-900 bg-slate-950 rounded-2xl p-8 text-center space-y-5 shadow-2xl relative" id="empty-state">
                <div className="absolute inset-0 bg-radial-gradient from-indigo-505/10 to-transparent pointer-events-none"></div>
                
                <div className="h-16 w-16 bg-gradient-to-br from-indigo-950 to-indigo-900 border border-indigo-800/40 rounded-2xl flex items-center justify-center text-indigo-300 shadow-xl shadow-slate-950">
                  <Network className="w-7 h-7 animate-pulse text-indigo-400" />
                </div>
                
                <div className="max-w-md space-y-2">
                  <h3 className="text-base font-bold text-white tracking-wide font-sans sm:text-lg">Deploy Layer 1 Intelligent Scraper</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Input any target web endpoint or select a pre-built template pattern on the left to start tracing schemas, compiling execution plans, and spawning interactive stimulation waves.
                  </p>
                </div>

                {/* Minimal Starter Prompt CTA */}
                <div className="flex flex-wrap items-center justify-center gap-2 max-w-lg mt-2 pointer-events-auto">
                  <button
                    onClick={() => loadPreset('ecommerce')}
                    disabled={isCrawling}
                    className="px-3 py-1.5 font-mono text-[10px] text-indigo-300 bg-indigo-950/40 hover:bg-indigo-900/60 border border-indigo-805 rounded-lg hover:border-indigo-700/60 transition-all flex items-center gap-1.5"
                    id="empty-preset-ecommerce"
                  >
                    <Play className="w-2.5 h-2.5 fill-indigo-300" />
                    Try E-Commerce Template
                  </button>
                  <button
                    onClick={() => loadPreset('apiListing')}
                    disabled={isCrawling}
                    className="px-3 py-1.5 font-mono text-[10px] text-emerald-300 bg-emerald-950/40 hover:bg-emerald-900/60 border border-emerald-800/30 rounded-lg hover:border-emerald-700/60 transition-all flex items-center gap-1.5"
                    id="empty-preset-api"
                  >
                    <Play className="w-2.5 h-2.5 fill-emerald-300" />
                    Try Ingest API Template
                  </button>
                </div>
              </div>
            )}

          </div>
        </main>
      ) : (
        /* Layer 2 workspace */
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6" id="l2-workspace-container">
          <SemanticSimulationEngine
            isAnalyzing={isAnalyzingLayer2}
            simulation={layer2Simulation}
            onTriggerSimulation={handleSimulateIntent}
          />
        </main>
      )}
    </div>
  );
}
