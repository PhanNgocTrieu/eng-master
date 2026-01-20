import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminSidebar } from "@/components/admin";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Check if user is logged in
    if (!user) {
        redirect("/login?redirect=/admin");
    }

    // Check if user is admin (you can also check profiles table for role)
    // For now, we'll allow any logged-in user to access admin
    // In production, add proper role check

    return (
        <div className="flex min-h-screen">
            <AdminSidebar />
            <main className="flex-1 bg-gray-100 dark:bg-gray-950">
                {children}
            </main>
        </div>
    );
}
