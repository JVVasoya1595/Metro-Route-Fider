let map;
let markers = {};
let infoWindows = {};
let polyline;

const stationPositions = {
    "Thaltej Gam": { lat: 23.05043, lng: 72.50801 },
    "Thaltej": { lat: 23.049735, lng: 72.516208 },
    "Doordarshan Kendra": { lat: 23.048171, lng: 72.524482 },
    "Gurukul Road": { lat: 23.04588, lng: 72.53493 },
    "Gujarat University": { lat: 23.044857, lng: 72.543619 },
    "Commerce Six Road": { lat: 23.04071, lng: 72.553029 },
    "SP Stadium": { lat: 23.03987, lng: 72.561661 },
    "Old High Court": { lat: 23.0375585, lng: 72.567011 },
    "Shahpur": { lat: 23.039197, lng: 72.581242 },
    "Gheekanta": { lat: 23.028596, lng: 72.586836 },
    "Kalupur": { lat: 23.025107, lng: 72.603045 },
    "Kankaria East": { lat: 23.015193, lng: 72.606993 },
    "Apparel Park": { lat: 23.010701, lng: 72.618069 },
    "Amraiwadi": { lat: 23.007767, lng: 72.628669 },
    "Rabari Colony": { lat: 23.005541, lng: 72.635462 },
    "Vastral": { lat: 23.003595, lng: 72.647628 },
    "Nirant Cross Road": { lat: 22.999817, lng: 72.658914 },
    "Vastral Gam": { lat: 23.0034, lng: 72.6657 },

    "Motera Stadium": { lat: 23.0969265, lng: 72.596752 },
    "Sabarmati": { lat: 23.085617, lng: 72.592274 },
    "AEC": { lat: 23.075069, lng: 72.593227 },
    "Ranip": { lat: 23.067708, lng: 72.57413 },
    "Vadaj": { lat: 23.067705, lng: 72.565807 },
    "Vijay Nagar": { lat: 23.056195, lng: 72.562402 },
    "Usmanpura": { lat: 23.04601, lng: 72.565013 },
    "Gandhigram": { lat: 23.0266357, lng: 72.5688678 },
    "Paldi": { lat: 23.018455, lng: 72.562163 },
    "Shreyas": { lat: 23.013653, lng: 72.549448 },
    "Rajiv Nagar": { lat: 23.009748, lng: 72.536863 },
    "Jivraj Park": { lat: 23.005502, lng: 72.533607 },
    "APMC": { lat: 22.997704, lng: 72.537271 },

    // Blue Ring Route Coordinates (Approximate)
    "RTO": { lat: 23.0585, lng: 72.5629 },
    "Memco": { lat: 23.0550, lng: 72.5950 },
    "Naroda": { lat: 23.0650, lng: 72.6500 },
    "Nikol": { lat: 23.0450, lng: 72.6650 },
    "Odhav": { lat: 23.0250, lng: 72.6650 },
    "CTM": { lat: 22.9950, lng: 72.6300 },
    "Narol": { lat: 22.9750, lng: 72.5900 },
    "Piplaj": { lat: 22.9800, lng: 72.5600 },
    "Vishala": { lat: 22.9900, lng: 72.5400 },
    "Shivranjani": { lat: 23.0200, lng: 72.5300 },
    "Iscon": { lat: 23.0300, lng: 72.5100 },
    "Sola": { lat: 23.0650, lng: 72.5200 },
    "Ghatlodia": { lat: 23.0600, lng: 72.5450 }
};

// Reverted to default styles for debugging/clarity
const mapStyles = {
    light: []
};

window.initMap = function () {
    map = new google.maps.Map(document.getElementById("metro-map"), {
        center: { lat: 23.0225, lng: 72.5714 },
        zoom: 12,
        styles: [], // Default Google Maps style
        disableDefaultUI: false,
    });

    const interchanges = ["Old High Court", "Thaltej", "Jivraj Park", "Vastral", "Ranip"];

    for (const station in stationPositions) {
        let marker = new google.maps.Marker({
            position: stationPositions[station],
            map: map,
            title: station,
            visible: false,
        });

        let displayName = station;
        if (interchanges.includes(station)) {
            displayName += " (Interchange)";
        }

        let infoWindow = new google.maps.InfoWindow({
            content: `<div style="font-size: 12px; font-weight: bold; text-align: center; color: #333;">${displayName}</div>`,
            position: stationPositions[station],
        });

        markers[station] = marker;
        infoWindows[station] = infoWindow;
    }
    // Draw the initial network
    drawNetwork();
};

