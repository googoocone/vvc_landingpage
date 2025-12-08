"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Plus, Edit, Trash2 } from "lucide-react";

type Service = {
    id: number;
    title: string;
    description: string;
    emoji: string;
    bg_color: string;
};

export default function ServiceList() {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    const fetchServices = async () => {
        const { data, error } = await supabase
            .from("services")
            .select("*")
            .order("created_at", { ascending: true });

        if (data) setServices(data);
        setLoading(false);
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this service?")) return;

        const { error } = await supabase.from("services").delete().eq("id", id);
        if (!error) {
            fetchServices();
        } else {
            alert("Error deleting service");
        }
    };

    useEffect(() => {
        fetchServices();
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Services</h1>
                <Link
                    href="/admin/services/new"
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    <Plus size={18} />
                    New Service
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-6 py-4 font-medium text-gray-500">Icon</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Title</th>
                            <th className="px-6 py-4 font-medium text-gray-500">Description</th>
                            <th className="px-6 py-4 font-medium text-gray-500 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {services.map((service) => (
                            <tr key={service.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 text-2xl">{service.emoji}</td>
                                <td className="px-6 py-4 font-medium text-gray-900">{service.title}</td>
                                <td className="px-6 py-4 text-gray-500 max-w-xs truncate">{service.description}</td>
                                <td className="px-6 py-4 text-right flex justify-end gap-3">
                                    <Link href={`/admin/services/edit/${service.id}`} className="text-gray-400 hover:text-blue-600">
                                        <Edit size={18} />
                                    </Link>
                                    <button onClick={() => handleDelete(service.id)} className="text-gray-400 hover:text-red-600">
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {services.length === 0 && (
                    <div className="p-8 text-center text-gray-500">No services found. Create one!</div>
                )}
            </div>
        </div>
    );
}
