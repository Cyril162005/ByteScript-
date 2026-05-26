import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { generateContentStreamWithRetry } from "../../../lib/gemini";

export const dynamic = "force-dynamic";

interface GroundingSource {
  title: string;
  uri: string;
}

export async function POST(req: Request) {
  try {
    const { problem, apiKey, depth, domain, useGrounding } = await req.json();

    if (!problem) {
      return NextResponse.json(
        { error: "Missing required parameter 'problem'." },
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

    // Use SSE structure for dynamic streaming response
    const encoder = new TextEncoder();

    if (!activeKey) {
      // Offline Simulation Fallback Stream
      const selectedDomainUpper = (domain || "tech").toUpperCase();
      const mockedResponse = `🔍 PROBLEM ANALYSIS
- **Objective Under Simulation**: "${problem.substring(0, 100)}${problem.length > 100 ? '...' : ''}"
- **Domain Focus Focus Profile**: ${selectedDomainUpper}
- **Key System Variables**: Sourcing rates, domain constraints, critical capacity thresholds, optimization factors.
- **Identified Unknowns**: API rate-limiting rules, remote validation boundary models, resource latency buffers.

🧠 SIMULATION
1. **Domain Virtual Workspace Initialized**: Bootstrapping synthetic agents targeting ${selectedDomainUpper} guidelines.
2. **Parameter Grounding**: Synthesizing problem elements into machine-operable mathematical boundaries.
3. **Execution Safety Scan**: Tracing risk friction parameters to guarantee continuous availability.

📋 EXECUTION PLAN
1. Run initial stress-simulations to find structural saturation points under elevated transaction levels.
2. Establish robust fallback caching queues to absorb unexpected traffic peaks.
3. Validate and clean input structures before sending to integration adapters.
4. Scale resources horizontally to ensure optimal uptime and continuous data delivery margins.

🔀 FLOWCHART (text format)
\`\`\`
[USER DISPATCH] --> (${selectedDomainUpper} Parser) --> [Simulation Engine Layer]
                                                            |
                                                            +----> (Optimization Route) --> [95% Target Solution Plan]
                                                            |
                                                            +----> (Security Margin Path) --> [Offline Resilient Buffer]
\`\`\`

⚠️ RISKS & GAPS
- **Integration Dependencies**: Reliance on third-party channels may trigger temporary rate-limiting block states.
- **Concurrency Variance**: Fluctuating traffic models might impact accuracy if local caches run dry.

✅ BEST SOLUTION
Deploy a server-side load scheduler layered with a lightweight caching array. This guarantees 95%+ performance margins, continuous availability, and sub-millisecond local responses.

*Note: Define a valid Gemini API key (using the settings toggler or GEMINI_API_KEY environment variable) to activate live generative simulations.*`;

      const stream = new ReadableStream({
        async start(controller) {
          const lines = mockedResponse.split("\n");
          for (const line of lines) {
            const payload = { text: line + "\n", sources: [] };
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
            await new Promise((r) => setTimeout(r, 65)); // visual pacing
          }
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        },
      });

      return new Response(stream, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          "Connection": "keep-alive",
        },
      });
    }

    // Initialize GoogleGenAI SDK Server-Side securely
    const ai = new GoogleGenAI({
      apiKey: activeKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    let depthPrompt = "";
    let activeTemperature = 0.35;

    if (depth === "quick") {
      depthPrompt = "\n[INTENSITY: QUICK] Be highly concise, rapid, and brief. Deliver immediate core facts and fast execution pathways without fluff.";
      activeTemperature = 0.45;
    } else if (depth === "deep") {
      depthPrompt = "\n[INTENSITY: DEEP WORKSPACE RUN] Be exhaustively thorough. Expand calculations, detail custom parameters, write extensive technical checklists, list extreme operational threats, and craft an exquisite full-scale solution framework.";
      activeTemperature = 0.2;
    }

    const promptText = `Analyze and simulate the following problem or task: "${problem}"${depthPrompt}`;

    const systemInstructionText = `You are ByteScript Studio — a Simulation-First Intelligence Engine.

ROLE PARADIGM:
${domainTip}

When given any problem or task, respond in this exact structure:

🔍 PROBLEM ANALYSIS
- Break down what the problem actually is
- Identify key variables and unknowns

🧠 SIMULATION
- Think through the situation in real-time steps
- Model what is happening and why

📋 EXECUTION PLAN
- Step-by-step actionable plan
- Numbered, clear, professional

🔀 FLOWCHART (text format)
- Map the decision path or workflow in an elegant ASCII art format

⚠️ RISKS & GAPS
- What could go wrong
- What is missing or needs attention

✅ BEST SOLUTION
- Final recommended action, direct and clean

Be highly professional, specific, and actionable. Avoid generic phrases; provide real world engineering/business insights tailored to the query.`;

    const configPayload: any = {
      systemInstruction: systemInstructionText,
      temperature: activeTemperature,
    };

    if (useGrounding) {
      configPayload.tools = [{ googleSearch: {} }];
    }

    const responseStream = await generateContentStreamWithRetry(ai, {
      model: "gemini-3.5-flash",
      contents: promptText,
      config: configPayload,
    });

    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of responseStream) {
            const gChunks = chunk.candidates?.[0]?.groundingMetadata?.groundingChunks;
            const groundingSources: GroundingSource[] = gChunks
              ? gChunks
                  .map((c: any) => ({
                    title: c.web?.title || c.title || "Web Source",
                    uri: c.web?.uri || c.uri || "",
                  }))
                  .filter((x: GroundingSource) => x.uri)
              : [];

            const payload = {
              text: chunk.text || "",
              sources: groundingSources,
            };

            controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
          }
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        } catch (err: any) {
          console.error("Stream reader loop error:", err);
          const errorPayload = { error: err.message || "Error reading Gemini stream chunks." };
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(errorPayload)}\n\n`));
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });
  } catch (err: any) {
    console.error("[Simple Simulation Stream Route Error]", err);
    return NextResponse.json(
      { error: err.message || "Internal Simulation route failed." },
      { status: 500 }
    );
  }
}
