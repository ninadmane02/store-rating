import React from 'react'
import { IoIosCheckmarkCircle } from "react-icons/io";

const SuccessAlert = ({successMessage}) => {
    return (
        <div className='px-4 fixed bottom-10 left-0 right-0 md:w-96 md:right-6 md:left-auto z-50'>
            <div className='w-full p-3 text-sm bg-white shadow border-b-[2px] border-green-300 rounded-lg flex gap-2 items-center '>
                <IoIosCheckmarkCircle className='text-xl text-green-500' />
                {successMessage}
            </div>
        </div>
    )
}

export default SuccessAlert