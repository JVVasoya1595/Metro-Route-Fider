class MetroGraph {
    constructor() {
        this.adjacencyList = {};
    }

    addStation(station) {
        if (!this.adjacencyList[station]) {
            this.adjacencyList[station] = {};
        }
    }

    addConnection(station1, station2, distance) {
        this.addStation(station1);
        this.addStation(station2);
        this.adjacencyList[station1][station2] = distance;
        this.adjacencyList[station2][station1] = distance;
    }

    dijkstra(start, end) {
        let distances = {};
        let previous = {};
        let priorityQueue = new Set(Object.keys(this.adjacencyList));
        let steps = []; // To store algorithm steps

        Object.keys(this.adjacencyList).forEach(station => {
            distances[station] = Infinity;
            previous[station] = null;
        });
        distances[start] = 0;

        while (priorityQueue.size > 0) {
            let currentStation = [...priorityQueue].reduce((a, b) =>
                distances[a] < distances[b] ? a : b
            );

            let stepDetail = {
                station: currentStation,
                distance: distances[currentStation] === Infinity ? "∞" : distances[currentStation],
                visited: true,
                neighbors: []
            };

            priorityQueue.delete(currentStation);

            for (let neighbor in this.adjacencyList[currentStation]) {
                let weight = this.adjacencyList[currentStation][neighbor];
                let newDist = distances[currentStation] + weight;
                let oldDist = distances[neighbor];
                let updated = false;

                if (newDist < oldDist) {
                    distances[neighbor] = newDist;
                    previous[neighbor] = currentStation;
                    updated = true;
                }

                stepDetail.neighbors.push({
                    name: neighbor,
                    weight: weight,
                    newDist: newDist,
                    oldDist: oldDist === Infinity ? "∞" : oldDist,
                    updated: updated
                });
            }
            steps.push(stepDetail);

            if (currentStation === end) {
                let path = [];
                let totalDistance = distances[end];
                while (previous[currentStation]) {
                    path.push(currentStation);
                    currentStation = previous[currentStation];
                }
                path.push(start);
                return { path: path.reverse(), distance: totalDistance, steps: steps };
            }
        }
        return { path: [], distance: 0, steps: steps };
    }
}