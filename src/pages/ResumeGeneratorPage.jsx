 import React from 'react';
import { Box, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { FaFileAlt, FaFileDownload } from 'react-icons/fa';

const ResumeGeneratorPage = () => {
  return (
    <div>
      <Box sx={{ paddingBottom: '65px' }}>
        <div className='row my-5 d-flex justify-content-evenly'>
          <div className='col-12'>
            <h3 className='text-center my-5'>Create a job-winning Resume in minutes</h3>
          </div>

          <div className='col-md-4 col-12 border shadow p-5 text-center mb-4'>
            <FaFileAlt className='fs-1 my-3 text-primary' />
            <h4>Add your information</h4>
            <p>Add pre-written examples to each section</p>
            <h5>Step 1</h5>
          </div>

          <div className='col-md-4 col-12 border shadow p-5 text-center mb-4'>
            <FaFileDownload className='fs-1 my-3 text-danger' />
            <h4>Download your Resume</h4>
            <p>Download and start applying</p>
            <h5>Step 2</h5>
          </div>
        </div>

        <div className='d-flex justify-content-center'>
          <Link to={'/form'}>
            <Button sx={{ backgroundColor: 'rgb(53,4,99)' }} variant="contained">
              Let's Start
            </Button>
          </Link>
        </div>
      </Box>
    </div>
  );
};

export default ResumeGeneratorPage;
