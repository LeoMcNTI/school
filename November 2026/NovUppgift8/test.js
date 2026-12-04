class Graph {
    constructor () {
        this.adjecencyList = {};
    }addVertex(vertex) {
        if (!this.adjecencyList[vertex]) {
            this.adjecencyList[vertex] = [];
        }
    }
    addEdge(v1, v2) {
        this.adjecencyList[v1].push(v2);
        this.adjecencyList[v2].push(v1);
    }
    bfs(start)
}