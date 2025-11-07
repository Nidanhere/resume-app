// import React, { useState } from 'react'
// import Stack from '@mui/material/Stack';
// import Button from '@mui/material/Button';
// import Paper from '@mui/material/Paper';
// import Divider from '@mui/material/Divider';
// import { Typography } from '@mui/material';
// import { Link } from 'react-router-dom';
// import Box from '@mui/material/Box';
// import { HiOutlineDocumentDownload } from "react-icons/hi";
// import { FaHistory } from "react-icons/fa";
// import Edit from '../components/Edit'
// import { IoMdArrowBack } from "react-icons/io";
// import html2canvas from 'html2canvas';
// import { jsPDF } from 'jspdf';
// import { addDownloadHistoryAPI } from '../services/allAPI';


// function Preview({userInput,finish}) {
//   console.log(userInput);
//   const[downloadStatus,setDownloadStatus]=useState(false)

//   const downloadCV=async()=>{
//     // get element to create screenshot
//     const input = document.getElementById('result')
//     const canvas = await html2canvas(input,{scale:2})
//     const imgUrl = canvas.toDataURL('image/jpeg')

//     // jsPdf
//     const pdf = new jsPDF()
//     const pdfWidth = pdf.internal.pageSize.getWidth()
//     const pdfHeight = pdf.internal.pageSize.getHeight()
//     pdf.addImage(imgUrl,'JPEG',0,0,pdfWidth,pdfHeight)
//     pdf.save('resume.pdf')

//     // getTimeDate
//     const localTimeDate = new Date()
//     const timeStamp = `${localTimeDate.toLocaleDateString()},${localTimeDate.toLocaleTimeString()}`

//     // add history
//     try{
//       const result = await addDownloadHistoryAPI({...userInput,timeStamp,imgUrl})
//       console.log(result);
//       setDownloadStatus(true)
//     }catch(err){
//       console.log(err);
      
//     }
//   }
  
//   return (
//     <div style={{marginTop:"100px"}}>


//       { userInput.personalDetails.name!=""&&


//       <div>
//         {finish&&<div className="d-flex flex-wrap justify-content-end">
//         {/* download */}
//         <button className='btn text-primary fs-4' onClick={downloadCV}><HiOutlineDocumentDownload /></button>
//         {/* edit */}
//         <div>
//           <Edit/>
//         </div>
        
//         {/* history */}
//         {downloadStatus&&<>
//         <Link to={'/history'} className='btn text-primary fs-4'><FaHistory /></Link>
//         </>}
         
//         {/* back */}
//         <Link to={'/resume-generator'} className='btn text-primary fs-4'>BACK</Link>
//       </div>}


//         <Box>
//         <Paper elevation={5} id="result" />
         
//          <Typography variant="h4" align="center" component="h2">
//           <h2>Name : {userInput.personalDetails.name}</h2>
//          </Typography>
//          <Typography variant="subtitle1" align="center" color="#00b0ff">
//           <h2>job title : {userInput.personalDetails.jobTitle}</h2>
//          </Typography>
//          <Typography variant="body2" align="center">
//           {userInput.personalDetails.email} | {userInput.personalDetails.location}    | {userInput.personalDetails.phone}
//          </Typography>
//          <Typography variant="body2" align="center"mb={4} mt={3} >
//           <Link target='_blank' href={userInput.personalDetails.github}>Github </Link> 
//           <Link target='_blank' href={userInput.personalDetails.linkedin}>Linkedin </Link>
//           <Link target='_blank' href={userInput.personalDetails.portfolio}>Portfolio</Link>
//          </Typography>
//          <Divider>Summary</Divider>
//          <Typography mb={3} mt={3} >
//           <p className='text-start' align='center'>
//             {userInput.summary}
//           </p>
//          </Typography>
//          <Divider>Education</Divider>
         
//          <Typography  align='center' mt={3}>
//           <h5>{userInput.education.course}</h5>
//          <p><span>{userInput.education.college}</span> | <span>{userInput.education.university}</span> | <span>{userInput.education.year }</span></p>
//          </Typography>
//          <Typography variant='body2' align='center' mb={4}></Typography>
//          <Divider>Professional experience</Divider>
//          <Typography  align='center' mt={3}>
//           <h5> {userInput.experience.job}</h5>
//           <p><span>{userInput.experience.company}</span> | <span>{userInput.experience.location}</span> | <span>{userInput.experience.duration}</span></p>
//          </Typography>
         
//          <Divider>Skills</Divider>
//          <Stack spacing={2} direction="row" sx={{flexWrap:'wrap',gap:'10px',padding:'10px',display:'flex', justifyContent:'center',marginTop:'15px'}}>
      
