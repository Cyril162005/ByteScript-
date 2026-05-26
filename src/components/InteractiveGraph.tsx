import React, { useState } from "react";
import { ScrapeNode, NodeRelationship } from "../types";
import { Network, ZoomIn, ZoomOut, Maximize2, Shield, Settings, Server, Globe2, Layers, Key } from "lucide-react";

interface InteractiveGraphProps {
  nodes: ScrapeNode[];
  edges: NodeRelationship[];
  onSelectNode: (node: ScrapeNode | null) => void;
  selectedNode: ScrapeNode | null;
}

export default function InteractiveGraph({
  nodes,
  edges,
  onSelectNode,
  selectedNode,
}: InteractiveGraphProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDraggingCanvas, setIsDraggingCanvas] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Map nodes to visual coordinates based on an organized grid/circle flow
  const computedNodes = nodes.map((node, index) => {
    // Distribute nodes visually if custom positions do not exist
    const total = nodes.length;
    const angle = (index / total) * 2 * Math.PI;
    const radius = Math.min(220, total * 30 + 100);
    const defaultX = 330 + radius * Math.cos(angle);
    const defaultY = 220 + radius * Math.sin(angle);
    
    return {
      ...node,
      x: node.x ?? defaultX,
      y: node.y ?? defaultY,
    };
  });

  const getEdgePoints = (sourceId: string, targetId: string) => {
    const src = computedNodes.find((n) => n.id === sourceId);
    const tgt = computedNodes.find((n) => n.id === targetId);
    if (!src || !tgt) return { x1: 0, y1: 0, x2: 0, y2: 0 };
    return { x1: src.x!, y1: src.y!, x2: tgt.x!, y2: tgt.y! };
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).tagName === "svg") {
      setIsDraggingCanvas(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDraggingCanvas) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDraggingCanvas(false);
  };

  const resetViewport = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const getNodeIcon = (type: string) => {
    switch (type) {
      case "page": return <Globe2 className="w-4 h-4 text-emerald-400" />;
      case "api": return <Server className="w-4 h-4 text-cyan-400" />;
      case "auth": return <Key className="w-4 h-4 text-purple-400" />;
      case "database": return <Layers className="w-4 h-4 text-amber-400" />;
      case "button": return <Settings className="w-4 h-4 text-rose-400" />;
      default: return <Shield className="w-4 h-4 text-sky-400" />;
    }
  };

  const getNodeColors = (type: string, isSelected: boolean) => {
    if (isSelected) {
      return {
        bg: "bg-indigo-950/90 border-indigo-400 text-indigo-200 shadow-indigo-500/30",
        ring: "ring-2 ring-indigo-400"
      };
    }
    switch (type) {
      case "page": return { bg: "bg-slate-900 border-emerald-500/60 text-emerald-300", ring: "" };
      case "api": return { bg: "bg-slate-900 border-cyan-500/60 text-cyan-300", ring: "" };
      case "auth": return { bg: "bg-slate-900 border-purple-500/60 text-purple-300", ring: "" };
      case "database": return { bg: "bg-slate-900 border-amber-500/60 text-amber-300", ring: "" };
      case "button": return { bg: "bg-slate-900 border-rose-500/60 text-rose-300", ring: "" };
      default: return { bg: "bg-slate-900 border-sky-500/60 text-sky-300", ring: "" };
    }
  };

  return (
    <div className="relative border border-slate-800/80 bg-slate-950 rounded-xl overflow-hidden shadow-2xl h-[470px] flex flex-col select-none" id="graph-panel">
      {/* Topology Header */}
      <div className="absolute top-3 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 bg-slate-900/95 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-800/80 pointer-events-auto">
          <Network className="w-4 h-4 text-indigo-400 animate-pulse" />
          <span className="text-xs font-mono text-slate-300 font-semibold uppercase tracking-wider">Semantic Topology Map</span>
        </div>
        
        {/* View Controls */}
        <div className="flex items-center gap-1.5 bg-slate-900/95 backdrop-blur p-1 rounded-lg border border-slate-800/80 pointer-events-auto">
          <button
            onClick={() => setZoom(prev => Math.min(1.8, prev + 0.15))}
            className="p-1 hover:bg-slate-800 text-slate-400 hover:text-slate-100 rounded transition-colors"
            title="Zoom In"
            id="zoom-in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setZoom(prev => Math.max(0.5, prev - 0.15))}
            className="p-1 hover:bg-slate-800 text-slate-400 hover:text-slate-100 rounded transition-colors"
            title="Zoom Out"
            id="zoom-out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={resetViewport}
            className="p-1 hover:bg-slate-800 text-slate-400 hover:text-slate-100 rounded transition-colors"
            title="Recenter"
            id="recenter"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main SVG Map Area */}
      <div 
        className="flex-1 relative cursor-grab active:cursor-grabbing bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px]"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        id="canvas-trigger"
      >
        <svg
          className="w-full h-full"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: "center center",
            transition: isDraggingCanvas ? "none" : "transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)"
          }}
        >
          {/* Edge Connector Paths */}
          <g>
            {edges.map((edge, idx) => {
              const pts = getEdgePoints(edge.source, edge.target);
              const dx = pts.x2 - pts.x1;
              const dy = pts.y2 - pts.y1;
              const angle = Math.atan2(dy, dx);
              const distance = Math.sqrt(dx * dx + dy * dy);
              
              // Draw text label offset
              const midX = pts.x1 + dx * 0.5;
              const midY = pts.y1 + dy * 0.5;

              // Shave off 28px from points to clear node labels smoothly
              const offsetStart = 32;
              const offsetEnd = 32;
              const x1_offset = pts.x1 + offsetStart * Math.cos(angle);
              const y1_offset = pts.y1 + offsetStart * Math.sin(angle);
              const x2_offset = pts.x2 - offsetEnd * Math.cos(angle);
              const y2_offset = pts.y2 - offsetEnd * Math.sin(angle);

              if (distance === 0) return null;

              return (
                <g key={`edge-${idx}`}>
                  {/* Decorative glowing background line */}
                  <line
                    x1={x1_offset}
                    y1={y1_offset}
                    x2={x2_offset}
                    y2={y2_offset}
                    stroke="#4338ca"
                    strokeWidth="4"
                    strokeOpacity="0.15"
                  />
                  {/* Core connection link */}
                  <line
                    x1={x1_offset}
                    y1={y1_offset}
                    x2={x2_offset}
                    y2={y2_offset}
                    stroke="#475569"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                    className="animate-[dash_20s_linear_infinite]"
                  />
                  {/* Animated flow particle running along the connection line */}
                  <circle r="3.5" fill="#818cf8" className="animate-pulse">
                    <animateMotion
                      dur="3s"
                      repeatCount="indefinite"
                      path={`M ${x1_offset} ${y1_offset} L ${x2_offset} ${y2_offset}`}
                    />
                  </circle>
                  {/* Small inline connector prompt label */}
                  <text
                    x={midX}
                    y={midY - 5}
                    fill="#94a3b8"
                    fontSize="9"
                    fontFamily="monospace"
                    textAnchor="middle"
                    className="bg-slate-950/80 p-0.5 rounded px-1 select-none pointer-events-none fill-slate-400"
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Draggable/Clickable SVG Group elements representing nodes */}
          <g>
            {computedNodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              const col = getNodeColors(node.type, isSelected);
              
              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectNode(isSelected ? null : node);
                  }}
                  className="cursor-pointer group"
                >
                  {/* Pulsing selection background ring */}
                  {isSelected && (
                    <circle
                      r="24"
                      className="fill-none stroke-indigo-400/30 animate-ping opacity-60"
                      strokeWidth="2"
                    />
                  )}
                  {/* Outer glowing border ring */}
                  <circle
                    r="19"
                    className={`transition-colors duration-200 fill-slate-900 border stroke-2 ${
                      isSelected ? 'stroke-indigo-400 fill-indigo-950/40' : 'stroke-slate-700 hover:stroke-indigo-500 fill-slate-900'
                    }`}
                  />
                  {/* Inner Type Indicator Circle */}
                  <circle
                    r="14"
                    className="fill-slate-950/90"
                  />
                  {/* Embedded Icon container inside SVG */}
                  <foreignObject
                    x="-8"
                    y="-8"
                    width="16"
                    height="16"
                    className="pointer-events-none"
                  >
                    <div className="flex items-center justify-center w-full h-full">
                      {getNodeIcon(node.type)}
                    </div>
                  </foreignObject>

                  {/* Node Label Card Overlay */}
                  <foreignObject
                    x="-65"
                    y="24"
                    width="130"
                    height="45"
                    className="pointer-events-none"
                  >
                    <div className="text-center flex flex-col items-center">
                      <span className="text-[10px] font-semibold text-slate-100 bg-slate-900/90 px-1.5 py-0.5 rounded-md border border-slate-800/80 shadow-md truncate max-w-[124px]">
                        {node.label}
                      </span>
                      <span className="text-[8px] font-mono text-slate-500 uppercase mt-0.5 tracking-wide">
                        {node.type}
                      </span>
                    </div>
                  </foreignObject>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Selected Node Inspector Bottom Panel */}
      {selectedNode ? (
        <div className="border-t border-slate-800/80 bg-slate-950/95 backdrop-blur-md p-4 flex flex-col md:flex-row gap-3 items-start justify-between absolute bottom-0 left-0 right-0 z-20 transition-all shadow-inner" id="node-inspector">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] uppercase font-mono bg-indigo-900/50 text-indigo-300 border border-indigo-700/50">
                {selectedNode.type}
              </span>
              <h4 className="text-sm font-semibold text-white">{selectedNode.label}</h4>
            </div>
            <p className="text-xs text-slate-300 mt-1 mb-1">
              <span className="text-slate-500 font-mono text-[10px]">Technical Role: </span>
              {selectedNode.role}
            </p>
            <p className="text-xs text-slate-400 font-mono bg-slate-900/80 p-1.5 rounded border border-slate-800/60 truncate">
              {selectedNode.details}
            </p>
          </div>
          <button
            onClick={() => onSelectNode(null)}
            className="text-xs text-slate-400 hover:text-slate-100 bg-slate-900 hover:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-800/80 transition-colors self-end md:self-center"
            id="close-inspector"
          >
            Clear Selected
          </button>
        </div>
      ) : (
        <div className="bg-slate-950/80 border-t border-slate-800/60 p-2 text-center text-[10px] font-mono text-slate-500 tracking-wide pointer-events-none">
          Click on any node to inspect structure schemas, actions, mapping coordinates, and API rules.
        </div>
      )}
    </div>
  );
}
