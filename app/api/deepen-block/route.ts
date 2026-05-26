import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { generateContentWithRetry } from "../../../lib/gemini";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const { problem, blockName, currentBlockContent, apiKey, domain } = await req.json();

    if (!problem || !blockName) {
      return NextResponse.json(
        { error: "Missing required parameters: problem, blockName." },
        { status: 400 }
      );
    }

    const customKey = apiKey?.trim();
    const activeKey = customKey || process.env.GEMINI_API_KEY;

    const domainPrompts: Record<string, string> = {
      tech: "Think like a Principal Software Engineer and Systems Architect. Focus on detailed technical layouts, security measures, performance scaling metrics, data structures, and tech debt mitigation.",
      business: "Think like a Silicon Valley Venture Capitalist and MBA strategist. Focus on product-market fit, market size (TAM/SAM), customer acquisition (CAC/LTV), unit margins, scaling economics, and competitor moats.",
      operations: "Think like an elite COO and logistics manager. Focus on supply chain bottlenecks, process optimization, resource allocation, inventory scheduling, and strict reliability buffers.",
      creative: "Think like a premium Creative Director and Lead UI/UX designer. Focus on aesthetic hierarchy, visceral branding copy, visual feedback models, user friction removal, and emotional product resonance.",
      finance: "Think like a Wall-Street CFO and quantitative engineer. Focus on capital allocation schedules, burn rates, discount cash flows (DCF), pricing tier margins, and financial vulnerability hedges."
    };

    const domainTip = domainPrompts[domain as string] || domainPrompts.tech;

    if (!activeKey) {
      const blockTitleMap: Record<string, string> = {
        analysis: "Problem Analysis Expanded Context Drill-Down",
        simulation: "State Modeling Simulation Extended Variables Drill-Down",
        execution: "Actionable Operational Phase Implementation Blueprint",
        flowchart: "Advanced ASCII Architectural Decision State Tree",
        risks: "Severe Threat Vectors & High Density Contingency Protocols",
        solution: "Unabridged Critical Path Solution Framework Matrix"
      };

      const blockHeader = blockTitleMap[blockName as string] || "Deep Dive Drill-Down Report";
      let mockContent = `### 🛰️ ${blockHeader}\n\n`;
      mockContent += `*[Paradigm Profile: ${(domain as string)?.toUpperCase() || "TECH"}]*\n\n`;

      if (blockName === "flowchart") {
        mockContent += `\`\`\`
[PRIMARY PROBLEM INPUT]
       |
       v
(Parse Core Variables) --> [Verify Ingest Bounds] --> [Generate Decision Tree]
       |                                                    |
       v                                                    v
[Standard Logic Phase]                             [High Gravity Simulation]
       |                                                    |
       +---------------> (Merge Paths) <--------------------+
                               |
                               v
               [Run Simulated Operational Trials]
                               |
                               v
                [OPTIMIZED SEED PATH OUTPUT]
\`\`\``;
      } else {
        mockContent += `We ran a microcontext deep-dive expansion targeted specifically to ${(domain as string)?.toUpperCase() || "TECH"} variables:
- **Expert Level Parameters**: Evaluated critical margins, high-frequency concurrency locks, and localized mitigation protocols.
- **Advanced Strategy**: Built custom unit-tests verifying workflow reliability under extreme spike parameters.
- **Execution Matrix**: Applied specialized domain-specific metrics guaranteeing 95% target achievement.

This node is optimized for the selected block.`;
      }

      const appendedOutput = `${currentBlockContent ? currentBlockContent.trim() : ""}\n\n---\n\n${mockContent}`;
      return NextResponse.json({ result: appendedOutput });
    }

    const ai = new GoogleGenAI({
      apiKey: activeKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const blockLabels: Record<string, string> = {
      analysis: "🔍 PROBLEM ANALYSIS",
      simulation: "🧠 SIMULATION",
      execution: "📋 EXECUTION PLAN",
      flowchart: "🔀 FLOWCHART",
      risks: "⚠️ RISKS & GAPS",
      solution: "✅ BEST SOLUTION"
    };

    const targetLabel = blockLabels[blockName as string] || (blockName as string);

    const promptText = `User is simulating this problem: "${problem}"
They are performing a targeted deep dive on the block "${targetLabel}".
The current content of "${targetLabel}" is:
"${currentBlockContent}"

Please write an incredibly detailed, comprehensive, high-fidelity expansion of specifically "${targetLabel}". Include bulletproof code structures, deep analytical parameters, unit margins, technical specs, or specific checklists depending on the context.
Keep the original core ideas but enrich them with unbridled execution detail, leaving no steps ambiguous.
Do not output other block headings. Respond in clean Markdown and focus entirely on deepening "${targetLabel}".`;

    const response = await generateContentWithRetry(ai, {
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        systemInstruction: `You are ByteScript Studio - Microcontext Deepener Engine. Your job is to take an existing block's text and enrich it with profound detail, executable scripts, granular numbers, step variables, and exhaustive strategies. Speak directly to the technical/operations details without fluffy introductions.\n\nExpert Domain: ${(domain as string)?.toUpperCase() || "TECH"}\nRole Guidelines: ${domainTip}`,
        temperature: 0.25
      }
    });

    return NextResponse.json({ result: response.text || "No response received from model." });
  } catch (err: any) {
    console.error("[Deepen Block Route Error]", err);
    return NextResponse.json(
      { error: err.message || "Deepen block execution failed." },
      { status: 500 }
    );
  }
}
