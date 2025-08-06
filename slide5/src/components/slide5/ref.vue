<script setup>
import { ref } from "vue";
const count = ref(0); // tạo biến const được gán giá trị bằng 0 thực hiện gán ref ở đầu để count là 1 đối tượng phản ứng, đối tượng có cấu trúc {value:0}==> để cập nhật thì dùng thông qua value
const tang = () => {
  count.value++;
};

const Datlai = () => {
  count.value = 0;
};

const giam = () => {
  count.value--;
};
</script>

<template>
  <p>Dem {{ count }}</p>
  <br />
  <button class="btn btn-success" v-on:click="tang">Tang</button>
  <br />
  <br />
  <button class="btn btn-success" v-on:click="giam">giam</button>
  <br />
  <br />
  <button class="btn btn-success" v-on:click="Datlai">dat lai</button>
</template>
