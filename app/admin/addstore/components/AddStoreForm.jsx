'use client'
import React from 'react'
import { useForm } from 'react-hook-form';

const AddStoreForm = () => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm();

    const onSubmit = async (data) => {
        // You would typically handle form submission logic here, e.g.,
        // sending the data to an API endpoint.
        // For this example, we'll just log the data and simulate a delay.
        console.log(data);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        alert('Form submitted successfully!');
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className='w-full md:w-[60%] flex flex-col gap-5'>

            {/* First Name */}
            <div className='flex flex-col gap-1'>
                <label htmlFor="ownerFirstName" className='font-semibold'>Owner First Name</label>
                <input
                    type="text"
                    id='ownerFirstName'
                    name='ownerFirstName'
                    placeholder='Owner First Name'
                    className='h-10 w-full px-2 border border-zinc-300 hover:ring-1 hover:ring-zinc-300 outline-none rounded transition-all duration-200 placeholder:text-sm placeholder:text-zinc-400'
                    {...register('ownerFirstName', { required: 'Owner first name is required' })}
                />
                {errors.ownerFirstName && <span className='text-red-500 text-xs mt-1'>{errors.ownerFirstName.message}</span>}
            </div>

            {/* First Name */}
            <div className='flex flex-col gap-1'>
                <label htmlFor="ownerLatName" className='font-semibold'>Owner Full Name</label>
                <input
                    type="text"
                    id='ownerLatName'
                    name='ownerLatName'
                    placeholder='Owner Last Name'
                    className='h-10 w-full px-2 border border-zinc-300 hover:ring-1 hover:ring-zinc-300 outline-none rounded transition-all duration-200 placeholder:text-sm placeholder:text-zinc-400'
                    {...register('ownerLatName', { required: 'Owner Last is required' })}
                />
                {errors.ownerLatName && <span className='text-red-500 text-xs mt-1'>{errors.ownerLatName.message}</span>}
            </div>

            {/* Store Name */}
            <div className='flex flex-col gap-1'>
                <label htmlFor="storeName" className='font-semibold'>Store Name</label>
                <input
                    type="text"
                    id='storeName'
                    name='storeName'
                    placeholder='Store Name'
                    className='h-10 w-full px-2 border border-zinc-300 hover:ring-1 hover:ring-zinc-300 outline-none rounded transition-all duration-200 placeholder:text-sm placeholder:text-zinc-400'
                    {...register('storeName', { required: 'Store name is required' })}
                />
                {errors.storeName && <span className='text-red-500 text-xs mt-1'>{errors.storeName.message}</span>}
            </div>

            {/* Store address */}
            <div className='flex flex-col gap-1'>
                <label htmlFor="location" className='font-semibold'>Location</label>
                <input
                    type="text"
                    id='location'
                    name='location'
                    placeholder='Location'
                    className='h-10 w-full px-2 border border-zinc-300 hover:ring-1 hover:ring-zinc-300 outline-none rounded transition-all duration-200 placeholder:text-sm placeholder:text-zinc-400'
                    {...register('location', { required: 'Location is required' })}
                />
                {errors.location && <span className='text-red-500 text-xs mt-1'>{errors.location.message}</span>}
            </div>

            {/* Store about */}
            <div className='flex flex-col gap-1'>
                <label htmlFor="about" className='font-semibold'>Store Info</label>
                <textarea
                    type="text"
                    id='about'
                    name='about'
                    placeholder='Add Store Info'
                    className='h-20 w-full p-2 border border-zinc-300 hover:ring-1 hover:ring-zinc-300 outline-none rounded transition-all duration-200 placeholder:text-sm placeholder:text-zinc-400'
                    {...register('about', { required: 'Store info. is required' })}
                ></textarea>
                {errors.about && <span className='text-red-500 text-xs mt-1'>{errors.about.message}</span>}
            </div>

            {/* Store category dropdown */}
            <div className='flex flex-col gap-1'>
                <label htmlFor="category" className='font-semibold'>Category</label>
                <select
                    id='category'
                    name='category'
                    className='h-10 w-full px-2 border border-zinc-300 hover:ring-1 hover:ring-zinc-300 outline-none rounded transition-all duration-200'
                    {...register('category', { required: 'Category is required' })}
                    defaultValue="" // This sets a default value for the dropdown
                >
                    <option value="" disabled>Select a category</option>
                    <option value="Restaurant">Restaurant</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Grocery">Grocery</option>
                </select>
                {errors.category && <span className='text-red-500 text-xs mt-1'>{errors.category.message}</span>}
            </div>

            {/* Email */}
            <div className='flex flex-col gap-1'>
                <label htmlFor="email" className='font-semibold'>Email</label>
                <input
                    type="email"
                    id='email'
                    name='email'
                    placeholder='Email'
                    className='h-10 w-full px-2 border border-zinc-300 hover:ring-1 hover:ring-zinc-300 outline-none rounded transition-all duration-200 placeholder:text-sm placeholder:text-zinc-400'
                    {...register('email', {
                        required: 'Email is required',
                        pattern: {
                            value: /^\S+@\S+$/i,
                            message: 'Please enter a valid email address',
                        },
                    })}
                />
                {errors.email && <span className='text-red-500 text-xs mt-1'>{errors.email.message}</span>}
            </div>

            {/* Password */}
            <div className='flex flex-col gap-1'>
                <label htmlFor="password" className='font-semibold'>Password</label>
                <input
                    type="password"
                    id='password'
                    name='password'
                    placeholder='Password'
                    className='h-10 w-full px-2 border border-zinc-300 hover:ring-1 hover:ring-zinc-300 outline-none rounded transition-all duration-200 placeholder:text-sm placeholder:text-zinc-400'
                    {...register('password', {
                        required: 'Password is required',
                        minLength: {
                            value: 8,
                            message: 'Password must be at least 8 characters',
                        },
                        pattern: {
                            value: /^(?=.*[A-Z])(?=.*[!@#$&*])/,
                            message: 'Password must include at least one uppercase letter and one special character (!@#$&*)',
                        },
                    })}
                />
                {errors.password && <span className='text-red-500 text-xs mt-1'>{errors.password.message}</span>}
            </div>

            {/* Submit button */}
            <button
                type='submit'
                className='w-full py-2 text-white bg-black hover:bg-zinc-700 rounded cursor-pointer transition-all duration-300'
                disabled={isSubmitting} // Disables the button while the form is submitting
            >
                {isSubmitting ? 'Adding Store...' : 'Add Store'}
            </button>
        </form>
    );
};

export default AddStoreForm;