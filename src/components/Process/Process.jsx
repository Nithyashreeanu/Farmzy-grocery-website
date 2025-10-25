import React from 'react'
import Heading from '../Heading/Heading'
import { TbCircleNumber1Filled, TbCircleNumber2Filled, TbCircleNumber3Filled, TbCircleNumber4Filled } from "react-icons/tb";
import { PiFactory, PiPlantFill } from "react-icons/pi";
import { SlBadge } from 'react-icons/sl';
import { BsTruck } from 'react-icons/bs';

const Process = () => {

    const renderSteps = steps.map(item=>{
        return(
<div className={`flex-1 basis-[300px] ${item.id % 2 === 0 ? 'md:-mt-100' : ''}`}>
    <span className='flex justify-center items-center w-18 h-18 mx-auto rounded-full text-8xl outline-[3px] outline-offset-7 outline-zinc-800 outline-dashed bg-zinc-800 text-white'>{item.number}</span>

    <div className='flex items-center gap-x-5 mt-10'>
            <span className='flex bg-gradient-to-b from-orange-400 to-orange-500 text-white w-15 h-15 rounded-full justify-center items-center text-3xl'>{item.icon}</span>

        <div className='flex-1'>
            <h4 className='text-zinc-800 text-2xl font-bold'>{item.title}</h4>
            <p className='text-zinc-600 mt-2'>{item.para}</p>
        </div>
    </div>
</div>
        )
    })
  return (
    <section>
        <div className='max-w-[1400px] mx-auto px-10 py-20'>
            <div className='w-fit mx-auto'>
<Heading highlight="Our" heading="Process"/>
</div>

<div className='flex flex-wrap gap-y-17 md:mt-20  mt-10 items-center justify-center md:pt-50'>
    {renderSteps}
</div>

        </div>
    </section>
  )
}

export default Process


const steps =[
    {
        id: 1,
        number: <TbCircleNumber1Filled />,
        title: 'Sourcing',
        para : 'We work with trusted local farmers to handpick fresh, organic produce straight from the fields.',
        icon: <PiPlantFill />
    },
     {
        id: 2,
        number: <TbCircleNumber2Filled />,
        title: 'Manufacturing',
        para: 'Fresh ingredients are cleaned, processed, and packed in hygienic facilities to preserve natural quality.',
        icon: <PiFactory/>
    },
     {
        id: 3,
        number: <TbCircleNumber3Filled />,
        title: 'Quality Control',
        para: 'Every batch is carefully tested to ensure freshness, safety, and top-notch Farmzy standards.',
        icon: <SlBadge /> 
    },
     {
        id: 4,
        number: <TbCircleNumber4Filled />,
        title: 'Logistics',
        para: 'Our smart delivery system ensures fast, reliable, and fresh doorstep delivery every time.',
        icon: <BsTruck />
    },
]
