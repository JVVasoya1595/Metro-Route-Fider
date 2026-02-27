// Route Definitions (Phases)
const blueLineStations = [
    "Thaltej Gam", "Thaltej", "Doordarshan Kendra", "Gurukul Road",
    "Gujarat University", "Commerce Six Road", "SP Stadium", "Old High Court",
    "Shahpur", "Gheekanta", "Kalupur", "Kankaria East", "Apparel Park",
    "Amraiwadi", "Rabari Colony", "Vastral", "Nirant Cross Road", "Vastral Gam"
];

const redLineStations = [
    "Motera Stadium", "Sabarmati", "AEC", "Ranip", "Vadaj", "Vijay Nagar",
    "Usmanpura", "Old High Court", "Gandhigram", "Paldi", "Shreyas",
    "Rajiv Nagar", "Jivraj Park", "APMC"
];

const ringLineStations = [
    "RTO", "Memco", "Naroda", "Nikol", "Odhav", "Vastral", "CTM",
    "Narol", "Piplaj", "Vishala", "Jivraj Park", "Shivranjani",
    "Iscon", "Thaltej", "Sola", "Ghatlodia"
];

const metroStations = {
    "Thaltej Gam": { "Thaltej": 1 },
    "Thaltej": { "Thaltej Gam": 1, "Doordarshan Kendra": 2, "Iscon": 3, "Sola": 3 },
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
    "Vastral": { "Rabari Colony": 2, "Nirant Cross Road": 2, "Odhav": 3, "CTM": 3 },
    "Nirant Cross Road": { "Vastral": 2, "Vastral Gam": 2 },
    "Vastral Gam": { "Nirant Cross Road": 2 },

    "Motera Stadium": { "Sabarmati": 1 },
    "Sabarmati": { "Motera Stadium": 1, "AEC": 1 },
    "AEC": { "Sabarmati": 1, "Ranip": 1 },
    "Ranip": { "AEC": 1, "Vadaj": 1, "RTO": 2 }, // Connected RTO to Ranip for better flow?
    "Vadaj": { "Ranip": 1, "Vijay Nagar": 1 },
    "Vijay Nagar": { "Vadaj": 1, "Usmanpura": 1 },
    "Usmanpura": { "Vijay Nagar": 1, "Old High Court": 1 },

    "Gandhigram": { "Old High Court": 1, "Paldi": 1 },
    "Paldi": { "Gandhigram": 1, "Shreyas": 1 },
    "Shreyas": { "Paldi": 1, "Rajiv Nagar": 1 },
    "Rajiv Nagar": { "Shreyas": 1, "Jivraj Park": 1 },
    "Jivraj Park": { "Rajiv Nagar": 1, "APMC": 1, "Vishala": 3, "Shivranjani": 2 },
    "APMC": { "Jivraj Park": 1 },

    // Blue Ring Route Stations
    "RTO": { "Ghatlodia": 3, "Memco": 4, "Ranip": 2 },
    "Memco": { "RTO": 4, "Naroda": 3 },
    "Naroda": { "Memco": 3, "Nikol": 4 },
    "Nikol": { "Naroda": 4, "Odhav": 3 },
    "Odhav": { "Nikol": 3, "Vastral": 3 },
    // "Vastral" connects to "Rabari Colony", "Nirant Cross Road", and now "Odhav" & "CTM"
    // We must update Vastral's entry below

    "CTM": { "Vastral": 3, "Narol": 5 },
    "Narol": { "CTM": 5, "Piplaj": 4 },
    "Piplaj": { "Narol": 4, "Vishala": 3 },
    "Vishala": { "Piplaj": 3, "Jivraj Park": 3 },
    // "Jivraj Park" connects to "Rajiv Nagar", "APMC", and now "Vishala" & "Shivranjani"

    "Shivranjani": { "Jivraj Park": 2, "Iscon": 3 },
    "Iscon": { "Shivranjani": 3, "Thaltej": 3 },
    // "Thaltej" connects to "Thaltej Gam", "Doordarshan Kendra", and now "Iscon" & "Sola"

    "Sola": { "Thaltej": 3, "Ghatlodia": 3 },
    "Ghatlodia": { "Sola": 3, "RTO": 3 }
};
