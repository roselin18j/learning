import PageBanner from "../../../common/Section/PageBanner";
import bannerImg from "../../../assets/images/ban1.jpeg";
import DonationCTA from "../../../common/Section/DonationCTA";
import ContactInformation from "./ContactInformation";
import ContactForm from "./ContactForm";

export default function Contact() {

    return (
        <>
            <PageBanner
                title="Contact Us"
                image={bannerImg}
            />
            <ContactInformation/>
            <ContactForm/>
            <DonationCTA page="contact" />
        </>
    );
}
