// components/SigninForm.js
"use client"

import { useForm } from 'react-hook-form';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase'; // Assuming you have a firebase.js config file

export default function SigninForm() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm();
    const router = useRouter();
    const [loginError, setLoginError] = useState(''); // State to hold login-related errors

    const onSubmit = async (data) => {
        setLoginError(''); // Clear any previous errors
        try {
            await signInWithEmailAndPassword(auth, data.email, data.password);
            // On successful login, redirect the user to the home page
            router.push('/');
        } catch (error) {
            console.error("Error signing in:", error.code, error.message);
            // Handle specific Firebase auth errors and set the error state
            switch (error.code) {
                case 'auth/invalid-email':
                    setLoginError('Invalid email address. Please check your email.');
                    break;
                case 'auth/user-not-found':
                    setLoginError('No user found with this email.');
                    break;
                case 'auth/wrong-password':
                    setLoginError('Invalid password.');
                    break;
                case 'auth/invalid-credential':
                    setLoginError('Invalid email or password. Please try again.');
                    break;
                default:
                    setLoginError('Failed to sign in. Please try again later.');
            }
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className='w-full flex flex-col gap-4'>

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
                    })}
                />
                {errors.password && <span className='text-red-500 text-xs mt-1'>{errors.password.message}</span>}
            </div>

            {/* Error Box */}
            {loginError && (
                <div className='p-2 w-full text-red-500 rounded'>
                    {loginError}
                </div>
            )}

            {/* Submit button */}
            <button
                type='submit'
                className='py-2 text-white bg-black hover:bg-zinc-700 rounded cursor-pointer transition-all duration-300'
                disabled={isSubmitting} // Disables the button while the form is submitting
            >
                {isSubmitting ? 'Signing In...' : 'Sign In'}
            </button>

            {/* Description */}
            <div className='text-zinc-400 text-center flex gap-1 justify-center items-center'>
                <p>Don't have an account?</p>
                <Link href={'/signup'} className='text-zinc-800 font-semibold hover:text-blue-500 hover:underline transition-all duration-200'>
                    Sign up here
                </Link>
            </div>
        </form>
    );
}