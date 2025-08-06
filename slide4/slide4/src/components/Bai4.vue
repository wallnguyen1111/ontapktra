<script>
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-vue/dist/bootstrap-vue.css";
</script>
<template>
  <div class="border">
    <h1 class="text-center">Kiến thức sức khoẻ cộng động</h1>
    <div class="d-flex gap-4 p-2">
      <div class="card border" style="width: 24rem">
        <img :src="item[0].image" class="card-img-top h-50" alt="" />
        <div class="card-body">
          <h2 class="card-title">{{ item[0].title }}</h2>
          <p class="card-text">
            {{ item[0].description }}
          </p>
          <a href="#" class="btn btn-info text-black">Xem chi tiết</a>
        </div>
      </div>
      <div class="card" style="width: 24rem">
        <img :src="item[1].image" class="card-img-top h-50" alt="" />
        <div class="card-body">
          <h2 class="card-title">{{ item[1].title }}</h2>
          <p class="card-text">
            {{ item[1].description }}
          </p>
          <a href="#" class="btn btn-info text-black">Xem chi tiết</a>
        </div>
      </div>
      <div class="card" style="width: 24rem">
        <img :src="item[2].image" class="card-img-top h-50" alt="" />
        <div class="card-body">
          <h2 class="card-title">{{ item[2].title }}</h2>
          <p class="card-text">
            {{ item[2].description }}
          </p>
          <a href="#" class="btn btn-info text-black">Xem chi tiết</a>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import Image1 from "../assets/trai-cay_CZLU.jpg";
import Image2 from "../assets/images.jpg";
import Image3 from "../assets/images (1).jpg";
const item = [
  {
    title: "8 loại rau củ quả giàu canxi",
    description:
      "Canxi là khoáng chất cần thiết đối với cơ thể người. Có nhiều cách để bổ sung canxi, trong đó bổ sung qua đường ăn uống là cách tốt nhất...",
    image: Image1,
  },
  {
    title: "Các loại gia vị tốt cho sức khỏe",
    description:
      "Một số loại gia vị cung cấp nhiều polyphenol chống oxy hóa cao hơn các loại gia vị quen thuộc khác...",
    image: Image2,
  },
  {
    title: "9 loại đậu bổ dưỡng nên dùng nhiều",
    description:
      "Đậu lăng, đậu nành, đậu phộng, đậu Hà Lan giàu chất xơ...",
    image: Image3,
  },
];
</script>
