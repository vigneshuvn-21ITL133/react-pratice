import { useState } from 'react'
import Admin from '../components/admin'
import '../Style/Login.css'
function Login() {

    const details = [
    {id:1,role:"admin",name:"vicky",email:"admin@gmail.com"},
    {id:2,role:"user",name:"ben",email:"vicky@gmail.com"},
    {id:3,role:"admin",name:"alena",email:"alena@gmail.com"}
  ]

 
  console.table(details)

   const [email,setemail]=useState("")

function handlesumbit(e){
    e.preventDefault();
const user = details.find(value=>value.email=== email)


if(user){
    return <Admin name={user.name}/>
}
else{
    return <div>Invalid please try again....</div>
}

}

  return (
    <div>
        <div className='main-container'>
            <form onSubmit={handlesumbit}>
           <label>EmailID</label>
           <input type='text' placeholder='enter the email' value={email} onChange={(e)=>setemail(e.target.value)}required/>
           <label>password</label>
           <input type='password' placeholder='enter the password' required/>
           <button type='sumbit'>Sumbit</button>
           </form>
        </div>
    </div>
  )
}

export default Login