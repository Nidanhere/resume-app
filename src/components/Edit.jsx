// import { FaRegEdit } from "react-icons/fa";
// import * as React from 'react';
// import Box from '@mui/material/Box';
// import Button from '@mui/material/Button';
// import Typography from '@mui/material/Typography';
// import Modal from '@mui/material/Modal';
// import { TextField } from "@mui/material";
// import { RxCross1 } from "react-icons/rx";

// const style = {
//   position: 'absolute',
//   top: '50%',
//   left: '50%',
//   transform: 'translate(-50%, -50%)',
//   width: 600,
//   overflowY: "auto",
//   maxHeight: "80vh",
//   bgcolor: 'background.paper',
//   border: '2px solid #000',
//   boxShadow: 24,
//   p: 4,
// };

// function Edit() {
//   const [open, setOpen] = React.useState(false);
//   const handleOpen = () => setOpen(true);
//   const handleClose = () => setOpen(false);

//   return (
//     <div>
//       <button onClick={handleOpen} className='btn text-primary fs-4'><FaRegEdit /></button>

//       <Modal
//         open={open}
//         onClose={handleClose}
//         aria-labelledby="modal-modal-title"
//         aria-describedby="modal-modal-description">
//         <Box sx={style}>
//           <Typography id="modal-modal-title" variant="h6" component="h2">
//             Edit Details
//           </Typography>
//           <Typography id="modal-modal-description" sx={{ mt: 2 }}>
//             {/* Personal Details */}

//             <h3>Personal Details</h3>
//             <div className="d-flex row p-3">
//               <TextField id="standard-basic" label="Full Name" variant="standard" />
//               <TextField id="standard-basic" label="Job Title" variant="standard" />
//               <TextField id="standard-basic" label="Location" variant="standard" />

//             </div>

//             {/* Contact details */}

//             <h3>Contact Details</h3>
//             <div className="d-flex row p-3">
//               <TextField id="standard-basic" label="E-mail" variant="standard" />
//               <TextField id="standard-basic" label="Phone Number" variant="standard" />
//               <TextField id="standard-basic" label="Github profile link" variant="standard" />
//               <TextField id="standard-basic" label="Linkedin profile link" variant="standard" />
//               <TextField id="standard-basic" label="Portfolio profile link" variant="standard" />
//             </div>

//             {/* Education details */}
//             <h3>Education Details</h3>
//             <div className="d-flex row p-3">
//               <TextField id="standard-basic" label="Course Name" variant="standard" />
//               <TextField id="standard-basic" label="College Name" variant="standard" />
//               <TextField id="standard-basic" label="University" variant="standard" />
//               <TextField id="standard-basic" label="Year of passout" variant="standard" />

//             </div>

//             {/* Professional details */}

//             <h3>Professional Details</h3>
//             <div className="d-flex row p-3">
//               <TextField id="standard-basic" label="Job or Internship" variant="standard" />
//               <TextField id="standard-basic" label="Company Name" variant="standard" />
//               <TextField id="standard-basic" label="Location" variant="standard" />
//               <TextField id="standard-basic" label="Duration" variant="standard" />

//             </div>

//             {/* Skills */}
//             <h3>Skills</h3>

//             <div spacing={2} className="d-flex flex-wrap align-items-center justify-content-between">
//               <TextField id="standard-basic" label="Add Skill" variant="standard" />

//               <Button className="me-3 mt-4" variant="text" sx={{ maxWidth: '40px' }}>Add</Button>
//             </div>

//             {/* Added skills */}


//             <h3>Added Skills</h3>

//             <div className="d-flex flex-wrap justify-content-between">
//               <span className="btn btn-primary d-flex justify-content-center align-items-center">Skills <button className='btn text-light fs-5'><RxCross1 /></button> </span>
//             </div>

//             <br /><br />
//             {/* Professional Summary */}
            

//             <h3>Professional Summary</h3>

//             <div className='d-flex row p-3'>
//               <TextField id="standard-multiline-static" label="write a short summary of yourself" variant="standard" multiline rows={4} defaultValue={"Eg : I'm a passionate full stack developer with hands on experience in React,Node ...."} />
//             </div>

//           </Typography>
//         </Box>
//       </Modal>

//     </div>

//   )
// }

