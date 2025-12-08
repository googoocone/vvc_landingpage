export default function AdminDashboard() {
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-semibold mb-2">Blog Posts</h2>
                    <p className="text-gray-500 mb-4">Manage news and updates.</p>
                    <a href="/admin/blogs" className="text-blue-600 hover:text-blue-700 font-medium">View All &rarr;</a>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-semibold mb-2">Services</h2>
                    <p className="text-gray-500 mb-4">Manage service offerings.</p>
                    <a href="/admin/services" className="text-blue-600 hover:text-blue-700 font-medium">View All &rarr;</a>
                </div>
            </div>
        </div>
    );
}
