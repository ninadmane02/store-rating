import React from 'react'
import AddStoreForm from './AddStoreForm';

const Hero = () => {
    return (
        <section className='min-h-screen h-fit w-full mt-16 px-4 py-10 md:p-10 bg-zinc-100/50 flex flex-col gap-4 md:gap-6 relative'>

            {/* heading */}
            <div>
                <h2 className='text-xl font-semibold'>Admin Dashboard</h2>
                <p className='text-zinc-500 text-sm md:text-base'>Manage stores, monitor ratings, and view platform statistics</p>
            </div>

            {/* add user form */}
            <div className='w-full py-14 px-4 bg-white rounded-2xl border border-zinc-200 flex flex-col gap-6 justify-center items-center'>

                {/* heading */}
                <h2 className='text-2xl font-semibold'>Add Store</h2>

                {/* add store form */}
                <AddStoreForm />

            </div>

           

        </section>
    )
}

export default Hero