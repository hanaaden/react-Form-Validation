import { add, format } from "date-fns"
import {z} from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import "./app.css"


type FormData = {
  firstName : string;
  LastName : string;
  email : string;
  age : number;
  password : string;
  confirmPassword : string;
}
function App() {
  const schema  = z.object({
    firstName : z.string().min(2).max(20),
    LastName : z.string().min(2).max(20),
    email : z.string().email(),
    age : z.number().min(18).max(80),
    password : z.string().min(8).max(20),
    confirmPassword : z.string().min(8).max(20)
  }).refine((data) => data.password == data.confirmPassword, {
    message : "password do not match",
    path :["confirmPassword"],

  })

  const {register , handleSubmit , formState : {errors}} = useForm<FormData>({resolver :  zodResolver(schema)});

  const submitData = (data : FormData)=>{
      console.log("it worked" , data )
  }
  return (
    <>
    <div className="app">
      <form onSubmit={handleSubmit(submitData)}> 
        <label>First Name: </label>
        <input type="text" className="input" {...register("firstName")}/>
        {errors.firstName && <span>{errors.firstName.message}</span>}
        <br></br>
         <label>Last  Name: </label>
        <input type="text" className="input" {...register("LastName")}/>
        {errors.LastName && <span>{errors.LastName.message}</span>}
         <br></br>
        <label>age: </label>
        <input type="number" className="input" {...register("age" , {valueAsNumber : true }) } />
        {errors.age && <span>{errors.age.message}</span>}
         <br></br>
        <label>email: </label>
        <input type="email" className="input" {...register("email")}/>
        {errors.email && <span>{errors.email.message}</span>}
         <br></br>
        <label>password: </label>
        <input type="password" className="input" {...register("password")}/>
        {errors.password && <span>{errors.password.message}</span>}
         <br></br>
        <label>confirm password: </label>
        <input type="password" className="input" {...register("confirmPassword")}/>
        {errors.confirmPassword && <span>{errors.confirmPassword.message}</span>}
        <input type="submit"/>
      </form>
       
     </div>
     Tomorrow date : {format (add(new Date(),{days : 1}), "do MMMM yyyy")}
     
    </>
  )
}

export default App
