import React from 'react'
import "../index.css"
import { useRouteError, NavLink } from 'react-router-dom'
import error from "../../public/assets/erorr.jpg"
import error2 from "../../public/assets/error2.webp"
function ErrorPage() {
    const errMassage = useRouteError()
   
    if(errMassage.status===404){
        return (
        <div className='error'>
        <img src={error} />
        <p>{`${errMassage.status} - ${errMassage.statusText}`}</p>
        <NavLink to="/">Go to Home</NavLink>
        </div>
        )
    }
  return (
    <div className='error2'>
      <img src={error2} alt="" />
       <p>{errMassage.message}</p> 
       <NavLink to="/">Go to Home</NavLink>
        
    </div>
  )
}

export default ErrorPage