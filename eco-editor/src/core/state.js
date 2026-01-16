export const state = {
    data: {},

    get(key) {
        return this.data[key];
    },

    set(key, value) {
        this.data[key] = value;
    }
};
