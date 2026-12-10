import { useState } from "react";
import { updateContactForm } from "../../../services/contact.service";

export default function ContactForm({
    form,
    fetchContact,
}) {

    const [data, setData] = useState(form);

    const save = async () => {

        try {

            await updateContactForm(data);

            await fetchContact();

            alert("Updated Successfully");

        } catch (err) {

            console.log(err);

            alert("Update Failed");

        }

    };

    return (

        <div className="rounded-xl bg-white p-6 shadow">

            <h2 className="mb-5 text-xl font-bold">
                Contact Form
            </h2>

            <input
                className="mb-3 w-full rounded border p-3"
                value={data.badge}
                onChange={(e) =>
                    setData({
                        ...data,
                        badge: e.target.value,
                    })
                }
            />

            <input
                className="mb-3 w-full rounded border p-3"
                value={data.title}
                onChange={(e) =>
                    setData({
                        ...data,
                        title: e.target.value,
                    })
                }
            />

            <textarea
                rows="4"
                className="mb-3 w-full rounded border p-3"
                value={data.description}
                onChange={(e) =>
                    setData({
                        ...data,
                        description: e.target.value,
                    })
                }
            />

            <input
                className="mb-3 w-full rounded border p-3"
                value={data.buttonText}
                onChange={(e) =>
                    setData({
                        ...data,
                        buttonText: e.target.value,
                    })
                }
            />

            <input
                className="mb-3 w-full rounded border p-3"
                value={data.recipientEmail}
                onChange={(e) =>
                    setData({
                        ...data,
                        recipientEmail: e.target.value,
                    })
                }
            />

            <button
                onClick={save}
                className="rounded bg-maroon px-6 py-3 text-white"
            >
                Save
            </button>

        </div>

    );

}