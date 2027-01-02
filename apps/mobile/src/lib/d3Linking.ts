// The fork's deep-link schemes, one per channel (see d3.config.ts), appended to upstream's list.
// Upstream's schemes stay in the list, so a link made for T3 Code still opens this app.
export const D3_LINKING_PREFIXES = ["d3code://", "d3code-dev://", "d3code-preview://"] as const;
