
// =========================================
// GREEN PARK MAP GAME
// Interactive neighborhood map
// =========================================

"use strict";

const MAP_WIDTH = 1400;
const MAP_HEIGHT = 1080;

// Neighborhood data
const places = [
    {
        id: "hospital",
        name: "Hospital",
        icon: "🏥",
        bounds: [145, 205, 165, 135],
        description:
            "A place where doctors help sick people.",
        location:
            "The hospital is next to the pharmacy."
    },
    {
        id: "pharmacy",
        name: "Pharmacy",
        icon: "💊",
        bounds: [320, 205, 135, 135],
        description:
            "A place to buy medicine.",
        location:
            "The pharmacy is next to the hospital."
    },
    {
        id: "supermarket",
        name: "Supermarket",
        icon: "🛒",
        bounds: [145, 365, 310, 130],
        description:
            "A place to buy food.",
        location:
            "The supermarket is across from my home."
    },
    {
        id: "park",
        name: "Green Park",
        icon: "🌳",
        bounds: [545, 205, 310, 290],
        description:
            "A place to walk and relax.",
        location:
            "The park is between Main Street and Oak Street."
    },
    {
        id: "school",
        name: "School",
        icon: "🏫",
        bounds: [945, 205, 310, 135],
        description:
            "A place to study.",
        location:
            "The school is north of the library."
    },
    {
        id: "library",
        name: "Library",
        icon: "📚",
        bounds: [945, 365, 310, 130],
        description:
            "A place to read books.",
        location:
            "The library is south of the school."
    },
    {
        id: "home",
        name: "My home",
        icon: "🏠",
        bounds: [145, 585, 165, 135],
        description:
            "The place where I live.",
        location:
            "My home is next to the gym."
    },
    {
        id: "gym",
        name: "Gym",
        icon: "🏋️",
        bounds: [320, 585, 135, 135],
        description:
            "A place to exercise.",
        location:
            "The gym is next to my home."
    },
    {
        id: "pool",
        name: "Swimming pool",
        icon: "🏊",
        bounds: [145, 745, 310, 130],
        description:
            "A place to swim.",
        location:
            "The swimming pool is south of my home."
    },
    {
        id: "cafe",
        name: "Café",
        icon: "☕",
        bounds: [545, 585, 145, 135],
        description:
            "A place to drink coffee.",
        location:
            "The café is next to the bank."
    },
    {
        id: "bank",
        name: "Bank",
        icon: "🏦",
        bounds: [705, 585, 150, 135],
        description:
            "A place to keep money.",
        location:
            "The bank is next to the café."
    },
    {
        id: "restaurant",
        name: "Restaurant",
        icon: "🍽️",
        bounds: [545, 745, 310, 130],
        description:
            "A place to eat.",
        location:
            "The restaurant is south of the café and the bank."
    },
    {
        id: "store",
        name: "Store",
        icon: "🛍️",
        bounds: [945, 585, 145, 135],
        description:
            "A place to buy things.",
        location:
            "The store is next to the police station."
    },
    {
        id: "police",
        name: "Police station",
        icon: "👮",
        bounds: [1105, 585, 150, 135],
        description:
            "A place where police officers work.",
        location:
            "The police station is next to the store."
    },
    {
        id: "subway",
        name: "Subway station",
        icon: "🚇",
        bounds: [945, 745, 310, 130],
        description:
            "A place to take the subway.",
        location:
            "The subway station is south of the police station."
    }
];


// Update the information panel.
function selectPlace(place) {

    document.getElementById("place-icon")
        .textContent = place.icon;

    document.getElementById("place-name")
        .textContent = place.name;

    document.getElementById("place-description")
        .textContent = place.description;

    document.getElementById("place-location")
        .textContent = place.location;

    document.querySelectorAll(
        "#interactive-map .map-hotspot"
    ).forEach(button => {

        const isSelected =
            button.dataset.placeId === place.id;

        button.classList.toggle(
            "selected",
            isSelected
        );

        button.setAttribute(
            "aria-pressed",
            String(isSelected)
        );

    });
}


// Create an interactive button for each place.
function createMapHotspot(place) {

    const [x, y, width, height] = place.bounds;

    const button = document.createElement("button");

    button.type = "button";
    button.className = "map-hotspot";

    button.dataset.placeId = place.id;

    button.setAttribute("aria-label", place.name);
    button.setAttribute("aria-pressed", "false");

    button.title = place.name;

    // Convert SVG coordinates into percentages.
    button.style.left =
        `${x / MAP_WIDTH * 100}%`;

    button.style.top =
        `${y / MAP_HEIGHT * 100}%`;

    button.style.width =
        `${width / MAP_WIDTH * 100}%`;

    button.style.height =
        `${height / MAP_HEIGHT * 100}%`;

    button.addEventListener("click", () => {
        selectPlace(place);
    });

    return button;
}


// Initialize the interactive map.
function initializeMap() {

    const mapContainer =
        document.getElementById("interactive-map");

    places.forEach(place => {

        const hotspot = createMapHotspot(place);

        mapContainer.appendChild(hotspot);

    });

    const startingPlace = places.find(
        place => place.id === "home"
    );

    selectPlace(startingPlace);
}


initializeMap();
