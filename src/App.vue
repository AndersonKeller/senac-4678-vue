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
    
  }

</script>

<template>
  
<router-view></router-view>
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
