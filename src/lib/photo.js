/**
 * Builds an Unsplash image URL from a photo id, sized for the slot it fills.
 */
export const photo = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
