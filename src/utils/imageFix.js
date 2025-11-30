// src/utils/imageFix.js
export function fixImage(url) {
    if (!url) return "https://via.placeholder.com/600x400?text=No+Image";
    // if already has params, append; else add query
    const suffix = "auto=format&fit=crop&w=800&q=80";
    if (url.includes("?")) {
        // avoid duplicate suffix if already present
        return url.includes("auto=format") ? url : `${url}&${suffix}`;
    }
    return `${url}?${suffix}`;
}
