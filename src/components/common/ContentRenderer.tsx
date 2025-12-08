"use client";

import dynamic from "next/dynamic";

const ContentRendererClient = dynamic(
    () => import("./ContentRendererClient"),
    {
        ssr: false,
        loading: () => <div className="h-64 flex items-center justify-center text-gray-400">Loading content...</div>
    }
);

export default function ContentRenderer({ content }: { content: string }) {
    return <ContentRendererClient content={content} />;
}
