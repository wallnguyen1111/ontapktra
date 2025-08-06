<template>
  Nhap vao diem : <input type="text" v-model="diemtb" min="0" max="10" />
  <p v-if="diemtb >= 9">Xuat sac</p>
  <p v-else-if="diemtb >= 8">gioi</p>
  <p v-else-if="diemtb >= 6.5">kha</p>
  <p v-else-if="diemtb >= 5">tb</p>
  <p v-else>yeu</p>
  <button class="btn btn-success" @click="checkdiem">Check diem</button>
</template>

<script setup>
import { ref } from 'vue'

const diemtb = ref(0)
const checkdiem = () => {
  if (diemtb < 5) {
    
  }
}
</script>

<style scoped></style>
