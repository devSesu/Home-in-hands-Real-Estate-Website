/**
 * ==========================================================
 * Home in Your Hands
 * Production App v1.0
 * Part 1 - Core State + Supabase + Cache
 * ==========================================================
 */
// Supabase Configuration
const SUPABASE_URL = "https://ffjtsabwqgtphqqwufhr.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZmanRzYWJ3cWd0cGhxcXd1ZmhyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ5OTQzNzQsImV4cCI6MjEwMDU3MDM3NH0.nUn6zoLR-RZWUl3ZfVHB_BymsKjQw2jAysSIfqtZi6k";

window.supabaseClient = null;

try {
    if (typeof window.supabase === "undefined") {
        throw new Error("Supabase JavaScript library is not loaded.");
    }

    window.supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_ANON_KEY
    );

    console.log("Supabase client initialized successfully.");

} catch (error) {
    console.error("Failed to initialize Supabase:", error.message);
}

const CACHE_KEY = "home_in_your_hands_properties";
const CACHE_TIME_KEY = "home_in_your_hands_cache_time";
const CACHE_DURATION = 1000 * 60 * 30; // 30 minutes

const SAFE_IMAGE_FALLBACK =
"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='100%25' height='100%25' fill='%23f1f5f9'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='%2364748b'%3ENo Image Available%3C/text%3E%3C/svg%3E";

window.SAFE_IMAGE_FALLBACK = SAFE_IMAGE_FALLBACK;

const state = {
    properties: [],
    filteredProperties: [],

    loading: true,
    online: navigator.onLine,

    searchQuery: "",
    currentFilter: "all",

    favorites: JSON.parse(
        localStorage.getItem("favorites") || "[]"
    )
};

/**
 * -----------------------------
 * Cache Helpers
 * -----------------------------
 */

function saveCache(data) {
    try {
        localStorage.setItem(
            CACHE_KEY,
            JSON.stringify(data)
        );

        localStorage.setItem(
            CACHE_TIME_KEY,
            Date.now().toString()
        );
    } catch (err) {
        console.warn("Unable to cache properties.", err);
    }
}

function loadCache() {

    try {

        const raw = localStorage.getItem(CACHE_KEY);

        if (!raw) return [];

        return JSON.parse(raw);

    } catch (err) {

        console.warn("Cache is invalid.");

        return [];

    }

}

function cacheAge() {

    const time = Number(
        localStorage.getItem(CACHE_TIME_KEY)
    );

    if (!time) return Infinity;

    return Date.now() - time;

}

/**
 * -----------------------------
 * Loading UI
 * -----------------------------
 */

function showLoading() {

    const grid = document.getElementById("property-grid");

    if (!grid) return;

    grid.innerHTML = `
        <div class="loading">
            Loading verified property listings...
        </div>
    `;

}

function showOfflineBanner() {

    console.warn(
        "Offline mode - displaying cached properties."
    );

}

function showError(message) {

    const grid = document.getElementById("property-grid");

    if (!grid) return;

    grid.innerHTML = `
        <div class="error">
            ${message}
        </div>
    `;

}

/**
 * -----------------------------
 * Fetch Properties
 * -----------------------------
 */

async function fetchProperties() {

    showLoading();

    // Step 1
    // Load cached properties immediately

    const cached = loadCache();

    if (cached.length > 0) {

        state.properties = cached;

        console.log(
            `Loaded ${cached.length} cached properties.`
        );

        renderProperties();

    }

    // Step 2
    // Check Supabase

    if (!window.supabaseClient) {

        console.warn(
            "Supabase client unavailable."
        );

        if (cached.length === 0) {

            showError(
                "Unable to connect to the property database."
            );

        }

        return;

    }

    // Step 3
    // Fetch latest listings

    try {

        const { data, error } =
            await window.supabaseClient
                .from("properties")
                .select("*")
                .order("created_at", {
                    ascending: false
                });

        if (error) throw error;

        state.properties = data || [];

        saveCache(state.properties);

        console.log(
            `Fetched ${state.properties.length} properties from Supabase.`
        );

        renderProperties();

    } catch (err) {

        console.error(
            "Supabase fetch failed:",
            err.message
        );

        if (cached.length > 0) {

            state.properties = cached;

            showOfflineBanner();

            renderProperties();

        } else {

            showError(
                "Unable to load property listings."
            );

        }

    }

}

/**
 * Placeholder.
 * We will replace this
 * in Part 2.
 */

/**
 * -----------------------------
 * Part 2 - Property Rendering
 * -----------------------------
 */

function formatPrice(price) {

    if (price === null || price === undefined || price === "") {
        return "Price on request";
    }

    return "₦" + Number(price).toLocaleString();

}

function createPropertyCard(property) {

    const image =
        property.image_url &&
        property.image_url.trim() !== ""
            ? property.image_url
            : SAFE_IMAGE_FALLBACK;

    return `
        <article class="property-card">

            <div class="card-image-container">

                <img
                    src="${image}"
                    alt="${property.title || "Property"}"
                    loading="lazy"
                    onerror="this.src=window.SAFE_IMAGE_FALLBACK"
                >

            </div>

            <div class="card-content">

                <span class="card-badge badge-available">
                    ${property.status || "Available"}
                </span>

                <p class="property-type">
                    ${property.property_type || "Property"}
                </p>

                <h3 class="card-title">
                    ${property.title || "Untitled Property"}
                </h3>

                <p class="card-price">
                    &#8358;${Number(property.price || 0).toLocaleString()}
                </p>

                <p class="card-location">
                    &#128205;
                    ${property.location || ""}
                    ${property.city ? ", " + property.city : ""}
                </p>

                <div class="card-features">

                    <span>
                        &#128715;
                        ${property.bedrooms || 0} Bedroom(s)
                    </span>

                </div>

            </div>

        </article>
    `;
}
function renderProperties() {

    const grid =
        document.getElementById("property-grid");

    if (!grid) return;

    const listingsCount =
        document.getElementById("listings-count");

    if (listingsCount) {

        listingsCount.textContent =
            `Showing ${state.properties.length} Properties`;

    }

    if (state.properties.length === 0) {

        grid.innerHTML = `
            <div class="empty-state">
                No verified properties available.
            </div>
        `;

        return;

    }

    grid.innerHTML =
        state.properties
            .map(createPropertyCard)
            .join("");

}
/**
 * Startup
 */

document.addEventListener(
    "DOMContentLoaded",
    fetchProperties
);