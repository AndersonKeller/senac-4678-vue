<script>
import Header from './components/Header.vue';

  export default {
    components:{
      Header
    },
    created(){
     // console.log("create")
    },
    mounted(){//
      //console.log("mounted")
    },
    beforeMount(){
     // console.log("beforeMount")
    },
    beforeCreate(){
     // console.log("beforeCreate")
    },
    data(){
      return{
        contador:0,
        items:[
          {id:"1",nome:"Geladeira",preco:"300",promocao:true},
          {id:"2",nome:"TV",preco:"200",promocao:false},
           {id:"3",nome:"Playstation",preco:"500",promocao:false}
        ],
        email:"",
        senha:""
      }
    },
    methods:{
      updtaeContador(){
        console.log("click")
        this.contador++
      },
      login(){
      console.log("login",this.email,this.senha)
      }
    }
  }

</script>

<template>
  <Header/>
  
  
<main>

  <h1>App </h1>
  <p>contador - {{ contador }}</p>
  <button @click="updtaeContador">Clique aqui</button>
  <ul>
    <li v-for="produto in items">
      <p>{{ produto.nome }}</p>
      <p>{{ produto.id }}</p>
      <P>{{ produto.preco }}</P>
      <h2 v-if="produto.promocao"> PROMOÇÃO</h2>
      
      <h3 v-else>não está na promoção</h3>
    </li>

  </ul>
  <form @submit.prevent="login">
    <input v-model="email" type="text">
    <input v-model="senha" type="password">
    <button type="submit">Login</button>
  </form>
</main>
</template>

<style scoped>
main{
  /* background-color: red; */
}
header {
  background-color: yellow;
}
button{
  background-color: blue;
}
</style>
