import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
    createSharedSection,
    updateSharedSection,
} from "../../../services/sharedSection.service";

const pages = [
    "home",
    "about",
    "services",
    "events",
    "gallery",
    "transparency",
    "volunteer",
    "contact",
];

export default function SharedSectionForm({
    section,
    type,
    fetchSections,
    close,
}) {

    const [formData, setFormData] = useState({
        sectionType: type,
        pages: [],
        content: {
            badge: "",
            title: "",
            description: "",
        },
        isActive: true,
    });

    useEffect(() => {

        if (section) {

            setFormData({
                sectionType: section.sectionType,
                pages: section.pages || [],
                content: {
                    badge: section.content?.badge || "",
                    title: section.content?.title || "",
                    description:
                        section.content?.description || "",
                },
                isActive: section.isActive ?? true,
            });

        } else {

            setFormData({
                sectionType: type,
                pages: [],
                content: {
                    badge: "",
                    title: "",
                    description: "",
                },
                isActive: true,
            });

        }

    }, [section, type]);

    const handleChange = (e) => {

        const { name, value, checked, type } = e.target;

        if (name.startsWith("content.")) {

            const field = name.split(".")[1];

            setFormData((prev) => ({
                ...prev,
                content: {
                    ...prev.content,
                    [field]: value,
                },
            }));

            return;
        }

        if (type === "checkbox" && name === "isActive") {

            setFormData((prev) => ({
                ...prev,
                isActive: checked,
            }));

            return;
        }

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

    };

    const handlePageChange = (page) => {

        setFormData((prev) => {

            const exists = prev.pages.includes(page);

            return {
                ...prev,
                pages: exists
                    ? prev.pages.filter((p) => p !== page)
                    : [...prev.pages, page],
            };

        });

    };

    const handleSubmit = async () => {

        try {

            if (section?._id) {

                await updateSharedSection(
                    section._id,
                    formData
                );

                toast.success("Section updated.");

            } else {

                await createSharedSection(formData);

                toast.success("Section created.");

            }

            fetchSections();
            close();

        } catch (error) {

            console.log(error);

            toast.error("Something went wrong.");

        }

    };

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

            <div className="w-full max-w-2xl rounded-xl bg-white p-6">

                <h2 className="mb-6 text-2xl font-bold">

                    {section
                        ? "Edit Shared Section"
                        : "Add Shared Section"}

                </h2>

                <div className="space-y-4">


                    <input
                        name="content.badge"
                        value={formData.content.badge}
                        onChange={handleChange}
                        placeholder="Badge"
                        className="w-full rounded border p-3"
                    />

                    <input
                        name="content.title"
                        value={formData.content.title}
                        onChange={handleChange}
                        placeholder="Title"
                        className="w-full rounded border p-3"
                    />

                    <textarea
                        rows={4}
                        name="content.description"
                        value={formData.content.description}
                        onChange={handleChange}
                        placeholder="Description"
                        className="w-full rounded border p-3"
                    />

                    <div>

                        <p className="mb-2 font-semibold">
                            Assign Pages
                        </p>

                        <div className="grid grid-cols-2 gap-2">

                            {pages.map((page) => (

                                <label
                                    key={page}
                                    className="flex items-center gap-2"
                                >

                                    <input
                                        type="checkbox"
                                        checked={formData.pages.includes(
                                            page
                                        )}
                                        onChange={() =>
                                            handlePageChange(
                                                page
                                            )
                                        }
                                    />

                                    {page}

                                </label>

                            ))}

                        </div>

                    </div>

                    <label className="flex items-center gap-2">

                        <input
                            type="checkbox"
                            name="isActive"
                            checked={formData.isActive}
                            onChange={handleChange}
                        />

                        Active

                    </label>

                </div>

                <div className="mt-6 flex justify-end gap-3">

                    <button
                        onClick={close}
                        className="rounded bg-gray-500 px-5 py-2 text-white"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleSubmit}
                        className="rounded bg-maroon px-5 py-2 text-white"
                    >
                        {section ? "Update" : "Save"}
                    </button>

                </div>

            </div>

        </div>

    );

}