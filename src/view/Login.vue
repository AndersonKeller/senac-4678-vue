<script >
import Header from '../components/Header.vue';

    export default {
        name:"Login",
        components:{
            Header
        }
    }
</script>
<template>
    <Header title="Login"/>
    <main>
        <h1>Login</h1>
        <router-link to="/">Home</router-link>
    </main>

</template>
<style scoped> </style>