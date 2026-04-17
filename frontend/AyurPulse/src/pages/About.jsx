import React from 'react'
import { ArrowRight, Check, Brain, Target, Cannabis,  Zap,  Award, Users, Leaf } from 'lucide-react';

const About = () => {
  return (
    <main className='min-h-screen bg-background'>

      <section className='relative px-6 py-20 lg:py-32 overflow-hidden'>

        <div className='absolute inset-0 -z-10'>
          <div className='absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl'></div>

          <div className='absolute bottom-20 left-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl'></div>

        </div>

        <div className='mx-auto max-w-5xl text-center space-y-6 mt-16'>

          <div className='inline-block'>
            <span className='px-4 py-2 rounded-full bg-gray-100 text-emerald-700 text-sm font-semibold'>About AyurPluse</span>
          </div>

          <h1 className='text-5xl lg:text-6xl font-bold text-black text-balance'>Your <span className='text-emerald-600'>Natural Path</span> to Radiant Health</h1>

          <p className='text-xl max-w-2xl text-gray-500 mx-auto'>Discover the transformative power of Ayurvedic wellness combined with intelligent technology. We help you unlock your natural beauty from the inside out.</p>

          <div className='flex flex-col sm:flex-row gap-4 justify-center pt-4'>
            <button
              className='flex items-center justify-center gap-2 w-52 p-3 bg-emerald-600 text-white rounded-xl text-lg font-medium hover:opacity-90 transition active:scale-95'>Start Your Journey <ArrowRight /></button>
          </div>

        </div>
      </section>

      <section className='px-6 py-20 bg-linear-to-br from-green-100 to-transparent mt-10'>

        <div className='mx-auto max-w-5xl'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>

            <div className='space-y-6'>

              <h2 className='text-4xl font-bold text-black'>Our Mission</h2>

              <p className='text-lg text-gray-600 leading-relaxed'>At AyurPulse, we believe that glowing skin and healthy hair start with understanding yourself. Our mission is to bridge the gap between ancient Ayurvedic wisdom and modern innovation.</p>

              <p className='text-lg text-gray-600 leading-relaxed'>We're on a mission to eliminate one-size-fits-all beauty solutions. Instead, we empower every user with personalized wellness strategies that align with their unique biological constitution, lifestyle, and goals.</p>

              <p className='text-lg text-gray-600 leading-relaxed'>Whether you're struggling with acne, hair loss, or simply seeking radiant wellness, AyurPulse meets you where you are and guides you toward lasting, natural results.</p> 

              <button
              className='flex items-center justify-center gap-2 w-52 p-3 bg-emerald-700 text-white rounded-xl text-lg font-medium hover:opacity-90 transition active:scale-95'>Explore AyurPluse <ArrowRight /></button> 
                          
            </div>

            <div className='relative'>

              <div className='absolute inset-0 bg-linear-to-br from-gray-300 to-red-50 rounded-2xl blur-2xl'>
              </div>

              <div className='relative bg-linear-to-br from-emerald-200 to-amber-200 rounded-2xl p-8 border border-gray-400'>

              <div className='space-y-3 '>

                <div className='flex gap-3'>
                   <Check />
                  <div>
                    <h4 className='font-semibold text-foreground'>Personalized Care</h4>
                    <p className='text-sm text-foreground'>Tailored to your unique constitution</p>
                  </div>
                </div>

                <div className='flex gap-3'>
                  <Check />
                  <div>
                    <h4 className='font-semibold text-foreground'>AI-Powered Analysis</h4>
                    <p className='text-sm text-foreground'>Advanced image recognition technology</p>
                  </div>
                </div>

                <div className='flex gap-3'>
                  <Check />
                  <div>
                    <h4 className='font-semibold text-foreground'>Natural Solutions</h4>
                    <p className='text-sm text-foreground'>Herbs, oils, and lifestyle modifications</p>
                  </div>
                </div>

                <div className='flex gap-3'>
                  <Check />
                  <div>
                    <h4 className='font-semibold text-foreground'>Expert Guidance</h4>
                    <p className='text-sm text-foreground'>AI wellness consultant available 24/7</p>
                  </div>
                </div>

              </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      <section className='px-6 py-20'>
        <div className='mx-auto max-w-5xl'>

          <div className='text-center space-y-4 mb-16'>

            <h2 className='text-4xl font-bold text-black'> Why Choose AyurPluse?</h2>

            <p className='text-lg max-w-2xl mx-auto text-gray-500'>Experience the perfect blend of ancient wisdom and modern technology</p>

          </div>

          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
            <div className='group relative overflow-hidden rounded-xl border border-fuchsia-100 p-8 bg-linear-to-br from-white to-fuchsia-200 hover:border-fuchsia-600 transition-all duration-300'>

              <div className='absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-linear-to-br from-red-200 to-transparent'></div>

              <div className='mb-4'>
                <div className='w-12 h-12 rounded-lg  bg-gray-200 flex items-center justify-center group-hover:bg-gray-300 transition-colors'>
                  <Brain className='text-green-800'/>
                </div>
              </div>

              <h3 className='text-lg font-semibold text-black mb-2'>Image Recognition Technology</h3>

              <p className='text-sm text-gray-600 leading-relaxed'>Upload photos and get instant AI-powered analysis of your skin conditions, acne patterns, and hair health indicators.</p>
            </div>

             <div className='group relative overflow-hidden rounded-xl border border-amber-100 p-8 bg-linear-to-br from-white to-amber-200 hover:border-amber-600 transition-all duration-300'>

              <div className='absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-linear-to-br from-red-200 to-transparent'></div>

              <div className='mb-4'>
                <div className='w-12 h-12 rounded-lg  bg-gray-200 flex items-center justify-center group-hover:bg-gray-300 transition-colors'>
                  <Target className='text-green-800'/>
                </div>
              </div>

              <h3 className='text-lg font-semibold text-black mb-2'>Dosha Constitution Testing</h3>

              <p className='text-sm text-gray-600 leading-relaxed'>Take our comprehensive quiz to discover your unique Vata, Pitta, or Kapha balance and what it means for you.</p>
            </div>

             <div className='group relative overflow-hidden rounded-xl border border-blue-100 p-8 bg-linear-to-br from-white to-blue-200 hover:border-blue-600 transition-all duration-300'>

              <div className='absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-linear-to-br from-red-200 to-transparent'></div>

              <div className='mb-4'>
                <div className='w-12 h-12 rounded-lg  bg-gray-200 flex items-center justify-center group-hover:bg-gray-300 transition-colors'>
                   <Cannabis className='text-green-800'/>
                </div>
              </div>

              <h3 className='text-lg font-semibold text-black mb-2'>Custom Diet Plans</h3>

              <p className='text-sm text-gray-600 leading-relaxed'>Get personalized meal recommendations and recipes tailored to balance your specific dosha and skin/hair concerns.</p>
            </div>

             <div className='group relative overflow-hidden rounded-xl border border-lime-100 p-8 bg-linear-to-br from-white to-lime-300 hover:border-lime-600 transition-all duration-300'>

              <div className='absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-linear-to-br from-red-200 to-transparent'></div>

              <div className='mb-4'>
                <div className='w-12 h-12 rounded-lg  bg-gray-200 flex items-center justify-center group-hover:bg-gray-300 transition-colors'>
                  <Zap className='text-green-800'/>
                </div>
              </div>

              <h3 className='text-lg font-semibold text-black mb-2'>Daily Wellness Reminders</h3>

              <p className='text-sm text-gray-600 leading-relaxed'>Receive timely notifications for skincare routines, meditation, yoga poses, and herbal remedies suited to your constitution.</p>
            </div>

             <div className='group relative overflow-hidden rounded-xl border border-rose-100 p-8 bg-linear-to-br from-white to-rose-300 hover:border-rose-600 transition-all duration-300'>

              <div className='absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-linear-to-br from-red-200 to-transparent'></div>

              <div className='mb-4'>
                <div className='w-12 h-12 rounded-lg  bg-gray-200 flex items-center justify-center group-hover:bg-gray-300 transition-colors'>
                  <Award className='text-green-800'/>
                </div>
              </div>

              <h3 className='text-lg font-semibold text-black mb-2'>Progress Tracking Dashboard</h3>

              <p className='text-sm text-gray-600 leading-relaxed'>Monitor your skin and hair transformation with visual charts and detailed reports showing improvements over time.</p>
            </div>

             <div className='group relative overflow-hidden rounded-xl border border-emerald-100 p-8 bg-linear-to-br from-white to-emerald-300 hover:border-emerald-600 transition-all duration-300'>

              <div className='absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-linear-to-br from-red-200 to-transparent'></div>

              <div className='mb-4'>
                <div className='w-12 h-12 rounded-lg  bg-gray-200 flex items-center justify-center group-hover:bg-gray-300 transition-colors'>
                  <Users className='text-green-800'/>
                </div>
              </div>

              <h3 className='text-lg font-semibold text-black mb-2'>AI Wellness Consultant</h3>

              <p className='text-sm text-gray-600 leading-relaxed'>Chat with our intelligent assistant 24/7 to get answers about Ayurveda, lifestyle adjustments, and wellness strategies.</p>
            </div>

          </div>

        </div>
      </section>

      <section className='px-6 py-20 bg-linear-to-br from-transparent to-red-100'>
        <div className='mx-auto max-w-5xl'>
          <div className='text-center space-y-4 mb-16'>

            <h2 className='text-4xl font-bold text-black'>Our Core Values</h2>

            <p className='text-lg text-gray-500 max-w-2xl mx-auto'>Principles that guide everything we do</p>
          </div>

          <div className='grid md:grid-cols-2 gap-8'>

            <div className='flex gap-4 p-6 rounded-xl border hover: border-green-500 transition-all bg-white backdrop-blur'>
              <div className='shrink-0'>
                <div className='w-12 h-12 rounded-lg bg-green-200 flex items-center justify-center'>
                  <Brain className='text-emerald-900'/>
                </div>
              </div>

              <div>
                <h3 className='text-lg font-semibold text-black mb-2'>Empowerment Through Knowledge</h3>

                <p className='text-sm text-gray-600 leading-relaxed'>We empower individuals to take control of their wellness journey by providing education and tools grounded in ancient wisdom combined with modern science.</p>
              </div>
            </div>

            <div className='flex gap-4 p-6 rounded-xl border  hover: border-green-500 transition-all bg-white backdrop-blur'>
              <div className='shrink-0'>
                <div className='w-12 h-12 rounded-lg bg-green-200 flex items-center justify-center'>
                  <Leaf className='text-emerald-900'/>
                </div>
              </div>

              <div>
                <h3 className='text-lg font-semibold text-black mb-2'>Sustainability & Nature</h3>

                <p className='text-sm text-gray-600 leading-relaxed'>Every recommendation prioritizes natural, sustainable solutions that work in harmony with your body and the environment.</p>
              </div>
            </div>

            <div className='flex gap-4 p-6 rounded-xl border  hover: border-green-500 transition-all bg-white backdrop-blur'>
              <div className='shrink-0'>
                <div className='w-12 h-12 rounded-lg bg-green-200 flex items-center justify-center'>
                  <Users className='text-emerald-900'/>
                </div>
              </div>

              <div>
                <h3 className='text-lg font-semibold text-black mb-2'>Community & Connection</h3>

                <p className='text-sm text-gray-600 leading-relaxed'>We believe wellness is a shared journey. Our community of users supports and learns from one another every day.</p>
              </div>
            </div>

            <div className='flex gap-4 p-6 rounded-xl border  hover: border-green-500 transition-all bg-white backdrop-blur'>
              <div className='shrink-0'>
                <div className='w-12 h-12 rounded-lg bg-green-200 flex items-center justify-center'>
                  <Zap className='text-emerald-900'/>
                </div>
              </div>

              <div>
                <h3 className='text-lg font-semibold text-black mb-2'>Continuous Innovation</h3>

                <p className='text-sm text-gray-600 leading-relaxed'>We combine cutting-edge technology with timeless Ayurvedic principles to constantly evolve and improve our platform.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className='px-6 py-20'>
        <div className='mx-auto max-w-4xl'>

          <div className='relative overflow-hidden rounded-2xl bg-linear-to-br from-amber-100 via-cyan-50 to-orange-100 border border-sky-800 p-12 text-center'>

            <div className='absolute inset-0 -z-10'>
              <div className='absolute top-0 left-1/4 w-96 h-96 bg-emerald-400 rounded-full blur-3xl'>
              </div>
            </div>

            <h2 className='text-3xl lg:text-4xl font-bold text-black mb-4'>Ready to Discover Your Unique Wellness Blueprint?</h2>

            <p className='text-lg text-gray-500 mb-8 max-w-2xl mx-auto'>Stop guessing what works for your skin and hair. Start your personalized Ayurvedic wellness journey today and see results within weeks.</p>

            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <button
              className='flex items-center justify-center gap-2 w-52 p-3 bg-emerald-700 text-white rounded-xl text-lg font-medium hover:opacity-90 transition active:scale-95'>Get in Touch <ArrowRight /></button>
            </div>

          </div>

        </div>
      </section>

    </main>

  )
}

export default About
