"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { LayoutDashboard, FileText, Settings, LogOut, Menu } from "lucide-react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                router.replace("/admin/login");
            } else {
                setIsLoading(false);
            }
        };

        // Check if we are on the login page to avoid redirect loop if layout wraps login (which it shouldn't if structured right, but next js layouts wrap all nested pages. 
        // We might want a separate layout or validaton.
        // Actually, if this layout file is in /admin/layout.tsx, it wraps /admin/login too nicely?
        // No, typically /admin/login should NOT be protected.
        // I will allow /admin/login to bypass, or better, move this layout to /admin/(protected)/layout.tsx
        // But for simplicity, I will check path.
        if (window.location.pathname !== "/admin/login") {
            checkUser();
        } else {
            setIsLoading(false);
        }
    }, [router, supabase]);

    if (isLoading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    // specific check to not render sidebar on login page
    // Note: In Next.js App Router, using Route Groups (e.g. (auth) and (dashboard)) is better, but I'll stick to a simple check for speed if folders are not set up that way.
    // However, looking at the file path prompt, I'm creating `src/app/admin/layout.tsx`.
    // I should probably skip the sidebar if I am on the login page.

    // Actually, I'll separate the login page out of this layout if possible, or just conditionally render.
    // A cleaner way is: /admin/layout.tsx (root admin)
    // /admin/login/page.tsx
    // /admin/(dashboard)/layout.tsx (protected)
    // But I will just do a simple conditional render for now to keep file count low.

    // Wait, simple condition in client component:
    if (typeof window !== 'undefined' && window.location.pathname === "/admin/login") {
        return <>{children}</>;
    }

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-md hidden md:flex flex-col">
                <div className="p-6 border-b">
                    <h1 className="text-2xl font-bold text-gray-800">Admin</h1>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                        <LayoutDashboard size={20} />
                        Dashboard
                    </Link>
                    <Link href="/admin/blogs" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                        <FileText size={20} />
                        Blog Posts
                    </Link>
                    <Link href="/admin/services" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                        <Settings size={20} />
                        Services
                    </Link>
                </nav>
                <div className="p-4 border-t">
                    <button
                        onClick={async () => {
                            await supabase.auth.signOut();
                            router.push("/admin/login");
                        }}
                        className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors w-full"
                    >
                        <LogOut size={20} />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-8">
                {children}
            </main>
        </div>
    );
}
