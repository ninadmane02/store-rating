"use client";

import { useForm } from 'react-hook-form';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

export default function SignUpForm() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError // Import setError from useForm
    } = useForm();

    const router = useRouter();

    const onSubmit = async (data) => {
        try {
            // Create a user with email and password in Firebase Authentication
            const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
            const user = userCredential.user;

            // Save user details to Firestore with a default role of 'user'
            await setDoc(doc(db, "users", user.uid), {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                role: "user",
            });

            // Push the user to the home page after successful sign-up
            router.push('/');

        } catch (error) {
            console.error("Error signing up:", error.message);
            // Check for the specific error code
            if (error.code === 'auth/email-already-in-use') {
                // Set a custom error message on the email field
                setError('email', {
                    type: 'manual',
                    message: 'This email is already in use. Please sign in instead.'
                });
            } else {
                // an alert for unexpected errors
                alert(`Error signing up: ${error.message}`);
            }
        }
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
                {/* This span now also shows the custom error from setError */}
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
                disabled={isSubmitting}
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