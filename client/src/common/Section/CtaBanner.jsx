import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import { getSharedSectionByPage } from "../../services/sharedSection.service";

export default function CTABanner({
    page,
    buttonText = "View Full Reports",
    buttonLink = "/transparency",
}) {

    const [content, setContent] = useState({
        badge: "",
        title: "",
        description: "",
    });

    useEffect(() => {

        const fetchSection = async () => {

            try {

                const data = await getSharedSectionByPage(
                    page,
                    "cta"
                );

                if (data?.content) {
                    setContent(data.content);
                }

            } catch (error) {
                console.error(error);
            }

        };

        fetchSection();

    }, [page]);

    return (

        <div className="mt-24 rounded-[36px] bg-darkmaroon p-12 lg:flex lg:items-center lg:justify-between">

            <div>

                <p className="text-ivory text-sm uppercase tracking-[4px]">
                    {content.badge}
                </p>

                <h3 className="mt-4 font-heading text-4xl font-bold text-white">
                    {content.title}
                </h3>

                <p className="mt-5 max-w-xl leading-8 text-white/80">
                    {content.description}
                </p>

            </div>

            <Link
                to={buttonLink}
                className="group mt-8 inline-flex items-center rounded-xl bg-ivory px-8 py-4 font-semibold text-black transition hover:bg-white lg:mt-0"
            >
                {buttonText}

                <FaArrowRight className="ml-3 transition duration-300 group-hover:translate-x-2" />

            </Link>

        </div>

    );

}