import React from 'react'
import RightCard from './RightCard'
import { v4 as uuidv4 } from 'uuid';


const RightContent = (props) => {
  return (
    <div id='right' className='h-full w-3/4 p-6 flex flex-nowrap overflow-x-auto gap-10'>
        {
            props.data.map((user,idx)=>{
                return <RightCard key={uuidv4()} id={idx} tag={user.tag} intro={user.intro} img={user.img} color={user.color}/>
            })
        }
    </div>
  )
}

export default RightContent
