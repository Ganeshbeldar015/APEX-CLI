import { select, password, isCancel, text, note } from "@clack/prompts";
import chalk from "chalk";
import { loadConfig, saveConfig, clearConfig, ApexConfig } from "../config/config-manager";

export async function runLoginFlow(): Promise<ApexConfig | null> {
  console.log(chalk.bold("\n🔑 Account / API Key Setup\n"));

  const currentConfig = loadConfig();
  if (currentConfig) {
    note(
      `Current Provider: ${chalk.cyan(currentConfig.provider.toUpperCase())}\n` +
      `Current Model: ${chalk.cyan(currentConfig.model)}\n` +
      `API Key: ${chalk.dim(currentConfig.apiKey.slice(0, 6) + "..." + currentConfig.apiKey.slice(-4))}`,
      "Active Account Configuration"
    );
  }

  const provider = await select({
    message: "Select AI Provider",
    options: [
      { value: "google", label: "Google Gemini (Official API Key)" },
      { value: "openrouter", label: "OpenRouter (Gemini, Claude, GPT, DeepSeek)" },
      { value: "clear", label: "❌ Clear / Log out stored account" },
      { value: "back", label: "<- Back" },
    ],
  });

  if (isCancel(provider) || provider === "back") return currentConfig;

  if (provider === "clear") {
    clearConfig();
    console.log(chalk.yellow("\nAccount credentials cleared.\n"));
    return null;
  }

  const apiKey = await password({
    message: `Enter your ${provider === "google" ? "Google Gemini API Key" : "OpenRouter API Key"}:`,
    validate: (value) => (!value || !value.trim() ? "API Key cannot be empty" : undefined),
  });

  if (isCancel(apiKey) || typeof apiKey !== "string") return currentConfig;

  let modelOptions: { value: string; label: string }[] = [];

  if (provider === "google") {
    modelOptions = [
      { value: "gemini-2.5-flash", label: "Gemini 2.5 Flash (Recommended, Fast & Smart)" },
      { value: "gemini-2.5-pro", label: "Gemini 2.5 Pro (Advanced Reasoning)" },
      { value: "gemini-1.5-flash", label: "Gemini 1.5 Flash" },
    ];
  } else {
    modelOptions = [
      { value: "google/gemini-2.5-flash:free", label: "Google Gemini 2.5 Flash (Free via OpenRouter)" },
      { value: "google/gemini-2.5-pro:free", label: "Google Gemini 2.5 Pro (Free via OpenRouter)" },
      { value: "anthropic/claude-3.5-sonnet", label: "Claude 3.5 Sonnet" },
      { value: "openai/gpt-4o", label: "GPT-4o" },
      { value: "deepseek/deepseek-r1", label: "DeepSeek R1" },
      { value: "custom", label: "Enter custom model ID" },
    ];
  }

  let selectedModel = await select({
    message: "Select Default Model",
    options: modelOptions,
  });

  if (isCancel(selectedModel)) return currentConfig;

  if (selectedModel === "custom") {
    const customInput = await text({
      message: "Enter custom model string (e.g. google/gemini-2.5-flash):",
      validate: (v) => (!v.trim() ? "Model string required" : undefined),
    });
    if (isCancel(customInput) || typeof customInput !== "string") return currentConfig;
    selectedModel = customInput.trim();
  }

  const newConfig: ApexConfig = {
    provider: provider as "google" | "openrouter",
    apiKey: apiKey.trim(),
    model: selectedModel as string,
  };

  saveConfig(newConfig);
  console.log(chalk.green(`\n✓ Account configured successfully! Using ${newConfig.provider.toUpperCase()} (${newConfig.model})\n`));

  return newConfig;
}

export async function ensureAuthenticated(): Promise<boolean> {
  const config = loadConfig();
  if (config && config.apiKey) {
    return true;
  }

  console.log(chalk.yellow("\n⚠️ No AI account/API key found. Please log in first.\n"));
  const updated = await runLoginFlow();
  return !!(updated && updated.apiKey);
}
