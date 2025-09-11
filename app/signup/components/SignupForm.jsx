"use client"

import { useForm } from 'react-hook-form';
import Link from 'next/link';
import { useState } from 'react'; // Importing useState for a hypothetical loading state

export default function SignUpForm() {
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
        <form onSubmit={handleSubmit(onSubmit)} className='w-full flex flex-col gap-4'>

            {/* First Name */}
            <div className='flex flex-col gap-1'>
                <label htmlFor="firstName" className='font-semibold'>First Name</label>
                <input
                    type="text"
                    id='firstName'
                    name='firstName'
                    className='h-10 w-full px-2 border border-zinc-300 hover:ring-1 hover:ring-zinc-300 outline-none rounded transition-all duration-200'
                    {...register('firstName', { required: 'First name is required' })}
                />
                {errors.firstName && <span className='text-red-500 text-xs mt-1'>{errors.firstName.message}</span>}
            </div>

            {/* Last Name */}
            <div className='flex flex-col gap-1'>
                <label htmlFor="lastName" className='font-semibold'>Last Name</label>
                <input
                    type="text"
                    id='lastName'
                    name='lastName'
                    className='h-10 w-full px-2 border border-zinc-300 hover:ring-1 hover:ring-zinc-300 outline-none rounded transition-all duration-200'
                    {...register('lastName', { required: 'Last name is required' })}
                />
                {errors.lastName && <span className='text-red-500 text-xs mt-1'>{errors.lastName.message}</span>}
            </div>

            {/* Email */}
            <div className='flex flex-col gap-1'>
                <label htmlFor="email" className='font-semibold'>Email</label>
                <input
                    type="email"
                    id='email'
                    name='email'
                    className='h-10 w-full px-2 border border-zinc-300 hover:ring-1 hover:ring-zinc-300 outline-none rounded transition-all duration-200'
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
                    className='h-10 w-full px-2 border border-zinc-300 hover:ring-1 hover:ring-zinc-300 outline-none rounded transition-all duration-200'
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
                className='py-2 text-white bg-black hover:bg-zinc-700 rounded cursor-pointer transition-all duration-300'
                disabled={isSubmitting} // Disables the button while the form is submitting
            >
                {isSubmitting ? 'Signing Up...' : 'Sign Up'}
            </button>

            {/* Description */}
            <div className='text-zinc-400 text-center flex gap-1 justify-center items-center'>
                <p>Already have an account?</p>
                <Link href={'/signin'} className='text-zinc-800 font-semibold hover:text-blue-500 hover:underline transition-all duration-200'>
                    Sign in here
                </Link>
            </div>

        </form>
    );
}