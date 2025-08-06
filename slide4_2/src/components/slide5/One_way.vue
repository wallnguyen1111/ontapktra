<script setup>
import { ref } from 'vue';

const name = ("Vuejs")
const url = "https://chatgpt.com/"
</script>

<template>
    <input type="text" v-bind:value="name">
    <p>name : {{ name }}</p>
    <a class="btn btn-info" :href="url">bam vao day</a>
</template>
