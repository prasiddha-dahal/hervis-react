import { useState, useEffect } from "react";

const posts = [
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
];

const images = [
  "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/ISS053-E-153654_-_View_of_Earth.jpg/960px-ISS053-E-153654_-_View_of_Earth.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Himalayas.jpg/960px-Himalayas.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Rembrandt_Christ_in_the_Storm_on_the_Lake_of_Galilee.jpg/960px-Rembrandt_Christ_in_the_Storm_on_the_Lake_of_Galilee.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Bee_Collecting_Pollen_2004-08-14.jpg/960px-Bee_Collecting_Pollen_2004-08-14.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Gumdrop_Meets_Spider_-_GPN-2000-001100.jpg/960px-Gumdrop_Meets_Spider_-_GPN-2000-001100.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/The_Cloisters_at_Gloucester_Cathedral.jpg/960px-The_Cloisters_at_Gloucester_Cathedral.jpg",
];

const components = [
  { title: "Core", items: ["Tokenizer & Minimal Parser", "Context Awareness Engine", "Voice Recognition"] },
  { title: "Interaction Layer", items: ["Ambient Wake", "Overlay UI", "Gesture Handlers"] },
  { title: "System Layer", items: ["IPC Core", "Event Bus", "Memory Store"] },
  { title: "Plugins", items: ["Vision Model", "Language Model", "Macro Controller"] },
];

export default function App() {
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedPost]);

  if (selectedPost) {
    return (
      <div className="font-saira text-[15px] leading-relaxed text-[#1a1a1a] bg-white max-w-[780px] mx-auto px-6 pt-12 pb-20 animate-in fade-in duration-500">
        <button 
          onClick={() => setSelectedPost(null)}
          className="text-xs text-[#999] uppercase tracking-widest mb-12 hover:text-black transition-colors"
        >
          ← Back to Overview
        </button>

        <h1 className="font-macondo text-[2.5rem] font-normal leading-tight mb-4">
          {selectedPost.title}
        </h1>

        <div className="text-gray-600 text-lg space-y-6 max-w-[640px]">
          <p>{selectedPost.content}</p>
          <p className="text-base text-gray-400 italic">
            Full documentation for this module is available in the Hervis GitHub repository under /docs/{selectedPost.id}.
          </p>
        </div>

        <footer className="mt-20 pt-8 border-t border-gray-100 text-[11px] text-[#ccc] uppercase tracking-widest">
          Hervis Archive / {selectedPost.id}
        </footer>
      </div>
    );
  }

  return (
    <div className="font-saira text-[15px] leading-relaxed text-[#1a1a1a] bg-white max-w-[780px] mx-auto px-6 pt-12 pb-20">
      
      <div className="text-xs text-[#999] mb-8 uppercase tracking-widest">hervis project</div>

      <h1 className="font-macondo font-normal text-[2rem] mb-3">Hervis</h1>

      <div className="text-gray-500 text-base mb-12">
        <p className="mb-4">
          Hervis is a plugin-oriented ambient computing layer for Linux — a gesture-driven, context-aware interface
          that sits between you and your desktop.
        </p>
        <p className="mb-2 font-medium text-[#333]">Excited about:</p>
        <ul className="list-disc ml-5 space-y-1">
          <li>Gesture-native interaction: palm-move for windows, pinch to resize</li>
          <li>Hot-swappable plugins: swap engines at runtime</li>
          <li>Ambient wake: idle until you need it</li>
        </ul>
      </div>

      <section id="posts" className="mb-16">
        <h2 className="font-macondo font-normal text-[2rem] mb-6">Posts</h2>
        <ul className="list-none p-0 m-0 space-y-4">
          {posts.map((post) => (
            <li key={post.id}>
              <button
                onClick={() => setSelectedPost(post)}
                className="w-full text-left text-gray-500 hover:text-black group flex justify-between items-baseline gap-4"
              >
                <span className="flex-1 group-hover:underline border-t border-t-black">{post.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section id="gallery" className="mb-16">
        <h2 className="font-macondo font-normal text-[2rem] mb-6">Gallery</h2>
        <div className="columns-2 md:columns-3 gap-3 mb-4">
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              className="w-full block mb-3 rounded-md grayscale hover:grayscale-0 transition-all duration-700 break-inside-avoid"
            />
          ))}
        </div>
      </section>

      <section id="components" className="mb-14">
        <h2 className="font-macondo font-normal text-[2rem] mb-6">Components</h2>
        <div className="flex flex-col gap-8">
          {components.map((group) => (
            <div key={group.title}>
              <div className="text-base font-bold text-[#1a1a1a] mb-2 underline">{group.title}</div>
              <ul className="list-none border-l border-gray-100 pl-4 text-base text-[#555] space-y-1.5">
                {group.items.map((item) => (
                  <li key={item} className="hover:text-black transition-colors">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      
    </div>
  );
}
