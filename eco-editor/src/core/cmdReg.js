import { eventBus } from "./eventBus.js";

export const commandRegistry = {
    commands: {},

    register(name, handler) {
        if (this.commands[name]) {
            console.warn(`Command "${name}" is already registered.`);
            return;
        }
        this.commands[name] = handler;
    },

    run(name, payload) {
        const cmd = this.commands[name];
        if (!cmd) {
            console.warn(`Command "${name}" not found.`);
            return;
        }

        const result = cmd(payload);

        // Automatically publish an event named "command:<name>"
        eventBus.publish(`command:${name}`, {
            name,
            payload,
            result
        });

        return result;
    }
};
