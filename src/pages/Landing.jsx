import React from 'react'
import './Landing.css'
import Button from '@mui/material/Button'
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div>
      <section id='bg1'>
        <div className='row'>
          <div className='col-4'></div>
          <div className='col-4 box py-5 border rounded text-center mt-5 text-white'>
            <h3>Designed to get hired</h3>
            <h4>Your skills, your story, your next job - all in one.</h4>
            <Link to={'/resumeGenerator'}>
              <Button sx={{ backgroundColor: 'rgb(50,150,145)' }} className='text-white'>Make Your Resume</Button>
            </Link>
          </div>
          <div className='col-4'></div>

        </div>
      </section>

      <section>
        <h3 className='text-center m-5 fw-bold'>Tools</h3>
        <div className='row p-5'>
          <div className='col-6'>
            <h4>Resume</h4>
            <p>Create unlimited new resumes and easily edit them afterwards.</p>
            <h4>Cover Letters</h4>
            <p>Easily write professional cover letters.</p>
            <h4>Jobs</h4>
            <p>Automatically receive new and relevant job postings.</p>
            <h4>Applications</h4>
            <p>Effortlessly manage and track your job applications in an organized manner.</p>
          </div>
          <div className='col-6'>
            <img src="https://www.livecareer.com/lcapp/uploads/2023/10/resume-format-banner-destop.png" alt="resume" width={'500px'} height={'500px'} />
          </div>
        </div>
      </section>

      <section id='bg1'></section>

      <section>
        <h3 className='ms-3'>Testimonials</h3>

        <div className='row p-5'>
          <div className='col-6'>
            <h4>Trusted by professionals worldwide.</h4>

            <p>At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>

            <p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>

            <p>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
          </div>
          <div className='col-6'>

            <div className='row pb-3'>
              <div className='col-3'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCJtyk8Ci_SBcBTIQbrxCO5UGrir4ZoVJ14A&s" alt="" width={"100px"} height={"100px"} />
              </div>
              <div className='col-3'>
                <img src="https://png.pngtree.com/png-clipart/20220206/original/pngtree-men-cartoon-id-photo-png-image_7262523.png" alt="" width={"100px"} height={"100px"} />
              </div>
              <div className='col-3'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWpvDUIjnV_yPFTGmGWCOkhVCI5sM99bueHQ&s" alt="" width={"100px"} height={"100px"} />
              </div>
              <div className='col-3'>
                <img src="https://www.shutterstock.com/image-vector/male-avatar-realistic-face-man-260nw-594032477.jpg" alt="" width={"100px"} height={"100px"} />
              </div>
            </div>

            <div className='row pb-3'>
              <div className='col-3'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCJtyk8Ci_SBcBTIQbrxCO5UGrir4ZoVJ14A&s" alt="" width={"100px"} height={"100px"} />
              </div>
              <div className='col-3'>
                <img src="https://png.pngtree.com/png-clipart/20220206/original/pngtree-men-cartoon-id-photo-png-image_7262523.png" alt="" width={"100px"} height={"100px"} />
              </div>
              <div className='col-3'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWpvDUIjnV_yPFTGmGWCOkhVCI5sM99bueHQ&s" alt="" width={"100px"} height={"100px"} />
              </div>
              <div className='col-3'>
                <img src="https://www.shutterstock.com/image-vector/male-avatar-realistic-face-man-260nw-594032477.jpg" alt="" width={"100px"} height={"100px"} />
              </div>
            </div>

            <div className='row pb-3'>
              <div className='col-3'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCJtyk8Ci_SBcBTIQbrxCO5UGrir4ZoVJ14A&s" alt="" width={"100px"} height={"100px"} />
              </div>
              <div className='col-3'>
                <img src="https://png.pngtree.com/png-clipart/20220206/original/pngtree-men-cartoon-id-photo-png-image_7262523.png" alt="" width={"100px"} height={"100px"} />
              </div>
              <div className='col-3'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWpvDUIjnV_yPFTGmGWCOkhVCI5sM99bueHQ&s" alt="" width={"100px"} height={"100px"} />
              </div>
              <div className='col-3'>
                <img src="https://www.shutterstock.com/image-vector/male-avatar-realistic-face-man-260nw-594032477.jpg" alt="" width={"100px"} height={"100px"} />
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}

export default Landing