<template>
  <ul>
    <template v-for="i in product" :key="i.id">
      <template v-if="i.isVisible">
        <li>id:{{ i.id }}</li>
        <li>Ten: {{ i.name }}</li>
        <li>Gia: {{ i.price }}$</li>
      </template>
    </template>
  </ul>
</template>

<script setup>
import { ref } from 'vue'
const product = ref([
  // trong nguoac vuong co ngoac nhon la the hien 1 doi tuong
  { id: 1, name: 'Chuoi', price: 25, isVisible: true },
  { id: 2, name: 'Vai', price: 35, isVisible: false },
  { id: 3, name: 'Tao', price: 15, isVisible: true },
  { id: 4, name: 'Chanh', price: 20, isVisible: true },
])
</script>

<style scoped></style>
