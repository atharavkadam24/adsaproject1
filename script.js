// ================= VISUAL GRAPH =================

// Empty Nodes
let nodes = new vis.DataSet([]);

// Empty Edges
let edges = new vis.DataSet([]);

// Create Network
let container = document.getElementById("network");
let data = { nodes: nodes, edges: edges };
let network = new vis.Network(container, data, {});

// ================= GRAPH LOGIC =================

class Graph {
    constructor() {
        this.adj = {};
    }

    addNode(node) {
        if (!this.adj[node]) {
            this.adj[node] = [];
        }
    }

    addEdge(u, v, w) {
        this.addNode(u);
        this.addNode(v);

        this.adj[u].push({ node: v, weight: w });
        this.adj[v].push({ node: u, weight: w });
    }

    dijkstra(start) {
        let dist = {};
        let pq = [];

        for (let node in this.adj) {
            dist[node] = Infinity;
        }

        if (!this.adj[start]) return null;

        dist[start] = 0;
        pq.push({ node: start, dist: 0 });

        while (pq.length > 0) {
            pq.sort((a, b) => a.dist - b.dist);
            let { node, dist: currDist } = pq.shift();

            for (let neighbor of this.adj[node]) {
                let newDist = currDist + neighbor.weight;

                if (newDist < dist[neighbor.node]) {
                    dist[neighbor.node] = newDist;
                    pq.push({ node: neighbor.node, dist: newDist });
                }
            }
        }

        return dist;
    }
}

// Initialize Graph
let g = new Graph();

// ================= FUNCTIONS =================

// Add new node
function addNode() {
    let nodeName = document.getElementById("newNode").value;

    if (!nodeName) {
        alert("Enter location name");
        return;
    }

    if (g.adj[nodeName]) {
        alert("Location already exists!");
        return;
    }

    // Add visually
    nodes.add({ id: nodeName, label: nodeName });

    // Add logically
    g.addNode(nodeName);

    alert("Location added!");
}

// Add new edge
function addEdge() {
    let n1 = document.getElementById("node1").value;
    let n2 = document.getElementById("node2").value;
    let w = parseInt(document.getElementById("weight").value);

    if (!n1 || !n2 || !w) {
        alert("Fill all fields");
        return;
    }

    if (!g.adj[n1] || !g.adj[n2]) {
        alert("Both locations must exist!");
        return;
    }

    // Add visually
    edges.add({ from: n1, to: n2, label: w.toString() });

    // Add logically
    g.addEdge(n1, n2, w);

    alert("Path added!");
}

// Find shortest path
function findPath() {
    let start = document.getElementById("start").value;

    if (!g.adj[start]) {
        alert("Location does not exist!");
        return;
    }

    let result = g.dijkstra(start);

    document.getElementById("output").innerText =
        "Shortest distances:\n" + JSON.stringify(result, null, 2);
}