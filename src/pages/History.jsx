 import React, { useEffect, useState } from 'react';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import { MdDelete } from "react-icons/md";
import { deleteResumeHistoryAPI, getResumeHistoryAPI } from '../services/allAPI';
import { Row } from 'react-bootstrap';

const History = () => {
  const [history, setHistory] = useState([])

  const getHistory = async () => {
    const result = await getResumeHistoryAPI()
    setHistory(result.data)
  }
  console.log(history);

  useEffect(() => {
    getHistory()
  }, [])

  const deleteHistory = async(id)=>{
    const result = await deleteResumeHistoryAPI(id)
    console.log(result);
  }

  return (
    <div>
      <Typography variant="h4" my={3} align="center">
        Resume Downloaded History
      </Typography>

      <Stack direction={"row"}
      useFlexGap
      sx={
        {
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems:"center"
        }
      }
      >
        {
          history.length > 0 ?
            history?.map((item, index) => (
              <Paper key={index} elevation={7} sx={{ width: 400, p: 5, m: 3 }}>
                <Button onClick={() => deleteHistory(item.id)} sx={{ float: "right" }}>
                  <MdDelete color="red" fontSize={"26px"} />
                </Button>
                <Typography variant="h4" component="h2" align="center">
                  {item.personalData.name}
                </Typography>
                <Typography variant="subtitle1" color="#3949ab" align="center">
                  {item.experience.jobrole}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Typography variant="h4" align="center">
                  {item.education.course}
                </Typography>
                <Typography variant="body2" align="center">
                  {item.education.college} | {item.education.university} | {item.education.year}
                </Typography>
              </Paper>
            )) : "NO History"
        }
      </Stack>
    </div>
  );
};

export default History;
