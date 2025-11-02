import React, { useEffect, useState } from 'react'
import Button from '@mui/material/Button';
import { RiFileEditFill } from "react-icons/ri";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { TextField } from '@mui/material';
import Stack from '@mui/material/Stack';
import { getAResumeAPI, updateResumeAPI } from '../services/allAPIs';
import Swal from 'sweetalert2';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  maxHeight: '80vh',
  overflowY: "auto",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const Edit = ({ resumeId,onUpdate }) => {
  console.log(resumeId);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [resumeDetails, setResumeDetails] = useState({
    personalDetails: {
      name: "",
      jobTitle: "",
      location: "",
      email: "",
      phoneNumber: "",
      github: "",
      linkedIn: "",
      portfolio: ""
    },
    education: {
      course: "",
      college: "",
      university: "",
      year: ""
    },
    experience: {
      jobRole: "",
      company: "",
      location: "",
      duration: ""
    },
    skills: [],
    summary: ""
  })

  //to hold the input skill
      const [inputSkill, setInputSkill] = useState("")

  const getAResume = async () => {
    const result = await getAResumeAPI(resumeId)
    console.log(`inside edit${result}`);
    setResumeDetails(result.data)

  }
  console.log(resumeDetails);

  const updateResume = async () => {
    const result = await updateResumeAPI(resumeId, resumeDetails)
    console.log(result);
    if(result.status == 200){
      Swal.fire({
                      title: 'Success',
                      text: 'Resume updated successfully',
                      icon: 'success',
                      confirmButtonText: 'back'
                  });
                  handleClose()
                  onUpdate(result.data)
    }else{
      Swal.fire({
                      title: 'Error',
                      text: 'Error',
                      icon: 'Error',
                      confirmButtonText: 'back'
                  });
                  handleClose()
    }

  }

  const addSkill = (skill) => {
        console.log(skill);
        if (resumeDetails.skills.includes(skill)) {
            alert("Skill already exists...")
        } else {
            // add new skill
            setResumeDetails(data => ({ ...data, skills: [...data.skills, skill] }))
        }
    }

    const handleRemoveSkill = (data) => {
        setResumeDetails({ ...resumeDetails, skills: resumeDetails.skills.filter(item => item !== data) })
    }


  useEffect(() => {
    getAResume()
  }, [resumeId])

  return (
    <div>
      <Button onClick={handleOpen}><RiFileEditFill className='fs-3' /></Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Details
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h1>Personal Details</h1>
              <div className='d-flex row p-3'>
                <TextField
                  value={resumeDetails?.personalDetails?.name} onChange={e => setResumeDetails({ ...resumeDetails, personalDetails: { ...resumeDetails.personalDetails, name: e.target.value } })} id="standard-name" label="Name" variant="standard"
                />
                <TextField
                 value={resumeDetails?.personalDetails?.jobTitle} onChange={e => setResumeDetails({ ...resumeDetails, personalDetails: { ...resumeDetails.personalDetails, jobTitle: e.target.value } })} id="standard-jobtitle" label="Job Title" variant="standard" 
                 />
                <TextField
                 value={resumeDetails?.personalDetails?.location} onChange={e => setResumeDetails({ ...resumeDetails, personalDetails: { ...resumeDetails.personalDetails, location: e.target.value } })} id="standard-location" label="Location" variant="standard" 
                 />
              </div>
            </div>
          </Typography>

          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h1>Contact Details</h1>
              <div className='d-flex row p-3'>
                <TextField
                 value={resumeDetails?.personalDetails?.email} onChange={e => setResumeDetails({ ...resumeDetails, personalDetails: { ...resumeDetails.personalDetails, email: e.target.value } })} id="standard-email" label="Email" variant="standard" 
                  />
                <TextField
                 value={resumeDetails?.personalDetails?.phoneNumber} onChange={e => setResumeDetails({ ...resumeDetails, personalDetails: { ...resumeDetails.personalDetails, phoneNumber: e.target.value } })}id="standard-phone" label="Phone Number" variant="standard" 
                  />
                <TextField
                 value={resumeDetails?.personalDetails?.github} onChange={e => setResumeDetails({ ...resumeDetails, personalDetails: { ...resumeDetails.personalDetails, github: e.target.value } })} id="standard-git" label="Github Profile Link" variant="standard" 
                  />
                <TextField
                 value={resumeDetails?.personalDetails?.linkedIn} onChange={e => setResumeDetails({ ...resumeDetails, personalDetails: { ...resumeDetails.personalDetails, linkedIn: e.target.value } })}id="standard-linkedin" label="Linkedin Profile Link" variant="standard"
                 />
                <TextField
                 value={resumeDetails?.personalDetails?.portfolio} onChange={e => setResumeDetails({ ...resumeDetails, personalDetails: { ...resumeDetails.personalDetails, portfolio: e.target.value } })}id="standard-portfolio" label="Portfolio Link" variant="standard" 
                  />
              </div>
            </div>
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h1>Educational Details</h1>
              <div className='d-flex row m-1'>
                <TextField value={resumeDetails?.education?.course} onChange={e => setResumeDetails({ ...resumeDetails, education: { ...resumeDetails.education, course: e.target.value } })} id="standard-course" label="Course Name" variant="standard" />
                <TextField value={resumeDetails?.education?.college} onChange={e => setResumeDetails({ ...resumeDetails, education: { ...resumeDetails.education, college: e.target.value } })} id="standard-college" label="College Name" variant="standard" />
                <TextField value={resumeDetails?.education?.university} onChange={e => setResumeDetails({ ...resumeDetails, education: { ...resumeDetails.education, university: e.target.value } })}id="standard-university" label="University" variant="standard" />
                <TextField value={resumeDetails?.education?.year} onChange={e => setResumeDetails({ ...resumeDetails, education: { ...resumeDetails.education, year: e.target.value } })} id="standard-year" label="Year Of Passout" variant="standard" />
              </div>
            </div>
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h1>Professional Details</h1>
              <div className='d-flex row m-1'>
                <TextField value={resumeDetails?.experience?.jobRole} onChange={e => setResumeDetails({ ...resumeDetails, experience: { ...resumeDetails.experience, jobRole: e.target.value } })} id="standard-job" label="Job or Internship" variant="standard" />
                <TextField value={resumeDetails?.experience?.company} onChange={e => setResumeDetails({ ...resumeDetails, experience: { ...resumeDetails.experience, company: e.target.value } })} id="standard-company" label="Company Name" variant="standard" />
                <TextField value={resumeDetails?.experience?.location} onChange={e => setResumeDetails({ ...resumeDetails, experience: { ...resumeDetails.experience, location: e.target.value } })}id="standard-joblocation" label="Location" variant="standard" />
                <TextField value={resumeDetails?.experience?.duration} onChange={e => setResumeDetails({ ...resumeDetails, experience: { ...resumeDetails.experience, duration: e.target.value } })} id="standard-duration" label="Duration" variant="standard" />
              </div>
            </div>
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h3>Skills</h3>
              <Box sx={{ width: '100%' }}>
                <Stack spacing={2}>
                  <TextField onChange={e => setInputSkill(e.target.value)}  id="standard-skill" label="Add Skill" variant="standard" />
                  <Button onClick={() => addSkill(inputSkill)} sx={{ maxWidth: '40px' }} variant="text">Add</Button>
                </Stack>
                <div>
                  <h5>Selected:</h5>
                  {/* <Button variant='outlined' size='small'>React</Button> */}
                  {
                    resumeDetails?.skills?.length > 0 ? resumeDetails?.skills?.map((item, index) => (
                      <span key={index} className='btn btn-success me-2'>{item} <button className='btn' onClick={() => handleRemoveSkill(item)}>X</button></span>
                    )) : ""
                  }
                </div>
              </Box>
            </div>
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h3>Professional Summary</h3>
              <div className='d-flex row p-3'>
                <TextField 
                onChange={e => setResumeDetails({ ...resumeDetails, summary: e.target.value } )}
                  value={resumeDetails?.summary}
                  id="standard-multiline-static"
                  label="Write a short summary of yourself"
                  multiline
                  rows={4}
                  defaultValue="Eg: I am a passionate Professional Full Stack Developer..."
                  variant="standard"
                />
              </div>
            </div>
          </Typography>
          <Button onClick={updateResume}>Update</Button>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit