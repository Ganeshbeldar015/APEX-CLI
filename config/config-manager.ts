import os from "node:os";
import path from "node:path";
import fs from "node:fs";

export interface ApexConfig {
  provider: "google" | "openrouter" | "openai";
  apiKey: string;
  model: string;
}

const CONFIG_PATH = path.join(os.homedir(), ".apex-config.json");

export function loadConfig(): ApexConfig | null {
  try {
    if (fs.existsSync(CONFIG_PATH)) {
      const raw = fs.readFileSync(CONFIG_PATH, "utf-8");
      const parsed = JSON.parse(raw);
      if (parsed && parsed.apiKey) {
        return parsed as ApexConfig;
      }
    }
  } catch (error) {
    // ignore parse error
  }

  // Fallback to process.env
  if (process.env.GEMINI_API_KEY) {
    return {
      provider: "google",
      apiKey: process.env.GEMINI_API_KEY,
      model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
    };
  }

  if (process.env.OPENROUTER_API_KEY) {
    return {
      provider: "openrouter",
      apiKey: process.env.OPENROUTER_API_KEY,
      model: process.env.OPENROUTER_DEFAULT_MODEL || "google/gemini-2.5-flash:free",
    };
  }

  if (process.env.OPENAI_API_KEY) {
    return {
      provider: "openai",
      apiKey: process.env.OPENAI_API_KEY,
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    };
  }

  return null;
}

export function saveConfig(config: ApexConfig): void {
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), "utf-8");
}

export function clearConfig(): void {
  if (fs.existsSync(CONFIG_PATH)) {
    fs.unlinkSync(CONFIG_PATH);
  }
}
