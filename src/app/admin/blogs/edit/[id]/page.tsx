import { createClient } from "@/lib/supabase/server";
import BlogForm from "@/components/admin/BlogForm";

export default async function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const supabase = await createClient();
    const { data: post } = await supabase.from("posts").select("*").eq("id", id).single();

    if (!post) {
        return <div>Post not found</div>;
    }

    return <BlogForm post={post} />;
}
