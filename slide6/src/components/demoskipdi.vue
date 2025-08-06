<template>
  <div class="container mt-5 row">
    <h2 class="mb-4">Quản lý Sinh viên</h2>


    <form class="col-sm-4" @submit.prevent="addStudent">
      <h3 class="mb-4 text-success">Thêm sinh viên</h3>

      <div class="form-group">
        <label for="name">Tên sinh viên</label>

        <input type="text" v-model="newStudent.name" class="form-control" required />
      </div>

      <div class="form-group">
        <label for="age">Tuổi</label>

        <input type="number" v-model.number="newStudent.age" class="form-control" required />
      </div>

      <button type="submit" class="btn btn-primary mt-2">Thêm sinh viên</button>
    </form>
  </div>
  <div class="col-sm-4">
    <h3 class="mb-4 text-danger">Danh sách sinh viên</h3>
    <ul class="list-group">
      <li class="list-group-item" v-for="(student, index) in students">
        {{ student.name }} - {{ student.age }} tuổi
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Danh sách sinh viên

const students = ref([
  { name: 'Trần Quang Anh', age: 18 },

  { name: 'Lê Thị Lan', age: 19 },

  { name: 'Phạm Văn Bảo', age: 18 },
])

// Dữ liệu sinh viên mới

const newStudent = ref({
  name: '',

  age: null,
})

const addStudent = () => {
  if (newStudent.value.name && newStudent.value.age > 0) {
    // Thêm sinh viên vào danh sách

    students.value.push({
      name: newStudent.value.name,

      age: newStudent.value.age,
    })

    // Reset form sau khi thêm

    newStudent.value.name = ''

    newStudent.value.age = null
  }
}
</script>
