let treeContainer = document.getElementById('treeContainer');

// Tree node structure
class TreeNode {
    constructor(value) {
        this.value = value;
        this.children = [];
    }
}

let root = null;

// Add node function
function addNode() {
    let value = document.getElementById('nodeValue').value.trim();
    if (value === '') {
        alert("Please enter a value");
        return;
    }

    if (!root) {
        root = new TreeNode(value);
    } else {
        let parentValue = prompt("Enter parent node value:");
        let parentNode = findNode(root, parentValue);
        if (!parentNode) {
            alert("Parent node not found!");
            return;
        }
        parentNode.children.push(new TreeNode(value));
    }

    document.getElementById('nodeValue').value = '';
    renderTree();
}

// Find node by value
function findNode(node, value) {
    if (!node) return null;
    if (node.value === value) return node;
    for (let child of node.children) {
        let found = findNode(child, value);
        if (found) return found;
    }
    return null;
}

// Render tree
function renderTree() {
    treeContainer.innerHTML = '';
    if (!root) return;
    let rootElement = createNodeElement(root);
    treeContainer.appendChild(rootElement);
}

// Create HTML node element
function createNodeElement(node) {
    let div = document.createElement('div');
    div.className = 'node';
    div.innerText = node.value;

    if (node.children.length > 0) {
        let childrenContainer = document.createElement('div');
        childrenContainer.style.display = 'flex';
        childrenContainer.style.justifyContent = 'center';
        childrenContainer.style.marginTop = '20px';

        node.children.forEach(child => {
            let childElement = createNodeElement(child);
            childrenContainer.appendChild(childElement);
        });

        div.appendChild(childrenContainer);
    }

    return div;
}
