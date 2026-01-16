import { eventBus } from "../../core/eventBus.js";

const editor = {
    element: null,
    headerEl: null,
    contentEl: null,

    init() {
        this.element = document.getElementById("editor");
        if (!this.element) return;

        this.setupStructure();

        eventBus.subscribe("file:open", (data) => {
            this.openFile(data);
        });
    },

    setupStructure() {
        this.element.innerHTML = "";

        this.headerEl = document.createElement("div");
        this.headerEl.id = "editor-header";
        this.headerEl.textContent = "eco-editor • no file open";

        this.contentEl = document.createElement("textarea");
        this.contentEl.id = "editor-textarea";
        this.contentEl.spellcheck = false;
        this.contentEl.classList.add("fade-in");

        this.element.appendChild(this.headerEl);
        this.element.appendChild(this.contentEl);
    },

    openFile({ path, name }) {
        this.headerEl.textContent = `eco-editor • ${path}`;
        this.contentEl.value =
`// editing: ${path}
// (placeholder content for ${name})

`;
        this.contentEl.classList.remove("fade-in");
        void this.contentEl.offsetWidth; // restart animation
        this.contentEl.classList.add("fade-in");
    }
};

export default editor;
