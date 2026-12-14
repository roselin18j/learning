
import { useEffect, useState } from "react";
import { Save } from "lucide-react";

export default function GalleryForm({
    gallery,
    updateGallery,
    reload,
}) {
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        badge: "",
        title: "",
        description: "",
        isActive: true,
    });

    // Populate form with API data
    useEffect(() => {
        if (gallery) {
            setFormData({
                badge: gallery.badge || "",
                title: gallery.title || "",
                description: gallery.description || "",
                isActive: gallery.isActive ?? true,
            });
        }
    }, [gallery]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value, checked, type } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (typeof updateGallery !== "function") {
            console.error("updateGallery prop is missing or is not a function.");
            alert("Update function is not connected.");
            return;
        }

        try {
            setLoading(true);

            await updateGallery(formData);

            if (typeof reload === "function") {
                await reload();
            }

            alert("Gallery section updated successfully.");

        } catch (error) {
            console.error("Failed to update gallery section:", error);
            alert("Update failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-8 rounded-xl bg-white p-8 shadow"
        >

            <div className="grid gap-6 md:grid-cols-2">

                {/* Badge */}
                <div>
                    <label className="mb-2 block font-semibold">
                        Badge
                    </label>

                    <input
                        type="text"
                        name="badge"
                        value={formData.badge}
                        onChange={handleChange}
                        className="w-full rounded-lg border px-4 py-3"
                    />
                </div>

                {/* Title */}
                <div>
                    <label className="mb-2 block font-semibold">
                        Title
                    </label>

                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full rounded-lg border px-4 py-3"
                    />
                </div>

            </div>

            {/* Description */}
            <div>
                <label className="mb-2 block font-semibold">
                    Description
                </label>

                <textarea
                    rows="5"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full rounded-lg border px-4 py-3"
                />
            </div>

            {/* Active Status */}
            <label className="flex items-center gap-3">
                <input
                    type="checkbox"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleChange}
                />

                Active Section
            </label>

            {/* Submit Button */}
            <div className="flex justify-end">

                <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center gap-2 rounded-lg bg-[#6B1246] px-8 py-3 text-white disabled:opacity-50"
                >
                    <Save size={18} />

                    {loading ? "Saving..." : "Save"}
                </button>

            </div>

        </form>
    );
}
