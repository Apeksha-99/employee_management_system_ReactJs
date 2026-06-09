import { useContext, useEffect, useState } from 'react'
import './App.css'
import Login from './Components/Auth/Login'
import EmployeeDashboard from './Components/Dashboard/EmployeeDashboard'
import AdminDashboard from './Components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/LocalStorage'
import { AuthContext } from './Others/AuthProvider'

function App() {
const [user, setuser] = useState(null)
const [loggedInUserData, setLoggedInUserData] = useState(null)
const [userData, setUserData]= useContext(AuthContext)

useEffect(()=>{
   const loggedInUser = localStorage.getItem("loggedInUser")
     if(loggedInUser){
      const userData = JSON.parse(loggedInUser)
      setuser(userData.role);
      setLoggedInUserData(userData.data)
      
    }
},[])

const handleLogin = (email, password) => {
if(email == 'admin@me.com' && password =='123'){
  setuser('admin')
  localStorage.setItem('loggedInUser', JSON.stringify({role:'admin'}))
} else if(userData){
  const employee = userData.find((e)=>email == e.email && e.password == password)
  if(employee){
    setuser('employee')
      setLoggedInUserData(employee)
    localStorage.setItem('loggedInUser', JSON.stringify({role:'employee',data:employee}))
  }
} else{
  alert("Invalid Credetials")
}
}

  return (
    <>
    {!user ? <Login handleLogin={handleLogin}/>: ''}
   {user == 'admin' ? <AdminDashboard changeUser={setuser}/> : (user == 'employee' ? <EmployeeDashboard changeUser={setuser} data={loggedInUserData}/> : null)}
  
    </>
     
  )
}

export default App
