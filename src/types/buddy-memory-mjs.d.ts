declare module "*.mjs" {
  export function extractBuddyMemories(text: string): string[];
  export function loadBuddyMemories(): string[];
  export function rememberUserMessage(text: string): string[];
  export function buildBuddyMemoryContext(includeAgentPrompt?: boolean): string;
  export function clearBuddyMemories(): void;
}