//            {
//             userInput.skills.map(skill => (
//               <Button variant="contained">{skill}</Button>
//             ))
              
//             }         
//          </Stack>
//         <Paper/>
//       </Box>
//       </div>
//       }
//     </div>
//   )
// }

// export default Preview

import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Divider, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
// *buttons
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { MdDownload } from "react-icons/md";
import { LuHistory } from "react-icons/lu";
import Edit from '../components/Edit';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { addHistoryAPI } from '../services/allAPI';


function Preview({ userInput,finish,resumeId,setUserInput}) {
  console.log(resumeId);
  const [downloadStatus,setdownloadStatus]=useState(false)
  const downloadCV=async()=>{
    const input=document.getElementById('result')
    const canvas=await html2canvas(input,{scale:2})
    const imgUrl=canvas.toDataURL('image/png')


    // jspdf
    const pdf=new jsPDF()
    const pdfw=pdf.internal.pageSize.getWidth()
    const pdfh=pdf.internal.pageSize.getHeight()
    pdf.addImage(imgUrl,'PNG',0,0,pdfw,pdfh)
    pdf.save("resume.pdf")

    // get time date
    const localTime=new Date()
    const timestamp=`${localTime.toLocaleDateString()},${localTime.toLocaleTimeString()}`

     try{
      const result=await addHistoryAPI({...userInput,timestamp,imgUrl})
      console.log(result);
      setdownloadStatus(true)
    }
    catch(err){
      console.log(err);
      
    }
    }
    console.log(userInput);
    


  return (
    <div style={{ marginTop: '100px' }}>
      
      {userInput?.personalDetails.name != "" &&
      <div>
       {finish&&
            <div className="d-flex flex-wrap justify-content-center align-item-center">

        {/* download */}
        <button className='btn text-primary fs-1' onClick={downloadCV}> <MdDownload />
        </button>
        {/* edit */}

        <div>
          <Edit resumeId={resumeId} setUpdateresume={setUserInput}/>
        </div>



        {/* history */}
      {downloadStatus &&
        <>
         <Link to={'/history'} className="btn text-primary fs-2"><LuHistory /></Link>
        </>
       }

        {/* back */}

        <Link to={'/resume-generator'} className="text-primary">BACK</Link>

      </div>
       }
        <Box>
          <Paper elevation={7} id="result">
            <Typography variant='h4' align='center' component="h2">
              <h2>Name:{userInput.personalDetails.name}</h2>
            </Typography>
            <Typography variant='subtitle1' align='center' color='#00b0ff'>
              <p>Job title:{userInput.personalDetails.jobTitle}</p>
            </Typography>
            <Typography variant='body2' align='center'>
              {userInput.personalDetails.email} | {userInput.personalDetails.location} |{userInput.personalDetails.phone}

            </Typography>
            <Typography variant='body2' align='center' mb={4}>
              <Link href={userInput.personalDetails.github} target="_blank">GitHub  </Link>
              <Link href={userInput.personalDetails.linkedIn} target="_blank">  Linkedin  </Link>
              <Link href={userInput.personalDetails.portfolio} target="_blank">  Portfolio</Link>
            </Typography>


            <Divider>summary</Divider>
            <Typography mb={3} style={{maxWidth:"100%"}}>
                          <p className='text-start' style={{overflowWrap:"break-word",wordWrap:"break-word",whiteSpace:"normal",padding:"10px"}}>
              {userInput.summary}
  </p>
            </Typography>

            <Divider >Education</Divider>
           <Typography variant='h6' align='center'>
             <h5>{userInput.education.course}</h5>
            <p><span>{userInput.education.college}</span> | <span>{userInput.education.university}</span> |<span>{userInput.education.year}</span></p>
            
           </Typography>
            <Typography variant='body2' align='center' mb={4}>

            </Typography>
            <Divider >Proffessional Experience</Divider>
            <Typography variant='h6' align='center'>
              <h5>{userInput.education.collage}</h5>
            <p><span>{userInput.experience.company}</span> | <span>{userInput.experience.location}</span> |<span>{userInput.experience.duration}</span></p>
            </Typography>
           

            
            <Divider>Skills</Divider>
            <Stack spacing={2} direction="row" sx={{ flexWrap: "wrap", gap: "10px", padding: "10px" }}>
{
userInput.skills.map(skill=>(<button variant="contained">{skill}</button> ))
}
            </Stack>

          </Paper>
        </Box>
      </div>}

    </div>
  )
}

export default Preview