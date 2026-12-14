<template>
    <UModal :dismissible="false" class="global-loading" label="Loading" color="neutral" variant="subtle">
        <template #content>
            <div class="sky flex flex-col justify-end items-center gap-10 p-10">
                <DuckLogo class="flying" />
                <UProgress animation="swing" />
            </div>
        </template>
    </UModal>
</template>


<style>
.global-loading {
    width: 80vw;
}

.sky {
    height: 700px;
    background: url('/sky.png');
    position: relative;
    overflow: hidden;
    animation-name: animateBg;
    animation-timing-function: linear;
    animation-duration: 3000s;
    animation-iteration-count: infinite;
    animation-direction: normal;
    background-size: cover;
}

@keyframes animateBg {
    100% {
        background-position: -100000px 0;
    }
}

.flying {
    animation-name: flying;
    animation-timing-function: linear;
    animation-duration: 10s;
    animation-iteration-count: infinite;
    animation-direction: normal;
    transform: translate(500%, -200%);
}
       @keyframes flying {
    0% {
        transform: translate(500%, -150%);
    }
    20% {
        transform: translate(200%, 100%);
    }
    40% {
        transform: translate(100%, -30%);
    }
    60% {
        transform: translate(00%, 90%);
    }
    80% {
        transform: translate(-100%, -80%);
    }
    100% {
        transform: translate(-500%, -0%);
    }
}
</style>