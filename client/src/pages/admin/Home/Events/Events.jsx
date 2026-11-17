
import { useCallback, useEffect, useState } from "react";

import PageHeader from "../../Components/PageHeader/PageHeader";
import EventsForm from "./EventsForm";

import {
    getHomeEventsSection,
    updateHomeEventsSection,
} from "../../../../services/home.service";

const Events = () => {
    const [events, setEvents] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch Events Section
    const loadEvents = useCallback(async () => {
        try {
            setLoading(true);

            const response = await getHomeEventsSection();

            setEvents(response.data.data);
        } catch (error) {
            console.error("Failed to load events:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    // Update Events Section
    const updateEvent = async (data) => {
        try {
            const response = await updateHomeEventsSection(data);

            return response.data.data;
        } catch (error) {
            console.error("Failed to update events:", error);
            throw error;
        }
    };

    useEffect(() => {
        loadEvents();
    }, [loadEvents]);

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
                title="Events Section"
                subtitle="Manage homepage events section."
            />

            <EventsForm
                events={events}
                updateEvents={updateEvent}
                reload={loadEvents}
            />

        </div>
    );
};

export default Events;
