import React, { useState, useEffect } from "react";
import { 
  IntentSimulationResult, 
  ContextualCascadeNode, 
  SimulatedTask, 
  AutomationTrigger, 
  WorkflowSchedule, 
  SimulatedDocument, 
  SimulatedCode, 
  DashboardMetric 
} from "../types";
import { 
  Sparkles, 
  TrendingUp, 
  CheckSquare, 
  Square, 
  Activity, 
  Clock, 
  FileText, 
  Code, 
  Globe, 
  Zap, 
  Layers, 
  Plus, 
  Check, 
  Play, 
  X, 
  Search, 
  AlertCircle,
  Briefcase,
  ChevronRight,
  User,
  ExternalLink,
  Edit2,
  Terminal,
  Sliders,
  Database,
  Layers2,
  Cpu,
  Globe2,
  GitBranch,
  Settings,
  HelpCircle,
  ArrowRight
} from "lucide-react";

interface SemanticSimulationEngineProps {
  isAnalyzing: boolean;
  simulation: IntentSimulationResult | null;
  onTriggerSimulation: (intent: string, depth: string, targetEcosystem: string) => void;
}

const PRESET_INTENTS = [
  {
    title: "sustainable cork sneakers",
    text: "Help me launch a premium modular sneaker brand made of bio-cork and ocean plastics.",
    desc: "Simulates bio-soles, direct Portugal trade, 73% margin unit model.",
    ecosystem: "Sustainable Bio-Sourcing",
    depth: "Full Ecosystem Trace (8-Phase)"
  },
  {
    title: "arbitrage flash trading bot",
    text: "Create a real-time decentralized arbitrage flashbot detecting price differences.",
    desc: "Simulates RPC latency, gas estimators, smart contracts, Sharpe KPIs.",
    ecosystem: "Crypto / Decentralized Finance",
    depth: "Full Ecosystem Trace (8-Phase)"
  },
  {
    title: "personalized cold email logistics",
    text: "Launch an automated cold outreach CRM with agent intelligence and pipeline triggers.",
    desc: "Simulates email relays, programmatic scraping nodes, webhook pipelines.",
    ecosystem: "CRM / Webhook Automation",
    depth: "Full Ecosystem Trace (8-Phase)"
  }
];

const STREAMING_LINES = [
  { text: "[System Initiated] Spawning asynchronous Layer-2 dynamic pipeline workers...", delay: 100 },
  { text: "[Crawl Ingest] Targeting authoritative vectors for specified search query domain...", delay: 400 },
  { text: "[Context Compactor] Extracting landing summaries, supplier tables, API routes, and structural rules...", delay: 800 },
  { text: "[Compacted Facts] Feed compacted into dynamic LLM inference context (Gaussian intervals set)...", delay: 1200 },
  { text: "[Deconstruction Engine] Structuring nodes into Inputs, Processes, Constraints, and Outputs...", delay: 1600 },
  { text: "[Cascade Assembler] Organising 8-phase reasoning cascade (market, sourcing, pricing, ads)...", delay: 2000 },
  { text: "[Webhook Integrator] Wiring autonomous post-transaction triggers and delivery hooks...", delay: 2400 },
  { text: "[Code Synthesizer] Writing customized TypeScript Stripe hook & python bid optimizers...", delay: 2800 },
  { text: "[Dashboard Compiler] Calculating unit gross margin and first-year cash-growth trajectories...", delay: 3100 },
  { text: "[Success] Interactive virtual workspace assembled cleanly. Dissolving console to Canvas active state.", delay: 3400 }
];

