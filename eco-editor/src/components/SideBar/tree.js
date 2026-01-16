import { eventBus } from "../../core/eventBus.js";

export function renderTree(root, container) {
    container.innerHTML = "";

    function createNode(node, parentEl, currentPath) {
        const el = document.createElement("div");
        const fullPath = currentPath ? `${currentPath}/${node.name}` : node.name;

        if (node.type === "folder") {
            el.className = "folder";
            el.textContent = node.name;

            const childContainer = document.createElement("div");
            childContainer.style.paddingLeft = "15px";

            el.addEventListener("click", () => {
                el.classList.toggle("open");
                childContainer.classList.toggle("hidden");
            });

            node.children.forEach((child) =>
                createNode(child, childContainer, fullPath)
            );

            parentEl.appendChild(el);
            parentEl.appendChild(childContainer);
        }

        if (node.type === "file") {
            el.className = "file";
            el.textContent = node.name;

            el.addEventListener("click", () => {
                eventBus.publish("file:open", {
                    path: fullPath,
                    name: node.name
                });
                console.log("Opening file:", fullPath);
            });

            parentEl.appendChild(el);
        }
    }

    createNode(root, container, "");
}
