"use client";

import "@blocknote/core/fonts/inter.css";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";
import { useMemo } from "react";

interface ContentRendererProps {
    content: string; // JSON string from DB
}

export default function ContentRendererClient({ content }: ContentRendererProps) {
    // Parse content synchronously to ensure it's available for useCreateBlockNote initialization
    const initialContent = useMemo(() => {
        if (!content) return undefined;
        try {
            return JSON.parse(content);
        } catch (e) {
            console.error("Failed to parse content", e);
            return undefined;
        }
    }, [content]);

    // Initialize editor with content, read-only
    const editor = useCreateBlockNote({
        initialContent: initialContent,
    });

    if (!content) return null;

    return (
        <div className="blocknote-content">
            <BlockNoteView
                editor={editor}
                editable={false}
                theme="light"
            />
        </div>
    );
}
