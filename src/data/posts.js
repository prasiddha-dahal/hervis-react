export const posts = [
  { 
    id: "arch",
    title: "Architecture of Hervis — the plugin runtime and event bus",
    content: "Hervis is built on a high-speed IPC (Inter-Process Communication) core. The event bus manages asynchronous signals from vision and audio providers, routing them to plugin handlers with sub-10ms latency. This allows for a modular system where UI and logic are decoupled."
  },
  { 
    id: "context",
    title: "Developing the Context System — how Hervis tracks what you're doing",
    content: "Context awareness is achieved by monitoring active window metadata and shell-level focus events. Using Wayland's layer-shell, Hervis can understand not just which app is open, but the specific user intent within that session."
  },
  { 
    id: "vision",
    title: "Vision Model Interface — connecting camera input to gesture handlers",
    content: "The vision interface abstracts raw camera frames into normalized hand-pose coordinates. We utilize local MediaPipe backbones to ensure privacy while maintaining high-fidelity tracking for complex gestures like pinch-to-resize."
  },
  { 
    id: "audio",
    title: "Audio Model Interface — ambient wake and voice recognition pipeline",
    content: "A dual-model strategy powers the audio layer. A tiny, low-power engine listens for the wake word, which then triggers a larger, local Whisper model for natural language intent parsing."
  },
]