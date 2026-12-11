import api from "./api";

/**
 * Get All Shared Sections
 */
export const getSharedSections = async () => {
    const response = await api.get("/shared-sections");
    return response.data.data;
};

/**
 * Get Shared Section By Id
 */
export const getSharedSectionById = async (id) => {
    const response = await api.get(`/shared-sections/${id}`);
    return response.data.data;
};

/**
 * Get Shared Section By Page & Type
 */
export const getSharedSectionByPage = async (page, type) => {
    const response = await api.get(
        `/shared-sections/page/${page}/${type}`
    );

    // API returns an array. We only need the first matching section.
    return response.data.data?.[0] || null;
};

/**
 * Create Shared Section
 */
export const createSharedSection = async (data) => {
    const response = await api.post(
        "/shared-sections",
        data
    );
    return response.data.data;
};

/**
 * Update Shared Section
 */
export const updateSharedSection = async (id, data) => {
    const response = await api.put(
        `/shared-sections/${id}`,
        data
    );
    return response.data.data;
};

/**
 * Delete Shared Section
 */
export const deleteSharedSection = async (id) => {
    const response = await api.delete(
        `/shared-sections/${id}`
    );
    return response.data.data;
};