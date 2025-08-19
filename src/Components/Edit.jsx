import { RiFileEditFill } from "react-icons/ri";
import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import { getResumeEditHistoryAPI, updateHistoryAPI } from "../services/allAPI";
import Swal from 'sweetalert2'

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 600,
  maxHeight: "80vh",
  overflowY: "auto",
  bgcolor: "background.paper",
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
};

const Edit = ({ resumeId, onUpdate }) => {
  const [resumeDetails, setResumeDetails] = useState({
    personalData: {},
    education: {},
    experience: {},
    skills: [],
    summary: "",
  });

  const [open, setOpen] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const getResume = async () => {
    if (!resumeId) return;
    try {
      const result = await getResumeEditHistoryAPI(resumeId);
      setResumeDetails(result.data || {});
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getResume();
  }, [resumeId]);

  const updateResume = async () => {
    if (!resumeId) return;
    try {
      const result = await updateHistoryAPI(resumeId, resumeDetails);
      console.log(result);
      if (result.status == 200) {
        Swal.fire({
          title: 'Success!',
          text: 'Resume Updated Successfully',
          icon: 'Success',
          confirmButtonText: 'Back'
        })
        handleClose()
        onUpdate(result.data)
      } else {
        Swal.fire({
          title: 'Error',
          text: 'Something went wrong!',
          icon: 'error',
          confirmButtonText: 'Back'
        })
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleAddSkill = () => {
    if (newSkill) {
      setResumeDetails(prevDetails => ({
        ...prevDetails,
        skills: [...(prevDetails.skills || []), newSkill],
      }));
      setNewSkill('');
    }
  };

  return (
    <div>
      <Button onClick={handleOpen}>
        <RiFileEditFill className="fs-3" />
      </Button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-title" variant="h6" component="h2" gutterBottom>
            Edit Details
          </Typography>

          {/* Personal Details */}
          <Typography variant="subtitle1" sx={{ mt: 2 }}>Personal Details</Typography>
          <Stack spacing={2} sx={{ mb: 2 }}>
            <TextField
              label="Full Name"
              variant="standard"
              value={resumeDetails.personalData?.name || ''}
              onChange={e =>
                setResumeDetails({
                  ...resumeDetails,
                  personalData: { ...resumeDetails.personalData, name: e.target.value },
                })
              }
            />
            <TextField
              label="Job Title"
              variant="standard"
              value={resumeDetails.personalData?.jobTitle || ''}
              onChange={e =>
                setResumeDetails({
                  ...resumeDetails,
                  personalData: { ...resumeDetails.personalData, jobTitle: e.target.value },
                })
              }
            />
            <TextField
              label="Location"
              variant="standard"
              value={resumeDetails.personalData?.location || ''}
              onChange={e =>
                setResumeDetails({
                  ...resumeDetails,
                  personalData: { ...resumeDetails.personalData, location: e.target.value },
                })
              }
            />
          </Stack>

          {/* Contact Details */}
          <Typography variant="subtitle1">Contact Details</Typography>
          <Stack spacing={2} sx={{ mb: 2 }}>
            <TextField
              label="Email"
              variant="standard"
              value={resumeDetails.personalData?.email || ''}
              onChange={e =>
                setResumeDetails({
                  ...resumeDetails,
                  personalData: { ...resumeDetails.personalData, email: e.target.value },
                })
              }
            />
            <TextField
              label="Phone Number"
              variant="standard"
              value={resumeDetails.personalData?.phoneNumber || ''}
              onChange={e =>
                setResumeDetails({
                  ...resumeDetails,
                  personalData: { ...resumeDetails.personalData, phoneNumber: e.target.value },
                })
              }
            />
            <TextField
              label="GitHub Profile Link"
              variant="standard"
              value={resumeDetails.personalData?.gitHub || ''}
              onChange={e =>
                setResumeDetails({
                  ...resumeDetails,
                  personalData: { ...resumeDetails.personalData, gitHub: e.target.value },
                })
              }
            />
            <TextField
              label="LinkedIn Profile Link"
              variant="standard"
              value={resumeDetails.personalData?.linkedIn || ''}
              onChange={e =>
                setResumeDetails({
                  ...resumeDetails,
                  personalData: { ...resumeDetails.personalData, linkedIn: e.target.value },
                })
              }
            />
            <TextField
              label="Portfolio Link"
              variant="standard"
              value={resumeDetails.personalData?.portfolio || ''}
              onChange={e =>
                setResumeDetails({
                  ...resumeDetails,
                  personalData: { ...resumeDetails.personalData, portfolio: e.target.value },
                })
              }
            />
          </Stack>

          {/* Education */}
          <Typography variant="subtitle1">Educational Details</Typography>
          <Stack spacing={2} sx={{ mb: 2 }}>
            <TextField
              label="Course Name"
              variant="standard"
              value={resumeDetails.education?.course || ''}
              onChange={e =>
                setResumeDetails({
                  ...resumeDetails,
                  education: { ...resumeDetails.education, course: e.target.value },
                })
              }
            />
            <TextField
              label="College Name"
              variant="standard"
              value={resumeDetails.education?.college || ''}
              onChange={e =>
                setResumeDetails({
                  ...resumeDetails,
                  education: { ...resumeDetails.education, college: e.target.value },
                })
              }
            />
            <TextField
              label="University"
              variant="standard"
              value={resumeDetails.education?.university || ''}
              onChange={e =>
                setResumeDetails({
                  ...resumeDetails,
                  education: { ...resumeDetails.education, university: e.target.value },
                })
              }
            />
            <TextField
              label="Year of Passout"
              variant="standard"
              value={resumeDetails.education?.year || ''}
              onChange={e =>
                setResumeDetails({
                  ...resumeDetails,
                  education: { ...resumeDetails.education, year: e.target.value },
                })
              }
            />
          </Stack>

          {/* Professional */}
          <Typography variant="subtitle1">Professional Details</Typography>
          <Stack spacing={2} sx={{ mb: 2 }}>
            <TextField
              label="Job / Internship"
              variant="standard"
              value={resumeDetails.experience?.jobrole || ''}
              onChange={e =>
                setResumeDetails({
                  ...resumeDetails,
                  experience: { ...resumeDetails.experience, jobrole: e.target.value },
                })
              }
            />
            <TextField
              label="Company Name"
              variant="standard"
              value={resumeDetails.experience?.company || ''}
              onChange={e =>
                setResumeDetails({
                  ...resumeDetails,
                  experience: { ...resumeDetails.experience, company: e.target.value },
                })
              }
            />
            <TextField
              label="Location"
              variant="standard"
              value={resumeDetails.experience?.location || ''}
              onChange={e =>
                setResumeDetails({
                  ...resumeDetails,
                  experience: { ...resumeDetails.experience, location: e.target.value },
                })
              }
            />
            <TextField
              label="Duration"
              variant="standard"
              value={resumeDetails.experience?.duration || ''}
              onChange={e =>
                setResumeDetails({
                  ...resumeDetails,
                  experience: { ...resumeDetails.experience, duration: e.target.value },
                })
              }
            />
          </Stack>

          {/* Skills */}
          <Typography variant="subtitle1">Skills</Typography>
          <Stack spacing={2} sx={{ mb: 2 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <TextField
                label="Add Skill"
                variant="standard"
                value={newSkill}
                onChange={e => setNewSkill(e.target.value)}
              />
              <Button variant="text" onClick={handleAddSkill}>Add</Button>
            </Stack>
            <div>
              <Typography variant="body2" sx={{ mb: 1 }}>Selected:</Typography>
              {resumeDetails.skills?.map((item, index) => (
                <Button key={index} variant="outlined" size="small">{item}</Button>
              ))}
            </div>
          </Stack>

          {/* Summary */}
          <Typography variant="subtitle1">Summary</Typography>
          <TextField
            label="Write a Short Summary of Yourself"
            multiline
            rows={4}
            fullWidth
            variant="standard"
            value={resumeDetails.summary || ''}
            onChange={e =>
              setResumeDetails({
                ...resumeDetails,
                summary: e.target.value,
              })
            }
            sx={{ mb: 2 }}
          />

          {/* Update Button */}
          <Stack direction="row" justifyContent="flex-end">
            <Button onClick={updateResume} variant="contained">Update</Button>
          </Stack>
        </Box>
      </Modal>
    </div>
  );
};

export default Edit;
