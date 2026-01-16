export const eventBus = {
    listeners: {},

    subscribe(eventName, handler) {
        if (!this.listeners[eventName]) {
            this.listeners[eventName] = [];
        }
        this.listeners[eventName].push(handler);
    },

    publish(eventName, payload) {
        const handlers = this.listeners[eventName];
        if (!handlers || handlers.length === 0) {
            return;
        }
        handlers.forEach((handler) => handler(payload));
    }
};
