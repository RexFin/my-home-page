<template>
    <div class="container">
        <div class="not-found-container">
            <h1 class="tektur">404 * NOT FOUND</h1>
            <p style="margin-top: 20px;">╯︿╰</p>
            <router-link class="not-found-btn tiny5" to="/">GO HOME</router-link>
        </div>
    </div>
</template>
<script setup>

</script>
<style scoped>
    .container {
        margin: 0 auto;
        width: 80%;
        color: white;
    }

    .not-found-container {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 70vh;
    }

    .not-found-btn {
        padding: 10px 20px;
        background-color: var(--smart-blue);
        font-size: 20px;
        text-decoration: none;
        color: white;
        margin-top: 20px;
        border: 5px solid var(--steel-azure);
        transition: all .1s ease-out;
    }

    .not-found-btn:active {
        background-color: var(--steel-azure);
        border-color: var(--regal-navy);
        transform: scale(.8);
    }
</style>