import React from 'react'

const layout = ({children}) => {
  return (
    <div className='h-screen w-screen justify-center items-center flex'>
    {children}        
    </div>
  )
}
 
export default layout;


