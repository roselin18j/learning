import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
    getSharedSections,
    deleteSharedSection,
} from "../../../services/sharedSection.service";

import SharedSectionForm from "./SharedSectionForm";

export default function SharedSections() {

    const [sections, setSections] = useState([]);
    const [tab, setTab] = useState("donate");
    const [open, setOpen] = useState(false);
    const [selectedSection, setSelectedSection] = useState(null);

    const fetchSections = async () => {
        try {

            const data = await getSharedSections();
            setSections(data);

        } catch (error) {

            console.log(error);

            toast.error("Failed to fetch shared sections.");

        }
    };

    useEffect(() => {
        fetchSections();
    }, []);

    const handleEdit = (section) => {
        setSelectedSection(section);
        setOpen(true);
    };

    const handleAdd = () => {
        setSelectedSection(null);
        setOpen(true);
    };

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Delete this section?"
        );

        if (!confirmDelete) return;

        try {

            await deleteSharedSection(id);

            toast.success("Deleted successfully.");

            fetchSections();

        } catch (error) {

            console.log(error);

            toast.error("Delete failed.");

        }
    };

    const filteredSections = sections.filter(
        (item) => item.sectionType === tab
    );

    return (

        <div className="rounded-xl bg-white p-6 shadow">

            <div className="mb-6 flex items-center justify-between">

                <h2 className="text-2xl font-bold">
                    Shared Sections
                </h2>

                <button
                    onClick={handleAdd}
                    className="rounded bg-maroon px-5 py-2 text-white"
                >
                    Add Section
                </button>

            </div>

            {/* Tabs */}

            <div className="mb-6 flex gap-3">

                <button
                    onClick={() => setTab("donate")}
                    className={`rounded px-5 py-2 ${
                        tab === "donate"
                            ? "bg-maroon text-white"
                            : "bg-gray-200"
                    }`}
                >
                    Donate Section
                </button>

                <button
                    onClick={() => setTab("cta")}
                    className={`rounded px-5 py-2 ${
                        tab === "cta"
                            ? "bg-maroon text-white"
                            : "bg-gray-200"
                    }`}
                >
                    CTA Banner
                </button>

            </div>

            {/* Table */}

            <table className="w-full">

                <thead>

                    <tr>

                        <th className="py-3 text-left">
                            Name
                        </th>

                        <th className="text-left">
                            Pages
                        </th>

                        <th className="text-left">
                            Status
                        </th>

                        <th className="text-left">
                            Action
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {filteredSections.map((section) => (

                        <tr key={section._id}>
                            
                            <td>
                                {section.pages.join(", ")}
                            </td>

                            <td>
                                {section.isActive
                                    ? "Active"
                                    : "Inactive"}
                            </td>

                            <td className="space-x-2">

                                <button
                                    onClick={() =>
                                        handleEdit(section)
                                    }
                                    className="rounded bg-blue-600 px-4 py-2 text-white"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() =>
                                        handleDelete(section._id)
                                    }
                                    className="rounded bg-red px-4 py-2 text-white"
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                    {filteredSections.length === 0 && (

                        <tr>

                            <td
                                colSpan={4}
                                className="py-6 text-center"
                            >
                                No records found.
                            </td>

                        </tr>

                    )}

                </tbody>

            </table>

            {open && (

                <SharedSectionForm
                    section={selectedSection}
                    type={tab}
                    fetchSections={fetchSections}
                    close={() => setOpen(false)}
                />

            )}

        </div>

    );
}