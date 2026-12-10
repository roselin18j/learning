import { useState } from "react";
import { toast } from "react-toastify";
import ContactCardForm from "./ContactCardForm";
import { deleteContactCard } from "../../../services/contact.service";

export default function ContactCard({
    cards,
    fetchContact,
}) {

    const [open, setOpen] = useState(false);
    const [selectedCard, setSelectedCard] = useState(null);

    const handleEdit = (card) => {

        console.log("Selected Card:", card);

        setSelectedCard(card);
        setOpen(true);

    };

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Delete this contact card?"
        );

        if (!confirmDelete) return;

        try {

            await deleteContactCard(id);

            await fetchContact();

            toast.success("Contact card deleted successfully!");

        } catch (err) {

            console.error(err);

            toast.error("Failed to delete contact card!");

        }

    };

    return (

        <div className="rounded-xl bg-white p-6 shadow">

            <div className="mb-5 flex justify-between">

                <h2 className="text-xl font-bold">
                    Contact Cards
                </h2>

                {cards.length < 4 && (
                    <button
                        onClick={() => {
                            setSelectedCard(null);
                            setOpen(true);
                        }}
                        className="rounded bg-maroon px-5 py-2 text-white"
                    >
                        Add Card
                    </button>
                )}

            </div>

            <table className="w-full">

                <thead>

                    <tr>
                        <th>Title</th>
                        <th>Value</th>
                        <th>Sub Value</th>
                        <th>Order</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {cards.map((card) => (

                        <tr key={card._id}>

                            <td>{card.title}</td>
                            <td>{card.value}</td>
                            <td>{card.subValue}</td>
                            <td>{card.order}</td>

                            <td className="space-x-2">

                                <button
                                    onClick={() => handleEdit(card)}
                                    className="rounded bg-blue-600 px-4 py-2 text-white"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(card._id)}
                                    className="rounded bg-red-600 px-4 py-2 text-white"
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            {open && (

                <ContactCardForm
                    card={selectedCard}
                    fetchContact={fetchContact}
                    close={() => {
                        setOpen(false);
                        setSelectedCard(null);
                    }}
                />

            )}

        </div>

    );

}