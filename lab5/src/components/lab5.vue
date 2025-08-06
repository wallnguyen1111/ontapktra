<template>
  <div class="container my-4">
    <h1 class="text-primary mb-4 border-bottom pb-2">lab5</h1>


    <div class="card mb-4 shadow-sm">
      <div class="card-body">
        <h4 class="card-title">Bài 1: One-way Data Binding</h4>
        <h5 class="text-secondary">{{ title }}</h5>
      </div>
    </div>


    <div class="card mb-4 shadow-sm">
      <div class="card-body">
        <h4 class="card-title">Bài 2: Two-way Binding</h4>
        <input
          v-model="name"
          class="form-control mb-2"
          placeholder="Nhập tên của bạn"
        />
        <p v-if="name" class="text-success">Xin chào, {{ name }}</p>
      </div>
    </div>


    <div class="card mb-4 shadow-sm">
      <div class="card-body">
        <h4 class="card-title">Bài 3: ref</h4>
        <div class="d-flex align-items-center">
          <button class="btn btn-outline-danger me-2" @click="count--">-</button>
          <span class="fw-bold fs-4">{{ count }}</span>
          <button class="btn btn-outline-success ms-2" @click="count++">+</button>
        </div>
      </div>
    </div>

 
    <div class="card mb-4 shadow-sm">
      <div class="card-body">
        <h4 class="card-title">Bài 4: reactive</h4>
        <p><strong>Tên:</strong> {{ user.name }}</p>
        <p><strong>Tuổi:</strong> {{ user.age }}</p>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <button class="btn btn-warning" @click="user.age++">Tăng tuổi</button>
      </div>
    </div>


    <div class="card mb-4 shadow-sm">
      <div class="card-body">
        <h4 class="card-title">Bài 5: Class Binding – Object</h4>
        <div :class="{ 'text-success': isVip, 'text-danger': !isVip }" class="fw-bold">
          Khách hàng
        </div>
        <button class="btn btn-secondary mt-2" @click="isVip = !isVip">
          Chuyển trạng thái VIP
        </button>
      </div>
    </div>


    <div class="card mb-4 shadow-sm">
      <div class="card-body">
        <h4 class="card-title">Bài 6: Class Binding – Array</h4>
        <div :class="[mainClass, textClass]" class="p-3 rounded fw-bold">
          Hello MrBeast
        </div>
        <button class="btn btn-info mt-2" @click="toggleBg">Chuyển màu nền</button>
      </div>
    </div>


    <div class="card mb-4 shadow-sm">
      <div class="card-body">
        <h4 class="card-title">Bài 7: Style Binding – Object</h4>
        <p :style="styleObj" class="p-2 rounded">Đây là đoạn text có style</p>
        <button class="btn btn-dark mt-2" @click="changeBgColor">Đổi màu nền</button>
      </div>
    </div>


    <div class="card mb-4 shadow-sm">
      <div class="card-body">
        <h4 class="card-title">Bài 8: Style Binding – Array</h4>
        <div :style="[style1, style2]" class="rounded bg-light">
          Nội dung đang áp dụng style array
        </div>
        <button class="btn btn-success mt-2" @click="changeColor">Đổi màu chữ</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';

const title = ref('Chào bạn đến với VueJS');
const name = ref('');
const count = ref(0);

const user = reactive({
  name: 'Nguyễn Văn A',
  age: 20,
  email: 'a@gmail.com'
});

const isVip = ref(true);

const mainClass = ref('bg-primary');
const textClass = ref('text-white');
const toggleBg = () => {
  mainClass.value = mainClass.value === 'bg-primary' ? 'bg-danger' : 'bg-primary';
};

const styleObj = ref({
  backgroundColor: 'lightgray',
  fontSize: '18px'
});
const changeBgColor = () => {
  styleObj.value.backgroundColor =
    styleObj.value.backgroundColor === 'lightgray' ? 'lightgreen' : 'lightgray';
};

const style1 = ref({ color: 'blue' });
const style2 = ref({ padding: '10px' });

const changeColor = () => {
  style1.value.color = style1.value.color === 'blue' ? 'red' : 'blue';
};
</script>

<style scoped>
.card-title {
  margin-bottom: 15px;
}
</style>