// export default Edit

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { MdEdit } from "react-icons/md";
import { TextField } from '@mui/material';
import { RxCross2 } from "react-icons/rx";
import { editResumeAPI, getResumeAPI } from '../services/allAPI';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight: "80vh",
  overflowY: "auto",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function Edit({resumeId,setUpdateresume}) {

  console.log(resumeId);
  
  const [open, setOpen] = React.useState(false);
  const [userInput,setUserInput]=React.useState({})
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [userSkill,setUserskill]=React.useState("")

  const fetchResumeDetails=async()=>{
    try{
      const result=await getResumeAPI(resumeId)
      setUserInput(result?.data)
    }
    catch(err){
      console.log(err);
      
    }}
React.useEffect(()=>{
  resumeId && fetchResumeDetails()
},[resumeId])
console.log(userInput);

  const removeSKill=(skill)=>{
    setUserInput({...userInput,skills:userInput.skills.filter(item=>item!=skill)})
  }


 const addSkill=()=>{
    if(userSkill){
      if(userInput.skills.includes(userSkill)){
        alert("skill already exists..add another one")
      }
      else{
        setUserInput({...userInput,skills:[...userInput.skills,userSkill]})
      }
    }
  }
  const handleSubmit=async()=>{
    try{
      const result=await editResumeAPI(userInput?.id,userInput)
      console.log(result);
      handleClose()
      setUpdateresume(result?.data)
      
    }
    catch(err){
      console.log(err);
      
    }
  }
  return (
    <div>
      <button className='btn fs-1' onClick={handleOpen}><MdEdit /></button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2" className='text-center fw-bold fs-2'>
            EDIT DETAILS
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <h3>Personal Details</h3>
            <div className="d-flex row p-3">
              <TextField id="standard-basic" label="Full Name" variant="standard" onChange={e=>setUserInput({...userInput,personalDetails:{...userInput.personalDetails,name:e.target.value}})} value={userInput?.personalDetails?.name} />
                       <TextField id="standard-basic" label="Job Title" variant="standard" onChange={e=>setUserInput({...userInput,personalDetails:{...userInput.personalDetails,jobTitle:e.target.value}})} value={userInput?.personalDetails?.jobTitle} />
                       <TextField id="standard-basic" label="Location" variant="standard" onChange={e=>setUserInput({...userInput,personalDetails:{...userInput.personalDetails,location:e.target.value}})} value={userInput?.personalDetails?.location} />
             
            </div>
            {/* Contact Details */}
            <h3>Contact Details</h3>
            <div className="d-flex row p-3">
              <TextField id="standard-basic" label="E-mail" variant="standard" onChange={e=>setUserInput({...userInput,personalDetails:{...userInput.personalDetails,email:e.target.value}})} value={userInput?.personalDetails?.email} />
                       <TextField id="standard-basic" label="Phone Number" variant="standard" onChange={e=>setUserInput({...userInput,personalDetails:{...userInput.personalDetails,phone:e.target.value}})} value={userInput?.personalDetails?.phone} />
                       <TextField id="standard-basic" label="Github profile link" variant="standard" onChange={e=>setUserInput({...userInput,personalDetails:{...userInput.personalDetails,github:e.target.value}})} value={userInput?.personalDetails?.github} />
                       <TextField id="standard-basic" label="Linkedin profile link" variant="standard" onChange={e=>setUserInput({...userInput,personalDetails:{...userInput.personalDetails,linkedIn:e.target.value}})} value={userInput?.personalDetails?.linkedIn} />
                    
            </div>
            {/* Education Details */}
            <h3>Education Details</h3>
            <div className="d-flex row p-3">
                <TextField id="standard-basic" label="Course Name" variant="standard" onChange={e=>setUserInput({...userInput,education:{...userInput.education,course:e.target.value}})} value={userInput?.education?.course} />
                      <TextField id="standard-basic" label="College Name" variant="standard" onChange={e=>setUserInput({...userInput,education:{...userInput.education,college:e.target.value}})} value={userInput?.education?.college} />
                      <TextField id="standard-basic" label="University" variant="standard" onChange={e=>setUserInput({...userInput,education:{...userInput.education,university:e.target.value}})} value={userInput?.education?.university} />
                      <TextField id="standard-basic" label="Year of passout" variant="standard" onChange={e=>setUserInput({...userInput,education:{...userInput.education,year:e.target.value}})} value={userInput?.education?.year} />
            

            </div>
            {/* Professional Details */}
            <h3>Professional Details</h3>
            <div className="d-flex row p-3">
             <TextField id="standard-basic" label="Job or Internship" variant="standard" onChange={e=>setUserInput({...userInput,experience:{...userInput.experience,job:e.target.value}})} value={userInput?.experience?.job} />
                     <TextField id="standard-basic" label="Company Name" variant="standard" onChange={e=>setUserInput({...userInput,experience:{...userInput.experience,company:e.target.value}})} value={userInput?.experience?.company} />
                     <TextField id="standard-basic" label="Location" variant="standard" onChange={e=>setUserInput({...userInput,experience:{...userInput.experience,location:e.target.value}})} value={userInput?.experience?.location} />
                     <TextField id="standard-basic" label="Duration" variant="standard" onChange={e=>setUserInput({...userInput,experience:{...userInput.experience,duration:e.target.value}})} value={userInput?.experience?.duration} />
           
            </div>
            {/* skills */}
         <h3>Skills</h3>
            <div spacing={2} className='d-flex flex-wrap align-items-center justify-content-between'>
              <TextField id="standard-basic" label=" Add Skills" variant="standard" onChange={e=>setUserskill(e.target.value)} value={userSkill} />

              <Button className='me-3 mt-4' sx={{ backgroundColor: "rgb(53,4,99)", maxWidth: '40px' }} variant="text" onClick={addSkill}>Add</Button>
            </div>
            {/* Added Skills */}

            <h5>Added Skills  : </h5>
            <div className="d-flex flex-wrap justify-content-between">
              {userInput?.skills?.length > 0 && userInput?.skills.map(skill => (
                <span className=' btn btn-primary d-flex justify-content-center align-item-center'>{skill}
                  <button className='btn text-light fs-5' onClick={()=>removeSKill(skill)}>X</button>
                </span>
              ))
              }
            </div>
            <h3>Proffessional Summary</h3>
            <div className='d-flex row p-3'>
              <TextField id="standard-multiline-static" label="write a short Summary of yourself" multiline rows={4}
                defaultValue="eg: I'am passionate full-stack developer with hands -on experience in react,node....... "
                variant="standard"
                onChange={e => setUserInput({ ...userInput, summary: e.target.value })} value={userInput?.summary}
              />
            </div>
            <Button onClick={handleSubmit}>Update</Button>
          </Typography>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit