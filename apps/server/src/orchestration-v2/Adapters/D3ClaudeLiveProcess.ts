import * as Effect from "effect/Effect";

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
