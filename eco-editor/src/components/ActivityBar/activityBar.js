import { commandRegistry } from "../../core/cmdReg.js";

const activityBar = {
    element: null,

    init() {
        this.element = document.getElementById("activity-bar");
        if (!this.element) return;
        this.render();
    },

    render() {
        this.element.innerHTML = "";

        const sidebarButton = document.createElement("button");
        sidebarButton.className = "activity-btn eco-glow";
        sidebarButton.title = "Toggle sidebar";

        sidebarButton.innerHTML = `<span class="activity-icon">≡</span>`;

        sidebarButton.addEventListener("click", () => {
            commandRegistry.run("toggleSidebar");
        });

        this.element.appendChild(sidebarButton);
    }
};

export default activityBar;
