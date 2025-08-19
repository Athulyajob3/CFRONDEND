import React from 'react'
import { MdOutlineMail } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";


const Footer = () => {
  return (
    <div className='bg text-center text-light p-5'>
      <h4>Contact Us</h4>
      <h6 className=' mt-4'>  <MdOutlineMail className='fs-4' /> rBuilder2gmail.com</h6>
      <h6>93678382929</h6>
      <br />
      <h5>Connect With Us</h5>
      <div className="d-flex justify-content-center align-items-center">
        {/* icons */}
        <FaWhatsapp className='fs-4 me-3' />
        <FaInstagram className='fs-4 me-3' />
        <FaLinkedinIn className='fs-4 me-3'/>
      </div>
      <p className='mt-3'>Designed & build with ❤️ using React</p>
    </div>
  )
}

export default Footer