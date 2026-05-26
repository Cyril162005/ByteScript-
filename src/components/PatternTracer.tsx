import React, { useState, useEffect, useRef } from "react";
import { Terminal, RefreshCcw, Command, CheckCircle, Play, Sparkles } from "lucide-react";

interface PatternTracerProps {
  isCrawling: boolean;
  crawlUrl: string;
  onRunSimulation: () => void;
  outputLogLines?: string[];
}

export default function PatternTracer({
  isCrawling,
  crawlUrl,
  onRunSimulation,
}: PatternTracerProps) {
  const [logs, setLogs] = useState<string[]>([
    "[System] ByteScript Studio Layer-1 Scraping Kernel Initialized.",
    "[Kernel] Waiting for target context insertion...",
    "💡 Tip: Input a target URL above and click Analyze to deploy intelligent simulation."
  ]);
  const [cliInput, setCliInput] = useState("");
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Simulated log steps
  const tracingPhases = [
    `[Kernel] Instantiating Headless browser state on Chrome v124...`,
    `[Proxy] Assigning obfuscated rotation node (Zone: US-East-HighRes, Residential Gateway)...`,
    `[Navigator] Directing context to TARGET URL: ${crawlUrl || "https://client-gateway.com"}`,
    `[HTTP Analyzer] Intercepted payload header schemas. SSL handshake: TLSv1.3 verified.`,
    `[DOM Parser] Scanning DOM node structures for interactivity points...`,
    `[Scrape Engine] Page load complete in 582ms. Inspecting Javascript bundling tags.`,
    `[Pattern Detector] Flagged JWT session store tokens inside LocalStorage cache.`,
    `[Semantic Mapper] Transforming 18 HTML layout structures into vector representations.`,
    `[Pattern Detector] Rate-limiting alert observed in POST endpoint. Mitigating via automatic Gaussian backoffs.`,
    `[Simulation Model] Successfully registered stimulation step definitions.`,
    `[RAG Pipeline] Built Semantic Index maps. Index chunk coordinates sent to memory databases.`,
    `[System] Autonomous stimulation blueprint compiled successfully.`
  ];

  useEffect(() => {
    if (isCrawling) {
      setLogs([`[System] Initiating scraping cycle for URL: ${crawlUrl}`]);
      let index = 0;
      
      const interval = setInterval(() => {
        if (index < tracingPhases.length) {
          setLogs(prev => [...prev, tracingPhases[index]]);
          index++;
        } else {
          setLogs(prev => [...prev, "✔ [Kernel] Web structure parsing and Simulation Model deployed. Core workflow synchronized!"]);
          clearInterval(interval);
        }
      }, 500);

      return () => clearInterval(interval);
    }
  }, [isCrawling, crawlUrl]);

  // Handle command CLI submission
  const handleCliSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cliInput.trim()) return;

    const cmd = cliInput.trim().toLowerCase();
    const responseLogs = [`$ ${cliInput}`];

    if (cmd === "help" || cmd === "?") {
      responseLogs.push(
        "Available Console stimulation Commands:",
        "  - /fuzz         Deploy automated security fuzz parameters to parsed nodes.",
        "  - /proxy-rotate Force system to spin residential node addresses.",
        "  - /clear        Flush current terminal logs.",
        "  - /simulate     Run immediate active stimulation pulse."
      );
    } else if (cmd === "/fuzz") {
      responseLogs.push(
        "[Stimulate Fuzz] Scanning DOM tree inputs index for cross-site triggers...",
        "  => Blocked '#input-search' SQL attempt. Trigger outcome: Success Bypass.",
        "  => Form parameter sanitization verified. Simulation logs recorded."
      );
    } else if (cmd === "/proxy-rotate") {
      responseLogs.push(
        `[Proxy] Flushed residential gateway.`,
        `  -> Rotated to: [Gateway-Node-99] IP: 74.120.45.210`
      );
    } else if (cmd === "/clear") {
      setLogs([]);
      setCliInput("");
      return;
    } else if (cmd === "/simulate") {
      onRunSimulation();
      responseLogs.push("[Stimulate Pulse] Dispatched simulation signals to all elements.");
    } else {
      responseLogs.push(`Command not recognized: "${cliInput}". Type "?" for solutions lists.`);
    }

    setLogs(prev => [...prev, ...responseLogs]);
    setCliInput("");
  };

  // Scroll to bottom on log additions
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <div className="border border-slate-800/80 bg-[#090d16] rounded-xl overflow-hidden flex flex-col h-[320px] shadow-2xl" id="terminal-panel">
      {/* Console Header */}
      <div className="bg-slate-900/90 px-4 py-2 flex items-center justify-between border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-mono font-medium text-slate-200">Autonomous Crawl Trace Console</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isCrawling ? 'bg-amber-400' : 'bg-emerald-400'}`}></span>
            <span className={`relative inline-flex rounded-full h-2 w-2 ${isCrawling ? 'bg-amber-400' : 'bg-emerald-500'}`}></span>
          </span>
          <span className="text-[10px] font-mono text-slate-400">
            {isCrawling ? "CRAWLING ACTIVE" : "ENGINE SECURED"}
          </span>
        </div>
      </div>

      {/* Terminal View Feed */}
      <div className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-2 select-text custom-scrollbar">
        {logs.map((log, idx) => {
          let lineClass = "text-slate-300";
          if (log.startsWith("[System]")) lineClass = "text-indigo-400 font-semibold";
          else if (log.startsWith("[Kernel]")) lineClass = "text-emerald-400";
          else if (log.startsWith("[Proxy]")) lineClass = "text-purple-400";
          else if (log.startsWith("[Pattern Detector]")) lineClass = "text-amber-400";
          else if (log.startsWith("$")) lineClass = "text-sky-300 font-semibold";
          else if (log.startsWith("  ->") || log.startsWith("  =>")) lineClass = "text-slate-400";
          else if (log.includes("✔") || log.includes("Success")) lineClass = "text-emerald-400 font-semibold";

          return (
            <div key={idx} className={`${lineClass} border-l-2 border-transparent hover:border-slate-800 pl-1.5 transition-colors`}>
              {log}
            </div>
          );
        })}
        
        {isCrawling && (
          <div className="flex items-center gap-2 text-amber-400 font-semibold animate-pulse pl-1.5" id="log-spinner">
            <RefreshCcw className="w-3 h-3 animate-spin" />
            <span>Intercepting and translating targets dynamically...</span>
          </div>
        )}
        <div ref={terminalEndRef} />
      </div>

      {/* Terminal Input Form */}
      <form onSubmit={handleCliSubmit} className="border-t border-slate-800/80 bg-slate-950/80 p-2 flex items-center gap-2">
        <Command className="w-4 h-4 text-indigo-400" />
        <span className="text-xs font-mono text-indigo-400 select-none font-bold">$</span>
        <input
          type="text"
          value={cliInput}
          onChange={(e) => setCliInput(e.target.value)}
          placeholder='Type "/" triggers (e.g. /fuzz, /proxy-rotate, /simulate) or "?" for help...'
          className="flex-1 bg-transparent text-slate-100 placeholder-slate-600 focus:outline-none text-xs font-mono"
          disabled={isCrawling}
          id="cmd-input"
        />
        <button
          type="submit"
          className="text-[10px] font-mono text-indigo-400 hover:text-white bg-indigo-950/40 hover:bg-indigo-900/60 border border-indigo-800/60 px-2 py-1 rounded transition-colors"
          disabled={isCrawling}
          id="send-cmd"
        >
          EXECUTE
        </button>
      </form>
    </div>
  );
}
