import React from 'react'
import { Camera, LeafyGreen, Leaf, MessageCircle,  ClipboardCheck, TrendingUp, Bell, UserPlus,  Sparkles, Cpu, Upload } from 'lucide-react';


const Home = () => {
    return (

        <main>

            <section className='relative overflow-hidden bg-green-50 py-20 sm:py-32'>
                <div className='justify-center items-center'>
                    <div className='text-center justify-center space-y-10'>
                        <div className='mb-10 flex justify-center '>
                            <div className='flex items-center gap-3 px-7 py-2.5 bg-white/70 backdrop-blur-sm border border-green-200 rounded-full  text-emerald-700 shadow-md '>
                                <Sparkles className='text-amber-400 text-xl' />
                                <span className='font-semibold '>AI-Powered Ayurvedic Wellness</span>
                            </div>
                        </div>

                        <h1 className='font-bold text-4xl text-center tracking-tight lg:text-7xl text-balance'>Discover Your Path <br />to <span className='text-emerald-600'>Natural Beauty</span></h1>

                        <p className='mt-6 text-lg leading-8 text-center text-gray-500 mx-auto'>Unlock personalized Ayurvedic remedies for your skin and hair. Our AI <br />analyzes your unique constitution and provides customized treatment plans <br /> rooted in ancient wisdom.</p>

                        <div className='mt-10 items-center justify-center'>

                            <button
                                className='w-50.5 p-3 bg-linear-to-r from-emerald-600 via-green-500 to-emerald-200 text-white rounded-full text-lg font-medium hover:opacity-90 transition active:scale-95'>Learn More</button>
                        </div>

                    </div>


                    <div className="py-16 flex justify-center">

                        <div className="flex gap-12">

                            <div className="w-72 bg-gray-50  rounded-2xl p-10 text-center shadow-sm border border-gray-300 hover:border-green-600 transition-all duration-300 hover:shadow-xl">
                                <h2 className="text-gray-600 text-lg mb-4">
                                    Active Users
                                </h2>

                                <p className="text-5xl font-bold text-emerald-700">
                                    50,000+
                                </p>
                            </div>

                            <div className="w-72 bg-gray-50  rounded-2xl p-10 text-center shadow-sm border border-gray-300 hover:border-green-600 transition-all duration-300 hover:shadow-xl">
                                <h2 className="text-gray-600 text-lg mb-4">
                                    Conditions Analyzed
                                </h2>

                                <p className="text-5xl font-bold text-emerald-700">
                                    200,000+
                                </p>
                            </div>

                            <div className="w-72 bg-gray-50  rounded-2xl p-10 text-center shadow-sm border border-gray-300 hover:border-green-600 transition-all duration-300 hover:shadow-xl">
                                <h2 className="text-gray-600 text-lg mb-4">
                                    Satisfaction Rate
                                </h2>

                                <p className="text-5xl font-bold text-emerald-700">
                                    98%
                                </p>
                            </div>

                        </div>

                    </div>

                </div>
            </section>

            <section id='' className='py-24 bg-fuchsia-50'>
                <div className='mx-auto max-w-7xl px-6 lg:px-8'>
                    <div className='mx-auto max-w-2xl text-center'>
                        <h2 className='text-medium font-semibold '><span className='text-lg text-emerald-700'>Comprehensive Care</span></h2>

                        <p className='mt-2 text-3xl font-bold tracking-tight text-black sm:text-4xl text-balance'>Everything you need for holistic wellness</p>

                        <p className='mt-4 text-lg text-gray-500'>Our platform combines ancient Ayurvedic wisdom with modern AI technology to provide you with personalized care solutions.</p>

                    </div>

                    <div className='mx-auto mt-16 max-w-5xl'>

                        <dl className='grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3'>

                            <div className='relative rounded-2xl bg-white p-8 border border-gray-300 hover:border-green-600 transition-all duration-300 hover:shadow-xl'>

                                <dt className='flex items-center gap-4 text-lg font-semibold text-black'>
                                    <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 bg-gray-200'>
                                        <Camera className='text-green-800' />
                                    </div>
                                    AI Image Analysis
                                </dt>

                                <dd className='mt-4 text-sm leading-relaxed'>
                                    Upload photos of your skin or scalp and our CNN-based AI will accurately detect conditions and issues.
                                </dd>

                            </div>

                            <div className='relative rounded-2xl bg-white p-8 border border-gray-300 hover:border-green-600 transition-all duration-300 hover:shadow-xl'>
                                <dt className='flex items-center gap-4 text-lg font-semibold text-black'>
                                    <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 bg-gray-200'>
                                        <LeafyGreen className='text-green-800' />

                                    </div>
                                    Diet Plan
                                </dt>

                                <dd className='mt-4 text-sm leading-relaxed'>
                                    Our AI generates a personalized Ayurvedic diet plan to improve skin glow and reduce hair fall naturally.
                                </dd>

                            </div>

                            <div className='relative rounded-2xl bg-white p-8 border border-gray-300 hover:border-green-600 transition-all duration-300 hover:shadow-xl'>
                                <dt className='flex items-center gap-4 text-lg font-semibold text-black'>
                                    <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 bg-gray-200'>
                                        <Leaf className='text-green-800' />

                                    </div>
                                    Herbal Remedies

                                </dt>

                                <dd className='mt-4 text-sm leading-relaxed'>
                                    Receive personalized Ayurvedic treatment recommendations using natural herbs and ingredients.

                                </dd>

                            </div>

                            <div className='relative rounded-2xl bg-white p-8 border border-gray-300 hover:border-green-600 transition-all duration-300 hover:shadow-xl'>
                                <dt className='flex items-center gap-4 text-lg font-semibold text-black'>
                                    <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 bg-gray-200'>
                                        <MessageCircle className='text-green-800' />

                                    </div>
                                    AI Chatbot
                                </dt>

                                <dd className='mt-4 text-sm leading-relaxed'>
                                    Get instant answers to your Ayurvedic health questions from our intelligent consultation assistant.

                                </dd>

                            </div>

                            <div className='relative rounded-2xl bg-white p-8 border border-gray-300 hover:border-green-600 transition-all duration-300 hover:shadow-xl'>
                                <dt className='flex items-center gap-4 text-lg font-semibold text-black'>
                                    <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 bg-gray-200'>
                                        <TrendingUp className='text-green-800' />

                                    </div>
                                    Progress Tracking
                                </dt>

                                <dd className='mt-4 text-sm leading-relaxed'>
                                    Monitor your improvement over time with periodic reassessments and visual progress reports.

                                </dd>

                            </div>

                            <div className='relative rounded-2xl bg-white p-8 border border-gray-300 hover:border-green-600 transition-all duration-300 hover:shadow-xl'>
                                <dt className='flex items-center gap-4 text-lg font-semibold text-black'>
                                    <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 bg-gray-200'>
                                        <Bell className='text-green-800' />

                                    </div>
                                    Care Reminders
                                </dt>

                                <dd className='mt-4 text-sm leading-relaxed'>
                                    Stay on track with personalized notifications for your treatment routines and lifestyle practices.

                                </dd>

                            </div>
                        </dl>

                    </div>

                </div>
            </section>

            <section className='py-24 bg-gray-50'>
                <div className='mx-auto max-w-7xl px-6 lg:px-8'>

                    <div className='mx-auto max-w-2xl text-center'>

                        <h2 className='text-sm font-semibold text-green-700'>Simple Process</h2>

                        <p className='mt-2 text-3xl font-bold tracking-tight text-black sm:text-4xl text-balance'>Your journey to natural wellness</p>

                        <p className='mt-4 text-lg text-gray-500'>Get started in just a few simple steps and discover personalized Ayurvedic care tailored to your unique needs.
                        </p>
                    </div>

                    <div className='mx-auto mt-16 max-w-5xl'>
                        <div className='grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4'>

                            <div className='relative'>

                                <div className='hidden lg:block absolute top-12 left-full w-full h-0.5 border border-gray-300 -translate-x-1/2 z-0'>
                                </div>

                                <div className='relative z-10 flex flex-col items-center text-center'>

                                    <div className='flex h-24 w-24 items-center justify-center rounded-2xl bg-emerald-700  shadow-lg'>
                                        <UserPlus className=' w-12 h-12 text-white'/>
                                    </div>

                                    <span className='mt-4 text-sm font-bold text-green-700'>01</span>

                                    <h3 className='mt-2 text-xl font-semibold text-black'>Create Account</h3>

                                    <p className='mt-3 text-sm text-gray-500 leading-relaxed'>Sign up and complete your profile with basic health information and preferences.</p>
                                </div>
                            </div>

                            <div className='relative'>

                                <div className='hidden lg:block absolute top-12 left-full w-full h-0.5 border border-gray-300 -translate-x-1/2 z-0'>
                                </div>

                                <div className='relative z-10 flex flex-col items-center text-center'>

                                    <div className='flex h-24 w-24 items-center justify-center rounded-2xl bg-emerald-700  shadow-lg'>
                                        <Upload className=' w-12 h-12 text-white'/>
                                    </div>

                                    <span className='mt-4 text-sm font-bold text-green-700'>02</span>

                                    <h3 className='mt-2 text-xl font-semibold text-black'>Upload Images</h3>

                                    <p className='mt-3 text-sm text-gray-500 leading-relaxed'>Take clear photos of your skin or scalp areas that need attention and upload them securely.</p>
                                </div>
                            </div>

                            <div className='relative'>

                                <div className='hidden lg:block absolute top-12 left-full w-full h-0.5 border border-gray-300  -translate-x-1/2 z-0'>
                                </div>

                                <div className='relative z-10 flex flex-col items-center text-center'>

                                    <div className='flex h-24 w-24 items-center justify-center rounded-2xl bg-emerald-700  shadow-lg'>
                                        <Cpu className=' w-12 h-12 text-white'/>
                                    </div>

                                    <span className='mt-4 text-sm font-bold text-green-700'>03</span>

                                    <h3 className='mt-2 text-xl font-semibold text-black'>AI Analysis</h3>

                                    <p className='mt-3 text-sm text-gray-500 leading-relaxed'>Our advanced CNN model processes your images and identifies conditions with high accuracy.</p>
                                </div>
                            </div>

                            <div className='relative'>

                                <div className='hidden lg:block absolute top-12 left-full w-full h-0.5 bg-border -translate-x-1/2 z-0'>
                                </div>

                                <div className='relative z-10 flex flex-col items-center text-center'>

                                    <div className='flex h-24 w-24 items-center justify-center rounded-2xl bg-emerald-700  shadow-lg'>
                                        <ClipboardCheck className=' w-12 h-12 text-white'/>
                                    </div>

                                    <span className='mt-4 text-sm font-bold text-green-700'>04</span>

                                    <h3 className='mt-2 text-xl font-semibold text-black'>Get Your Plan</h3>

                                    <p className='mt-3 text-sm text-gray-500 leading-relaxed'>Receive personalized Ayurvedic remedies, diet plans, and lifestyle recommendations.</p>
                                </div>
                            </div>


                        </div>

                    </div>
                </div>
            </section>

            <section className='py-24 bg-emerald-800'>
                <div className='mx-auto max-w-7xl px-6 lg:px-8'>

                    <div className='mx-auto max-w-2xl text-center'>

                        <div className='flex justify-center mb-6'>
                            <Leaf className='w-12 h-12 text-white'/>

                        </div>

                        <h2 className='text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance'>Start Your Ayurvedic Wellness Journey Today</h2>

                        <p className='mt-6 text-lg text-gray-300 leading-relaxed'>Connect with our AI wellness consultant to discover personalized Ayurvedic solutions and get expert recommendations for your skin, hair, and overall health.</p>

                        <div className='mt-10 items-center justify-center'>

                            <button
                                className='w-50.5 p-3 bg-linear-to-r from-amber-300 via-amber-400 to-amber-300 text-black rounded-full text-lg font-medium hover:opacity-90 transition active:scale-95'>Talk to AI Consultant</button>
                        </div>
                    </div>
                </div>
            </section>

        </main>


    )
}

export default Home
