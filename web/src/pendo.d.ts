// The Pendo agent, when it is installed on the page. It is optional, so every
// track call goes through `window.pendo?.track` and does nothing without it.
interface PendoAgent {
  track: (eventName: string, properties?: Record<string, string | number | boolean>) => void;
}

interface Window {
  pendo?: PendoAgent;
}
