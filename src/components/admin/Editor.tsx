"use client";

import "@blocknote/core/fonts/inter.css";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";
import { createClient } from "@/lib/supabase/client";
import { useEffect } from "react";

interface EditorProps {
    initialContent?: string; // HTML string or JSON string
    onChange: (content: string) => void;
    bucketName?: string;
}

export default function Editor({ initialContent, onChange, bucketName = 'blog-images' }: EditorProps) {
    const supabase = createClient();

    const uploadFile = async (file: File) => {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { data, error } = await supabase.storage
            .from(bucketName)
            .upload(filePath, file);

        if (error) {
            console.error("Error uploading image:", error);
            // BlockNote expects a string return for the URL. 
            // If error, maybe return a placeholder or empty string, or throw?
            // Throwing might show error in UI.
            throw error;
        }

        const { data: { publicUrl } } = supabase.storage
            .from(bucketName)
            .getPublicUrl(filePath);

        return publicUrl;
    };

    const editor = useCreateBlockNote({
        initialContent: initialContent ? JSON.parse(initialContent) : undefined,
        uploadFile,
    });

    return (
        <div className="border rounded-lg p-4 min-h-[300px] bg-white text-black">
            <BlockNoteView
                editor={editor}
                onChange={() => {
                    onChange(JSON.stringify(editor.document));
                }}
                theme="light"
            />
        </div>
    );
}
