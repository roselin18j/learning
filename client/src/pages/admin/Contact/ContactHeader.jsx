import { useState } from "react";
import { updateContactHeader } from "../../../services/contact.service";

export default function ContactHeader({
    header,
    fetchContact,
}) {

    const [formData, setFormData] = useState(header);

    const handleSubmit = async () => {

        try {

            await updateContactHeader(formData);

            await fetchContact();

            alert("Header Updated");

        } catch (err) {

            console.log(err);

        }

    };

    return (
        <div className="rounded-xl bg-white p-6 shadow">

            <h2 className="mb-5 text-xl font-bold">
                Contact Header
            </h2>

            <input
                className="mb-3 w-full rounded border p-3"
                value={formData.badge}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        badge: e.target.value,
                    })
                }
            />

            <input
                className="mb-3 w-full rounded border p-3"
                value={formData.title}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        title: e.target.value,
                    })
                }
            />

            <textarea
                rows="4"
                className="mb-3 w-full rounded border p-3"
                value={formData.description}
                onChange={(e) =>
                    setFormData({
                        ...formData,
                        description: e.target.value,
                    })
                }
            />

            <button
                onClick={handleSubmit}
                className="rounded bg-maroon px-6 py-3 text-white"
            >
                Save
            </button>

        </div>
    );
}