
import { useCallback, useEffect, useState } from "react";
import PageHeader from "../../Components/PageHeader/PageHeader";
import {
    getHomeGallerySection,
    updateHomeGallerySection,
} from "../../../../services/home.service";
import GalleryForm from "./GalleryForm";

const Gallery = () => {
    const [gallery, setGallery] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch Gallery Section
    const loadGallery = useCallback(async () => {
        try {
            setLoading(true);

            const response = await getHomeGallerySection();

            setGallery(response.data.data);
        } catch (error) {
            console.error("Failed to load gallery:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    // Update Gallery Section
    const updateGallery = async (data) => {
        try {
            const response = await updateHomeGallerySection(data);

            return response.data.data;
        } catch (error) {
            console.error("Failed to update gallery:", error);
            throw error;
        }
    };

    useEffect(() => {
        loadGallery();
    }, [loadGallery]);

    if (loading) {
        return (
            <div className="p-8">
                Loading...
            </div>
        );
    }

    return (
        <div className="space-y-6">

            <PageHeader
                title="Gallery Section"
                subtitle="Manage homepage gallery section."
            />

            <GalleryForm
                gallery={gallery}
                updateGallery={updateGallery}
                reload={loadGallery}
            />

        </div>
    );
};

export default Gallery;
