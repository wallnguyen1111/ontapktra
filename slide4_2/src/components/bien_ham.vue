<script setup>
    //khai báo biến bằng const => dùng const khi biến không cần gán lại giá trị
    //khai báo biến bằng let => dùng let khi biến cần thay đổi giá trị trong khi chạy
    // const a = 1;
    // console.log( "bien la " +a);
    // let content = 'xin chao cac ban';
    // let className = 'text-red';
    // let styleDate = 'font-size: 5rem';
    // let tuoi = 20;
    // console.log(tuoi);
    // tuoi *= 2;
    // console.log(tuoi);
    // //ví dụ viết chương trình tính diện tích hình tròn và in kết quả ra console
    // const pi = 3.14;
    // let r = 4;
    // let rounded = pi*r*r;
    // console.log(rounded);
    
    // cách khai báo phương thức 
    // Cách 1 : khai bao kieu truyen thong 

    // //function ten_phong_ban()
    // {
    //     cac lenh xu ly
    // }

    let dem = 0; 
    function tang() {
        dem++
        console.log(dem);
    }
    //cach 2 : khai báo kiểu arrow function
    // const ten_ham = 0 => {
    //      Các lệnh xử lý
    // } 

    const datlai = () =>{
        dem = 0;
        console.log(dem);
    }

    // phep nội suy : '{{}}' ==> ben trong co the hien thi ten bien, bieu thuc...
    // let message = "heloo fpt";
    // message = "hello";


    const message = "Xin chào VueJS";
    const number = 10;

    const sayHi = () =>{
        return'Đây là một phương thức';
    }

    let raw_html = "xin chao tuong";

    const title = "Chào mừng bạn đến với Vue!"
    const name = "tuong"
    const school = "fpt"
    const welcome =  "<b>Chao ban!</b>"
    const link = "https://vuejs.org"
    const year = 2025;
    const a = 5;
    const b = 3;
</script>

<template>
    <!-- <h1>hiển thị nội dung</h1>
    <h2>{{message}}</h2>
    <h2>{{ number+5 }}</h2>
    <h2>{{ sayHi() }}</h2>
    <span v-html="raw_html"></span>
    <br>
     <span v-html="raw_html"></span>
    <br>
    <span>
        xin chao tuong thuong
    </span>
    <button v-on:click="tang()">
        Tang
    </button>
    <button v-on:click="datlai()">
        Dat lai
    </button> -->

    <h1>{{title}}</h1>
    <h2>Ten toi la : {{name}}, Toi hoc tai: {{school}}</h2>
    <h3 v-html="welcome"></h3>
    <h4><a href="{{linkk}}">bamvao</a></h4>
    <h5>Nam hien tai la {{year}}</h5>
    <h6>Tong cua a va b la {{a+b}}</h6>
</template>

<style scoped>
</style>