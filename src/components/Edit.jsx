import React, { useState, useRef } from 'react'
import { RiFileEditFill } from "react-icons/ri";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import { HiMiniXMark } from "react-icons/hi2";
import { updateResumeAPI } from '../services/allAPI';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 800,
  maxHeight:'80vh',
  overflowY:'auto',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function Edit({resumeDetailes,setResumeDetails}) {
    const [open,setOpen] = useState(false)
     const skillRef = useRef()
     const handleOpen = () => setOpen(true);
     const handleClose = () => setOpen(false);

 const addSkill =(skill)=>{
    if(resumeDetailes.userSkills.includes(skill)){
      alert("add another,the given skill is already added")
    }else{
      setResumeDetails({...resumeDetailes,userSkills:[...resumeDetailes.userSkills,skill]})
      // to clear add skill text box
      skillRef.current.value=""
    }
  }
  // remove skill
  const removeSkill = (skill)=>{
setResumeDetails({...resumeDetailes,userSkills:resumeDetailes.userSkills.filter(item=>item!=skill)})
  }

  // update whole resume
  const handleResumeUpdate = async ()=>{
    const {id,username,jobTitle,location} = resumeDetailes
    if(!username && !jobTitle && location){
      alert("Please fill the form completely...")
    }else{
      // api
      console.log("api call");
      try{
        const result = await updateResumeAPI(id,resumeDetailes)
        console.log(result);
        if(result.status==200){
          alert("Resume updated successfully")
          handleClose()
        }
      }catch(err){
        console.log(err);
      }
    }
  }

  return (
    <div>
        <button onClick={handleOpen} className="btn fs-3 text-warning"><RiFileEditFill/></button>
         <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Resume Details
          </Typography>
          <Box id="modal-modal-description" sx={{ mt: 2 }}>
           {/* personal data */}
            <div>
                       <h3>Personal Details</h3>
                       <div className="row p-3">
           <TextField value={resumeDetailes.username} onChange={e=>setResumeDetails({...resumeDetailes,username:e.target.value})} id="standard-basic-name" label="Full-name" variant="standard" />
           <TextField value={resumeDetailes.jobTitle} onChange={e=>setResumeDetails({...resumeDetailes,jobTitle:e.target.value})} id="standard-basic-job" label="Job Title" variant="standard" />
           <TextField value={resumeDetailes.location} onChange={e=>setResumeDetails({...resumeDetailes,location:e.target.value})} id="standard-basic-location" label="Location" variant="standard" />
                       </div>
                   </div>
           {/* contact data */}
            <div>
                       <h3>Contact Details</h3>
                       <div className="row p-3">
           <TextField value={resumeDetailes.email} onChange={e=>setResumeDetails({...resumeDetailes,email:e.target.value})} id="standard-basic-email" label="Email" variant="standard" />
           <TextField value={resumeDetailes.mobile} onChange={e=>setResumeDetails({...resumeDetailes,mobile:e.target.value})} id="standard-basic-phn" label="Phone Number" variant="standard" />
           <TextField value={resumeDetailes.github} onChange={e=>setResumeDetails({...resumeDetailes,github:e.target.value})} id="standard-basic-git" label="Github Profile Link" variant="standard" />
           <TextField value={resumeDetailes.linkedin} onChange={e=>setResumeDetails({...resumeDetailes,linkedin:e.target.value})} id="standard-basic-linkedin" label="Linkedin Profile Link" variant="standard" />
           <TextField value={resumeDetailes.portfolio} onChange={e=>setResumeDetails({...resumeDetailes,portfolio:e.target.value})} id="standard-basic-portfolio" label="Portfolio Link" variant="standard" />
                       </div>
                   </div>
           {/* education data */}
           <div>
                       <h3>Education Details</h3>
                        <div className="row p-3">
           <TextField value={resumeDetailes.course} onChange={e=>setResumeDetails({...resumeDetailes,course:e.target.value})} id="standard-basic-course" label="Course Name" variant="standard" />
           <TextField value={resumeDetailes.college} onChange={e=>setResumeDetails({...resumeDetailes,college:e.target.value})} id="standard-basic-college" label="College Name" variant="standard" />
           <TextField value={resumeDetailes.university} onChange={e=>setResumeDetails({...resumeDetailes,university:e.target.value})} id="standard-basic-university" label="University" variant="standard" />
           <TextField value={resumeDetailes.passoutYear} onChange={e=>setResumeDetails({...resumeDetailes,passoutYear:e.target.value})} id="standard-basic-year" label="Year Of Passout" variant="standard" />
                       </div>
                   </div>
           {/* work experience */}
           <div>
                       <h3>Proffessional Details</h3>
                       <div className="row p-3">
           <TextField value={resumeDetailes.jobType} onChange={e=>setResumeDetails({...resumeDetailes,jobType:e.target.value})} id="standard-basic-job" label="Job or Internship" variant="standard" />
           <TextField value={resumeDetailes.company} onChange={e=>setResumeDetails({...resumeDetailes,company:e.target.value})} id="standard-basic-companyname" label="Company Name" variant="standard" />
           <TextField value={resumeDetailes.cLocation} onChange={e=>setResumeDetails({...resumeDetailes,cLocation:e.target.value})} id="standard-basic-companyloc" label="Company Location" variant="standard" />
           <TextField value={resumeDetailes.duration} onChange={e=>setResumeDetails({...resumeDetailes,duration:e.target.value})} id="standard-basic-duration" label="Duration" variant="standard" />
                       </div>
                   </div>
           {/* skills */}
          <div>
            <h3>Skills</h3>
            <div className="d-flex align-items-center justify-content-between p-3">
<input ref={skillRef} className='w-100' type="text" placeholder='Add Skills' />
<Button onClick={()=>addSkill(skillRef.current.value)} variant='text'>ADD</Button>
            </div>
<h5>Added Skills:</h5>
<div className="d-flex flex-wrap justify-content-between my-3">
{
  resumeDetailes.userSkills?.length>0?
  resumeDetailes.userSkills?.map((skill,index)=>(<Button key={index} variant='contained'className='m-1'>{skill} <HiMiniXMark onClick={()=>removeSkill(skill)}className='ms-2' /></Button>))
  :
  <p className='fw-bolder'>No skills added yet</p>
}
</div>
</div>
           {/* summary */}
            <div>
                      <h3>Summary</h3>
                       <div className="p-3 row">
                        <TextField onChange={e=>setResumeDetails({...resumeDetailes,summary:e.target.value})} id="standard-basic-summary" label="Write a short summary of yourself" variant="standard" multiline rows={7} defaultValue={'Hardworking and passionate individual with a strong commitment to excellence and continuous learning. Known for good behavior, dedication, and the ability to handle challenges with determination. A quick learner who combines sincerity and responsibility to achieve personal and team goals. Always eager to grow, contribute positively, and deliver quality results in every task.'} /> 
                       </div>
                   </div>
                   {/* button for update */}
                   <div className="my-3">
                    <button onClick={handleResumeUpdate} className="btn btn-warning text-light">Update</button>
                   </div>
          </Box>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit