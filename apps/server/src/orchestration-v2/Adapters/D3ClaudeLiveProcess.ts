import * as ProviderAdapter from "@t3tools/provider-core/server/ProviderAdapter";
import * as Effect from "effect/Effect";

interface Policies {
  readonly queryPolicy: { readonly permissionMode: string };
  readonly runtimePolicy: ProviderAdapter.ProviderAdapterRuntimePolicy;
}

/**
 * Whether the live process may take a message sent under `wanted`. A process that was not opened
 * in Plan mode can edit files during a turn that asked only for a plan, and a process keeps the
 * GitHub login it was opened with, so neither change goes to it.
 */
export const accepts = (process: Policies, wanted: Policies) =>
  (wanted.queryPolicy.permissionMode !== "plan" || process.queryPolicy.permissionMode === "plan") &&
  ProviderAdapter.runtimePolicyEnvironmentAccountKey(process.runtimePolicy) ===
    ProviderAdapter.runtimePolicyEnvironmentAccountKey(wanted.runtimePolicy);

/**
 * A message that arrives while the thread's Claude process runs background agents or
 * commands goes to that process. Replacing the process would end the background work, and
 * refusing the message locks the user out of the thread until it finishes. The process keeps
 * the model, settings and tools it was opened with; a later process picks up any change.
 */
export const keep = <Process>(process: Process, threadId: string) =>
  Effect.logWarning("orchestration-v2.claude-live-process-kept-for-background-work", {
    threadId,
  }).pipe(Effect.as(process));
