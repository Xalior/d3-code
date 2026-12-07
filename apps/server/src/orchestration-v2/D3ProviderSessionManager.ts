import type { ProviderSessionManagerV2LayerOptions } from "./ProviderSessionManager.ts";

/**
 * Idle provider sessions stay loaded for 30 minutes. Ending a Claude process after a short
 * idle spell means the next message starts a new process, and a thread whose front agent
 * waits on a long subagent is idle for most of its life.
 */
export const options: ProviderSessionManagerV2LayerOptions = {
  idleTimeoutMs: 30 * 60 * 1000,
};
