import { eventBus } from "../../core/eventBus.js";
import { state } from "../../core/state.js";

const statusBar = {
    element: null,

    init() {
        this.element = document.getElementById("statusbar");
        if (!this.element) return;

        this.element.textContent = "eco-editor • ready";

        eventBus.subscribe("file:open", ({ path }) => {
            this.element.textContent = `eco-editor • editing ${path}`;
        });

        eventBus.subscribe("command:hello", ({ result }) => {
            if (result?.msg) {
                this.element.textContent = `eco-editor • ${result.msg}`;
            }
        });

        const projectName = state.get("projectName");
        if (projectName) {
            this.element.textContent = `${projectName} • ready`;
        }
    }
};

export default statusBar;
