const posts = [
  { title: "Architecture of Hervis — the plugin runtime and event bus" },
  { title: "Developing the Context System — how Hervis tracks what you're doing" },
  { title: "Vision Model Interface — connecting camera input to gesture handlers" },
  { title: "Audio Model Interface — ambient wake and voice recognition pipeline" },
];

const images = [
  "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/ISS053-E-153654_-_View_of_Earth.jpg/960px-ISS053-E-153654_-_View_of_Earth.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Himalayas.jpg/960px-Himalayas.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Rembrandt_Christ_in_the_Storm_on_the_Lake_of_Galilee.jpg/960px-Rembrandt_Christ_in_the_Storm_on_the_Lake_of_Galilee.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Bee_Collecting_Pollen_2004-08-14.jpg/960px-Bee_Collecting_Pollen_2004-08-14.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Gumdrop_Meets_Spider_-_GPN-2000-001100.jpg/960px-Gumdrop_Meets_Spider_-_GPN-2000-001100.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/The_Cloisters_at_Gloucester_Cathedral.jpg/960px-The_Cloisters_at_Gloucester_Cathedral.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Lanzarote_5_Luc_Viatour.jpg/960px-Lanzarote_5_Luc_Viatour.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Phidippus_audax_male.jpg/960px-Phidippus_audax_male.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Chicago_world%27s_fair%2C_a_century_of_progress%2C_expo_poster%2C_1933%2C_2.jpg/960px-Chicago_world%27s_fair%2C_a_century_of_progress%2C_expo_poster%2C_1933%2C_2.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/St._Peter_and_St._Paul%27s_Church_3%2C_Vilnius%2C_Lithuania_-_Diliff.jpg/960px-St._Peter_and_St._Paul%27s_Church_3%2C_Vilnius%2C_Lithuania_-_Diliff.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Ogata_Gekko_-_Ryu_sho_ten_edit.jpg/960px-Ogata_Gekko_-_Ryu_sho_ten_edit.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Squid_komodo.jpg/960px-Squid_komodo.jpg",
];

const components = [
  {
    title: "Core",
    items: [
      "Tokenizer & Minimal Parser",
      "Context Awareness Engine",
      "Modes — command, idle, action",
      "Voice Recognition",
      "LLM Integration (llama-class tiny models)",
    ],
  },
  {
    title: "Interaction Layer",
    items: [
      "Ambient Wake",
      "Overlay UI — GTK, Wayland layer-shell",
      "Window & Session Control",
      "Gesture Handlers — camera and keyboard",
    ],
  },
  {
    title: "System Layer",
    items: [
      "IPC Core",
      "Event Bus",
      "Memory / State Store",
      "Runtime for Macro Mapping",
    ],
  },
  {
    title: "Plugins",
    items: [
      "Context Awareness",
      "Language Model",
      "Gesture Handler",
      "Voice Model",
      "Character-Render Engine (Wayland / Windows / Mac)",
      "Vision Model",
      "Macro Controller",
    ],
  },
];

export default function App() {

  return (
    <div className="font-saira text-[15px] leading-relaxed text-[#1a1a1a] bg-white max-w-[780px] mx-auto px-6 pt-12 pb-20">
      
      {/* Site label */}
      <div className="text-xs text-[#999] mb-8 uppercase tracking-widest">hervis project</div>

      {/* Title */}
      <h1 className="font-macondo font-normal text-[2rem] mb-3">Hervis</h1>

      {/* Top content */}
      <div className="text-gray-500 text-base mb-2">
        <p className="mb-4">
          Hervis is a plugin-oriented ambient computing layer for Linux — a gesture-driven, context-aware interface
          that sits between you and your desktop. It integrates voice, vision, LLMs, and window management into a
          single hot-swappable runtime.
        </p>
        <p className="mb-4">
          I'm building Hervis because the next interface isn't a chatbot or an app — it's the OS itself becoming aware.
        </p>
        <p className="mb-2 font-medium text-[#333]">Excited about:</p>
        <ul className="list-disc ml-5 space-y-1 mb-6">
          <li>Gesture-native interaction: V for camera, palm-move for windows, pinch to resize</li>
          <li>Hot-swappable plugins: swap engines at runtime without restarting</li>
          <li>Ambient wake: Hervis listens, watches, and acts — idle until you need it</li>
        </ul>
      </div>

      {/* POSTS */}
      <section id="posts" className="mb-16">
        <h2 className="font-macondo font-normal text-[2rem] mb-6">Posts</h2>
        <ul className="list-none p-0 m-0 mb-4 space-y-3">
          {posts.map((post) => (
            <li key={post.title}>
              <a
                href="#"
                className="text-gray-500 no-underline text-base flex justify-between items-baseline gap-4 group"
              >
                <span className="flex-1 group-hover:text-black group-hover:underline">{post.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="mb-16">
        <h2 className="font-macondo font-normal text-[2rem] mb-6">gallery</h2>
        <div className="columns-2 md:columns-3 gap-3 mb-4">
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              loading="lazy"
              className="w-full block mb-3 rounded-md grayscale hover:grayscale-0 transition-all duration-500 break-inside-avoid"
            />
          ))}
        </div>
            </section>

      {/* COMPONENTS */}
      <section id="components" className="mb-14">
        <h2 className="font-macondo font-normal text-[2rem] mb-6">Components</h2>
        <p className="text-base text-[#666] mb-8 ">
          Hervis is built from three interlocking layers — each independently pluggable and hot-swappable.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {components.map((group) => (
            <div key={group.title} className="mb-4">
              <div className="text-base font-bold text-[#1a1a1a] mb-2 ">{group.title}</div>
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
