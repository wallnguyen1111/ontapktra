<script setup>
import { reactive } from 'vue';

const state = reactive({
    count : 0,
    user:{
        name : "tuong",
        age : 18
    }
})

const tang = () =>{
    state.count ++;
}
</script>

<template>
    <div>count: {{ state.count }}</div>
    <br>
    <div>name: {{ state.name }}</div>
    <br>
    <div>age: {{ state.age }}</div>
    <br>
    <button class="btn btn-success" @click="tang">
        tang
    </button>
    <br>
</template>