<script setup>
import { ref } from 'vue';
const isActive = ref(true);
const hasError = ref(true);
</script>

<template>
<div :class="[isActive ? 'active' : 'haserror', 'text-success' , 'text-center' ]">
    xin chao
</div>
<br>
<button class="btn btn-success" @click="isActive = !isActive"> nhan vao dat</button>

</template>

<style scoped>
.active {
  background-color: aqua;
  padding: 10px;
  font-size: 100px;
}
.haserror{
  background-color: purple;
  padding: 10px;
  font-size: 200px;
}
</style>
