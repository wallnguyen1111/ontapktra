<script setup>
import { ref } from 'vue';

const name = ("Vuejs")
const url = "https://chatgpt.com/"
</script>

<template>
    <input type="text" v-bind:value="name">
    <br>
    <p>name : {{ name }}</p>
    <br>
    <a class="btn btn-info" :href="url">bam vao day</a>
</template>
