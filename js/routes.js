
// =========================================
// GREEN PARK MAP GAME
// Routes and directions
// =========================================

"use strict";

const routes = [
    {
        id: "supermarket",
        title: "From my home to the supermarket",
        image: "assets/images/route-1.png",
        steps: [
            "Start at my home.",
            "Walk straight to Park Street.",
            "Cross Park Street carefully.",
            "The supermarket is in front of my home.",
            "You are at the supermarket."
        ]
    },
    {
        id: "library",
        title: "From my home to the library",
        image: "assets/images/route-2.png",
        steps: [
            "Start at my home and walk to Park Street.",
            "Turn right and go straight along Park Street.",
            "Go past Main Street.",
            "Turn left at the traffic light on Oak Street.",
            "Walk straight and turn right to enter the library.",
            "The library is south of the school."
        ]
    },
    {
        id: "hospital",
        title: "From my home to the hospital",
        image: "assets/images/route-3.png",
        steps: [
            "Start at my home.",
            "Walk to Park Street and turn left.",
            "Go straight to West Avenue.",
            "Turn right and go straight along West Avenue.",
            "Go past the crosswalk and the supermarket.",
            "The hospital is on your right, next to the pharmacy."
        ]
    },
    {
        id: "subway",
        title: "From my home to the subway station",
        image: "assets/images/route-4.png",
        steps: [
            "Start at my home and walk to Park Street.",
            "Turn right and go straight to Main Street.",
            "Turn right at the corner.",
            "Go straight along Main Street to the roundabout.",
            "At the roundabout, follow South Street to the east.",
            "Go past Oak Street.",
            "The subway station is on your left."
        ]
    },
    {
        id: "park",
        title: "From my home to Green Park",
        image: "assets/images/route-5.png",
        steps: [
            "Start at my home.",
            "Walk to Park Street and turn right.",
            "Go straight along Park Street.",
            "Go past Main Street.",
            "Turn left and cross Park Street to enter the park.",
            "Green Park is between Main Street and Oak Street, across from the café and the bank."
        ]
    }
];

const routeSelect =
    document.getElementById("route-select");


// Display the selected route.
function renderRoute(routeId) {

    const route = routes.find(
        item => item.id === routeId
    );

    if (!route) {
        return;
    }

    const image =
        document.getElementById("route-image");

    image.src = route.image;
    image.alt = route.title;

    document.getElementById("route-title")
        .textContent = route.title;

    const stepsContainer =
        document.getElementById("route-steps");

    stepsContainer.replaceChildren();

    route.steps.forEach(step => {

        const listItem =
            document.createElement("li");

        listItem.textContent = step;

        stepsContainer.appendChild(listItem);

    });
}


// Handle destination changes.
routeSelect.addEventListener("change", () => {

    renderRoute(routeSelect.value);

});


// Initialize the first route.
renderRoute(routeSelect.value);
