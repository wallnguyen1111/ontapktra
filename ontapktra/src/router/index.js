import { createRouter, createWebHistory } from 'vue-router'
import TacGiaForm from '@/components/TacGiaForm.vue'

const routes = [
  {
    path: '/',
    name: 'TrangChu',
    component: TacGiaForm
  },
  {
    path: '/pages',
    name: 'Pages',
    component: {
      template: `
        <div class="container mt-5">
          <h2 class="text-center">Pages</h2>
          <p>Dữ liệu cá nhân của bạn được Louis Vuitton Malletier xử lý để quản lý và nâng cao trải nghiệm khách hàng, cung cấp thông tin về các sản phẩm và dịch vụ của Louis Vuitton cũng như dùng cho mục đích thống kê, khảo sát...</p>
          <p>(copy tiếp nội dung bạn đã gửi vào đây)</p>
        </div>
      `
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
