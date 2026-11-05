import { defineStore } from "pinia";

export const usePreferencesStore = defineStore ("preferences", {
    state : () => ({
        language: localStorage.getItem("prefered_language") || "en-US"
    })
})