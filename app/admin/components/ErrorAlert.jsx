import React from 'react'
import { TbXboxXFilled } from "react-icons/tb";

const ErrorAlert = ({errorMessage}) => {
    return (
        <div className='px-4 fixed bottom-10 left-0 right-0 md:w-96 md:right-6 md:left-auto z-50'>
            <div className='w-full p-3 text-sm bg-white shadow border-b-[2px] border-red-300 rounded-lg flex gap-2 items-center '>
                <TbXboxXFilled className='text-xl text-red-500' />
                {errorMessage}
            </div>
        </div>
    )
}

export default ErrorAlert