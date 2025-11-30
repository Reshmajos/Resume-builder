import React from 'react'
import { IoMail } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <div style={{height:'300px',backgroundColor:'purple',color:'white'}}className='d-flex justify-content-center align-items-center p-5 flex-column'>
<h3>Contact Us</h3>
<h5 className='fw-bolder'> <IoMail />resumebuilder@gmail.com</h5>
<h5 className='fw-bolder'> <FaPhoneAlt />9012345676</h5>
<h4>Connect with us</h4>
<div className="d-flex fs-4 my-3 justify-content-center">
<FaWhatsapp className='me-3' />
<FaFacebook className='me-3' />
<FaInstagram className='me-3' />
</div>
<p>Designed & built with ❤️ using React</p>
    </div>
  )
}

export default Footer