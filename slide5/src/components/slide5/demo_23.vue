<script setup>
import { reactive } from 'vue';
const user = reactive({
    name : 'Nam',
    role : 'admin'
})

const update = () =>{
    user.name = 'nameDN'
    user.role = 'skipidi'
}

const reset = () =>{
    user.name = 'Nam'
    user.role = 'admin'
}
</script>

<template>
    <h2>
        Taikhoan:{{ user.name }}
    </h2>
    <br>
    <h2>
        Vaitro:{{ user.role }}
    </h2>
    <br>
    <button class="btn btn-success" @click="update">Cap nhat</button>
    <button class="btn btn-success" @click="reset">reset</button>
</template>