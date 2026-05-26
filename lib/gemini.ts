import { GoogleGenAI } from "@google/genai";

function isTransientError(err: any): boolean {
  if (!err) return false;
  
  const statusStr = String(err.status || err.statusCode || err.code || "");
  const messageStr = String(err.message || "");
  const errorPropStr = err.error ? String(err.error.message || JSON.stringify(err.error)) : "";
  const fullString = (statusStr + " " + messageStr + " " + errorPropStr).toUpperCase();
  
  const is503 = fullString.includes("503") || fullString.includes("SERVICE UNAVAILABLE") || fullString.includes("UNAVAILABLE");
  const isHighDemand = fullString.includes("HIGH DEMAND") || fullString.includes("SPIKES IN DEMAND") || fullString.includes("TEMPORARY");
  const is429 = fullString.includes("429") || fullString.includes("RESOURCE_EXHAUSTED") || fullString.includes("RATE_LIMIT") || fullString.includes("TOO MANY REQUESTS");
  const is500or502or504 = fullString.includes("500") || fullString.includes("502") || fullString.includes("504") || fullString.includes("BAD GATEWAY") || fullString.includes("GATEWAY TIMEOUT");

  return is503 || isHighDemand || is429 || is500or502or504;
}

export async function generateContentWithRetry(ai: GoogleGenAI, params: any) {
  let attempts = 0;
  const maxAttempts = 3;
  let delay = 1000;
  let currentModel = params.model || "gemini-3.5-flash";

  while (true) {
    try {
      attempts++;
      console.log(`[Gemini API] Attempt ${attempts}/${maxAttempts} using model: ${currentModel}`);
      const res = await ai.models.generateContent({
        ...params,
        model: currentModel
      });
      return res;
    } catch (err: any) {
      console.warn(`[Gemini API] Attempt ${attempts} failed:`, err);
      
      const transient = isTransientError(err);
      if (!transient || attempts >= maxAttempts) {
        throw err;
      }

      // If we fall back, swap model to gemini-3.1-flash-lite on the first error
      if (attempts === 1 && currentModel === "gemini-3.5-flash") {
        console.log(`[Gemini API] Falling back from gemini-3.5-flash to gemini-3.1-flash-lite due to transient errors...`);
        currentModel = "gemini-3.1-flash-lite";
      }

      console.log(`[Gemini API] Retrying in ${delay}ms...`);
      await new Promise((resolve) => setTimeout(resolve, delay));
      delay *= 2;
    }
  }
}

export async function generateContentStreamWithRetry(ai: GoogleGenAI, params: any) {
  let attempts = 0;
  const maxAttempts = 3;
  let delay = 1000;
  let currentModel = params.model || "gemini-3.5-flash";

  while (true) {
    try {
      attempts++;
      console.log(`[Gemini API Stream] Attempt ${attempts}/${maxAttempts} using model: ${currentModel}`);
      const resStream = await ai.models.generateContentStream({
        ...params,
        model: currentModel
      });
      return resStream;
    } catch (err: any) {
      console.warn(`[Gemini API Stream] Attempt ${attempts} failed:`, err);

      const transient = isTransientError(err);
      if (!transient || attempts >= maxAttempts) {
        throw err;
      }

      if (attempts === 1 && currentModel === "gemini-3.5-flash") {
        console.log(`[Gemini API Stream] Falling back from gemini-3.5-flash to gemini-3.1-flash-lite due to transient errors...`);
        currentModel = "gemini-3.1-flash-lite";
      }

      console.log(`[Gemini API Stream] Retrying in ${delay}ms...`);
      await new Promise((resolve) => setTimeout(resolve, delay));
      delay *= 2;
    }
  }
}
