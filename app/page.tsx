"use client";

import React, { useState, useEffect } from "react";
import { ScrapeNode, SimulationResult, IntentSimulationResult } from "../src/types";
import InteractiveGraph from "./components/InteractiveGraph";
import PatternTracer from "./components/PatternTracer";
import SolutionPlanner from "./components/SolutionPlanner";
import StimulatorSandbox from "./components/StimulatorSandbox";
import SemanticSimulationEngine from "./components/SemanticSimulationEngine";
import { supabase } from "../lib/supabase";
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
  RefreshCcw,
  User,
  LogOut,
  Disc,
  Database,
  ChevronRight,
  ShieldAlert,
  Save,
  Clock,
  Settings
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

  // Authentication & Supabase state
  const [user, setUser] = useState<any>(null);
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [authError, setAuthError] = useState("");
  const [backupStatus, setBackupStatus] = useState<string | null>(null);

  useEffect(() => {
    // Get initial Supabase session
    const syncSession = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (data?.session?.user) {
          setUser(data.session.user);
        }
      } catch (err) {
        console.error("Supabase fail sync:", err);
      }
    };
    syncSession();

    // Listen to changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event: string, session: any) => {
      setUser(session?.user || null);
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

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
      
      // Artificial short delay to let the Crawl Trace terminal display logs
      setTimeout(() => {
        setResult(data);
        setIsCrawling(false);
      }, 6200); 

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

  const handleGlobalWaveStimulate = () => {
    if (!result) return;
    console.log("[Global Wave] Pulse wave fired perfectly into client endpoints.");
  };

  // Handles signing in / signing up users
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      if (isSigningUp) {
        const { data, error } = await supabase.auth.signUp({
          email: authEmail,
          password: authPassword,
        });
        if (error) throw error;
        if (data?.user) {
          setUser(data.user);
          setShowAuthModal(false);
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: authEmail,
          password: authPassword,
        });
        if (error) throw error;
        if (data?.user) {
          setUser(data.user);
          setShowAuthModal(false);
        }
      }
    } catch (err: any) {
      setAuthError(err.message || "Credential authentication failed.");
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  // Trigger saving crawler index config into Supabase storage backup path
  const handleStorageBackup = async () => {
    if (!result) return;
    setBackupStatus("exporting");
    try {
      const filename = `bytescript-crawl-${Date.now()}.json`;
      const fileContent = JSON.stringify(result, null, 2);
      const blob = new Blob([fileContent], { type: "application/json" });
      const file = new File([blob], filename);

      const { error } = await supabase.storage
        .from("bytescript-backups")
        .upload(`session-index/${filename}`, file);

      if (error) throw error;
      setBackupStatus("success");
      setTimeout(() => setBackupStatus(null), 3000);
    } catch (err: any) {
      console.error("Backup trigger failed:", err);
      // Fallback local download simulation
      const element = document.createElement("a");
      const file = new Blob([JSON.stringify(result, null, 2)], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `bytescript-crawl-${Date.now()}.json`;
      document.body.appendChild(element);
      element.click();
      setBackupStatus("local-download");
      setTimeout(() => setBackupStatus(null), 4000);
    }
  };

  return (
    <div className="bg-[#030712] text-slate-100 min-h-screen pb-16 font-sans antialiased selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Decorative High-Contrast Glow Grid Header */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40 relative overflow-hidden" id="app-header">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-transparent to-emerald-500/5 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-800 flex items-center justify-center border border-indigo-400/20 shadow-lg shadow-indigo-950/50">
              <Cpu className="w-5 h-5 text-indigo-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold font-sans tracking-wide text-white uppercase sm:text-lg">ByteScript Studio</h1>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-indigo-950 text-indigo-400 border border-indigo-900/40 uppercase">
                  {activeLayer}
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-400 font-mono mt-0.5">Real-Time Web Data to Executable Workflows</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Supabase connection indicator and user session badge */}
            {user ? (
              <div className="flex items-center gap-2.5 bg-slate-900/50 p-1.5 pl-3 pr-2.5 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="text-[10.5px] font-mono text-slate-300 font-medium max-w-[120px] truncate">
                    {user.email}
                  </span>
                </div>
                <button
                  onClick={handleSignOut}
                  className="text-slate-400 hover:text-rose-400 p-1 rounded transition-colors cursor-pointer"
                  title="Sign Out Session"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="text-[10px] font-mono font-bold text-indigo-300 hover:text-white bg-indigo-950/40 hover:bg-indigo-900/40 border border-indigo-800/40 px-3 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5" />
                Sign In Sync
              </button>
            )}

            <div className="flex items-center gap-3 bg-slate-900/70 p-1.5 px-3 rounded-xl border border-slate-800/80">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] sm:text-xs font-mono text-slate-300">
                Live Analyzer Core
              </span>
            </div>
          </div>

        </div>
      </header>

      {/* Auth Modal Form */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-850 p-6 rounded-2xl max-w-sm w-full space-y-4 relative shadow-2xl">
            <div className="absolute top-4 right-4 text-slate-500 hover:text-white cursor-pointer" onClick={() => setShowAuthModal(false)}>
              ✕
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-indigo-300">
                {isSigningUp ? "Create Sync Vault" : "Identify Operator"}
              </h3>
              <p className="text-xs text-slate-400">Manage transactional state backups with Supabase storage indexes.</p>
            </div>

            {authError && (
              <div className="bg-rose-950/20 border border-rose-900/30 p-2.5 rounded-lg text-rose-400 text-xs flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              <div>
                <label className="text-[10px] font-mono text-slate-400 block mb-1">Email address</label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full bg-[#090d16] border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-sans"
                  placeholder="e.g. pilot@bytescript.io"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono text-slate-400 block mb-1">Passphrase</label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="w-full bg-[#090d16] border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-sans"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-650 hover:bg-indigo-600 text-white font-mono text-xs font-bold py-2 px-4 rounded-xl transition-all cursor-pointer"
              >
                {isSigningUp ? "Register Sync" : "Access Console"}
              </button>
            </form>

            <button
              onClick={() => setIsSigningUp(!isSigningUp)}
              className="text-[10px] font-mono text-slate-400 hover:text-indigo-400 block text-center w-full mt-2"
            >
              {isSigningUp ? "Access existing account" : "Create new vault identity"}
            </button>
          </div>
        </div>
      )}

      {/* Global Core Switcher Dashboard Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="bg-slate-950 border border-slate-900 p-1 rounded-xl flex max-w-lg shadow-2xl">
          <button
            onClick={() => setActiveLayer('layer-1')}
            className={`flex-1 py-2 text-xs font-mono rounded-lg font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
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
            className={`flex-1 py-2 text-xs font-mono rounded-lg font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeLayer === 'layer-2'
                ? 'bg-[#1e1b4b] text-indigo-300 border border-indigo-805/20 shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
            }`}
          >
            <Cpu className="w-4 h-4 animate-pulse" />
            Layer 2: Semantic Intelligence Engine
          </button>
        </div>
      </div>

      {activeLayer === 'layer-1' ? (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6" id="workspace-container">
          
          {/* Left Control Board (4 cols) */}
          <div className="col-span-1 lg:col-span-4 space-y-6 text-left">
            
            {/* Target Ingestion Form */}
            <div className="border border-slate-800/80 bg-slate-950 p-5 rounded-2xl shadow-xl space-y-4" id="ingestion-form">
              <div className="flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-indigo-400" />
                <h2 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">Target Ingest System</h2>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label className="text-[10px] font-mono text-slate-450 uppercase tracking-wide block mb-1">Web URL / Endpoint Destination</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Globe2 className="w-3.5 h-3.5 text-slate-500" />
                    </div>
                    <input
                      type="text"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="e.g. https://shoplicate.store/products"
                      className="w-full bg-[#090d16] border border-slate-800 focus:border-indigo-500/85 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500/20 transition-all font-mono"
                      disabled={isCrawling}
                      id="target-url-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono text-slate-450 uppercase tracking-wide block mb-1 font-bold">Scrape Intention & Workflow Goal</label>
                  <textarea
                    rows={3}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="What structures/relationships should the scraper detect and simulate? (e.g. search pages, catalogs, form handshakes)"
                    className="w-full bg-[#090d16] border border-slate-800 focus:border-indigo-505/80 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/20 transition-all leading-relaxed"
                    disabled={isCrawling}
                    id="target-query-input"
                  ></textarea>
                </div>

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
            <div className="border border-slate-800/80 bg-slate-950 p-5 rounded-2xl shadow-xl space-y-3.5 animate-fade-in" id="presets-panel">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-xs font-mono font-bold text-slate-350 uppercase tracking-wider">Target Templates</h3>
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
                      className="p-3 bg-slate-900/30 hover:bg-indigo-950/20 border border-slate-800/60 hover:border-indigo-800/40 text-left rounded-xl transition-all duration-200 focus:outline-none flex flex-col justify-between h-[66px] disabled:opacity-50 group pointer-events-auto cursor-pointer"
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
            <div className="bg-slate-900/30 border border-slate-800/50 p-4 rounded-xl space-y-2 text-left">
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

            {result ? (
              <div className="space-y-6" id="output-view">
                
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-950 p-2 rounded-2xl border border-slate-800/80">
                  <div className="flex bg-slate-900/70 p-1 rounded-xl border border-slate-850 w-full sm:w-auto" id="master-tabs">
                    <button
                      onClick={() => setActiveTab('topology')}
                      className={`flex-1 py-2 px-4 text-xs font-mono rounded-lg font-semibold transition-all cursor-pointer ${
                        activeTab === 'topology'
                          ? 'bg-indigo-650 text-white shadow-md'
                          : 'text-slate-400 hover:text-white'
                      }`}
                      id="btn-topology-tab"
                    >
                      1. Topology & Crawler Logs
                    </button>
                    <button
                      onClick={() => setActiveTab('simulation')}
                      className={`flex-1 py-2 px-4 text-xs font-mono rounded-lg font-semibold transition-all cursor-pointer ${
                        activeTab === 'simulation'
                          ? 'bg-indigo-650 text-white shadow-md'
                          : 'text-slate-400 hover:text-white'
                      }`}
                      id="btn-simulation-tab"
                    >
                      2. Stimulation Controller
                    </button>
                  </div>

                  <button
                    onClick={handleStorageBackup}
                    className="w-full sm:w-auto text-[10.5px] font-mono text-indigo-300 hover:text-white bg-indigo-950/40 hover:bg-indigo-900/40 border border-indigo-800/50 px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
                    id="backup-state-btn"
                  >
                    {backupStatus === "exporting" ? (
                      <>
                        <Disc className="w-3.5 h-3.5 animate-spin text-indigo-400" />
                        Exporting to Supabase...
                      </>
                    ) : backupStatus === "success" ? (
                      <>
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                        Backup Saved to Storage Bucket!
                      </>
                    ) : backupStatus === "local-download" ? (
                      <>
                        <CheckCircle className="w-3.5 h-3.5 text-amber-500" />
                        Local JSON Backup Exported
                      </>
                    ) : (
                      <>
                        <Save className="w-3.5 h-3.5" />
                        Save Index Backup
                      </>
                    )}
                  </button>
                </div>

                {activeTab === 'topology' ? (
                  <div className="grid grid-cols-1 gap-6" id="topology-grid-group">
                    
                    <div className="space-y-1.5 text-left">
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

                    <div className="grid grid-cols-1 gap-6" id="trace-group">
                      <PatternTracer
                        isCrawling={isCrawling}
                        crawlUrl={result.url}
                        onRunSimulation={() => setActiveTab('simulation')}
                      />
                    </div>

                    <div className="text-left" id="plans-card">
                      <SolutionPlanner plan={result.workflowPlan} />
                    </div>

                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-6 animate-fade-in" id="simulation-grid-group">
                    
                    <StimulatorSandbox
                      steps={result.stimulationSteps}
                      onTriggerGlobalSim={handleGlobalWaveStimulate}
                    />

                    <div className="border border-slate-800/80 bg-slate-950 p-5 rounded-2xl shadow-xl space-y-4 text-left" id="patterns-card">
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-emerald-400 animate-pulse" />
                        <h4 className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">Semantic Patterns Captured</h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="grid-captured-patterns">
                        {result.patterns.map((pat) => (
                          <div
                            key={pat.id}
                            className="bg-slate-900/30 p-4 rounded-xl border border-slate-805 hover:border-slate-700 transition-colors flex flex-col justify-between text-left h-full"
                            id={`pattern-card-${pat.id}`}
                          >
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-[9px] font-mono font-bold text-indigo-305 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-900/20 uppercase">
                                  {pat.category}
                                </span>
                                <span className="text-[10px] text-slate-400 font-mono font-medium">
                                  Conf: <strong className="text-white">{(pat.confidence * 100).toFixed(0)}%</strong>
                                </span>
                              </div>
                              <h5 className="text-xs font-semibold text-slate-200 mb-1 leading-snug">{pat.name}</h5>
                              <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{pat.description}</p>
                            </div>
                            
                            <div className="border-t border-slate-900 pt-2.5 mt-3 text-left">
                              <span className="text-[9px] font-mono text-slate-505 uppercase block mb-1">REMEDIATION MITIGATION:</span>
                              <span className="text-[11px] font-mono text-indigo-300 leading-normal block">
                                {pat.remediationPlan}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="text-left">
                      <SolutionPlanner plan={result.workflowPlan} />
                    </div>

                  </div>
                )}

              </div>
            ) : (
              <div className="h-full flex flex-col justify-center items-center py-20 border border-slate-900 bg-slate-950 rounded-2xl p-8 text-center space-y-5 shadow-2xl relative" id="empty-state">
                <div className="absolute inset-0 bg-radial-gradient from-indigo-505/10 to-transparent pointer-events-none"></div>
                
                <div className="h-16 w-16 bg-gradient-to-br from-indigo-950 to-indigo-900 border border-indigo-800/45 rounded-2xl flex items-center justify-center text-indigo-300 shadow-xl shadow-slate-950">
                  <Network className="w-7 h-7 animate-pulse text-indigo-400" />
                </div>
                
                <div className="max-w-md space-y-2">
                  <h3 className="text-base font-bold text-white tracking-wide font-sans sm:text-lg">Deploy Layer 1 Intelligent Scraper</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">
                    Input any target web endpoint or select a pre-built template pattern on the left to start tracing schemas, compiling execution plans, and spawning interactive stimulation waves.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2 max-w-lg mt-2 pointer-events-auto">
                  <button
                    onClick={() => loadPreset('ecommerce')}
                    disabled={isCrawling}
                    className="px-3 py-1.5 font-mono text-[10px] text-indigo-300 bg-indigo-950/40 hover:bg-indigo-900/60 border border-indigo-805 rounded-lg hover:border-indigo-700/60 transition-all flex items-center gap-1.5 cursor-pointer"
                    id="empty-preset-ecommerce"
                  >
                    <Play className="w-2.5 h-2.5 fill-indigo-300" />
                    Try E-Commerce Template
                  </button>
                  <button
                    onClick={() => loadPreset('apiListing')}
                    disabled={isCrawling}
                    className="px-3 py-1.5 font-mono text-[10px] text-emerald-300 bg-emerald-955/40 hover:bg-emerald-900/60 border border-emerald-800/30 rounded-lg hover:border-emerald-700/60 transition-all flex items-center gap-1.5 cursor-pointer"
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
