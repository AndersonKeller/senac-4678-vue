import {createRouter,createWebHistory} from "vue-router"
import Home from "../view/Home.vue"
import Login from "../view/Login.vue"

const routes = [
  { path: '/', component: Home },

  {path:"/login",component:Login}
]

export const router = createRouter({
  routes,
  history:createWebHistory()
})
const obj1 = {
  name:"Anderson",
  surname:"Keller"
}
console.log(obj1,"obj1")
const teste = "teste chave"
const obj2 = {
  teste, 
  name:"Anderson",
  address:{
    rua:"rua 1",
    numero:"10"
  }

  
}
// Object.assign({},obj1)
//const obj3 = obj1 // dessa forma, ele faz referencia ao objeto original
const obj3 =  {...obj1} //   faz um cópia do objeto
console.log(obj3,"obj3")
// obj3 = "joão"
obj3.name = "joão"
console.log(obj1,"obj1")
console.log(obj3,"obj3")
obj3.address = "Rua 1"
console.log(obj1,"obj1")
console.log(obj3,"obj3")
console.log(obj2,"obj2")
const produtos = [
  {name:"asd",preco:"asdas"},
  {name:"asd",preco:"asdas"},
  {name:"asd",preco:"asdas"}
]
produtos.push("asd")
// produtos = []
console.log(produtos)