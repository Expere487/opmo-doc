"use client";
import { authClient } from '@/lib/auth-client';
import React, { useEffect, useState } from 'react'
import { Editor } from '../editor';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Header from '../header';
import PageHeader from '../page-header';

export default function DocPage({ documentId }: { documentId: string }) {
    const router = useRouter();
    const { data: session } = authClient.useSession()
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(true);
    const [authChecked, setAuthChecked] = useState(false);

    useEffect(() => {
        if (!session && authChecked) {
            router.push('/login');
            return;
        }

        if (session && !authChecked) {
            setAuthChecked(true);
        }
    }, [session, authChecked, router]);

    useEffect(() => {
        if (!authChecked) return;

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
    }, [documentId, authChecked]);

    // Auto-save functionality
    const handleUpdate = (newContent: string) => {
        setContent(newContent);
        // Auto-save to localStorage (you can replace this with API call)
        localStorage.setItem(`document-${documentId}`, newContent);
    };

    if (!authChecked || loading) {
        return (
            <div className="h-screen flex items-center justify-center">
                <Loader2 className="animate-spin" />
            </div>
        );
    }

    return (
        <div className="h-screen bg-background">
            <PageHeader title={""} />
            <Editor
                content={content}
                onUpdate={handleUpdate}
                placeholder="Belgenizi yazmaya başlayın..."
            />
        </div>
    )
}
