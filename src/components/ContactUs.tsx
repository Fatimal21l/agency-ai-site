import { useState, type FormEvent } from 'react'
import Title from './Title'
import assets from '../assets/assets'
import toast from 'react-hot-toast'
import { motion } from "motion/react"

const ContactUs = () => {
  const [loading, setLoading] = useState(false)

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget 
    const formData = new FormData(form)
    formData.append('access_key', import.meta.env.VITE_WEB3FORMS_KEY)

    setLoading(true)
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()

      if (data.success) {
        toast.success('Thank you for your message!')
        form.reset()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial='hidden'
      whileInView='visible'
      transition={{ staggerChildren: 0.2 }}
      viewport={{ once: true }}
      id='contact-us'
      className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-12 xl:px-40 pt-30 text-gray-700 dark:text-white'
    >
      <Title
        title='Reach out to us'
        desc='From strategy to execution, we craft digital solutions that move your business forward'
      />

      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        onSubmit={onSubmit}
        className='grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full'
      >
        <div>
          <label htmlFor='name' className='mb-2 block text-sm font-medium'>Your name</label>
          <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
            <img src={assets.person_icon} alt='' />
            <input id='name' name='name' type='text' placeholder='Enter your name' className='w-full p-3 text-sm outline-none' required />
          </div>
        </div>

        <div>
          <label htmlFor='email' className='mb-2 block text-sm font-medium'>Email</label>
          <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
            <img src={assets.email_icon} alt='' />
            <input id='email' name='email' type='email' placeholder='Enter your email' className='w-full p-3 text-sm outline-none' required />
          </div>
        </div>

        <div className='sm:col-span-2'>
          <label htmlFor='message' className='mb-2 block text-sm font-medium'>Message</label>
          <textarea id='message' name='message' rows={8} placeholder='Enter your message' className='w-full p-3 text-sm outline-none border border-gray-300 rounded-lg dark:border-gray-600' required />
        </div>

        <button
          type='submit'
          disabled={loading}
          className='w-max flex gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103 disabled:opacity-60 disabled:cursor-not-allowed'
        >
          {loading ? 'Sending...' : 'Submit'}
          <img src={assets.arrow_icon} alt='' className='w-4' />
        </button>
      </motion.form>
    </motion.div>
  )
}

export default ContactUs