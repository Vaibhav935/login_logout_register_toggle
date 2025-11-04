import React from 'react'
import RightCardContent from './RightCardContent'
import { v4 as uuidv4 } from 'uuid';


const RightCard = (props) => {
    
  return (
    <div className='h-full w-70 rounded-4xl shrink-0 bg-amber-950 overflow-hidden relative'>
      <img className='h-full w-full object-cover' src={props.img} alt="" />
        <RightCardContent color={props.color} tag={props.tag} intro={props.intro} data={props.data} id={props.id}/>
    </div>
  )
}

export default RightCard
