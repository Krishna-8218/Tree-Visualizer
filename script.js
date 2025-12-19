function visualizeTree() {
    let input = document.getElementById("treeInput").value;
    let arr = JSON.parse(input);

    let tree = arrayToTree(arr);
    let d3Data = convertToD3(tree);

    drawTree(d3Data);
}
function arrayToTree(arr) {
    if (arr.length === 0 || arr[0] === null) return null;

    let root = { value: arr[0], left: null, right: null };
    let queue = [root];
    let i = 1;

    while (i < arr.length) {
        let current = queue.shift();

        if (arr[i] !== null) {
            current.left = { value: arr[i], left: null, right: null };
            queue.push(current.left);
        }
        i++;

        if (i < arr.length && arr[i] !== null) {
            current.right = { value: arr[i], left: null, right: null };
            queue.push(current.right);
        }
        i++;
    }

    return root;
}
function convertToD3(node) {
    if (!node) return null;

    let obj = { name: node.value.toString() };

    let children = [];
    if (node.left) children.push(convertToD3(node.left));
    if (node.right) children.push(convertToD3(node.right));

    if (children.length > 0) obj.children = children;

    return obj;
}
function drawTree(data) {

    d3.select("#tree").html(""); // clear old tree

    const width = 900;
    const height = 500;

    const svg = d3.select("#tree")
        .append("svg")
        .attr("width", width)
        .attr("height", height);

    const g = svg.append("g")
        .attr("transform", "translate(40,40)");

    const treeLayout = d3.tree().size([width - 100, height - 100]);
    const root = d3.hierarchy(data);

    treeLayout(root);

    // Links (edges)
    g.selectAll(".link")
        .data(root.links())
        .enter()
        .append("line")
        .attr("x1", d => d.source.x)
        .attr("y1", d => d.source.y)
        .attr("x2", d => d.target.x)
        .attr("y2", d => d.target.y)
        .attr("stroke", getComputedStyle(document.body)
            .getPropertyValue("--edge-color"));
   

    // Nodes
    const node = g.selectAll(".node")
        .data(root.descendants())
        .enter()
        .append("g")
        .attr("transform", d => `translate(${d.x},${d.y})`);


    node.append("circle")
    .attr("r", 20)
    .attr("fill", getComputedStyle(document.body)
        .getPropertyValue("--node-color"));


    node.append("text")
    .text(d => d.data.name)
    .attr("text-anchor", "middle")
    .attr("dy", "5")
    .attr("fill", getComputedStyle(document.body)
        .getPropertyValue("--text-color"));

}
function toggleTheme() {
    document.body.classList.toggle("dark");

    const btn = document.getElementById("themeToggle");
    if (document.body.classList.contains("dark")) {
        btn.textContent = "☀️ Light Mode";
    } else {
        btn.textContent = "🌙 Dark Mode";
    }

    // Re-draw tree to update colors
    visualizeTree();
}


