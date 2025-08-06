<template>
    <h3 v-show="isVisible">Thong diep duoc in boi v_show</h3>
    <button class="btn btn-success" @click="change"></button>
</template>

<script setup>
    import { ref } from 'vue';
    const isVisible = ref(true)
    const change = () =>{
        isVisible.true = !isVisible.true
    }
</script>

<style  scoped>

</style>