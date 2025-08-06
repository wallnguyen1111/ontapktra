<template>
    nhập năm sinh: <input type="number" v-model="namsinh" min="1" max="100"></input>
    Tuoi : <p v-if="namsinh>=60">Khách hàng cao tuổi</p>
     <p v-else-if="namsinh>=30">Khách hàng trung niên</p>
     <p v-else-if="namsinh>=18">Khách hàng trẻ</p>
     <p v-else-if="namsinh">Khách hàng chưa đủ tuổi</p>
     <p v-if="!namsinh" style="color: red;">Vui lòng nhập năm sinh hợp lệ</p>
</template>

<script setup>
    import { ref } from 'vue';
    const namsinh = ref(0) 
</script>

<style  scoped>

</style>