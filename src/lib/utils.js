export const wa = (links, text) => `https://wa.me/${links.whatsapp}?text=${encodeURIComponent(text ?? links.whatsappText)}`;
export const link = (links, id) => (id === "whatsapp" ? wa(links) : links[id] || "#");
