import React from 'react'
import useFetch from '../hooks/useFetch'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Test from './Test'
function Quiz() {
  const {title} = useParams()
  console.log(title)
  const {data, error, loading} = useFetch(`http://localhost:3000/quizzes?title=${title}`)
 

console.log(data)
  
  useEffect(()=>{
  document.title=`Quiz - ${title}`

  }, [title])
  return (
    <section className='quiz-container'>
      {error && <h3>{error}</h3>}
      {loading && <h3>Loading...</h3>}
     {data &&  <Test questions = {data[0]} />}
    </section>
  )
}

export default Quiz