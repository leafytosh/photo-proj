import { commandRegistry } from "../../core/cmdReg.js";

const sidebar = {
    element: null,
    isOpen: true,

    init() {
        this.element = document.getElementById("sidebar");

        commandRegistry.register("toggleSidebar", () => {
            this.isOpen = !this.isOpen;
            this.update();
        });

        this.update();
    },

    update() {
        if (!this.element) return;

        if (this.isOpen) {
            this.element.style.display = "block";
        } else {
            this.element.style.display = "none";
        }
    }
};

export default sidebar;
