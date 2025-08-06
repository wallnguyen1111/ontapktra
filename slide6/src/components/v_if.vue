<template>
  <template v-if="seen">
    <h3>Ban nhin thay dong nay</h3>
    <br />
    <h3>Dong nay duoc hien thi boi v_if</h3>
  </template>

  <!-- <template v-else="seen">
    <h3>Ban nhin thay dong nay</h3>
    <br /> -->
  <h3 v-else="seen">Dong nay duoc hien thi boi v_else</h3>
  <!-- </template> -->
  <br />
  <button class="btn btn-success" @click="seen = !seen">change</button>
</template>

<script setup>
import { ref } from 'vue'
const seen = ref(true)
</script>

<style scoped></style>
