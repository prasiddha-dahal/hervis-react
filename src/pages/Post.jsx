import { useParams, useNavigate } from "react-router-dom";
import { posts } from "../data/posts";
import hervis from "../assets/hervis.jpeg";
import eventBus from "../assets/eventBus.jpeg";
import pluginManager from "../assets/pluginManager.jpeg";
import windowManager from "../assets/windowManager.jpeg";
import voice from "../assets/voicePlugin.png";
import vision from "../assets/visionPlugin.png";
import contextEngine from "../assets/contextEngine.png";

const imageMap = {
    hervis,
    eventBus,
    pluginManager,
    windowManager,
    voice,
    vision,
    contextEngine
};


export default function Post() {
    const { id } = useParams();
    const navigate = useNavigate();
    const post = posts.find((p) => p.id === id);

    if (!post) {
        return (
            <div className="font-sans text-[15px] leading-relaxed text-[#1a1a1a] bg-white max-w-[780px] mx-auto px-6 pt-12 pb-20">
                <button
                    onClick={() => navigate("/")}
                    className="text-xs text-[#999] uppercase tracking-widest mb-12 hover:text-black transition-colors"
                >
                    ← Back to Overview
                </button>
                <h1 className="font-normal text-[2rem] mb-4">Post not found</h1>
            </div>
        );
    }

    const renderContent = (content) => {
        return content.split(/(```[\s\S]*?```|##[^\n]*)/g).map((part, i) => {
            if (part.startsWith("```") && part.endsWith("```")) {
                const code = part.replace(/^```[a-z]*\n?/, "").replace(/```$/, "");
                return (
                    <pre
                        key={i}
                        className="bg-[#f4f4f4] rounded-md p-4 text-sm font-mono overflow-x-auto my-6 text-[#333]"
                    >
                        {code}
                    </pre>
                );
            }
            if (part.startsWith("##")) {
                const heading = part.replace(/^##\s*/, "");
                return (
                    <h2
                        key={i}
                        className="font-normal text-[1.4rem] text-[#1a1a1a] mt-10 mb-3 border-b border-gray-100 pb-2"
                    >
                        {heading}
                    </h2>
                );
            }
            if (part.trim() === "") return null;
            return (
                <p key={i} className="mb-4 text-gray-600">
                    {part.trim()}
                </p>
            );
        });
    };

    return (
        <div className="font-sans text-[15px] leading-relaxed text-[#1a1a1a] bg-white max-w-[780px] mx-auto px-6 pt-12 pb-20">

            <button
                onClick={() => navigate("/")}
                className="text-xs text-[#999] uppercase tracking-widest mb-12 hover:text-black transition-colors"
            >
                ← Back to Overview
            </button>

            <div className="text-xs text-[#999] mb-4 uppercase tracking-widest">
                hervis project / {id}
            </div>

            <h1 className="font-normal text-[2.5rem] leading-tight mb-8">
                {post.title}
            </h1>

            {post.image && imageMap[post.image] && (
                <img
                    src={imageMap[post.image]}
                    alt={post.title}
                    className="w-full rounded-md mb-10"
                />
            )}

            <div className="text-gray-600 text-base space-y-2 max-w-[640px]">
                {renderContent(post.content)}
            </div>

            <footer className="mt-20 pt-8 border-t border-gray-100 text-[11px] text-[#ccc] uppercase tracking-widest">
                Hervis Archive / {id}
            </footer>

        </div>
    );
}
