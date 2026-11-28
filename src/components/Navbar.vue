<template>
    <nav>
        <div class="nav-group">
            <a class="github-link target-to-hit tiny5" target="_blank" href="https://github.com/RexFin/my-home-page">
                <GithubLogo class="icon-white" />
            </a>
        </div>

        <div class="nav-group">
            <RouterLink to="/" class="nav_element target-to-hit tektur">{{ $t('navbar.home') }}</RouterLink>
            <a class="nav_element target-to-hit tektur" href="#">{{ $t('navbar.about') }}</a>
            <a class="nav_element target-to-hit tektur" href="#">{{ $t('navbar.projects') }}</a>
            <a class="nav_element target-to-hit tektur" href="#">{{ $t('navbar.contacts') }}</a>
        </div>

        <div class="nav-group">
            <button class="preference-btn"
                    ref="preferenceBtnRef"
                    @click="openPreferenceModal"
                    :disabled="isRunning"
                    @transitionend="handleTransitionEnd">

                <GearSolid1 
                    class="icon-white preference-icon"
                    :class="{ 'gear-running': isRunning }"
                />

                <div :class="{'particles-container': isRunning}">
                    <span class="particle p1"></span>
                    <span class="particle p2"></span>
                    <span class="particle p3"></span>
                </div>

            </button>
        </div>

    </nav>

    <Teleport to="body">
        <PreferenceModal
            v-if="isModalOpen"
            @close="isModalOpen = false"
        />
    </Teleport>
</template>
<script setup>
import GithubLogo from './icons/GithubLogo.vue'
import GearSolid1 from './icons/GearSolid1.vue';
import { ref, onUnmounted } from 'vue';
import PreferenceModal from './PreferenceModal.vue';

const isRunning = ref(false);
const isModalOpen = ref(false);
const preferenceBtnRef = ref(null);

let animationFrameId = null;

const checkHitboxes = (() => {
    if (!preferenceBtnRef.value) return;

    const gearRect = preferenceBtnRef.value.getBoundingClientRect();

    // Важный момент, проверка только элементов которые не получили класс .target-active, иначе будет постоянное генерация рандома
    const targets = document.querySelectorAll('.target-to-hit:not(.target-active)')

    targets.forEach((target) => {
        const targetRect = target.getBoundingClientRect();

        // Условие пересечения только по оси X
        const isIntersectingX = 
            gearRect.right >= targetRect.left && 
            gearRect.left <= targetRect.right;

        
        if (isIntersectingX) {
            const duration = (Math.random() * 0.4 + 0.6).toFixed(2) + 's'

            // 2. Смещение вбок по X (-100px до +100px)
            const fallX = (Math.random() * 200 - 100).toFixed(0) + 'px'

            // 3. Угол поворота (-180deg до +180deg)
            const fallRot = (Math.random() * 360 - 180).toFixed(0) + 'deg'

            target.style.cssText += `--fall-duration: ${duration}; --fall-x: ${fallX}; --fall-rot: ${fallRot};`

            target.classList.add('target-active')
        }
    })

    
    if (isRunning.value) {
        animationFrameId = requestAnimationFrame(checkHitboxes);
    }
})

const openPreferenceModal = (() => {
    if (isRunning.value) return;

    isRunning.value = true;

    animationFrameId = requestAnimationFrame(checkHitboxes);
})

const handleTransitionEnd = (event) => {
  if (event.propertyName === 'transform') {
    console.log('вышел');
    resetTargets()
    isRunning.value = false
    isModalOpen.value = true;

    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
    }
  }
}

const resetTargets = () => {
  const targets = document.querySelectorAll('.target-to-hit')
  targets.forEach((target) => {
    target.classList.remove('target-active')
    target.style.display = ''
    target.style.removeProperty('--fall-duration')
    target.style.removeProperty('--fall-x')
    target.style.removeProperty('--fall-rot')
  })
}

onUnmounted(() => {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }
})