// Line Definitions now loaded from station.js


let polylines = []; // Array to store multiple polyline segments

function drawNetwork() {
    console.log("Drawing entire network...");

    // Helper to draw a line
    function drawLine(stations, color, closeLoop = false) {
        let pathCoordinates = [];

        stations.forEach(station => {
            if (stationPositions[station]) {
                pathCoordinates.push(stationPositions[station]);
            }
        });

        if (closeLoop && stations.length > 0) {
            // Connect last back to first
            if (stationPositions[stations[0]]) {
                pathCoordinates.push(stationPositions[stations[0]]);
            }
        }

        let poly = new google.maps.Polyline({
            path: pathCoordinates,
            geodesic: true,
            strokeColor: color,
            strokeOpacity: 0.8,
            strokeWeight: 4,
        });

        poly.setMap(map);
        polylines.push(poly);
    }

    // Draw Blue Line
    drawLine(blueLineStations, "#007AFF");

    // Draw Red Line
    drawLine(redLineStations, "#FF3B30");

    // Draw Ring Route (Yellow) - Closed Loop
    drawLine(ringLineStations, "#FFC107", true);
}

window.highlightRoute = function (routePath) {
    console.log("Creating Polylines for path:", routePath);
    if (!map) {
        console.error("Map object is missing!");
        return;
    }

    // Clear existing polylines
    if (polylines.length > 0) {
        polylines.forEach(p => p.setMap(null));
        polylines = [];
    }

    Object.values(markers).forEach(marker => marker.setVisible(false));
    Object.values(infoWindows).forEach(infoWindow => infoWindow.close());

    let visibleMarkers = [];

    routePath.forEach((station, index) => {
        if (markers[station]) {
            markers[station].setVisible(true);
            visibleMarkers.push(markers[station].getPosition());

            // Debug log
            // console.log("Showing marker for:", station); 

            if (index === 0 || index === routePath.length - 1 ||
                ["Old High Court", "Thaltej", "Jivraj Park", "Vastral", "Ranip"].includes(station)) {
                infoWindows[station].open(map);
            }
        } else {
            console.warn("Missing marker for station:", station);
        }
    });

    if (visibleMarkers.length > 0) {
        let bounds = new google.maps.LatLngBounds();
        visibleMarkers.forEach(pos => bounds.extend(pos));
        map.fitBounds(bounds);
    } else {
        console.warn("No visible markers found to fit bounds!");
    }

    // Draw localized segments with colors
    for (let i = 0; i < routePath.length - 1; i++) {
        let u = routePath[i];
        let v = routePath[i + 1];

        // Ensure positions exist
        if (!stationPositions[u] || !stationPositions[v]) {
            console.error("Missing position for:", u, "or", v);
            continue;
        }

        let color = "#333333"; // Default fallback

        let isBlue = false;
        let isRed = false;
        let isRing = false;

        if (blueLineStations.includes(u) && blueLineStations.includes(v)) isBlue = true;
        if (redLineStations.includes(u) && redLineStations.includes(v)) isRed = true;

        // For Ring, check if both are in ring list.
        if (ringLineStations.includes(u) && ringLineStations.includes(v)) {
            isRing = true;
        }

        // Priority and Conflict Resolution
        if (isRing) {
            color = "#FFC107"; // Amber/Yellow for Ring
        }

        // Overrides for specific lines
        if (isBlue && !isRing) color = "#007AFF";
        if (isRed && !isRing) color = "#FF3B30";

        let segmentPath = [stationPositions[u], stationPositions[v]];

        let poly = new google.maps.Polyline({
            path: segmentPath,
            geodesic: true,
            strokeColor: color,
            strokeOpacity: 1.0,
            strokeWeight: 6, // Slightly thicker
        });
        poly.setMap(map);
        polylines.push(poly);
    }
};

window.updateMap = function () {
    // Clear existing polylines on input change
    if (polylines.length > 0) {
        polylines.forEach(p => p.setMap(null));
        polylines = [];
    }
};

document.getElementById("source").addEventListener("change", updateMap);
document.getElementById("destination").addEventListener("change", updateMap);
