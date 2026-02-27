# 🚇 Metro Route Finder System

Metro Route Finder is a Data Structures and Algorithms based project that finds the shortest and most efficient route between metro stations. The system uses graph algorithms to calculate optimal paths, distances, and routes between stations.

This project demonstrates practical implementation of graph theory in real-world transportation systems.

---

# 📌 Table of Contents

- Project Overview
- Objectives
- Features
- Tech Stack
- Algorithms Used
- Installation Guide
- How to Run
- Project Structure
- System Working
- Example Input/Output
- Applications
- Future Improvements
- Author

---

# 📖 Project Overview

Metro Route Finder helps users find the best route between two metro stations.

The metro network is represented as a graph where:

- Stations = Nodes
- Routes = Edges
- Distance = Weight

The system calculates:

- Shortest path
- Minimum distance
- Optimal route

---

# 🎯 Objectives

- Implement graph data structure
- Apply shortest path algorithm
- Find optimal metro route
- Demonstrate real-world DSA application
- Improve algorithm visualization

---

# 🚀 Features

- Find shortest route between stations
- Display total distance
- Show complete path
- Efficient graph-based implementation
- Fast and optimized route calculation
- Educational DSA project

---

# 🧠 Algorithms Used

## Dijkstra’s Algorithm

Used to find shortest path in weighted graph.

Time Complexity:

O((V + E) log V)


Where:
- V = number of stations
- E = number of routes

Why Dijkstra?
- Fast
- Efficient
- Accurate shortest path calculation

---

# 🛠 Tech Stack

Language:
- Python 🐍

Concepts Used:
- Graph Data Structure
- Dijkstra Algorithm
- Dictionaries
- Lists

Tools:
- VS Code
- Python Interpreter

---

# ⚙️ Installation Guide

## Step 1: Install Python

Download Python:
https://www.python.org/downloads/

Verify installation:

```bash
python --version
Step 2: Download or Clone Project
git clone https://github.com/yourusername/metro-route-finder.git
cd metro-route-finder

Or extract ZIP file.

▶️ How to Run Project

Run main file:

python main.py
📁 Project Structure
MetroRouteFinder/
│
├── main.py
├── graph.py
├── dijkstra.py
├── metro_data.py
├── README.md
⚙️ System Working

Step 1: Metro network stored as graph
Step 2: User enters source station
Step 3: User enters destination station
Step 4: Dijkstra algorithm calculates shortest path
Step 5: System displays route and distance

🧪 Example Input
Enter source station: A
Enter destination station: F
✅ Example Output
Shortest Route: A → C → E → F
Total Distance: 12 km
🧠 Graph Representation Example
A --4--> B
A --2--> C
B --5--> D
C --8--> D
C --10--> E
D --2--> E
D --6--> F
E --3--> F
🌍 Real-World Applications

Google Maps navigation

Metro navigation systems

GPS systems

Transportation planning

Network routing

🎓 Educational Benefits

This project helps understand:

Graph data structures

Shortest path algorithms

Dijkstra algorithm implementation

Real-world DSA applications

Useful for:

DSA subject projects

Academic submissions

Algorithm learning

📈 Future Improvements

Add GUI interface

Add map visualization

Add multiple metro lines

Add real-time data

Add web version

🔐 Project Highlights

Efficient algorithm implementation

Real-world problem solving

Clean and modular code

Easy to understand

Academic and practical use

👨‍💻 Author

Jenil Vasoya
Computer Science Student
Backend Developer Intern

Skills:

Python

Node.js

MERN Stack

MongoDB

Data Structures & Algorithms

GitHub:
https://github.com/JVVasoya1595

⭐ Support

If you like this project, please give it a star ⭐ on GitHub.

📜 License

This project is for educational purposes.

🎯 Conclusion

Metro Route Finder successfully demonstrates how graph algorithms like Dijkstra can be used to solve real-world navigation problems efficiently.


---
