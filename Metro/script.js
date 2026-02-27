const metroGraph = new MetroGraph();

for (let station in metroStations) {
    for (let neighbor in metroStations[station]) {
        metroGraph.addConnection(station, neighbor, metroStations[station][neighbor]);
    }
}

// Populate Search Datalist
const stationList = Object.keys(metroStations);
const dataList = document.getElementById("stations");

stationList.sort().forEach(station => {
    let option = document.createElement("option");
    option.value = station;
    dataList.appendChild(option);
});

// Populate Phase Lists
function populatePhases() {
    const p1List = document.getElementById("phase-1-list");
    const p2List = document.getElementById("phase-2-list");
    const p3List = document.getElementById("phase-3-list");

    if (p1List) blueLineStations.forEach(s => p1List.innerHTML += `<li>${s}</li>`);
    if (p2List) redLineStations.forEach(s => p2List.innerHTML += `<li>${s}</li>`);
    if (p3List) ringLineStations.forEach(s => p3List.innerHTML += `<li>${s}</li>`);
}

// Init
populatePhases();

// UI Elements
const sourceInput = document.getElementById("source");
const destinationInput = document.getElementById("destination");
// Dark Mode Logic Removed
// themeToggle.addEventListener...

// Modal Logic
function openModal() {
    document.getElementById("infoModal").style.display = "block";
}

function closeModal() {
    document.getElementById("infoModal").style.display = "none";
}

window.onclick = function (event) {
    const modal = document.getElementById("infoModal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

function findRoute() {
    const source = sourceInput.value;
    const destination = destinationInput.value;

    if (!metroStations[source] || !metroStations[destination]) {
        alert("Please select valid stations from the list!");
        return;
    }

    if (source === destination) {
        alert("Source and destination cannot be the same!");
        return;
    }

    const result = metroGraph.dijkstra(source, destination);

    if (!result.path.length) {
        alert("No valid route found!");
        return;
    }

    console.log("Computed Path:", result.path, "Total Distance:", result.distance, "km");

    // Display Dashboard Stats
    document.getElementById("route-dashboard").style.display = "flex";
    document.getElementById("total-stations").textContent = result.path.length;

    // Est. Time: 2.5 mins per station approx + wait time logic simulation
    const estTime = Math.ceil(result.path.length * 2.5);
    document.getElementById("total-time").textContent = estTime + " mins";

    document.getElementById("total-distance").textContent = result.distance + " km";

    // Interchange Logic
    // Uses globel arrays from station.js

    function getLines(station) {
        let lines = [];
        if (blueLineStations.includes(station)) lines.push("Blue");
        if (redLineStations.includes(station)) lines.push("Red");
        if (ringLineStations.includes(station)) lines.push("Ring");
        return lines;
    }

    const sourceLines = getLines(source);
    const destLines = getLines(destination);

    // If source and destination share a common line, NO interchange is needed.
    const commonLine = sourceLines.some(line => destLines.includes(line));

    let interchanges = 0;

    // Only count interchange if NO common line exists AND path goes through Old High Court
    if (!commonLine && result.path.includes("Old High Court")) {
        interchanges = 1;
    }

    document.getElementById("total-interchange").textContent = interchanges;

    // Display Route Info
    // Display Route Info
    document.getElementById("route-info").innerHTML = `
        <div class="route-container">
            <p><strong>Shortest Path:</strong> <span id="animated-path">${result.path.join(" → ")}</span></p>
            ${interchanges > 0 ? '<p style="color:#d9534f"><strong>🔄 Change Line at Old High Court</strong></p>' : ''}
        </div>
    `;

    // Algorithm visualisation Removed

    // Highlight Map
    highlightRoute(result.path); // call to map.js

    // Animate Stations
    animateRouteText(result.path);
}

// renderAlgoSteps function removed

function animateRouteText(path) {
    const container = document.getElementById("animated-path");
    container.innerHTML = ""; // Clear plain text

    path.forEach((station, index) => {
        let span = document.createElement("span");
        span.textContent = station;
        span.className = "route-station";
        container.appendChild(span);

        if (index < path.length - 1) {
            container.appendChild(document.createTextNode(" → "));
        }
    });

    const stations = container.getElementsByClassName("route-station");
    let i = 0;

    function highlightNext() {
        if (i < stations.length) {
            stations[i].classList.add("glowing-station");
            setTimeout(() => {
                stations[i].classList.remove("glowing-station");
                i++;
                highlightNext();
            }, 800); // Highlight duration per station
        }
    }

    highlightNext();
}

// Expose highlightRoute to global scope if needed, or ensure map.js is loaded
// map.js functions should already be available globally.