</script>
<style scoped>
    nav {
        display: flex;
        justify-content: space-between;
        align-items: center;
        box-shadow: 0 0 100px var(--steel-azure);
        margin: 0 auto;
        padding: 0 20px;
        height: 50px;
        width: 80%;
        border-radius: 30px;
    }

    .nav-group {
        display: flex;
    }

    .nav_element {
        display: flex;
        justify-content: center;
        align-items: center;
        position: relative;
        width: 200px;
        height: 50px;
        background-color: var(--steel-azure);
        transition: all .3s ease-out;
        text-decoration: none;
        color: white;
        font-size: 20px;
        /* Вырезаем зазоры слева и справа */
        clip-path: polygon(25px 0, 100% 0, calc(100% - 25px) 100%, 0 100%);
    }

    .nav_element::before {
        position: absolute;
        content: "";
        border-bottom: 50px solid var(--steel-azure);
        border-left: 25px solid transparent;
        transition: all .3s ease-out;
        left: -25px;
        top: 0;
    }    

    .nav_element::after {
        position: absolute;
        content: "";
        border-top: 50px solid var(--steel-azure);
        border-right: 25px solid transparent;
        transition: all .3s ease-out;
        right: -25px;
        top: 0;
    }

    .nav_element:hover, .nav_element:focus {
        width: 230px;
        background-color: var(--cool-steel);
        border-color: var(--cool-steel);
        letter-spacing: 3px;
        text-shadow: 0 5px 1px rgba(255, 255, 255, 0.4);
        outline: none;
    }

    .nav_element:hover::before {
        border-bottom-color: var(--cool-steel);
    }

    .nav_element:hover::after {
        border-top-color: var(--cool-steel);
    }

    .nav_element:not(:last-child) {
        margin-right: -26px;
    }

    .preference-icon {
        position: relative;
        padding: 5px;
    }

    .preference-btn {
        display: flex;
        position: relative;
        height: 50px;
        width: 50px;
        justify-content: center;
        align-items: center;
        border: none;
        background-color: transparent;
        fill: white;
        cursor: pointer;
    }

    .preference-btn:disabled {
        cursor: default;
        transform: translateX(-100vw) translateY(-30px) scale(3);
        transition: transform 2s linear;
    }

    .preference-btn:not(.gear-running) .preference-icon:hover {
        animation: rotating 1s cubic-bezier(0.3, 0.74, 0.52, 1.43) infinite;
    }

    .preference-btn:focus svg {
        animation: rotating 1s cubic-bezier(0.3, 0.74, 0.52, 1.43) infinite;
    }

    .gear-running {
        animation: gear-running 1s infinite linear;
    }

    .particles-container {
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 100%;
        height: 10px;
        pointer-events: none;
    }

    .particle {
        position: absolute;
        bottom: 0;
        width: 6px;
        height: 6px;
        background-color: var(--cool-steel);
        border-radius: 50%;
        box-shadow: 0 0 6px var(--cool-steel);
        opacity: 0;
    }

    .particles-container .particle {
        animation: particle-drop 0.4s ease-out infinite;
    }

    /* Смещение и разная задержка для каждой частицы */
    .particles-container .p1 {
        left: 20%;
        animation-delay: 0.5s;
    }

    .particles-container .p2 {
        left: 50%;
        width: 8px;
        height: 8px;
        animation-delay: 0.25s;
    }

    .particles-container .p3 {
        left: 80%;
        animation-delay: 0s;
    }

    .github-link {
        color: white;
        text-decoration: none;
        font-size: 30px;
        width: 30px;
        height: 30px;
    }

    .github-link:hover, .github-link:focus {
        animation: jumping-anim 1s ease-out;
    }

    .target-to-hit {
        will-change: transform, opacity;
    }

    .target-active {
        pointer-events: none;
        animation: target-fall var(--fall-duration, 0.8s) ease-in forwards;
    }

    @keyframes jumping-anim {
        0% {transform: translateY(0)}
        10% {transform: translateY(-15px)}
        15% {transform: translateY(0px)}
        18% {transform: translateY(-6px)}
        20% {transform: translateY(0px)}
        23% {transform: translateY(-3px)}
        25% {transform: translateY(0px)}
        27% {transform: translateY(1px)}
        30% {transform: translateY(0)}
    }

    @keyframes rotating {
        0% {transform: rotate(0deg)}
        100% {transform: rotate(-360deg)}
    }

    @keyframes gear-running {
        0% {transform: rotate(0deg)}
        100% {transform: rotate(-1080deg)}
    }

    @keyframes particle-drop {
        0% {opacity: 1; transform: translate(0, 0) scale(1)}
        100% {opacity: 0; transform: translate(100px, -25px) scale(0.2)}
    }

    @keyframes target-fall {
        0% {
            opacity: 1;
            transform: translate(0, 0) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translate(var(--fall-x, 50px), 100vh) rotate(var(--fall-rot, 90deg));
        }
    }
</style>