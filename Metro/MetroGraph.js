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
    this.adjacencyList[station2][station1] = distance; // Bidirectional
  }

  dijkstra(start, end) {
    let distances = {};
    let previous = {};
    let priorityQueue = new Set(Object.keys(this.adjacencyList));

    Object.keys(this.adjacencyList).forEach((station) => {
      distances[station] = Infinity;
      previous[station] = null;
    });
    distances[start] = 0;

    while (priorityQueue.size > 0) {
      let currentStation = [...priorityQueue].reduce((a, b) =>
        distances[a] < distances[b] ? a : b
      );

      if (currentStation === end) {
        let path = [];
        let totalDistance = distances[end];
        while (previous[currentStation]) {
          path.push(currentStation);
          currentStation = previous[currentStation];
        }
        path.push(start);
        return { path: path.reverse(), distance: totalDistance };
      }

      priorityQueue.delete(currentStation);

      for (let neighbor in this.adjacencyList[currentStation]) {
        let distance =
          distances[currentStation] +
          this.adjacencyList[currentStation][neighbor];
        if (distance < distances[neighbor]) {
          distances[neighbor] = distance;
          previous[neighbor] = currentStation;
        }
      }
    }
    return { path: [], distance: 0 };
  }
}
