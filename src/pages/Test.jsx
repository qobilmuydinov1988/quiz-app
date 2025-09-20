import React, { useState } from 'react'
import Result from './Result'

import toast from 'react-hot-toast';
function Test({questions:{title, color, icon, questions}}) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answeredQuestion, setAnsweredQuestion] = useState(1)
 const [selectedOption, setSelectedOption] = useState(null)
  const [statusAnswer, setStatusAnswer] = useState(null)
  const [countCorrectAnswer, setCountCorrectAnswer] = useState(0)
  const [disabledStatus, setDisabledStatus] = useState(false)
  const [showNextButton, setShowNextButton] = useState(false)
  const [isFinished, setIsFinished] = useState(false)
  
 
console.log(selectedOption)
console.log(statusAnswer)
console.log(countCorrectAnswer)

const submitQuestion = (e)=>{
  e.preventDefault()
  if(selectedOption===null){
    alert("Please select an answer")
    return
  }
  if(selectedOption === questions[questionIndex].answer){
    setStatusAnswer("correct")
    setCountCorrectAnswer(countCorrectAnswer+1)

  }
  else{
    setStatusAnswer("incorrect")
  }
  setDisabledStatus(true)
  setShowNextButton(true)
} 
   const nextQuestion = (e)=>{
if(questions.length===answeredQuestion){
  toast('Congratulations!', {
    icon: '👏',
  });
  

  setIsFinished(true)
  return

}
    setShowNextButton(false)
    e.preventDefault()
    setQuestionIndex((prev) => prev + 1)
    setAnsweredQuestion((prev)=> prev+1)
    setSelectedOption(null)
    setDisabledStatus(false)
    setStatusAnswer(null)
    
    
   }
   if(isFinished){
    return <Result result={countCorrectAnswer }/>
    
   }


  return (
    <div className='test-container'>
      <div className="test-question">
        <span className='question-description'>
          Question {answeredQuestion} of {questions.length}
        </span>
        <h2 className='question'>
           {questions[questionIndex].question}
        </h2>
        <div className="progress">
          <div className="progress-bar" style={{width: answeredQuestion/questions.length*100+'%'}}></div>
        </div>
      </div>
      
      <div className="test-options">
        <form onSubmit={submitQuestion}>
        <ul>
      
          {questions[questionIndex].options.map((item, index)=>
          
      { const alphabit = String.fromCharCode(65+index);
        let className="";
        if(statusAnswer === "correct" && item === selectedOption){
          className = "correct"
        }
        else if(statusAnswer == "incorrect"){
          if(item === selectedOption){
            className="incorrect"

          }
          if(item === questions[questionIndex].answer){
            className="correct"
          }
        }
        
        
        return(
              
              <li key={item}>
                <label className = {className}>
                  <span className="letter">{alphabit}</span>
                  <input type="radio" name='option' onChange={()=>{setSelectedOption(item)}} disabled={disabledStatus}/>
                  <span className="option-text">
                  {item}
                  </span>
                </label>
              </li>
            )
          }
          )}
        </ul>
        {!showNextButton && <button>Submit Question</button>}
        {showNextButton && <button onClick={nextQuestion}>{answeredQuestion === questions.length ? "Finish" : "Next Question"}</button>}
        </form>
       
      </div>
    </div>
  )
}

export default Test