import React, { useState } from 'react'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { Divider, Link } from '@mui/material';
import Edit from './Edit'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'
import { addResumeHistoryAPI } from '../services/allAPIs';

const Preview = ({ formData, setFormData }) => {
  console.log(formData);
  const { personalDetails, education, experience, skills, summary } = formData
  const [resumeId, setResumeId] = useState("")
  const [downloadStatus, setDownloadStatus] = useState(false)
  const [updateData, setUpdateData] = useState(false) //to get status of updation from edit

  const downloadPDF = async () => {
    // alert("Downloaded")
    const input = document.getElementById("result") // to get document using id
    const canvas = await html2canvas(input, { scale: 2 }) // convert selected html to canvas
    const imgData = canvas.toDataURL("image/png") // convert canvas into image url
    // create pdf
    const pdf = new jsPDF('p', "mm", 'a4') // p=> portrait | l=>landscape, created object
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save("resume.pdf")
    try {
      const result = await addResumeHistoryAPI(formData)
      console.log(result);
      setResumeId(result.data.id)
      setDownloadStatus(true)

    } catch (err) {
      console.log(err);

    }
  }

  const handleUpdateData = (data) => {
    setUpdateData(data)
  }

  return (
    <div>
      {downloadStatus ? <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "flex-end",
          alignItems: "center",
        }}
      >
        <Button onClick={downloadPDF}>
          <FaFileDownload className='fs-3' />
        </Button>
        <Edit resumeId={resumeId} onUpdate={handleUpdateData} />
        <Link href="./History">
          <Button><FaHistory className='fs-3' /></Button>
        </Link>

      </Stack>
        :
        <Stack
          direction="row"
          spacing={2}
          sx={{
            justifyContent: "flex-end",
            alignItems: "center",
          }}
        >
          <Button onClick={downloadPDF}>
            <FaFileDownload className='fs-3' />
          </Button>
        </Stack>
      }

      {/* paper */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > :not(style)': {
            m: 1,
            width: 700,
            marginTop: 5,
            padding: 5,
            borderRadius: 2
          },
        }}
      >

        <Paper elevation={7} className='text-center' id="result" >
          {updateData ? <Typography variant="h4" align='center' component="h2">
            {updateData.personalDetails.name}
          </Typography>
            :
            <Typography variant="h4" align='center' component="h2">
              {formData.personalDetails.name}
            </Typography>
          }
          {updateData ? <Typography variant="subtitle1" align='center' color='#00e5ff'>
            {updateData.personalDetails.jobTitle}
          </Typography>
            :
            <Typography variant="subtitle1" align='center' color='#00e5ff'>
              {formData.personalDetails.jobTitle}
            </Typography>}
          {updateData ? <Typography variant="body1" align='center'>
            {updateData.personalDetails.email} | {formData.personalDetails.phoneNumber} | {formData.personalDetails.location}
          </Typography>
            :
            <Typography variant="body1" align='center'>
              {formData.personalDetails.email} | {formData.personalDetails.phoneNumber} | {formData.personalDetails.location}
            </Typography>
          }
          {updateData ? <Typography variant="body2" align='center' mb={3}>
            <Link href={updateData.personalDetails.github} target="_blank" className='me-2'>Github</Link>
            <Link href={updateData.personalDetails.linkedIn} target="_blank" className='me-2'>Linkedin</Link>
            <Link href={updateData.personalDetails.portfolio} target="_blank">Portfolio</Link>
          </Typography>
            :
            <Typography variant="body2" align='center' mb={3}>
              <Link href={formData.personalDetails.github} target="_blank" className='me-2'>Github</Link>
              <Link href={formData.personalDetails.linkedIn} target="_blank" className='me-2'>Linkedin</Link>
              <Link href={formData.personalDetails.portfolio} target="_blank">Portfolio</Link>
            </Typography>
          }

          {/* summary */}
          <Divider className='mt-4'>Summary</Divider>
          {updateData ? <Typography mb={3}>
            {updateData.summary}
          </Typography>
            :
            <Typography mb={3}>
              {formData.summary}
            </Typography>
          }

          {/* Education */}
          <Divider>Education</Divider>
          {updateData ? <Typography>{updateData.education.course}</Typography>
            :
            <Typography>{formData.education.course}</Typography>
          }
          {updateData? <Typography>{updateData.education.college} | {formData.education.university} | {formData.education.year}</Typography>
          :
          <Typography>{formData.education.college} | {formData.education.university} | {formData.education.year}</Typography>
          }

          {/* Professional experience */}
          <Divider>Professional Experience</Divider>
          {updateData? <Typography variant='h6' align='center'>{updateData.experience.jobRole}</Typography>
          :
          <Typography variant='h6' align='center'>{formData.experience.jobRole}</Typography>
          }
          {updateData? <Typography>{updateData.experience.company} | {updateData.experience.location} | {updateData.experience.duration}</Typography>
          :
          <Typography>{formData.experience.company} | {formData.experience.location} | {formData.experience.duration}</Typography>
          }

          {/* Skills */}
          <Divider>Skills</Divider>
          {updateData? 
          <Stack direction={"row"} justifyContent={"space-evenly"} sx={{ flexWrap: "wrap" }}>
            {
              updateData.skills.length > 0 ? updateData.skills.map(item => (
                // <Button variant='contained'>{item}</Button>
                <span className='btn btn-success m-2'>{item}</span>
              )) : ""
            }

          </Stack>
          :
          <Stack direction={"row"} justifyContent={"space-evenly"} sx={{ flexWrap: "wrap" }}>
            {
              skills.length > 0 ? skills.map(item => (
                // <Button variant='contained'>{item}</Button>
                <span className='btn btn-success m-2'>{item}</span>
              )) : ""
            }

          </Stack>
          }
        </Paper>
      </Box>
    </div>
  )
}

export default Preview