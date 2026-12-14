import { Route } from "react-router-dom";

import Dashboard from "../pages/admin/Dashboard/Dashboard";
import Hero from "../pages/admin/Home/Hero/Hero";
import About from "../pages/admin/Home/About/About";
import Services from "../pages/admin/Home/Services/Services";
import Service from "../pages/admin/Services/Services";
import GallerySection from "../pages/admin/Home/Gallery/Gallery";
import Gallery from "../pages/admin/Gallery/Gallery";
import WhyChoose from "../pages/admin/Home/Whychoose/Whychoose";
import EventsSection from "../pages/admin/Home/Events/Events";
import Events from "../pages/admin/Events/Events";
import Contact from "../pages/admin/Contact/Contact";
import SharedSections from "../pages/admin/SharedSections/SharedSections";


export default function AdminRoutes() {
    return (
        <>
            <Route index element={<Dashboard />} />

            <Route path="dashboard" element={<Dashboard />} />

            <Route path="homepage">
                <Route path="hero" element={<Hero />} />
                <Route path="about" element={<About />} />
                <Route path="services" element={<Services />} />
                <Route
                    path="events"
                    element={<EventsSection />}
                />
                <Route
                    path="whychooseus"
                    element={<WhyChoose />}
                />
                <Route
                    path="gallery"
                    element={<GallerySection />}
                />
            </Route>

            <Route path="gallery" element={<Gallery />} />

            <Route
                path="services"
                element={<Service />}
            />

            <Route
                path="events"
                element={<Events />}
            />

            <Route path="contact"
                element={<Contact />} />


            <Route
                path="shared-sections"
                element={<SharedSections />}
            />
        </>
    );
}