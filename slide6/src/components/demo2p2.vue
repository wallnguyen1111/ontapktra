<template>
  <table class="table">
    <thead>
      <tr>
        <th scope="col">Ten</th>
        <th scope="col">Gia</th>
      </tr>
    </thead>
    <tbody>
      <template v-for="i in sanphams" :key="i.ten">
        <tr>
          <td>{{ i.ten }}</td>
          <td>{{ i.gia }} VNĐ</td>
        </tr>
      </template>
    </tbody>
  </table>
</template>

<script setup>
import { ref } from 'vue'

const sanphams = ref([
  { ten: 'ducbeo', gia: 1000 },
  { ten: 'ducgay', gia: 2000 },
  { ten: 'duclo', gia: 1000 },
  { ten: 'ducto', gia: 2000 },
  { ten: 'duchay', gia: 1000 },
])
</script>

<style scoped></style>
