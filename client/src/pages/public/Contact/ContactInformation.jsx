import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaClock,
} from "react-icons/fa";
import { useEffect, useState } from "react";
import { getContactPage } from "../../../services/contact.service";


export default function ContactInformation() {

  const [contact, setContact] = useState(null);

  const icons = {
    1: <FaMapMarkerAlt />,
    2: <FaPhoneAlt />,
    3: <FaEnvelope />,
    4: <FaClock />,
};

  useEffect(() => {

    const fetchContact = async () => {

        try {

            const data = await getContactPage();

            setContact(data);

        } catch (error) {

            console.error(error);

        }

    };

    fetchContact();

}, []);

    return (

        <section className="bg-white py-24">

            <div className="container">

                {/* Heading */}

                <div className="mx-auto max-w-3xl text-center">

                    <span className="rounded-full bg-maroon px-5 py-2 text-sm font-semibold text-white">
                        {contact?.contactSection?.information?.header?.badge}
                    </span>

                    <h2 className="mt-6 font-heading text-5xl font-bold text-black">
                        {contact?.contactSection?.information?.header?.title}
                    </h2>

                    <p className="mt-6 leading-8 text-gray-600">
                       {contact?.contactSection?.information?.header?.description}
                    </p>

                </div>

                {/* Cards */}

             <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

    {contact?.contactSection?.information?.cards?.map((item, index) => (

        <div
            key={index}
            className="group rounded-[30px] border border-maroon/10 bg-ivory p-10 text-center transition duration-300 hover:-translate-y-2 hover:border-maroon hover:shadow-xl"
        >

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-maroon text-3xl text-white transition duration-300 group-hover:scale-110">

                {icons[item.order]}

            </div>

            <h3 className="mt-8 font-heading text-2xl font-bold text-black">

                {item.title}

            </h3>

            <p className="mt-6 font-semibold text-maroon">

                {item.value}

            </p>

            {item.subValue && (

                <p className="mt-2 text-gray-600">

                    {item.subValue}

                </p>

            )}

        </div>

    ))}

</div>
            </div>

        </section>

    );

}