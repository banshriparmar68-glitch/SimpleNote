import React, { useState } from 'react'
import { X } from 'lucide-react'

const App = () => {

  const [title,setTitle] = useState('')
  const[detail,setDetail] = useState('')
  const [arrdetail,setArrdetail] = useState([])

  function handletitle(e)
  {
    setTitle(e.target.value)

  }
  function handledetail(e){
    setDetail(e.target.value)
  }
  function handlesubmit(e)
  {
    e.preventDefault()
    const copyarry=[...arrdetail]
    copyarry.push({title,detail})
    setArrdetail(copyarry)
    setDetail('')
    setTitle('')
    console.log(arrdetail)
  }
  function deletenote(idx)
  {
     const copyarry=[...arrdetail]
    copyarry.splice(idx,1)
    setArrdetail(copyarry)
    
  }

return (
    <div className='lg:flex bg-pink-100 font-serif'>
      <div className='h-screen lg:w-1/2 gap-5 py-10 px-10'>
      <form 
      className=' rounded-2xl lg:w-full flex-col items-start py-10 px-10 gap-4'
      onSubmit={(e)=>{
        handlesubmit(e)
      }}
      >
        <input 
        type='text' 
        placeholder='Enter Hading of your notes' 
        className='border-3 rounded-xl w-full text-xl' 
        value={title}
        onChange={(e)=>{
          handletitle(e)
        }}
        /><br/> <br/>

        <textarea 
        type='text' 
        placeholder='Enter note' 
        className='border-3 rounded-xl w-full text-xl' 
        value={detail}
        onChange={(e)=>{
          handledetail(e)
        }}
        /><br/> <br/>

        <button 
        className='border-3 h-13 rounded-xl text-xl w-full active:scale-95 bg-pink-300'
        >Add Note
        </button>
      </form>
      </div>
     <div className='w-1/2'>
      <h1 className='text-3xl uppercase py-10'>Your notes</h1>
       <div className='flex gap-5 flex-wrap '>
        {arrdetail.map(function(elem,idx){
          return  <div key={idx} className='bg-pink-300 h-50 rounded-2xl w-1/4 '>
           <div className='flex justify-between'>
             <div>
               <h3 className='py-4 px-4'>{elem.title}</h3>
              <p className='py-4 px-4'>{elem.detail}</p>
            </div>
              <button onClick={()=>
                deletenote(idx)
              }
              className=' h-10 w-10 border-xl'
              ><X /></button>
           </div>
          </div>
        })}
        </div>

          
        </div>
      </div>
    
  )
}

export default App
