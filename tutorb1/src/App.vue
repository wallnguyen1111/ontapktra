<template>
  <div>
    <h1>buoi 1 - overview Vuejs</h1>
    Number : {{ number }}
  </div>
  <div v-html="btn"></div>
  <button v-on:click="click">bamtoi1</button>
  <button @click="click2">bamtoi2</button>
  <h1>ten : {{ sinhvien1.name }}</h1>
  nhap ten : <input type="text" v-model="mess" />
  <p>Ten vua nhap la : {{ mess }}</p>
  <button @click="tang">Tangg</button>
  <button @click="giam">giam</button>
  <p>count la : {{ count }}</p>

  <div>
    <h1>vong lap</h1>

    <table class="table">
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">Ma</th>
          <th scope="col">Ten</th>
          <th scope="col">Tuoi</th>
          <th scope="col">Gioitinh</th>
          <th scope="col">Dia Chi</th>
        </tr>
      </thead>
      <tbody>
        <template v-for="item in listsinhvien" :key="item.ma">
          <tr>
            <td></td>
            <td>{{ item.ma }}</td>
            <td>{{ item.ten }}</td>
            <td>{{ item.tuoi }}</td>
            <td>{{ item.gioitinh }}</td>
            <td>{{ item.diachi }}</td>
          </tr>
        </template>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const number = 5
const btn = '<button>click me</button>'
function click() {
  alert('ban da click vao toi')
}

const click2 = () => {
  alert('click2')
}

const sinhvien1 = ref({
  name: 'tuong',
  tuoi: 123,
})

const maytinh = ref({
  name: 'tuong',
  tuoi: 123,
})

// vong lap dung ngoac tron ngoac vuong
const listsinhvien = ref([
  {
    ma: 'sv01',
    ten: 'ten1',
    tuoi: 11,
    gioitinh: true,
    diachi: 'hanoi',
  },

  {
    ma: 'sv02',
    ten: 'ten2',
    tuoi: 12,
    gioitinh: true,
    diachi: 'hanoi',
  },

  {
    ma: 'sv03',
    ten: 'ten3',
    tuoi: 13,
    gioitinh: true,
    diachi: 'hanoi',
  },

  {
    ma: 'sv04',
    ten: 'ten4',
    tuoi: 14,
    gioitinh: true,
    diachi: 'hanoi',
  },

  {
    ma: 'sv05',
    ten: 'ten5',
    tuoi: 15,
    gioitinh: true,
    diachi: 'hanoi',
  },
])

const count = ref(0)
const tang = () => {
  count.value++
}

const giam = () => {
  count.value--
}

const mess = ref('')
</script>

<style scoped>
h1 {
  background-color: aliceblue;
}
</style>