export default function SemanticSimulationEngine({
  isAnalyzing,
  simulation,
  onTriggerSimulation
}: SemanticSimulationEngineProps) {
  const [inputText, setInputText] = useState("");
  const [activeSubTab, setActiveSubTab] = useState<'cascade' | 'tasks' | 'automations' | 'schedules' | 'documents' | 'code' | 'dashboard'>('cascade');
  
  // Custom Modifiers State
  const [depth, setDepth] = useState("Full Ecosystem Trace (8-Phase)");
  const [targetEcosystem, setTargetEcosystem] = useState("Sustainable Bio-Sourcing");

  // Interactive Local States
  const [localTasks, setLocalTasks] = useState<SimulatedTask[]>([]);
  const [localAutomations, setLocalAutomations] = useState<AutomationTrigger[]>([]);
  const [localDocuments, setLocalDocuments] = useState<SimulatedDocument[]>([]);
  const [localCode, setLocalCode] = useState<SimulatedCode[]>([]);
  
  const [activeDocIndex, setActiveDocIndex] = useState(0);
  const [activeCodeIndex, setActiveCodeIndex] = useState(0);
  const [selectedCascadeNode, setSelectedCascadeNode] = useState<ContextualCascadeNode | null>(null);
  
  // Task add form
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskRole, setNewTaskRole] = useState("Operations Lead");
  const [newTaskPriority, setNewTaskPriority] = useState<'high' | 'medium' | 'low'>('medium');

  // Interactive Document Edit Mode
  const [isEditingDoc, setIsEditingDoc] = useState(false);
  const [editedDocContent, setEditedDocContent] = useState("");

  // Toast notifier
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Live incremental terminal stream log state during loader
  const [visibleLogs, setVisibleLogs] = useState<string[]>([]);

  // Sync state when new simulation arrives
  useEffect(() => {
    if (simulation) {
      setLocalTasks(simulation.tasks || []);
      setLocalAutomations(simulation.automations || []);
      setLocalDocuments(simulation.documents || []);
      setLocalCode(simulation.codeSnippets || []);
      setSelectedCascadeNode(simulation.reasoningCascade?.[0] || null);
      setIsEditingDoc(false);
    }
  }, [simulation]);

  // Handle Incremental Log Streaming simulation with correct timers
  useEffect(() => {
    if (isAnalyzing) {
      setVisibleLogs([]);
      const timers: NodeJS.Timeout[] = [];
      
      STREAMING_LINES.forEach((line) => {
        const timer = setTimeout(() => {
          setVisibleLogs(prev => [...prev, line.text]);
        }, line.delay);
        timers.push(timer);
      });

      return () => {
        timers.forEach(t => clearTimeout(t));
      };
    }
  }, [isAnalyzing]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleTaskToggle = (taskId: string) => {
    setLocalTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const nextStatus = task.status === 'completed' ? 'todo' : 'completed';
        showToast(`Task "${task.title}" updated to status: ${nextStatus.toUpperCase()}`);
        return { ...task, status: nextStatus };
      }
      return task;
    }));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: SimulatedTask = {
      id: `tsk-custom-${Date.now()}`,
      title: newTaskTitle.trim(),
      assignedRole: newTaskRole,
      status: 'todo',
      dueDate: 'Immediate',
      priority: newTaskPriority,
      description: "Custom task injected into intent execution state."
    };

    setLocalTasks(prev => [newTask, ...prev]);
    setNewTaskTitle("");
    showToast(`Task "${newTask.title}" dispatched successfully.`);
  };

  const handleToggleAutomation = (autoId: string) => {
    setLocalAutomations(prev => prev.map(auto => {
      if (auto.id === autoId) {
        const nextActive = !auto.isActive;
        showToast(`Automation "${auto.triggerName}" ${nextActive ? 'activated' : 'deactivated'}.`);
        return { ...auto, isActive: nextActive };
      }
      return auto;
    }));
  };

  const handleTriggerAutomationTest = (auto: AutomationTrigger) => {
    showToast(`⚡ Webhook dispatched! POST to ${auto.webhookUrl} succeeded.`);
  };

  const handleSaveDoc = () => {
    if (!simulation) return;
    setLocalDocuments(prev => prev.map((doc, idx) => {
      if (idx === activeDocIndex) {
        return { ...doc, content: editedDocContent };
      }
      return doc;
    }));
    setIsEditingDoc(false);
    showToast("Document draft updated successfully.");
  };

  const startPreset = (presetText: string, presetEco: string, presetDepth: string) => {
    setInputText(presetText);
    setTargetEcosystem(presetEco || "Sustainable Bio-Sourcing");
    setDepth(presetDepth || "Full Ecosystem Trace (8-Phase)");
    onTriggerSimulation(presetText, presetDepth || "Full Ecosystem Trace (8-Phase)", presetEco || "Sustainable Bio-Sourcing");
  };

  const handleCustomTrigger = () => {
    if (!inputText.trim()) return;
    onTriggerSimulation(inputText, depth, targetEcosystem);
  };

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'market': return 'border-cyan-500/30 text-cyan-300 bg-cyan-950/20';
      case 'suppliers': return 'border-emerald-500/30 text-emerald-300 bg-emerald-950/20';
      case 'branding': return 'border-fuchsia-500/30 text-fuchsia-300 bg-fuchsia-950/20';
      case 'pricing': return 'border-amber-500/30 text-amber-300 bg-amber-950/20';
      case 'ads': return 'border-rose-500/30 text-rose-300 bg-rose-950/20';
      case 'logistics': return 'border-sky-500/30 text-sky-300 bg-sky-950/20';
      case 'revenue': return 'border-violet-500/30 text-violet-300 bg-violet-950/20';
      default: return 'border-indigo-500/30 text-indigo-300 bg-indigo-950/20';
    }
  };

  return (
    <div className="space-y-6" id="l2-engine-root">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-55 bg-slate-950 text-indigo-200 border border-indigo-500/30 p-4 rounded-xl shadow-2xl flex items-center gap-3 animate-slide-in font-mono text-xs max-w-sm">
          <Zap className="w-4 h-4 text-indigo-400 animate-bounce" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. THE HUB (Input State) - Displayed only if no simulation has loaded and not currently running a simulation */}
      {!simulation && !isAnalyzing && (
        <div className="flex flex-col items-center justify-center py-10 md:py-16 max-w-4xl mx-auto space-y-10 animate-fade-in" id="the-hub-container">
          
          {/* Central Logo & Creative Branding Details */}
          <div className="text-center space-y-3">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-500 to-indigo-900 border border-indigo-400/20 shadow-xl shadow-indigo-950/40 mb-2">
              <Layers2 className="w-7 h-7 text-indigo-200 animate-pulse" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-sans">
              Simulation-First Intelligence Engine
            </h2>
            <p className="text-xs md:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed font-sans">
              Transform target ideas or search queries into real-time operational simulations. Watch the ephemerality pipeline model reality, test actions, and set up executable workflow structures instantly.
            </p>
          </div>

          {/* Core Central OMNI Search Engine Bar */}
          <div className="w-full bg-[#070b14] border border-slate-800/90 focus-within:border-indigo-500/80 rounded-2xl p-4.5 shadow-2xl transition-all relative group max-w-3xl">
            <div className="absolute inset-x-0 -bottom-px h-[2px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
            
            <div className="flex items-start gap-3">
              <div className="mt-2 text-indigo-400">
                <Search className="w-5 h-5 opacity-75" />
              </div>
              <textarea
                rows={3}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Help me launch a direct-to-consumer bio-degradable shoe brand..."
                className="w-full bg-transparent focus:outline-none text-sm text-slate-100 placeholder-slate-600 focus:ring-0 leading-relaxed font-sans resize-none pt-1"
                disabled={isAnalyzing}
              />
            </div>

            {/* Inner controls panel featuring modifiers inside the Hub */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 pt-4 border-t border-slate-900/80 w-full">
              
              {/* Contextual Modifiers Group */}
              <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
                
                {/* Modifier: Depth Level */}
                <div className="flex items-center gap-1.5 bg-[#0a101d] border border-slate-850 px-2.5 py-1.5 rounded-lg text-slate-300">
                  <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="text-[10px] font-mono text-slate-500 font-bold uppercase hidden md:inline">Depth:</span>
                  <select
                    value={depth}
                    onChange={(e) => setDepth(e.target.value)}
                    className="bg-transparent border-none text-[11px] text-slate-300 font-sans focus:ring-0 focus:outline-none cursor-pointer pr-1"
                  >
                    <option value="Fuzzy Core Node (Fast Analysis)" className="bg-[#070b14] text-slate-300">Fuzzy Core Node (Fast)</option>
                    <option value="Direct Sourcing Vector (Standard)" className="bg-[#070b14] text-slate-300">Direct Sourcing Vector</option>
                    <option value="Full Ecosystem Trace (8-Phase)" className="bg-[#070b14] text-slate-300">Full Ecosystem Trace (8-Phase)</option>
                  </select>
                </div>

                {/* Modifier: Target Ecosystem */}
                <div className="flex items-center gap-1.5 bg-[#0a101d] border border-slate-850 px-2.5 py-1.5 rounded-lg text-slate-300">
                  <Database className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="text-[10px] font-mono text-slate-500 font-bold uppercase hidden md:inline">Ecosystem:</span>
                  <select
                    value={targetEcosystem}
                    onChange={(e) => setTargetEcosystem(e.target.value)}
                    className="bg-transparent border-none text-[11px] text-slate-300 font-sans focus:ring-0 focus:outline-none cursor-pointer pr-1"
                  >
                    <option value="Sustainable Bio-Sourcing" className="bg-[#070b14] text-slate-300">Sustainable Bio-Sourcing</option>
                    <option value="Crypto / Decentralized Finance" className="bg-[#070b14] text-slate-300">Crypto / DeFi Protocols</option>
                    <option value="CRM / Webhook Automation" className="bg-[#070b14] text-slate-300">CRM & Webhook Pipeline</option>
                    <option value="SaaS Unit Economics Matrix" className="bg-[#070b14] text-slate-300">SaaS Economics Matrix</option>
                  </select>
                </div>

              </div>

              {/* Ignite Button */}
              <button
                onClick={handleCustomTrigger}
                disabled={isAnalyzing || !inputText.trim()}
                className={`w-full sm:w-auto font-mono text-xs font-semibold py-2 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
                  !inputText.trim()
                    ? 'bg-indigo-950/40 text-indigo-400 border border-indigo-900/20 cursor-not-allowed'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-lg hover:shadow-indigo-900/30 cursor-pointer active:scale-[0.98]'
                }`}
              >
                <Zap className="w-3.5 h-3.5 fill-white text-white" />
                IGNITE ENGINE
              </button>

            </div>
          </div>

          {/* Quick Start Presets (Simulation Seeds) */}
          <div className="space-y-4 w-full text-center">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Quick Simulation Seeds</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
              {PRESET_INTENTS.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => startPreset(preset.text, preset.ecosystem, preset.depth)}
                  disabled={isAnalyzing}
                  className="text-left p-4.5 bg-[#060a12]/50 hover:bg-indigo-950/15 border border-slate-900 hover:border-indigo-800/40 rounded-xl transition-all duration-300 group flex flex-col justify-between h-[125px] hover:-translate-y-0.5"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-slate-200 group-hover:text-indigo-400 transition-colors block">
                      {preset.title}
                    </span>
                    <span className="text-[10.5px] text-slate-500 leading-relaxed font-sans block line-clamp-2">
                      {preset.desc}
                    </span>
                  </div>
                  <div className="flex items-center justify-between w-full pt-2 border-t border-slate-950/80">
                    <span className="text-[8.5px] font-mono text-slate-600 truncate">{preset.ecosystem}</span>
                    <span className="text-[8.5px] font-mono text-indigo-400 flex items-center gap-0.5">
                      Ignite <ArrowRight className="w-2.5 h-2.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* 2. THE REAL-TIME STREAMING CONSOLE (Loader State) */}
      {isAnalyzing && (
        <div className="max-w-3xl mx-auto bg-[#040811] border border-slate-800/80 rounded-2xl shadow-2xl p-6 space-y-6 mt-8 animate-fade-in" id="streaming-console">
          
          {/* Terminal Window Header Chrome */}
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-900">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80"></span>
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80"></span>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80"></span>
              </div>
              <span className="text-[10px] font-mono text-slate-500 ml-2">bytescript-engine-simulation.sh</span>
            </div>
            <div className="flex items-center gap-1.5 text-[9px] font-mono text-indigo-400 bg-indigo-950/40 px-2 py-0.5 rounded border border-indigo-900/30">
              <Activity className="w-3 h-3 text-indigo-400 animate-pulse" />
              <span>STREAMS_OK_7200KBPS</span>
            </div>
          </div>

          {/* Dynamic Rolling Logs Display */}
          <div className="space-y-2 h-[260px] overflow-y-auto font-mono text-[11px] leading-relaxed select-all scrollbar-thin pr-1 text-left">
            {visibleLogs.length === 0 ? (
              <p className="text-slate-600 animate-pulse">[Ready] Handshaking gateway...</p>
            ) : (
              visibleLogs.map((log, idx) => {
                const isSuccess = log.includes("[Success]");
                const isSystem = log.includes("[System]");
                return (
                  <div 
                    key={idx} 
                    className={`flex items-start gap-2.5 transition-opacity duration-200 ${
                      isSuccess ? 'text-emerald-400 font-bold' : isSystem ? 'text-slate-400' : 'text-slate-300'
                    }`}
                  >
                    <span className="text-slate-600 select-none">{`0${idx + 1}:`}</span>
                    <span>{log}</span>
                  </div>
                );
              })
            )}
          </div>

          {/* Graphical Loading progression */}
          <div className="space-y-2 pt-2 border-t border-slate-900/60">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>Simulation Assembler Prog:</span>
              <span className="text-indigo-400">{Math.min(Math.round((visibleLogs.length / STREAMING_LINES.length) * 100), 100)}%</span>
            </div>
            <div className="w-full bg-[#080d16] rounded-full h-1.5 overflow-hidden border border-slate-850">
              <div 
                className="bg-indigo-500 h-full rounded-full transition-all duration-300" 
                style={{ width: `${(visibleLogs.length / STREAMING_LINES.length) * 100}%` }}
              ></div>
            </div>
          </div>

        </div>
      )}

      {/* 3. THE CANVAS (Simulation State) - Displayed only when simulation results are available */}
      {simulation && !isAnalyzing && (
        <div className="space-y-6 animate-fade-in" id="the-canvas-workspace">
          
          {/* Zero Friction Persistent Ingest Ribbon (Minimal Version of The Hub) */}
          <div className="bg-[#050912] border border-slate-850/80 p-3 rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 w-full">
            <div className="flex items-center gap-2 px-1 w-full md:w-auto">
              <div className="h-7 w-7 rounded-lg bg-indigo-950 border border-indigo-900 flex items-center justify-center text-indigo-300">
                <Layers2 className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="text-[9px] font-mono text-indigo-400 uppercase tracking-widest block font-bold leading-none">Rerouting Input</span>
                <span className="text-[11px] text-slate-300 font-bold max-w-[200px] truncate block mt-0.5">{simulation.responseTitle}</span>
              </div>
            </div>

            {/* Quick-Search Searchfield Ribbon */}
            <div className="flex flex-1 items-center gap-2 w-full max-w-2xl bg-[#090d16] border border-slate-850 rounded-xl px-3 py-1.5">
              <Search className="w-3.5 h-3.5 text-slate-500" />
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Modify search intent idea to trigger new simulation instant cascade..."
                className="flex-1 bg-transparent border-none text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-0 leading-none py-1"
                disabled={isAnalyzing}
              />
            </div>

            {/* Sticky modifier selects */}
            <div className="flex items-center gap-2.5 w-full md:w-auto justify-end">
              <select
                value={targetEcosystem}
                onChange={(e) => setTargetEcosystem(e.target.value)}
                className="bg-[#080d15] border border-slate-850 rounded-lg text-[10px] text-slate-400 font-sans focus:outline-none focus:ring-0 cursor-pointer p-1.5 px-2.5"
              >
                <option value="Sustainable Bio-Sourcing">Eco Sourcing</option>
                <option value="Crypto / Decentralized Finance">DeFi Bot</option>
                <option value="CRM / Webhook Automation">CRM Pipeline</option>
                <option value="SaaS Unit Economics Matrix">SaaS Economics</option>
              </select>

              <button
                onClick={handleCustomTrigger}
                disabled={!inputText.trim()}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-[10px] font-bold py-2 px-4 rounded-xl transition-all cursor-pointer flex items-center gap-1 disabled:opacity-40"
              >
                <Zap className="w-3 h-3 fill-white" />
                RE-CALIBRATE
              </button>
            </div>
          </div>

          {/* Quick summary alert */}
          <div className="bg-gradient-to-r from-indigo-950/15 via-slate-950 to-indigo-950/5 border border-slate-800/60 p-5 rounded-2xl shadow-xl text-left space-y-1.5">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-indigo-400" />
              <span className="text-[10px] font-mono text-indigo-450 uppercase font-bold tracking-wider">Semantic Simulation Active</span>
            </div>
            <h3 className="text-sm font-bold text-white tracking-wide">{simulation.responseTitle}</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">{simulation.summary}</p>
          </div>

          {/* Sub-Tabs Selector Grid */}
          <div className="border border-slate-850 bg-slate-950 p-1 rounded-xl flex flex-wrap gap-1" id="l2-subtabs">
            {(['cascade', 'tasks', 'automations', 'schedules', 'documents', 'code', 'dashboard'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                className={`px-3 py-2 text-[10px] font-mono rounded-lg transition-all capitalize flex-1 sm:flex-none text-center ${
                  activeSubTab === tab
                    ? 'bg-indigo-600 text-white font-semibold shadow'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
                }`}
              >
                {tab === 'cascade' ? '1. Reasoning Cascade' : 
                 tab === 'tasks' ? '2. Generated Tasks' : 
                 tab === 'automations' ? '3. Webhook Triggers' : 
                 tab === 'schedules' ? '4. Timeline Roadmap' : 
                 tab === 'documents' ? '5. Agreements & Spec Docs' : 
                 tab === 'code' ? '6. Engine Source Code' : '7. projected dashboard'}
              </button>
            ))}
          </div>

          {/* Canvas Tab Workspace Window Desk */}
          <div className="min-h-[460px]">
            
            {/* Tab 1: Reasoning Cascade Trace */}
            {activeSubTab === 'cascade' && (
              <div className="space-y-6 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Interactive Cascade Line Visualizer */}
                  <div className="space-y-3 bg-slate-950 border border-slate-850 p-5 rounded-2xl shadow-xl text-left">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Reasoning Cascade Trace Nodes</span>
                    
                    <div className="space-y-2">
                      {simulation.reasoningCascade.map((node) => {
                        const isSelected = selectedCascadeNode?.id === node.id;
                        return (
                          <button
                            key={node.id}
                            onClick={() => setSelectedCascadeNode(node)}
                            className={`w-full text-left p-2.5 rounded-xl border transition-all duration-150 flex items-center justify-between gap-3 cursor-pointer ${
                              isSelected 
                                ? 'bg-indigo-950/40 border-indigo-500 text-white' 
                                : 'bg-slate-900/20 border-slate-900/60 hover:border-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span className={`text-[8px] uppercase tracking-wider font-mono px-2 py-0.5 rounded border ${getPhaseColor(node.phase)}`}>
                                {node.phase}
                              </span>
                              <span className="text-xs font-semibold">{node.label}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[9px] font-mono text-emerald-400">
                              <Check className="w-3" />
                              <span>{node.status}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Cascade Inspection Details Card */}
                  <div className="bg-slate-950 border border-slate-850 p-5 rounded-2xl shadow-xl flex flex-col justify-between min-h-[300px] text-left">
                    {selectedCascadeNode ? (
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 border-b border-slate-900 pb-3">
                          <span className={`text-[9px] uppercase tracking-wider font-mono px-2 py-0.5 rounded border ${getPhaseColor(selectedCascadeNode.phase)}`}>
                            {selectedCascadeNode.phase}
                          </span>
                          <h4 className="text-xs font-bold text-slate-200">{selectedCascadeNode.label}</h4>
                        </div>

                        <div className="space-y-3 leading-relaxed">
                          <div>
                            <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">Crawl Trigger Target/Process:</span>
                            <p className="text-xs text-slate-300 leading-relaxed font-sans">{selectedCascadeNode.description}</p>
                          </div>
                          <div className="p-3 bg-slate-900/30 rounded-xl border border-slate-800/40">
                            <span className="text-[10px] font-mono text-indigo-300 uppercase block mb-1">Simulated Insight:</span>
                            <p className="text-xs text-indigo-100 font-sans font-medium leading-relaxed">{selectedCascadeNode.insight}</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="h-full flex flex-col justify-center items-center py-12 text-center text-slate-500 space-y-2">
                        <Layers className="w-8 h-8 opacity-45 text-slate-600 animate-pulse" />
                        <span className="text-xs">Select any cascade segment node on the left to inspect intelligence logs.</span>
                      </div>
                    )}

                    <div className="pt-4 border-t border-slate-900/60 text-center">
                      <span className="text-[9px] font-mono text-slate-500 block">ByteScript engine is validating virtual constraint checks on this node</span>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* Tab 2: Generated Tasks Sandbox */}
            {activeSubTab === 'tasks' && (
              <div className="space-y-6 animate-fade-in text-left">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Task list board (8 cols) */}
                  <div className="md:col-span-8 bg-slate-950 border border-slate-850 p-5 rounded-2xl shadow-xl space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1.5">
                        <CheckSquare className="w-4 h-4 text-indigo-400" />
                        <h4 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">Simulated Task Sandbox State</h4>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">
                        {localTasks.filter(t => t.status === 'completed').length} / {localTasks.length} Completed
                      </span>
                    </div>

                    <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
                      {localTasks.length === 0 ? (
                        <p className="text-xs text-slate-500 text-center py-8">No tasks loaded.</p>
                      ) : (
                        localTasks.map((task) => {
                          const isCompleted = task.status === 'completed';
                          return (
                            <div
                              key={task.id}
                              className={`p-3 rounded-xl border transition-all ${
                                isCompleted 
                                  ? 'bg-slate-900/20 border-slate-900/60 opacity-65' 
                                  : 'bg-[#090d16] border-slate-850 hover:border-slate-800'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <button 
                                  onClick={() => handleTaskToggle(task.id)}
                                  className="mt-0.5 text-indigo-400 hover:text-indigo-300 cursor-pointer"
                                >
                                  {isCompleted ? (
                                    <Check className="w-4 h-4 rounded bg-indigo-950 border border-indigo-800 text-white" />
                                  ) : (
                                    <div className="w-4 h-4 rounded border border-slate-700 hover:border-indigo-550 transition-colors"></div>
                                  )}
                                </button>
                                
                                <div className="flex-1 space-y-1">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className={`text-xs font-semibold ${isCompleted ? 'line-through text-slate-500' : 'text-slate-100'}`}>
                                      {task.title}
                                    </span>
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-[8px] font-mono text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                                        {task.assignedRole}
                                      </span>
                                      <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded border uppercase ${
                                        task.priority === 'high' ? 'bg-rose-950 text-rose-400 border-rose-900/30' :
                                        task.priority === 'medium' ? 'bg-amber-950 text-amber-400 border-amber-900/30' :
                                        'bg-slate-950 text-slate-500 border-slate-850'
                                      }`}>
                                        {task.priority}
                                      </span>
                                    </div>
                                  </div>
                                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{task.description}</p>
                                </div>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* Task Quick-Dispatcher Form (4 cols) */}
                  <div className="md:col-span-4 bg-slate-950 border border-slate-850 p-5 rounded-2xl shadow-xl space-y-4 h-fit">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Dispatch Task</span>
                    
                    <form onSubmit={handleAddTask} className="space-y-3">
                      <div>
                        <label className="text-[10px] font-mono text-slate-400 block mb-1">Task Title</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Audit carbon pricing index"
                          value={newTaskTitle}
                          onChange={(e) => setNewTaskTitle(e.target.value)}
                          className="w-full bg-[#080d16] border border-slate-850 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 transition-colors font-sans"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono text-slate-400 block mb-1">Assign Role</label>
                        <select
                          value={newTaskRole}
                          onChange={(e) => setNewTaskRole(e.target.value)}
                          className="w-full bg-[#080d16] border border-slate-850 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono cursor-pointer"
                        >
                          <option value="Operations Lead">Operations Lead</option>
                          <option value="Core Developer">Core Developer</option>
                          <option value="Marketing Strategist">Marketing Strategist</option>
                          <option value="Data Broker Integration">Data Broker Integration</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono text-slate-400 block mb-1">Priority</label>
                        <div className="flex gap-2">
                          {(['high', 'medium', 'low'] as const).map((prio) => (
                            <button
                              key={prio}
                              type="button"
                              onClick={() => setNewTaskPriority(prio)}
                              className={`flex-1 py-1 px-2 rounded-lg text-[10px] uppercase font-mono border transition-all capitalize cursor-pointer ${
                                newTaskPriority === prio
                                  ? 'bg-indigo-600 border-indigo-500 text-white font-semibold'
                                  : 'bg-[#080d16] border-slate-850 text-slate-400 hover:text-white'
                              }`}
                            >
                              {prio}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={!newTaskTitle.trim()}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-semibold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        <Plus className="w-4 h-4" />
                        Dispatch Task
                      </button>
                    </form>
                  </div>

                </div>
              </div>
            )}

            {/* Tab 3: System Automations Webhooks */}
            {activeSubTab === 'automations' && (
              <div className="bg-slate-950 border border-slate-850 p-5 rounded-2xl shadow-xl space-y-4 animate-fade-in text-left">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-amber-400 fill-amber-400/10" />
                    <h4 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">Automated Event Webhooks</h4>
                  </div>
                  <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-900/30">
                    Webhook Engine Online
                  </span>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  The semantic pipeline drafted localized automation targets. Modify their state configurations or fire custom mock payloads to track routing success rates:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                  {localAutomations.map((auto) => (
                    <div
                      key={auto.id}
                      className="bg-slate-900/20 border border-slate-850 p-4 rounded-xl flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-4">
                          <span className="text-xs font-bold text-slate-250">
                            {auto.triggerName}
                          </span>
                          <button
                            onClick={() => handleToggleAutomation(auto.id)}
                            className={`h-4.5 w-8 rounded-full transition-colors flex items-center p-0.5 cursor-pointer shrink-0 ${
                              auto.isActive ? 'bg-indigo-600 justify-end' : 'bg-slate-800 justify-start'
                            }`}
                          >
                            <span className="h-3.5 w-3.5 rounded-full bg-white shadow-sm"></span>
                          </button>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{auto.action}</p>
                      </div>

                      <div className="border-t border-slate-900 pt-3 space-y-2 text-left">
                        <span className="text-[9px] font-mono text-slate-500 block">WEBHOOK DESTINATION URL:</span>
                        <span className="text-[11px] font-mono text-slate-300 truncate block max-w-full bg-[#080d16] p-1.5 rounded border border-slate-900">
                          {auto.webhookUrl}
                        </span>

                        <button
                          onClick={() => handleTriggerAutomationTest(auto)}
                          className="w-full text-center py-2 bg-[#080d16] hover:bg-[#070d19] border border-slate-850 text-[10px] font-mono text-indigo-300 hover:text-indigo-200 transition-all rounded-lg flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Play className="w-2.5 h-2.5 text-indigo-400 fill-indigo-400" />
                          TEST DISPATCH TRIGGER
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 4: Launch Timeline Schedulers */}
            {activeSubTab === 'schedules' && (
              <div className="bg-slate-950 border border-slate-850 p-5 rounded-2xl shadow-xl space-y-4 animate-fade-in text-left">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-sky-400 animate-pulse" />
                  <h4 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">Project Timeline Pipeline Deliverables</h4>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  The semantic optimizer laid out these sequential timeline phases to launch your project on optimized parameters:
                </p>

                <div className="space-y-4 relative pl-4 border-l border-slate-850 mt-4">
                  {simulation.schedules.map((item, idx) => (
                    <div key={item.id} className="relative">
                      {/* Interactive timing step node icon */}
                      <span className="absolute -left-[22.5px] top-1.5 h-3 w-3 rounded-full bg-indigo-505 border border-slate-950 flex items-center justify-center bg-indigo-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                      </span>
                      
                      <div className="bg-[#090d16]/80 p-4 border border-slate-850 rounded-2xl space-y-1 hover:border-slate-800 transition-colors">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-indigo-300 font-mono">{item.timeframe}</span>
                          <span className="text-[9.5px] font-mono text-slate-500 uppercase">Schedule Node 0{idx + 1}</span>
                        </div>
                        <h5 className="text-xs font-bold text-slate-200">{item.milestone}</h5>
                        <p className="text-[11.5px] text-slate-400 font-sans leading-relaxed pt-1 select-all">
                          {item.deliverables}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 5: Agreements & Strategic Spec Doc Drafts */}
            {activeSubTab === 'documents' && (
              <div className="space-y-6 animate-fade-in text-left">
                {localDocuments.length === 0 ? (
                  <div className="bg-slate-950 p-6 rounded-xl text-center text-slate-500 text-xs">No documents.</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    
                    {/* Document Sidebar (4 cols) */}
                    <div className="md:col-span-4 bg-slate-950 border border-slate-850 p-4 rounded-2xl shadow-xl space-y-2">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2 px-1">Simulation Docs</span>
                      
                      {localDocuments.map((doc, idx) => (
                        <button
                          key={doc.id}
                          onClick={() => {
                            setActiveDocIndex(idx);
                            setEditedDocContent(doc.content);
                            setIsEditingDoc(false);
                          }}
                          className={`w-full text-left p-3 rounded-xl border transition-all flex flex-col items-start gap-1 cursor-pointer ${
                            activeDocIndex === idx
                              ? 'bg-indigo-950/40 border-indigo-500 text-white'
                              : 'bg-slate-900/10 border-slate-900/40 hover:border-slate-850 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 w-full">
                            <FileText className="w-3.5 h-3.5 text-indigo-400" />
                            <span className="text-xs font-bold truncate max-w-full">{doc.title}</span>
                          </div>
                          <span className="text-[9px] font-mono text-slate-500 lowercase bg-slate-900 px-1 py-0.5 rounded border border-slate-900/50 mt-1">
                            {doc.category}
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* Rich Document editor pane (8 cols) */}
                    <div className="md:col-span-8 bg-slate-950 border border-slate-850 p-5 rounded-2xl shadow-xl flex flex-col justify-between min-h-[400px]">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-slate-905 pb-3.5 gap-4">
                          <div>
                            <h4 className="text-xs font-bold text-slate-200 truncate">
                              {localDocuments[activeDocIndex]?.title}
                            </h4>
                            <span className="text-[9.5px] font-mono text-slate-500 block mt-0.5">
                              Draft Specification Proposal Block
                            </span>
                          </div>

                          <button
                            onClick={() => {
                              if (isEditingDoc) {
                                handleSaveDoc();
                              } else {
                                setEditedDocContent(localDocuments[activeDocIndex]?.content || "");
                                setIsEditingDoc(true);
                              }
                            }}
                            className="px-3 py-1.5 bg-[#080d16] hover:bg-[#060a12] border border-slate-855 text-[10px] font-mono text-indigo-400 hover:text-indigo-300 transition-colors rounded-lg flex items-center gap-1.5 cursor-pointer"
                          >
                            {isEditingDoc ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-400" />
                                Save Draft
                              </>
                            ) : (
                              <>
                                <Edit2 className="w-3 h-3 text-indigo-400" />
                                Edit Draft
                              </>
                            )}
                          </button>
                        </div>

                        {isEditingDoc ? (
                          <textarea
                            value={editedDocContent}
                            onChange={(e) => setEditedDocContent(e.target.value)}
                            className="w-full h-80 bg-[#080d16] border border-slate-850 p-4 rounded-xl text-xs font-mono text-slate-250 focus:outline-none focus:border-indigo-500 leading-relaxed font-sans"
                          />
                        ) : (
                          <div className="max-h-80 overflow-y-auto font-sans text-xs text-slate-305 leading-relaxed whitespace-pre-wrap p-4 bg-[#080d16] border border-slate-850 rounded-xl select-all select-text font-sans text-left">
                            {localDocuments[activeDocIndex]?.content}
                          </div>
                        )}
                      </div>

                      <div className="border-t border-slate-900 pt-3 flex justify-between items-center text-[10px] font-mono text-slate-500">
                        <span>Fidelity: High Specification Block</span>
                        <span>Category: {localDocuments[activeDocIndex]?.category}</span>
                      </div>
                    </div>

                  </div>
                )}
              </div>
            )}

            {/* Tab 6: Engine Source Code Modules */}
            {activeSubTab === 'code' && (
              <div className="space-y-6 animate-fade-in text-left">
                {localCode.length === 0 ? (
                  <div className="bg-slate-950 p-6 rounded-xl text-center text-slate-500 text-xs">No code files.</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    
                    {/* Source sidebar (4 cols) */}
                    <div className="md:col-span-4 bg-slate-950 border border-slate-850 p-4 rounded-2xl shadow-xl space-y-2">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2 px-1 font-bold">Compiled Modules</span>
                      
                      {localCode.map((item, idx) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            setActiveCodeIndex(idx);
                          }}
                          className={`w-full text-left p-3 rounded-xl border transition-all flex flex-col items-start gap-1 cursor-pointer ${
                            activeCodeIndex === idx
                              ? 'bg-indigo-950/40 border-indigo-500 text-white'
                              : 'bg-slate-900/10 border-slate-900/50 hover:border-slate-855 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 w-full">
                            <Code className="w-3.5 h-3.5 text-indigo-400" />
                            <span className="text-xs font-bold truncate max-w-full font-mono">{item.fileName}</span>
                          </div>
                          <span className="text-[8.5px] font-mono text-slate-500 uppercase bg-slate-905 px-1.5 py-0.5 rounded mt-1 border border-slate-900">
                            {item.language}
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* Integrated dynamic syntax-colored editor (8 cols) */}
                    <div className="md:col-span-8 bg-slate-950 border border-slate-855 rounded-2xl shadow-xl overflow-hidden flex flex-col justify-between min-h-[400px]">
                      <div className="bg-[#080d16] border-b border-slate-900 p-3.5 px-5 flex justify-between items-center gap-4">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                          <span className="text-xs font-semibold text-slate-200 font-mono truncate max-w-[200px]">
                            {localCode[activeCodeIndex]?.fileName}
                          </span>
                        </div>
                        <span className="text-[9px] font-mono text-slate-500 uppercase">
                          Language: {localCode[activeCodeIndex]?.language}
                        </span>
                      </div>

                      <div className="bg-[#040810] p-4.5 font-mono text-[11px] leading-relaxed text-indigo-200 overflow-x-auto select-all h-[320px] whitespace-pre text-left">
                        {localCode[activeCodeIndex]?.codeBlock}
                      </div>

                      <div className="bg-[#080d16] p-3 px-5 border-t border-slate-900/60 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                        <span>Compiler verification active</span>
                        <button
                          onClick={() => showToast(`Compiled source code draft "${localCode[activeCodeIndex]?.fileName}" and simulated dynamic launch.`)}
                          className="text-[10px] text-indigo-400 hover:text-indigo-300 font-bold cursor-pointer"
                        >
                          Initialize Sandbox Run
                        </button>
                      </div>
                    </div>

                  </div>
                )}
              </div>
            )}

            {/* Tab 7: Projected Financial Dashboard Metrics */}
            {activeSubTab === 'dashboard' && (
              <div className="space-y-6 animate-fade-in text-left">
                
                {/* Projected grid cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {simulation.projectedMetrics.map((met, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-950 border border-slate-850 p-5 rounded-2xl shadow-xl space-y-2 flex flex-col justify-between hover:border-slate-800 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-slate-500 uppercase">
                            {met.category}
                          </span>
                          <span className={`h-2 w-2 rounded-full ${
                            met.trend === 'up' ? 'bg-emerald-400 animate-pulse' :
                            met.trend === 'down' ? 'bg-rose-450' : 'bg-slate-400'
                          }`} />
                        </div>
                        <h4 className="text-xs font-semibold text-slate-400 truncate">{met.label}</h4>
                      </div>

                      <div className="pt-2">
                        <p className="text-2xl font-bold text-white tracking-tight">{met.value}</p>
                        <span className={`text-[10px] font-mono block mt-1 ${
                          met.trend === 'up' ? 'text-emerald-405 font-bold' :
                          met.trend === 'down' ? 'text-rose-450 font-bold' : 'text-slate-400'
                        }`}>
                          {met.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Dashboard SVG scales charts */}
                <div className="bg-slate-950 border border-slate-850 p-5 rounded-2xl shadow-xl space-y-4">
                  <div className="flex justify-between items-center px-1">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                      Projected 12 Months Cash Scale Wave Trigger
                    </span>
                    <span className="text-[10px] font-mono text-indigo-400 font-bold">Simulated Operational Trend</span>
                  </div>

                  <div className="h-44 w-full relative">
                    <svg className="w-full h-full" viewBox="0 0 800 180" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chartGradientActive" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.3"></stop>
                          <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.0"></stop>
                        </linearGradient>
                      </defs>

                      {/* Grid Lines */}
                      <line x1="0" y1="30" x2="800" y2="30" stroke="#0f172a" strokeWidth="1"></line>
                      <line x1="0" y1="80" x2="800" y2="80" stroke="#0f172a" strokeWidth="1"></line>
                      <line x1="0" y1="130" x2="800" y2="130" stroke="#0f172a" strokeWidth="1"></line>

                      {/* Area Fill */}
                      <path
                        d="M 10 160 Q 150 145, 300 95 T 600 55 T 780 25 L 780 180 L 10 180 Z"
                        fill="url(#chartGradientActive)"
                      ></path>

                      {/* Main line path */}
                      <path
                        d="M 10 160 Q 150 145, 300 95 T 600 55 T 780 25"
                        fill="none"
                        stroke="#6366f1"
                        strokeWidth="2.5"
                      ></path>

                      {/* Timeline dot beacons */}
                      <circle cx="10" cy="160" r="4.5" fill="#4f46e5" stroke="#ffffff" strokeWidth="1.5"></circle>
                      <line x1="10" y1="160" x2="10" y2="180" stroke="#334155" strokeWidth="1" strokeDasharray="3,3"></line>

                      <circle cx="300" cy="95" r="4.5" fill="#4f46e5" stroke="#ffffff" strokeWidth="1.5"></circle>
                      <line x1="300" y1="95" x2="300" y2="180" stroke="#334155" strokeWidth="1" strokeDasharray="3,3"></line>

                      <circle cx="600" cy="55" r="4.5" fill="#4f46e5" stroke="#ffffff" strokeWidth="1.5"></circle>
                      <line x1="600" y1="55" x2="600" y2="180" stroke="#334155" strokeWidth="1" strokeDasharray="3,3"></line>

                      <circle cx="780" cy="25" r="5" fill="#10b981" stroke="#ffffff" strokeWidth="2"></circle>
                      <line x1="780" y1="25" x2="780" y2="180" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3,3"></line>
                    </svg>

                    <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 pt-2 px-1">
                      <span>Month 1: Seed & Mold</span>
                      <span>Month 4: Sourcing Lock</span>
                      <span>Month 8: Programmatic Ads Escalation</span>
                      <span className="text-emerald-400 font-bold">Month 12: Cash Run Exit Point</span>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}
