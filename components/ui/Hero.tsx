import React from 'react'

const Hero = () => {
  return (
    <div className='h-[130vh] bg-cover bg-center  flex flex-col pt-20 pb-60 justify-between items-center  bg-no-repeat bg-[url(/heroBackground.png)]'>
        <div className='flex flex-col justify-center items-center'>
            <h1 className='text-[120px] font-bold text-white'>AZ ABRAU</h1>
        <p className='w-[57%] text-center'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has</p>
        </div>

        <div className='flex flex-col justify-center items-center'>
            <h2 className='text-[90px]  text-[#EF9700] font-arno'>ŞƏKİ ŞƏRABI</h2>
            <p className='text-white text-center w-[27%] font-semibold'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum hasLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum hasLorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
        </div>
    </div>
  )
}

export default Hero