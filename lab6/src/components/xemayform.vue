<template>
  <div class="container mt-4">
    <form class="mb-4" @submit.prevent="isEdit ? suaXe() : themXe()">
      <div class="mb-2">
        <label>Ma:</label>
        <input type="number" v-model="xeMoi.ma" class="form-control" required />
      </div>

      <div class="mb-2">
        <label>Ten:</label>
        <input type="text" v-model="xeMoi.ten" class="form-control" required />
      </div>

      <div class="mb-2">
        <label>Gia:</label>
        <input type="number" v-model="xeMoi.gia" class="form-control" required />
      </div>

      <div class="mb-2">
        <label>Hang:</label>
        <select v-model="xeMoi.hang" class="form-select" required>
          <option disabled value="">-- Chọn hãng --</option>
          <option>yamaha</option>
          <option>honda</option>
          <option>suzuki</option>
        </select>
      </div>

      <div class="mb-2">
        <label>Gioi tinh</label><br />
        <input type="radio" value="nam" v-model="xeMoi.gioiTinh"/> Nam
        <input type="radio" value="nu" v-model="xeMoi.gioiTinh" class="ms-3" /> Nữ
        <div v-if="loiGioiTinh" class="text-danger mt-1">Vui lòng chọn giới tính</div>
      </div>

      <button type="submit" class="btn btn-primary">
        {{ isEdit ? 'Cập nhật' : 'Thêm xe may' }}
      </button>
    </form>
    
    <table class="table table-bordered">
      <thead>
        <tr>
          <th>STT</th>
          <th>Ma</th>
          <th>Ten</th>
          <th>Gia</th>
          <th>Hang</th>
          <th>Gioi tinh</th>
          <th>Chuc nang</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(xe, index) in danhSach" :key="xe.ma">
          <td>{{ index + 1 }}</td>
          <td>{{ xe.ma }}</td>
          <td>{{ xe.ten }}</td>
          <td>{{ xe.gia }}</td>
          <td>{{ xe.hang }}</td>
          <td>{{ xe.gioiTinh }}</td>
          <td>
            <button class="btn btn-danger btn-sm me-2" @click="xoaXe(xe.ma)">Xoa</button>
            <button class="btn btn-primary btn-sm" @click="xemChiTiet(xe.ma)">Chi tiet</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const danhSach = ref([
  { ma: 1, ten: 'serius', gia: 200000, hang: 'yamaha', gioiTinh: 'nam' },
  { ma: 2, ten: 'lead', gia: 300000, hang: 'honda', gioiTinh: 'nu' },
  { ma: 3, ten: 'abl', gia: 400000, hang: 'suzuki', gioiTinh: 'nam' }
])

const xeMoi = ref({
  ma: null,
  ten: '',
  gia: null,
  hang: '',
  gioiTinh: ''
})

const isEdit = ref(false)
let editId = null

const themXe = () => {
  danhSach.value.push({ ...xeMoi.value })
  resetForm()
}

const xoaXe = (ma) => {
  danhSach.value = danhSach.value.filter(x => x.ma !== ma)
}

const xemChiTiet = (ma) => {
  const xe = danhSach.value.find(x => x.ma === ma)
  if (xe) {
    xeMoi.value = { ...xe }
    isEdit.value = true
    editId = ma
  }
}

const suaXe = () => {
  const index = danhSach.value.findIndex(x => x.ma === editId)
  if (index !== -1) {
    danhSach.value[index] = { ...xeMoi.value }
    resetForm()
  }
}

const resetForm = () => {
  xeMoi.value = { ma: null, ten: '', gia: null, hang: '', gioiTinh: '' }
  isEdit.value = false
  editId = null
}
</script>
