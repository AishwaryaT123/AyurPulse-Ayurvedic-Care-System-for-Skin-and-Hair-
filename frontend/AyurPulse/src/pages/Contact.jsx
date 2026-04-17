import React from 'react'
import { ArrowRight, Mail, Phone, MapPin, Clock, CircleCheckBig } from 'lucide-react';


const Contact = () => {
  return (
    <main className='min-h-screen bg-background'>

      <section className='relative px-6 py-40 lg:py-52 overflow-hidden'>
        <div className='absolute inset-0 -z-10'>

          <div className='absolute top-20 right-10 w-72 h-72 bg-white rounded-full blur-3xl'>

          </div>

          <div className='absolute bottom-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl'>

          </div>

        </div>

        <div className='mx-auto max-w-5xl text-center space-y-6'>
          <div className='inline-block'>
            <span className='px-4 py-2 rounded-full bg-gray-200 text-emerald-700 text-sm font-semibold'>Get in Touch</span>
          </div>

          <h1 className='text-5xl lg:text-6xl font-bold text-black text-balance'>We're Here to <span className='text-emerald-600'>Support You</span></h1>

          <p className='text-xl text-gray-500 max-w-2xl mx-auto'>Questions about your skin type? Need help with your dosha? Curious about Ayurvedic remedies? Reach out anytime - we love hearing from our community.</p>

        </div>
      </section>

      <section className='px-6 py-8 '>
        <div className='mx-auto max-w-5xl '>
          <div className='grid md:grid-cols-3 gap-6 mb-40'>

            <div className='group relative overflow-hidden rounded-xl border border-gray-400 p-8 bg-linear-to-br from-mauve-200 to-mauve-100 hover:border-green-800 transition-all'>

              <div className='mb-4'>
                <div className='w-12 h-12 rounded-lg bg-mist-300 flex items-center justify-center group-hover:bg-mist-400 transition-colors'>
                  <Mail className='text-green-900' />
                </div>
              </div>

              <h3 className='text-lg font-semibold text-black mb-2'>Email Support</h3>

              <p className='text-black font-medium mb-1'>hello@ayurpluse.com</p>

              <p className='text-sm text-gray-800'>Response time: 12-24 hours</p>

            </div>

            <div className='group relative overflow-hidden rounded-xl border border-gray-400 p-8 bg-linear-to-br from-fuchsia-200 to-fuchsia-100 hover:border-green-800 transition-all'>

              <div className='mb-4'>
                <div className='w-12 h-12 rounded-lg bg-mist-300 flex items-center justify-center group-hover:bg-mist-400 transition-colors'>
                  <Phone className='text-green-900' />
                </div>
              </div>

              <h3 className='text-lg font-semibold text-black mb-2'>Wellness Hotline</h3>

              <p className='text-black font-medium mb-1'>+1 (888) 729-8754</p>

              <p className='text-sm text-gray-800'>Mon-Fri, 10am-7pm EST</p>

            </div>

            <div className='group relative overflow-hidden rounded-xl border border-gray-400 p-8 bg-linear-to-br from-red-100 to-red-50 hover:border-green-800 transition-all'>

              <div className='mb-4'>
                <div className='w-12 h-12 rounded-lg bg-mist-300 flex items-center justify-center group-hover:bg-mist-400 transition-colors'>
                  <MapPin className='text-green-900' />
                </div>
              </div>

              <h3 className='text-lg font-semibold text-black mb-2'>Headquarters</h3>

              <p className='text-black font-medium mb-1'>Wellness District, San Francisco</p>

              <p className='text-sm text-gray-800'>California, USA</p>

            </div>

          </div>

        </div>

      </section>

      <section className='px-6 py-20 bg-linear-to-b from-green-100 to-transparent'>
        <div className='mx-auto max-w-5xl'>

          <div className='grid lg:grid-cols-2 gap-12'>
            <div className='relative'>
              <div className='absolute inset-0 bg-linear-to-br from-gray-100 to-white rounded-2xl blur-xl'></div>

              <div className='relative bg-white border border-gray-200 rounded-2xl p-8 lg:p-10'>
                <h2 className='text-2xl font-bold text-black mb-2'>Get Personal Guidance</h2>

                <p className='text-sm text-gray-600 mb-8'>Fill out the form below and our wellness experts will reach out to help you.</p>

                <form className='space-y-6'>
                  <div>
                    <label for="name" className='block text-sm font-semibold text-black mb-2'>Full Name:</label>
                    <input
                      type='text'
                      placeholder="John Doe"
                      className='w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-700 transition-all' name='name' />
                  </div>

                  <div>
                    <label for="email" className='block text-sm font-semibold text-black mb-2'>Email Address:</label>
                    <input
                      type='email'
                      placeholder='john@example.com'
                      className='w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-700 transition-all' name='email' />
                  </div>

                  <div>
                    <label for="subject" className='block text-sm font-semibold text-black mb-2'>Subject:</label>
                    <input
                      type='text'
                      placeholder='How can we help?'
                      className='w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-700 transition-all' name='subject' />
                  </div>

                  <div>
                    <label for="message" className='block text-sm font-semibold text-black mb-2'>Message:</label>

                    <textarea
                      placeholder='Tell us about your inquiry...'
                      rows='5'
                      className='w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-black placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-700 transition-all' name='message'></textarea>
                  </div>

                  <button type='submit'
                    className='flex items-center justify-center gap-2 w-full p-3 bg-emerald-700 text-white rounded-xl text-lg font-medium hover:opacity-90 transition active:scale-95'><ArrowRight />Send Message </button>

                </form>
              </div>
            </div>

            <div className='space-y-8'>

              <div className='rounded-xl border border-gray-200 bg-linear-to-br from-white to-white p-8'>
                <div className='flex items-center gap-3 mb-6'>
                  <div className='w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center'>
                    <Clock className='text-green-800' />
                  </div>
                  <h3 className='text-lg font-semibold text-black'>Business Hours</h3>
                </div>

                <div className='space-y-3'>
                  <div className='flex justify-between items-center pb-3 border-b border-gray-300'>
                    <span className='text-gray-600'>Monday - Friday</span>
                    <span className='font-semibold text-black'>9:00 AM - 6:00 PM</span>

                  </div>

                  <div className='flex justify-between items-center pb-3 border-b border-gray-300'>
                    <span className='text-gray-600'>Saturday</span>
                    <span className='text-black font-semibold'>10:00 AM - 4:00 PM</span>

                  </div>

                  <div className='flex justify-between items-center pb-3 border-b border-gray-300'>
                    <span className='text-gray-600'>Sunday</span>
                    <span className='text-black font-semibold'>Closed</span>

                  </div>
                </div>
              </div>

              <div className='rounded-xl border border-gray-200 bg-linear-to-br from-white to-white p-8'>

                <div className='flex items-start gap-3 mb-4'>
                  <CircleCheckBig />
                  <div>
                    <h4 className='font-semibold text-black mb-1'>AI Chat Support</h4>
                    <p className='text-sm text-gray-500'>Get instant answers to common wellness questions</p>
                  </div>
                </div>

                <div className='flex items-start gap-3 mb-4'>
                  <CircleCheckBig />
                  <div>
                    <h4 className='font-semibold text-black mb-1'>Wellness Experts</h4>
                    <p className='text-sm text-gray-500'>Certified Ayurvedic practitioners on staff</p>
                  </div>
                </div>

                <div className='flex items-start gap-3 mb-4'>
                  <CircleCheckBig />
                  <div>
                    <h4 className='font-semibold text-black mb-1'>Personalized Support</h4>
                    <p className='text-sm text-gray-500'>Customized solutions for your skin and hair concerns</p>
                  </div>
                </div>
              </div>

              <button
                className='flex items-center justify-center gap-2 w-full p-3 bg-emerald-700 text-white rounded-xl text-lg font-medium hover:opacity-90 transition active:scale-95'>Learn About AyurPulse <ArrowRight />
              </button>

            </div>
          </div>
        </div>

      </section>

      <section className='px-6 py-20 bg-linear-to-b from-gray-100 to-transparent'>

        <div className='mx-auto max-w-5xl'>
          <div className='text-center space-y-4 mb-12'>
            <h2 className='text-3xl lg:text-4xl font-bold text-black'>Common Questions</h2>

            <p className='text-lg text-gray-500'>Everything you need to know to get started with AyurPulse</p>
          </div>

          <div className='grid md:grid-cols-2 gap-6'>
            <div className='p-6 rounded-xl border border-gray-400 bg-linear-to-br from-white to-white hover:border-green-700'>
            <h3 className='font-semibold text-black mb-2'>How accurate is the skin analysis?</h3>

            <p className='text-sm text-gray-600'>Our AI is trained on thousands of skin conditions and can identify common issues like acne, dryness, and sensitivity with 85%+ accuracy. Always consult a dermatologist for diagnosis.</p>

            </div>

            <div className='p-6 rounded-xl border border-gray-400 bg-linear-to-br from-white to-white hover:border-green-700'>

            <h3 className='font-semibold text-black mb-2'>How long before I see results?</h3>

            <p className='text-sm text-gray-600'>Most users notice visible improvements within 3-4 weeks of following personalized recommendations consistently. Results vary based on skin type and lifestyle changes.</p>
            
            </div>

            <div className='p-6 rounded-xl border border-gray-400 bg-linear-to-br from-white to-white hover:border-green-700'>
            
            <h3 className='font-semibold text-black mb-2'>Do I need any special products?</h3>

            <p className='text-sm text-gray-600'>No! AyurPulse recommends using natural ingredients you likely already have at home - coconut oil, turmeric, honey, and other pantry staples work best for your dosha.</p>
            
            </div>

            <div className='p-6 rounded-xl border border-gray-400 bg-linear-to-br from-white to-white hover:border-green-700'>
            
            <h3 className='font-semibold text-black mb-2'>Is my health data secure?</h3>

            <p className='text-sm text-gray-600'>Yes, we use industry-standard encryption and never share your data. Your wellness journey is private, personal, and protected with enterprise-grade security.</p>
            
            </div>

            <div className='p-6 rounded-xl border border-gray-400 bg-linear-to-br from-white to-white hover:border-green-700'>
            
            <h3 className='font-semibold text-black mb-2'>Can my whole family use AyurPulse?</h3>

            <p className='text-sm text-gray-600'>Absolutely! Each family member can create their own profile and get personalized recommendations based on their unique constitution and skin/hair concerns.</p>
            
            </div>

            <div className='p-6 rounded-xl border border-gray-400 bg-linear-to-br from-white to-white hover:border-green-700'>

            <h3 className='font-semibold text-black mb-2'>What if I have allergies?</h3>

            <p className='text-sm text-gray-600'>Mention your allergies in your profile and we'll customize all recommendations to avoid those ingredients. Your safety is our priority.</p>

            </div>
          </div>
        </div>

      </section>

    </main>

  )
}

export default Contact
