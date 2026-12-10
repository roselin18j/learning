import api from "./api";

export const getContactPage = async () => {
    const res = await api.get("/contact");
    return res.data.data;
};

export const addContactCard = async (data) => {
    return api.post("/contact/card", data);
};

export const updateContactCard = async (id, data) => {
    return api.put(`/contact/card/${id}`, data);
};

export const deleteContactCard = async (id) => {
    return api.delete(`/contact/card/${id}`);
};

export const updateContactHeader = async (data) => {
    return api.put("/contact/header", data);
};

export const updateContactForm = async (data) => {
    return api.put("/contact/form", data);
};