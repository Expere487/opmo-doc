"use client";

import { authClient } from "@/lib/auth-client";
import { Editor } from "@/components/editor";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function Page() {
    const { data: session } = authClient.useSession();
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(true);
    const params = useParams();
    const documentId = params.id as string;

    // Load document content
    useEffect(() => {
        const loadDocument = async () => {
            try {
                // Here you would load the document content from your API
                // For now, we'll use localStorage as a simple example
                const savedContent = localStorage.getItem(`document-${documentId}`);
                if (savedContent) {
                    setContent(savedContent);
                }
            } catch (error) {
                console.error("Error loading document:", error);
            } finally {
                setLoading(false);
            }
        };

        loadDocument();
    }, [documentId]);

    // Auto-save functionality
    const handleUpdate = (newContent: string) => {
        setContent(newContent);
        // Auto-save to localStorage (you can replace this with API call)
        localStorage.setItem(`document-${documentId}`, newContent);
    };

    if (loading) {
        return <Loader2 className="animate-spin" />;
    }

    if (!session) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-center">
                    <h2 className="text-2xl font-semibold mb-2">Giriş Yapın</h2>
                    <p className="text-muted-foreground">Bu sayfayı görüntülemek için giriş yapmanız gerekiyor.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-screen bg-background">
            <Editor
                content={content}
                onUpdate={handleUpdate}
                placeholder="Belgenizi yazmaya başlayın..."
            />
        </div>
    );
}
