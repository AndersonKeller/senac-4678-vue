<script>
    export default{
        name:"Header",
        props:["title","logged"],
        mounted(){
            console.log(this.title)
        }
    }
</script>
<template>
    <header>
        <h2>{{ title }}</h2>
        <button v-if="logged">Sair</button>
        <button v-else>Fazer login</button>
        <slot></slot>
    </header>
</template>
<style scoped>
    header {
        padding: 24px;
        background-color: red;

    }
    button {
        background-color: green;
    }
</style>