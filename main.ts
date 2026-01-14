const str:string = ""
const number:number = 26
const bool:boolean = true

function add(a:number,b:number):number{
    return a+b
}

function multi(value:number|string):number|string|undefined{
    if(typeof value === 'number'){
        return value*2
    }else if(typeof value === 'string'){
        return value.toUpperCase()
    }
}

const numbers:number[] = [1,2,3,4]
let sum:number = 0
for(let num of numbers){
   sum+=num
}
const averge = sum/numbers.length

enum Role{
    Admin = "Admin",
    User = "user",
    Guest = "Guest",
    
}

interface User{
    id:string,
    name:string,
    email:string,
    age:number
}

const user:User =  {id:"",name:"",email:"",age:26}

function log(user:User){
    console.log(user.name,user.email,user.age);
}

function logStatus(status: "success" | "error" | "loading"){
    console.log("status",status );
}