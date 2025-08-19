import React from 'react';
import './Landing.css';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom'; // Fix: use Link component correctly

const Landing = () => {
  return (
    <div>
      <section id='bg1'>
        <div className='row pt-5'>
          <div className='col-4'></div>
          <div className='col-4 innerbox py-5 border rounded text-center'>
            <h3>Designed To Get Hired</h3>
            <h4>Your Skills, your Story, Your next JobAll in One</h4>

            <Link to={'./resumeGenerator'}>
              <Button sx={{ backgroundColor: 'rgba(53, 4, 99)' }} variant="contained">Make Your Resume</Button>

            </Link>
          </div>
          <div className='col-4'></div>
        </div>
      </section>

      {/* Section */}
      <section id='tools' className='p-5'>
        <h3 className='text-center'>Tools</h3>
        <div className='row'>
          <div className='col-6 p-5'>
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
            <img className='ms-5' height={'500px'} width={'500px'} src="https://i.poweredtemplates.com/p/sp/83193/sp_slide_h_1.jpg" alt="" />
          </div>
        </div>
      </section>

      <section id='bg2'></section>

      {/* Testimony */}
      <section>
        <h3 className='d-flex justify-content-center mt-4'>Testimony</h3>
        <div className='row p-5'>
          <div className='col-6'>
            <h4 className='mb-4'>Trusted by Professionals Worldwide</h4>
            <p>After applying for your dream job you might have heard back from the company's hiring manager.</p>
            <p>Fortunately this means they’ve taken the time to analyse your resume and want to arrange a time to meet with you in order to get to know you.</p>
            <p>If you’ve successfully been invited for an interview, then congratulations. However, are you ready for this crucial step on the path to landing your ideal job?</p>
          </div>
          <div className='col-6'>
            <div className='row'>
              <div className='col-3'>
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className='col-3'>
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className='col-3'>
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className='col-3'>
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
            </div>

            <div className='row my-3'>
              <div className='col-3'>
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className='col-3'>
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className='col-3'>
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className='col-3'>
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
            </div>

            <div className='row'>
              <div className='col-3'>
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className='col-3'>
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className='col-3'>
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className='col-3'>
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Landing;
