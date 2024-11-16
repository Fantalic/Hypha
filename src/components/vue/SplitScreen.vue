<script setup >
import { ref } from 'vue';

const leftWidth = ref('20%')
const rightWidth = ref('80%')
const isResizing = ref(false)
const startPosX = ref(0)

function resize(event ) {
    console.log("resize",isResizing.value)
    if (!isResizing.value) return;
    const newLeftWidth = ((event.clientX - startPosX.value) / window.innerWidth) * 100;

    leftWidth.value = `${newLeftWidth}%`
    rightWidth.value = `${100 - newLeftWidth}%`
}

function startResizing(event ) {
    isResizing.value = true
    startPosX.value = event.clientX
}

function stopResizing(){
    isResizing.value = false
    console.log("hallo ")
}
</script>

<template>
    <div
        class="h-full w-full flex overflow-hidden"
        @mouseleave="stopResizing"
        @click="stopResizing"
        @mousemove="(event)=> isResizing && resize(event)"
    >
    <div
        style="{{width: leftWidth}}"
        class="
            bg-gradient-to-r
            from-blue-500
            to-indigo-600
            text-white
            flex flex-col
        "
        @mousemove="(event)=> isResizing.value && resize(event)"
    >
        <slot name="w1">
            Hallo
            {{ leftWidth }}
        </slot>
    </div>

    <div
        class="w-1 cursor-col-resize bg-gray-300"
        @mousedown="startResizing"
        @mouseup="stopResizing"
    >
    </div>

    <div
        @mousemove="(event)=> isResizing && resize(event)"
        style="{width: rightWidth}"
        class="bg-gradient-to-l from-green-500 to-teal-600 text-white  flex flex-col items-start"
    >
        <slot name="w2">
            hallo
        </slot>
    </div>
</div>
</template>