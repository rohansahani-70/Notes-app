import React, { useState } from 'react'

const App = () => {
  const [heading, setHeading] = useState('')
  const [detail, setDetail] = useState('')
  const [task, setTask] = useState([])
  function Submitted(e) {
    e.preventDefault()
    console.log('form is submitted');
    const copyTask = [...task]
    copyTask.push({ heading, detail })
    setTask(copyTask)
    setHeading('')
    setDetail('')
  }
 
    function Delete(idx) {
      const copyTask = [...task]
      copyTask.splice(idx, 1)
      setTask(copyTask)
    }
    

  return (
    <div className='main'>
      <form onSubmit={(e) => {
        Submitted(e)
      }} >
        <input className='heading' type="text" placeholder='Enter heading of your notes' value={heading} onChange={(e) => {
          setHeading(e.target.value);
        }} />
        <input className='detail' type="text" placeholder='Enter deatil of your notes' value={detail} onChange={(e) => {
          setDetail(e.target.value);
        }} />
        <button>Add notes</button>
      </form>
      <div className='section-b'>
        <h2 className='recent'>Recent task</h2>
        {
          task.map((e,idx) => {
            return (<div key={idx} className='card' >
              <h1>{e.heading} {idx} </h1>
              <p>
                {e.detail}
              </p>
              <div className='btn'>
                <button onClick={() => {
                  Delete(idx)}}>
                  Delete notes</button>
              </div>
            </div>)
          })
        }

      </div>
    </div>
  )
}

export default App