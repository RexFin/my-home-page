import { defineStore } from "pinia";

export const usePreferencesStore = defineStore ("preferences", {
    state : () => ({
        language: localStorage.getItem("prefered_language") || "en"
    }),
    actions: {
        setLanguage(lang) {
            this.language = lang;
            localStorage.setItem("prefered_language", lang);
        }
    }
})