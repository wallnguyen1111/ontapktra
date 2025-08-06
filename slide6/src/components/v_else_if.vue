<template>
  <h3 v-if="step == 1">Buoc 1</h3>
  <h3 v-else-if="step == 2">Buoc 2</h3>
  <h3 v-else-if="step == 3">Buoc 3</h3>
  <h3 v-else>Buoc 4</h3>
  <button class="btn btn-success" @click="nextstep">Next step</button>
</template>

<script setup>
import { ref } from 'vue'
const step = ref(1)

const nextstep = () => {
  if (step.value < 4) {
    step.value++
  } else {
    step.value = 1
  }
}
</script>

<style scoped></style>
