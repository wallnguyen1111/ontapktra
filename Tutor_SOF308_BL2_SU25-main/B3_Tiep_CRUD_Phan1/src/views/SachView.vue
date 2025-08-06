<template>
  <header>
    <HeaderLayout />
  </header>

  <main class="container">
    <FormSachComponent v-model:book="newObject" />
    <button type="button" class="btn btn-success" @click="addBook()" v-if="isUpdate == -1">
      Add
    </button>
    <button type="button" class="btn btn-warning" v-if="isUpdate != -1" @click="updateBook()">
      Update
    </button>

    <table class="table">
      <thead>
        <tr>
          <th scope="col">STT</th>
          <th scope="col">ID</th>
          <th scope="col">Tên</th>
          <th scope="col">Loại</th>
          <th scope="col">Tác giả</th>
          <th scope="col">Giá</th>
          <th scope="col">Chức năng</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, j) in listSach" :key="item.id">
          <td>{{ j + 1 }}</td>
          <td>{{ item.id }}</td>
          <td>{{ item.ten }}</td>
          <td>{{ item.loai }}</td>
          <td>{{ item.tacGia }}</td>
          <td>{{ item.gia }}</td>
          <td>
            <button class="btn btn-sm btn-warning" @click="detailNook(item)">Detail</button>
            <button class="btn btn-sm btn-danger" @click="removebook(id)">Xoá</button>
          </td>
        </tr>
      </tbody>
    </table>
  </main>

  <FooterLayout />
</template>

<script setup>
import { ref } from 'vue'
import FormSachComponent from '@/components/FormSachComponent.vue'
import FooterLayout from '@/layout/FooterLayout.vue'
import HeaderLayout from '@/layout/HeaderLayout.vue'

const newObject = ref({ ten: '', loai: '', tacGia: '', gia: null, id: '' })
const isUpdate = ref(-1)

const listSach = ref([
  { ten: 'ten 1', loai: 'loai 1', tacGia: 'tacGia 1', gia: 12, id: '1' },
  { ten: 'ten 2', loai: 'loai 2', tacGia: 'tacGia 2', gia: 58, id: '2' },
  { ten: 'ten 3', loai: 'loai 3', tacGia: 'tacGia 3', gia: 27, id: '3' },
  { ten: 'ten 4', loai: 'loai 4', tacGia: 'tacGia 4', gia: 4, id: '4' },
  { ten: 'ten 5', loai: 'loai 5', tacGia: 'tacGia 5', gia: 30, id: '5' },
  { ten: 'ten 6', loai: 'loai 6', tacGia: 'tacGia 6', gia: 36, id: '6' },
  { ten: 'ten 7', loai: 'loai 7', tacGia: 'tacGia 7', gia: 20, id: '7' },
  { ten: 'ten 8', loai: 'loai 8', tacGia: 'tacGia 8', gia: 5, id: '8' },
  { ten: 'ten 9', loai: 'loai 9', tacGia: 'tacGia 9', gia: 3, id: '9' },
  { ten: 'ten 10', loai: 'loai 10', tacGia: 'tacGia 10', gia: 59, id: '10' },
])

// xoa phan tu tai vi tri index ==> splice == remove trong java
function removebook(j) {
  listSach.value.splice(j, 1)
}

function detailNook(item) {
  newObject.value = { ...item } // copy object iteam vao new object bang ...
  isUpdate.value = listSach.value.findIndex((book) => book.id === item.id)
}

function resetdata() {
  ;[{ ten: '', loai: '', tacGia: '', gia: null, id: '' }]
}

function addBook() {
  listSach.value.push({
    id: listSach.value.length + 1,
    ...newObject.value,
  })
  resetdata()
}

function updateBook() {
  listSach.value[isUpdate.value] = {...newObject.value}
  resetdata()
  isUpdate.value = -1
}
</script>

<style scoped></style>
