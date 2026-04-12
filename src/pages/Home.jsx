import { useNavigate } from "react-router-dom";
import { posts } from "../data/posts";
import hervis from "../assets/hervis.png"

const images = [
   hervis,
  "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Himalayas.jpg/960px-Himalayas.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Rembrandt_Christ_in_the_Storm_on_the_Lake_of_Galilee.jpg/960px-Rembrandt_Christ_in_the_Storm_on_the_Lake_of_Galilee.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Bee_Collecting_Pollen_2004-08-14.jpg/960px-Bee_Collecting_Pollen_2004-08-14.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Gumdrop_Meets_Spider_-_GPN-2000-001100.jpg/960px-Gumdrop_Meets_Spider_-_GPN-2000-001100.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/The_Cloisters_at_Gloucester_Cathedral.jpg/960px-The_Cloisters_at_Gloucester_Cathedral.jpg",
];

const components = [
  {
    title: "Core (Go)",
    items: [
      "Plugin Manager — hot-swap at runtime",
      "Tokenizer & Minimal Parser",
      "Context Awareness Engine",
      "Render Engine — Wayland layer-shell",
    ],
  },
  {
    title: "Interaction Layer",
    items: [
      "Ambient Wake — gesture and voice",
      "Overlay UI — GTK + Wayland",
      "Window & Session Control",
      "Gesture Handlers — camera based",
    ],
  },
  {
    title: "System Layer",
    items: [
      "IPC Core — Go core connects to plugin servers",
      "Event Bus — async signal routing",
      "Memory & State Store",
      "Runtime Action Mapping",
    ],
  },
  {
    title: "Plugins (each a gRPC server)",
    items: [
      "Vision Plugin — MediaPipe gestures (Python)",
      "Voice Plugin — Whisper + wake word (Python)",
      "Language Plugin — TinyLlama (Python)",
      "Macro Controller — session replay (Java)",
      "Character Render Engine",
    ],
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="font-sans text-[15px] leading-relaxed text-[#1a1a1a] bg-white max-w-[780px] mx-auto px-6 pt-12 pb-20">

      <div className="text-xs text-[#999] mb-8 uppercase tracking-widest">
        hervis project 
      </div>

      <h1 className="font-normal text-[2.5rem] mb-3">Hervis</h1>

      <div className="text-gray-500 text-base mb-4">
        A plugin-oriented ambient computing layer for Linux. Hervis sits between
        you and your desktop — gesture-driven, context-aware, and always listening.
      </div>

      <div className="text-gray-500 text-base mb-12">
        <p className="mb-3">
          Built on a Go core with a language-agnostic plugin system over gRPC.
          Each plugin runs as an independent gRPC server — vision in Python using
          MediaPipe, voice using Whisper, language using TinyLlama. The Go core
          connects to each plugin as a client and streams data bidirectionally.
          Plugins can be hot-swapped at runtime without restarting the system.
        </p>
      </div>

      <section className="mb-16">
        <h2 className="font-normal text-[2rem] mb-6">Posts</h2>
        <ul className="list-none p-0 m-0 space-y-4">
          {posts.map((post) => (
            <li key={post.id}>
              <button
                onClick={() => navigate(`/post/${post.id}`)}
                className="w-full text-left text-gray-500 hover:text-black group flex justify-between items-baseline gap-4"
              >
                <span className="flex-1">
                  {post.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-16">
        <h2 className="font-normal text-[2rem] mb-6">Gallery</h2>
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

      <section className="mb-14">
        <h2 className="font-normal text-[2rem] mb-6">Components</h2>
        <div className="flex flex-col gap-8">
          {components.map((group) => (
            <div key={group.title}>
              <div className="text-base font-bold text-[#1a1a1a] mb-2 underline">
                {group.title}
              </div>
              <ul className="list-none border-l border-gray-100 pl-4 text-base text-[#555] space-y-1.5">
                {group.items.map((item) => (
                  <li key={item} className="hover:text-black transition-colors">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-20 pt-8 border-t border-gray-100 text-[11px] text-[#ccc] uppercase tracking-widest">
        Hervis — Built By Santosh Gyawali, Prasiddha Dahal and Upendra Shah
      </footer>

    </div>
  );
}