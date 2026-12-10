import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
    addContactCard,
    updateContactCard,
} from "../../../services/contact.service";

export default function ContactCardForm({
    card,
    fetchContact,
    close,
}) {

    const initialState = {
        title: "",
        value: "",
        subValue: "",
        order: 1,
        isActive: true,
    };

    const [formData, setFormData] = useState(initialState);

    useEffect(() => {

        console.log("Received card:", card);

        if (card) {

            setFormData({
                title: card.title || "",
                value: card.value || "",
                subValue: card.subValue || "",
                order: card.order || 1,
                isActive: card.isActive ?? true,
            });

        } else {

            setFormData(initialState);

        }

    }, [card]);

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));

    };

    const handleSubmit = async () => {

        console.log("Sending:", formData);

        try {

            if (card?._id) {

                await updateContactCard(card._id, formData);

                toast.success("Contact card updated successfully!");

            } else {

                await addContactCard(formData);

                toast.success("Contact card added successfully!");

            }

            await fetchContact();

            close();

        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Something went wrong."
            );

        }

    };

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

            <div className="w-full max-w-lg rounded-xl bg-white p-6">

                <h2 className="mb-6 text-2xl font-bold">
                    {card ? "Edit Contact Card" : "Add Contact Card"}
                </h2>

                <div className="space-y-4">

                    <input
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Title"
                        className="w-full rounded border p-3"
                    />

                    <input
                        name="value"
                        value={formData.value}
                        onChange={handleChange}
                        placeholder="Value"
                        className="w-full rounded border p-3"
                    />

                    <input
                        name="subValue"
                        value={formData.subValue}
                        onChange={handleChange}
                        placeholder="Sub Value"
                        className="w-full rounded border p-3"
                    />

                    <input
                        type="number"
                        name="order"
                        value={formData.order}
                        onChange={handleChange}
                        className="w-full rounded border p-3"
                    />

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
                        className="rounded bg-gray-400 px-5 py-2 text-white"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleSubmit}
                        className="rounded bg-maroon px-5 py-2 text-white"
                    >
                        {card ? "Update" : "Save"}
                    </button>

                </div>

            </div>

        </div>

    );

}