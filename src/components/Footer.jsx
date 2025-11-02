//rafce
import React from 'react'
import { MdEmail } from "react-icons/md";
import { IoMdPhonePortrait } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <div className='bg text-center text-light p-5'>
        <h3>Contact Us</h3>
        <h6 className='mt-4'><MdEmail className='fs-4'/> rbuilder@gmail.com</h6>
        <h6><IoMdPhonePortrait className='fs-4'/>9876543210</h6>
        <h5>Contact With Us</h5>
        <div className='d-flex justify-content-center align-items-center'>
            <FaWhatsapp className='fs-4 me-3' />
<FaInstagram className='fs-4 me-3' />
<FaLinkedinIn className='fs-4 me-3' />
        </div>
        <p className='mt-3'>Designed & built with ❤️ using React</p>
    </div>
  )
}

export default Footer