import { Button } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'
import './Landingpage.css'

function Landingpage() {
  return (
    <div>
      <section id="bg1">
        <div className="row pt-5">
          <div className="col-12 col-md-4">
          </div>

          <div className="col-12 col-md-4 box py-5 border router mt-5 text-center">
            <h3>Designed to get hired.</h3>
            <h4>your Skills,your story,Your next job-all in one.</h4>
            <Link to="/resume-generator">
            <Button sx={{ backgroundColor: 'rgb(53,4,99)' }} variant='contained'>Make your Resume</Button>
</Link>
          </div>
          <div className="col-12 col-md-4"></div>
        </div>
      </section>

      <section className='p-5'>
        <h3 className='text-center'>tools</h3>
        <div className="row">
          <div className="col-12 col-md-6 p-5">
            <h4>Resume</h4>
            <p>Create unlimited new resumes and easily edit them afterwards.</p>

            <h4>Cover Letters</h4>
            <p>Easily write professional cover letters.</p>

            <h4>Jobs</h4>
            <p>Automatically receive new and relevant job postings.</p>
            <h4>Applications</h4>
            <p>Effortlessly manage and track your job applications in an organized manner</p>
          </div>
          <div className="col-12 col-md-6">
            <img src='https://website.cdn.novoresume.com/static/resume-templates/combined-resume-template.png?auto=format&fit=max&w=1920&q=80' width={'70%'}alt=''></img>
          </div>
        </div>
      </section>
      <section id='bg-2'>

      </section>
      <section>
        <div className="row p-5">
          <h3 className="text-center my-3">Testimony</h3>
          <div className="col-12 col-md-6">
            <h4>Trusted by professionals worldwide.</h4>
            <p>At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>
            <p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>
            <p>
Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
          </div>
          <div className="col-12 col-md-6">
            <div className="row">
              <div className="col-3">
                <img src="https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg" alt="" />
              </div>
              <div className="col-3">
                <img src="https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg" alt="" />
              </div>
              <div className="col-3">
                <img src="https://st5.depositphotos.com/1049680/65002/i/450/depositphotos_650028232-stock-photo-young-hispanic-man-call-center.jpg" alt="" />
              </div>
              <div className="col-3">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcYlCYBjaHyg-duSXlxiIorptl7dc8jaxueSSHtDWSHHWXsFZrPK1ceXN170_Akz1lBLo&usqp=CAU" alt="" />
              </div>
            </div>
            <div className="row">
              <div className="col-3">
                <img src="" alt="" />
              </div>
              <div className="col-3">
                <img src="" alt="" />
              </div>
              <div className="col-3">
                <img src="" alt="" />
              </div>
              <div className="col-3">
                <img src="" alt="" />
              </div>
            </div>
            <div className="row">
              <div className="col-3">
                <img src="" alt="" />
              </div>
              <div className="col-3">
                <img src="" alt="" />
              </div>
              <div className="col-3">
                <img src="" alt="" />
              </div>
              <div className="col-3">
                <img src="" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landingpage