import React, { useEffect, useState } from 'react'
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { Divider, Link } from '@mui/material';
import Stack from '@mui/material/Stack';
import { FaTrash } from "react-icons/fa";
import Button from '@mui/material/Button';
import { deleteHistoryAPI, gettHistoryAPI } from '../services/allAPIs';

const History = () => {
  const [history, setHistory] = useState([])

  const getHistory = async () => {
    const result = await gettHistoryAPI()
    console.log(result);
    setHistory(result.data)

  }
  console.log(history);

  const deleteHistory = async(id)=>{
    const result = await deleteHistoryAPI(id)
    console.log(result);
    getHistory()
    
  }

  useEffect(() => {
    getHistory()
  })

  return (
    <div>
      <Typography variant='h5' align='center' my={3}>Resume Doenloaded History</Typography>
      {/* paper */}


      <Stack className='d-flex'>
        {history.length > 0 ?
          history.map((item) => (
            <Paper elevation={7} className='text-center' sx={{ width: 400, p: 5, m: 3 }}>
              <Typography align='center'>
                <FaTrash onClick={()=>deleteHistory(item?.id)} />
              </Typography>
              <Typography variant="h4" align='center' component="h2">
                {item?.personalDetails.name}
              </Typography>
              <Typography variant="subtitle1" align='center' color='#00e5ff'>
                {item?.experience.jobRole}
              </Typography>
              <Typography variant="body1" align='center'>
                {item?.personalDetails.email} | {item?.personalDetails.phoneNumber} | {item?.personalDetails.location}
              </Typography>
              
            </Paper>
          ))
  
          :
          (<p>No History...</p>)
        }
      </Stack>

    </div>
  )
}

export default History