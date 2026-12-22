// The Pendo agent loads at runtime and may be absent, so every call site uses optional chaining.
interface PendoAgent {
  trackAgent: (eventType: "prompt" | "agent_response" | "user_reaction", metadata: object) => void;
}

interface Window {
  pendo?: PendoAgent;
}
