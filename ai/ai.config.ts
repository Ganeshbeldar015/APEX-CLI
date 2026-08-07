import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { loadConfig } from "../config/config-manager";

export function getAgentModel() {
  const config = loadConfig();

  if (!config || !config.apiKey) {
    throw new Error(
      "No API key configured. Please configure your Account / API key from the APEX CLI menu."
    );
  }

  if (config.provider === "google") {
    const google = createGoogleGenerativeAI({
      apiKey: config.apiKey,
    });
    return google(config.model || "gemini-2.5-flash");
  }

  // Default / OpenRouter provider
  const openrouter = createOpenRouter({
    apiKey: config.apiKey,
  });
  return openrouter(config.model || "google/gemini-2.5-flash:free");
}