import React from "react";
import Hero from "./Hero";
import About from "./About";
import Services from "./Services";
import Impact from "./Ourimpact";
import WhyChoose from "./Whychoose";
import EventCard from "./EventCard";
import Gallery from "./Gallery";
import DonationCTA from "../../../common/Section/DonationCTA";
import Transparency from "./Transparency";
import CTABanner from "../../../common/Section/CtaBanner";

export default function Home() {
    return (
        <>
            <Hero />
            <About />
            <Services />
            <Transparency />
            <CTABanner page="home" />
            <WhyChoose />
            <EventCard />
            <Gallery />
            <DonationCTA page="home" />
        </>
    )
}