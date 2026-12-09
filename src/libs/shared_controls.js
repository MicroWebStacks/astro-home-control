// Evaluated only on the Astro server. Keep legacy ownership until ingress is ready.
export const sharedControls = () => process.env.HOME_AUTOMATION_SHARED === "1";

export const sharedTopics = new Set([
    "lzig/poster socket",
    "lzig/living heat",
    "lzig/living weather",
    "lzig/living heater weather",
]);
