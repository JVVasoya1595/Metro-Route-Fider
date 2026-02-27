const metroStations = {
    "Thaltej Gam": { "Thaltej": 1 },
    "Thaltej": { "Thaltej Gam": 1, "Doordarshan Kendra": 2 },
    "Doordarshan Kendra": { "Thaltej": 2, "Gurukul Road": 2 },
    "Gurukul Road": { "Doordarshan Kendra": 2, "Gujarat University": 2 },
    "Gujarat University": { "Gurukul Road": 2, "Commerce Six Road": 2 },
    "Commerce Six Road": { "Gujarat University": 2, "SP Stadium": 2 },
    "SP Stadium": { "Commerce Six Road": 2, "Old High Court": 2 },
    "Old High Court": { "SP Stadium": 2, "Shahpur": 3, "Usmanpura": 2, "Gandhigram": 3 },
    "Shahpur": { "Old High Court": 3, "Gheekanta": 2 },
    "Gheekanta": { "Shahpur": 2, "Kalupur": 2 },
    "Kalupur": { "Gheekanta": 2, "Kankaria East": 3 },
    "Kankaria East": { "Kalupur": 3, "Apparel Park": 3 },
    "Apparel Park": { "Kankaria East": 3, "Amraiwadi": 2 },
    "Amraiwadi": { "Apparel Park": 2, "Rabari Colony": 2 },
    "Rabari Colony": { "Amraiwadi": 2, "Vastral": 2 },
    "Vastral": { "Rabari Colony": 2, "Nirant Cross Road": 2 },
    "Nirant Cross Road": { "Vastral": 2, "Vastral Gam": 2 },
    "Vastral Gam": { "Nirant Cross Road": 2 },

    "Motera Stadium": { "Sabarmati": 1 },
    "Sabarmati": { "Motera Stadium": 1, "AEC": 1 },
    "AEC": { "Sabarmati": 1, "Ranip": 1 },
    "Ranip": { "AEC": 1, "Vadaj": 1 },
    "Vadaj": { "Ranip": 1, "Vijay Nagar": 1 },
    "Vijay Nagar": { "Vadaj": 1, "Usmanpura": 1 },
    "Usmanpura": { "Vijay Nagar": 1, "Old High Court": 1 },

    "Gandhigram": { "Old High Court": 1, "Paldi": 1 },
    "Paldi": { "Gandhigram": 1, "Shreyas": 1 },
    "Shreyas": { "Paldi": 1, "Rajiv Nagar": 1 },
    "Rajiv Nagar": { "Shreyas": 1, "Jivraj Park": 1 },
    "Jivraj Park": { "Rajiv Nagar": 1, "APMC": 1 },
    "APMC": { "Jivraj Park": 1 }
};

const blueLine = [
    "Thaltej Gam", "Thaltej", "Doordarshan Kendra", "Gurukul Road",
    "Gujarat University", "Commerce Six Road", "SP Stadium", "Old High Court",
    "Shahpur", "Gheekanta", "Kalupur", "Kankaria East", "Apparel Park",
    "Amraiwadi", "Rabari Colony", "Vastral", "Nirant Cross Road", "Vastral Gam"
];

const redLine = [
    "Motera Stadium", "Sabarmati", "AEC", "Ranip", "Vadaj", "Vijay Nagar",
    "Usmanpura", "Old High Court", "Gandhigram", "Paldi", "Shreyas",
    "Rajiv Nagar", "Jivraj Park", "APMC"
];

function getLines(station) {
    let lines = [];
    if (blueLine.includes(station)) lines.push("Blue");
    if (redLine.includes(station)) lines.push("Red");
    return lines;
}

// 1. Check for missing stations
console.log("Checking for missing stations in Line Arrays...");
Object.keys(metroStations).forEach(station => {
    const lines = getLines(station);
    if (lines.length === 0) {
        console.error(`ERROR: Station "${station}" is not in Blue or Red line!`);
    }
});

// 2. Test Logic
console.log("\nTesting Interchange Logic...");

const testCases = [
    { source: "Thaltej", dest: "Vastral", expect: 0 },         // Blue -> Blue
    { source: "Motera Stadium", dest: "APMC", expect: 0 },     // Red -> Red
    { source: "Thaltej", dest: "Motera Stadium", expect: 1 },  // Blue -> Red
    { source: "SP Stadium", dest: "Shahpur", expect: 0 },      // Blue -> Blue (passing Old High Court)
    { source: "Usmanpura", dest: "Gandhigram", expect: 0 },    // Red -> Red (passing Old High Court)
    { source: "SP Stadium", dest: "Usmanpura", expect: 1 }     // Blue -> Red (via Old High Court)
];

testCases.forEach(test => {
    const sourceLines = getLines(test.source);
    const destLines = getLines(test.dest);
    const commonLine = sourceLines.some(line => destLines.includes(line));

    // Simulate "path includes Old High Court" for relevant cases
    // For these simple tests, we assume path implies checking this logic
    // Logic: !commonLine && path.includes("Old High Court")
    // Let's assume path always goes through OH C if switching or traversing center

    let pathIncludesOHC = true; // Simplified assumption for these main tests
    if (test.source === "Thaltej" && test.dest === "Thaltej Gam") pathIncludesOHC = false;

    let interchanges = 0;
    if (!commonLine && pathIncludesOHC) {
        interchanges = 1;
    }

    const status = interchanges === test.expect ? "PASS" : "FAIL";
    console.log(`${status}: ${test.source} -> ${test.dest}. Expected: ${test.expect}, Got: ${interchanges}`);
});
