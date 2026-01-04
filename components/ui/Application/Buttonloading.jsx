import React from 'react'
import { Button } from '../button'
import { Loader } from 'lucide-react'
import { cn } from '@/lib/utils'

const Buttonloading = ({type,text,className, onclick, loading, ...props}) => {
  return (
    <div>
        <Button  
          type={type} 
          disabled={loading} 
          onClick={onclick} 
          className={cn(" ", className)}
          {...props}> 
            {loading && 
            <Loader className='animate-spin'/> 
            }
            {text}
            
        </Button>
    </div>
  )
}

export default Buttonloading;
