<script setup>
import ref from './ref.vue';

const message = ref('Thong diep ban dau')

const update = () =>{
    message.value = "Thong diep da duoc sua doi"
}
</script>

<template>
<h1>{{ message }}</h1>
<button class="btn btn-success" @click="update">bam vo day</button>
</template>