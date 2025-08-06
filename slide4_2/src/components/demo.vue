<!-- viet code logic -->
<script setup>
import { ref } from 'vue'

let mau = "class_style"

// bien ref : bien reactivy giup co the thay doi gia tri 
// ! co ref thi luon luon co .value de thay doi gia tri
// import { ref } from "vue";

// const isRed = ref(true);

const message =  ref("fpt poly");
// viet ham hien thi
const hienthi = () =>{
    message.value = message.value.split(' ').reverse().join(' ');
}
</script>

<!-- // hien thi -->
<template>
  <!-- Attributes: Để thêm các attribute vào tag HTML sử dụng cú pháp sau:  -->
  <!-- <tag v-bind:attributeName="data"></tag> -->
  <!-- <span v-bind:class="mau"> -->
  <!-- xin chao cac ban -->
  <!-- </span> -->

  <!-- :class == v-blind:class -->
   <!-- <p :class="isRed ? 'red' : 'blue'">
    xin chao
   </p>

   <button @click="isRed = !isRed">
    Doi mau
   </button> -->

    <h1>{{ message }}</h1>
    <button class="btn btn-secondary" @click="hienthi">bam vao</button>
</template>

<!-- giao dien -->
<style scoped>
.class_style {
  color: red;
  font-size: 40px;
  background-color: blue;
}

.red {
  color: red;
}
.blue {
  color: blue;
}
</style>
