<template>
    <div class="modal-overlay">

        <div class="modal-container">
            <div class="modal-header tektur">
                <h1>Options</h1>
            </div>
            <div class="modal-content tektur">
                <div class="option">
                    <p>[Preferred language]</p>
                    <div class="language-btn-container">
                        <button
                            v-for="lang in languages"
                            :key="lang.code"
                            class="language-btn tektur"
                            :class="{ 'lang-selected': preferencesStore.language === lang.code }"
                            @click="changeLanguage(lang.code)"
                        >
                            {{ lang.label }}
                        </button>
                    </div>
                </div>
                <div class="option">
                    <button @click="closeModal" class="close-btn tektur">▲ Close ▲</button>
                </div>
            </div>
            <div class="modal-footer tiny5">
                <span>web-application version: {{ appInfo.version }}</span>
            </div>
        </div>

    </div>
</template>
<script setup>
import { useI18n } from 'vue-i18n';
import { usePreferencesStore } from '@/stores/preferences';

import { defineEmits } from 'vue';
import { appInfo } from '@/config/appVersion';

const { locale } = useI18n();
const preferencesStore = usePreferencesStore();

const languages = [
    { label: 'EN', code: 'en' },
    { label: 'RU', code: 'ru' },
    { label: 'KZ', code: 'kz' }
];

const emit = defineEmits(['close'])

const closeModal = () => {
    emit('close')
}

const changeLanguage = (langCode) => {
    locale.value = langCode;
    preferencesStore.setLanguage(langCode);
};

</script>
<style scoped>
    .modal-overlay {
        position: fixed;
        left: 0;
        top: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100vw;
        height: 100vh;
        background-color: var(--prussian-blue-var1);
        z-index: 10;
    }

    .modal-container {
        position: relative;
        display: flex;
        width: 50%;
        background-color: var(--smart-blue);
        padding: 25px;
        color: white;
    }

    .modal-container:after {
        content: '';
        position: absolute;
        left: 0;
        bottom: 0;
        top: 0;
        border-left: 10px solid white;
    }

    .modal-container:before {
        content: '';
        position: absolute;
        right: 0;
        bottom: 0;
        top: 0;
        border-right: 20px solid var(--prussian-blue-var2);
    }

    .modal-header {
        writing-mode: vertical-lr;
        font-size: 30px;
        color: var(--prussian-blue-var2);
        text-transform: uppercase;
    }

    .modal-content {
        display: flex;
        width: 100%;
        font-size: 30px;
        border-left: 10px solid var(--prussian-blue-var2);
        padding-left: 20px;
    }

    .option:last-child {
        margin-left: auto;
        writing-mode: sideways-lr;
    }

    .language-btn-container {
        display: flex;
        border: 3px solid var(--regal-navy);
    }

    .language-btn {
        width: 100%;
        height: 50px;
        background-color: var(--prussian-blue-var2);
        color: white;
        font-size: 20px;
        border: none;
    }

    .language-btn:hover {
        background-color: var(--regal-navy);
        cursor: pointer;
    }

    .language-btn:active {
        transform: scale(.8);
    }

    .language-btn.lang-selected {
        background-color: var(--blue-slate);
    }

    .modal-footer {
        color: var(--steel-azure);
        writing-mode: sideways-lr;
        text-align: center;
    }

    .close-btn {
        font-size: 20px;
        height: 100%;
        padding: 0 10px;
        background-color: var(--prussian-blue-var2);
        border: var(--regal-navy) 3px solid ;
        color: white;
        letter-spacing: 2px;
        transition: text-shadow .2s ease-out, letter-spacing .2s ease-out;
    }

    .close-btn:hover {
        background-color: var(--regal-navy);
        letter-spacing: 10px;
        text-shadow: -5px 1px 1px rgba(255, 255, 255, 0.4);
        border: var(--cool-steel) 3px solid;
        cursor: pointer;
    }

    .close-btn:active {
        background-color: var(--prussian-blue-var2);
        border-color: white;
    }
</style>