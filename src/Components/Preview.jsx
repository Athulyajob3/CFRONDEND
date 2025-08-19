import React, { useState } from 'react'
import { Button, Stack } from '@mui/material'
import { GrDocumentDownload } from "react-icons/gr";
import { FaHistory } from "react-icons/fa";
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import Edit from "./Edit"
import { jsPDF } from 'jspdf'
import html2canvas from 'html2canvas';
import { addResumeHistoryAPI } from '../services/allAPI';

const Preview = ({ formData }) => {
  const {
    personalData = {},
    education = {},
    experience = {},
    skills = [],
    summary = ""
  } = formData || {};

  const [downloadStatus, setDownloadStatus] = useState(false);
  const [resumeId, setResumeId] = useState("");  
  const [updateData, setUpdateData] = useState(false); // to pass update data from child to parent

  const downloadPDF = async () => {
    const input = document.getElementById("result");
    if (!input) return;

    const canvas = await html2canvas(input, { scale: 2 });
    const imgdata = canvas.toDataURL('image/png');

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgdata, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('resume.pdf');

    try {
      const result = await addResumeHistoryAPI(formData);
      setResumeId(result.data.id);
      setDownloadStatus(true);
    } catch (err) {
      console.log(err);
    }
  };

  const handleUpdateData = (data) => {
    setUpdateData(data);
  }

  return (
    <div>
      <Stack direction="row" spacing={2} sx={{ justifyContent: "flex-end", alignItems: "center" }}>
        {downloadStatus ? (
          <Stack direction={"row"} spacing={2}>
            <Button onClick={downloadPDF}><GrDocumentDownload className='fs-3' /></Button>
            <Edit resumeId={resumeId} onUpdate={handleUpdateData}/> 
            <Link href={'./history'}><Button><FaHistory className='fs-3' /></Button></Link>
          </Stack>
        ) : (
          <Button onClick={downloadPDF}><GrDocumentDownload className='fs-3' /></Button>
        )}
      </Stack>

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > :not(style)': {
            m: 1,
            width: 700,
            height: 700,
            p: 5,
            mt: 5,
            borderRadius: 2,
          },
        }}
      >
        <Paper elevation={7} id="result">
          {/* Personal Data */}
          {updateData ? (
            <Typography variant="h3" component="h2" align="center">
              {formData.personalData.name}
            </Typography>
          ) : (
            <Typography variant="h3" component="h2" align="center">
              {personalData.name || "Full name"}
            </Typography>
          )}

          {updateData ? (
            <Typography variant="subtitle1" color="#3949ab" align="center">
              {formData.personalData.jobTitle}
            </Typography>
          ) : (
            <Typography variant="subtitle1" color="#3949ab" align="center">
              {personalData.jobTitle || "Full stack engineer"}
            </Typography>
          )}

          {updateData ? (
            <Typography variant="body2" align="center" mb={3}>
              {formData.personalData.email} | {formData.personalData.phoneNumber} | {formData.personalData.location}
            </Typography>
          ) : (
            <Typography variant="body2" align="center" mb={3}>
              {personalData.email || "user@gmail.com"} | {personalData.phoneNumber || "78900554444"} | {personalData.location || "Kochi"}
            </Typography>
          )}

          {updateData ? (
            <Typography variant="body2" align="center" mb={3}>
              <Link>{formData.personalData.gitHub}</Link> | <Link>{formData.personalData.portfolio}</Link> | <Link>{formData.personalData.linkedIn}</Link>
            </Typography>
          ) : (
            <Typography variant="body2" align="center" mb={3}>
              <Link>{personalData.gitHub || "GitHub"}</Link> | <Link>{personalData.portfolio || "Portfolio"}</Link> | <Link>{personalData.linkedIn || "LinkedIn"}</Link>
            </Typography>
          )}

          {/* Summary */}
          <Divider>Summary</Divider>
          <Typography>
            {updateData ? formData.summary : summary || "Your summary will appear here..."}
          </Typography>

          {/* Education */}
          <Divider>Education</Divider>
          <Typography variant="h6" align="center">
            {updateData ? formData.education.course : education.course || "Course"}
          </Typography>
          <Typography variant="body2" align="center">
            {updateData
              ? `${formData.education.college} | ${formData.education.university} | ${formData.education.year}`
              : `${education.college || "College"} | ${education.university || "University"} | ${education.year || "Year"}`
            }
          </Typography>

          {/* Professional Experience */}
          <Divider>Professional Experience</Divider>
          <Typography variant="h6" align="center">
            {updateData ? formData.experience.jobrole : experience.jobrole || "Job Role"}
          </Typography>
          <Typography variant="body2" align="center" mb={4}>
            {updateData
              ? `${formData.experience.company} | ${formData.experience.location} | ${formData.experience.duration}`
              : `${experience.company || "Company"} | ${experience.location || "Location"} | ${experience.duration || "Duration"}`
            }
          </Typography>

          {/* Skills */}
          <Divider>Skills</Divider>
          <Stack direction={'row'} justifyContent={'space-evenly'} sx={{ flexWrap: "wrap" }} spacing={{ xs: 1, sm: 2 }}>
            {(updateData ? formData.skills : skills).map((item, i) => (
              <div key={i} className='m-3'>
                <Button variant="contained">{item}</Button>
              </div>
            ))}
          </Stack>
        </Paper>
      </Box>
    </div>
  );
};

export default Preview;

