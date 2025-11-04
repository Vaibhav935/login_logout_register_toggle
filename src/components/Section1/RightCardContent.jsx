import React from 'react'

const RightCardContent = (props) => {
  return (
<div className='h-full w-full  absolute top-0 left-0 p-8 flex flex-col bg-black/30 justify-between'>
        <h2 className='p-5 rounded-full bg-white h-12 w-12 flex items-center justify-center font-semibold'>{props.id+1}</h2>
        <div className='flex flex-col gap-20'>
            <p className='text-white leading-relaxed'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Accusantium quisquam laudantium quaerat quas provident tenetur! Quibusdam sunt ullam soluta nulla.</p>
            <div className='flex justify-between items-center'>
                <div style={{backgroundColor: props.color }} className='py-2 px-7 font-semibold text-xl rounded-full text-white'>{props.tag}</div>
                <div style={{backgroundColor: props.color }} className='py-2 px-4 font-semibold text-xl rounded-full text-white'><i className="ri-arrow-right-line"></i></div>
            </div>
        </div>
</div>
  )
}

export default RightCardContent
