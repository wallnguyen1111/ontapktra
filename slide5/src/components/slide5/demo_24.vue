<script setup>
import { ref } from 'vue';
const ishighlight = ref(true);
const bgColor = ref(true);

const toggerhighlight = () =>{
    ishighlight.value = !ishighlight.value
} 

const toggerbgbackgr = () =>{
    bgColor.value = bgColor.value === 'lightgray' ? 'lightpink' : 'lightgray'
} 
</script>

<template>
    <div :class="{highlight:ishighlight}" :style="{backgroundColor: bgColor}">
        kết hợp clas và style binding
    </div>
    <br>
    <button class="btn btn-success" @click="toggerhighlight">bam vao day de highlight</button>
    <br>
    <button class="btn btn-success" @click="toggerbgbackgr">bam vao day de bg color</button>
</template>

<style scoped>
    .highlight {
        font-weight: bold;
        color: darkorchid;
    }
</style>