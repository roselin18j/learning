import { useEffect, useState } from "react";
import { getContactPage } from "../../../services/contact.service";

import ContactHeader from "./ContactHeader";
import ContactCard from "./ContactCards";
import ContactForm from "./ContactForm";

export default function Contact() {

    const [contact, setContact] = useState(null);

    const fetchContact = async () => {

        try {

            const data = await getContactPage();

            setContact(data);

        } catch (err) {

            console.log(err);

        }

    };

    useEffect(() => {

        fetchContact();

    }, []);

    if (!contact) return <p>Loading...</p>;

    return (

        <div className="space-y-10">

            <ContactHeader
                header={contact.contactSection.information.header}
                fetchContact={fetchContact}
            />

            <ContactCard
                cards={contact.contactSection.information.cards}
                fetchContact={fetchContact}
            />

            <ContactForm
                form={contact.contactSection.form}
                fetchContact={fetchContact}
            />

        </div>

    );

}