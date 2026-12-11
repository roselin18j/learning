import PageBanner from "../../../common/Section/PageBanner";
import bannerImg from "../../../assets/images/ban1.jpeg";
import GalleryImages from "./GalleryImages";
import GalleryVideos from "./GalleryVideos";
import DonationCTA from "../../../common/Section/DonationCTA";



export default function Gallery() {

    return (
        <>
            <PageBanner
                title="Gallery"
                image={bannerImg}
            />
            <GalleryImages />
            <GalleryVideos />
           <DonationCTA page="gallery" />
        </>
    );
}