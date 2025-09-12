'use client'

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { db, auth } from '../../../../lib/firebase';
import SuccessAlert from '../../components/SuccessAlert';
import ErrorAlert from '../../components/ErrorAlert';

// The AddUserForm component handles the form logic and UI
const AddUserForm = () => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset
    } = useForm();
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        // Automatically hide the success or error message after 5 seconds
        if (successMessage || errorMessage) {
            const timer = setTimeout(() => {
                setSuccessMessage('');
                setErrorMessage('');
            }, 6000);
            return () => clearTimeout(timer);
        }
    }, [successMessage, errorMessage]);

    const onSubmit = async (data) => {
        setErrorMessage(''); // Clear previous errors
        try {
            // Create a new user account in Firebase Authentication
            const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
            const user = userCredential.user;

            // Save user details to the 'users' collection with a default role of 'user'
            await setDoc(doc(db, "users", user.uid), {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                role: "user", // Set default role for new users
            });

            // Reset the form fields on successful submission
            reset();
            setSuccessMessage('User added successfully!');
        } catch (error) {
            console.error("Error creating user or adding document: ", error);
            setSuccessMessage(''); // Clear success message if there's an error
            setErrorMessage(error.message); // Set the error message
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className='w-full md:w-[60%] flex flex-col gap-5'>

            {/* First Name */}
            <div className='flex flex-col gap-1'>
                <label htmlFor="firstName" className='font-semibold'>First Name</label>
                <input
                    type="text"
                    id='firstName'
                    name='firstName'
                    placeholder='First Name'
                    className='h-10 w-full px-2 border border-zinc-300 hover:ring-1 hover:ring-zinc-300 outline-none rounded transition-all duration-200 placeholder:text-sm placeholder:text-zinc-400'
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
                    placeholder='Last Name'
                    className='h-10 w-full px-2 border border-zinc-300 hover:ring-1 hover:ring-zinc-300 outline-none rounded transition-all duration-200 placeholder:text-sm placeholder:text-zinc-400'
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
                {isSubmitting ? 'Adding User...' : 'Add User'}
            </button>

            {/* Success Message */}
            {successMessage && (
                <SuccessAlert successMessage={successMessage} />
            )}

            {/* Error Message */}
            {errorMessage && (
                <ErrorAlert errorMessage={errorMessage} />
            )}
        </form>
    );
};

export default AddUserForm;
