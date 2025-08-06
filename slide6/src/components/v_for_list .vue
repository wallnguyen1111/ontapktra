<template>
  <!-- <h3>Danh sach sinh vien</h3>
  <br>
  <ul>
    <li v-for="i in students">{{ i }}</li>
  </ul> -->
  <h3>Dan sach sinh vien kem vi tri</h3>
  <br>
  <ul>
    <li v-for="(i,j) in students">Ten sv : {{ i }}, vi tri sv : {{ j }}</li>
  </ul>
</template>

<script setup>
import { ref } from 'vue'
const students = ref([
    'Dao Nhat Ton',
    'Do Tuong Minh',
    'Nguyen Huu Canh Tuong',
    'Han Ngoc KHoi',
    'Le Tu Anh',
])
</script>

<style scoped></style>
