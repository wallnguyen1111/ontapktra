<template>
  <div class="container mt-4">
    <h2 class="mb-4 text-center">Quản Lý Tác Giả</h2>

    <form class="mb-4" @submit.prevent="themTacGia()">
      <div class="row mb-3 py-2">
        <label class="col-sm-3 col-form-label">Tên</label>
        <div class="col-sm-9">
          <input type="text" v-model="tacGiaMoi.ten" class="form-control" required />
        </div>
      </div>

      <div class="row mb-3 py-2">
        <label class="col-sm-3 col-form-label">Giới tính</label>
        <div class="col-sm-9 d-flex align-items-center gap-4">
          <div><input type="radio" value="Nam" v-model="tacGiaMoi.gioiTinh" /> Nam</div>
          <div><input type="radio" value="Nữ" v-model="tacGiaMoi.gioiTinh" /> Nữ</div>
        </div>
      </div>

      <div class="row mb-3 py-2">
        <label class="col-sm-3 col-form-label">Địa chỉ</label>
        <div class="col-sm-9">
          <input type="text" v-model="tacGiaMoi.diaChi" class="form-control" required />
        </div>
      </div>

      <div class="row mb-3 py-2">
        <label class="col-sm-3 col-form-label">Tuổi</label>
        <div class="col-sm-9">
          <input type="number" v-model="tacGiaMoi.tuoi" class="form-control" required />
        </div>
      </div>

      <div class="row mb-3">
        <div class="offset-sm-3 col-sm-6 d-flex gap-3">
          <button type="submit" class="btn btn-success">Add</button>
        </div>
      </div>
    </form>

    <table class="table table-bordered">
      <thead>
        <tr>
          <th>STT</th>
          <th>Tên</th>
          <th>Giới tính</th>
          <th>Địa chỉ</th>
          <th>Tuổi</th>
          <th>Chức năng</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(tacGia, index) in danhSach" :key="index">
          <td>{{ index + 1 }}</td>
          <td>{{ tacGia.ten }}</td>
          <td>{{ tacGia.gioiTinh }}</td>
          <td>{{ tacGia.diaChi }}</td>
          <td>{{ tacGia.tuoi }}</td>
          <td>
            <button class="btn btn-danger btn-sm me-2" @click="xoaTacGia(index)">Xóa</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const danhSach = ref([{ ten: 'Mark', gioiTinh: 'Nam', diaChi: '@mdo', tuoi: 10 }])

const tacGiaMoi = ref({
  ten: '',
  gioiTinh: '',
  diaChi: '',
  tuoi: null,
})

const isEdit = ref(false)
let editIndex = null

const themTacGia = () => {
  if (!tacGiaMoi.value.gioiTinh) return alert('Vui lòng chọn giới tính')
  danhSach.value.push({ ...tacGiaMoi.value })
  resetForm()
}

const xoaTacGia = (index) => {
  danhSach.value.splice(index, 1)
}

const chinhSuaTacGia = (index) => {
  tacGiaMoi.value = { ...danhSach.value[index] }
  isEdit.value = true
  editIndex = index
}

const suaTacGia = () => {
  if (editIndex === null) return
  if (!tacGiaMoi.value.gioiTinh) return alert('Vui lòng chọn giới tính')
  danhSach.value[editIndex] = { ...tacGiaMoi.value }
  resetForm()
}

const resetForm = () => {
  tacGiaMoi.value = { ten: '', gioiTinh: '', diaChi: '', tuoi: null }
  isEdit.value = false
  editIndex = null
}
</script>
