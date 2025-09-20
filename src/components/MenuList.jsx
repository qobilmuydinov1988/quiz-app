import { NavLink } from "react-router-dom"

import useFetch from "../hooks/useFetch"
function MenuList() {
  const {data, error, loading} = useFetch("http://localhost:3000/quizzes")

  return (
    <div className='menuList-container'>
      <ul>
      {data && data.map((item)=>{
        
        
      return(
            
              <NavLink to={`quiz/${item.title}`} key={item.title}>

              <figure style={{backgroundColor: item.color}}>
                <img src={item.icon} alt="" />
              </figure>
              <span>{item.title}</span>
              </NavLink>
            
       )
      

        
      })}
      </ul>
    </div>
  )
}

export default MenuList