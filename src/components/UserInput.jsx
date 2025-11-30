import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { HiMiniXMark } from "react-icons/hi2";
import { useNavigate } from 'react-router-dom';
import {addResumeAPI} from "../services/allAPI";

const steps = ['Basic Informations', 'Contact Details', 'Educational Detailes','Work Experience','Skills & Certifications','Review & Submit'];

function UserInput({resumeDetailes,setResumeDetails}) {
  const skillSuggestionArray =['NODE JS','MONGODB','EXPRESS JS','REACT','ANGULAR','LEADERSHIP','COMMUNICATION','COACHING','POWER BI','MS EXCEL']
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());
 
  // reference to skill input tag
  const skillRef = React.useRef()
  // to navigate
  const navigate = useNavigate()

  console.log(resumeDetailes);
  

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };
  // add skill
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


  
const renderSteps = (stepCount)=>{
switch(stepCount){
    case 0: return(
        <div>
            <h3>Personal Details</h3>
            <div className="row p-3">
<TextField value={resumeDetailes.username} onChange={e=>setResumeDetails({...resumeDetailes,username:e.target.value})} id="standard-basic-name" label="Full-name" variant="standard" />
<TextField value={resumeDetailes.jobTitle} onChange={e=>setResumeDetails({...resumeDetailes,jobTitle:e.target.value})} id="standard-basic-job" label="Job Title" variant="standard" />
<TextField value={resumeDetailes.location} onChange={e=>setResumeDetails({...resumeDetailes,location:e.target.value})} id="standard-basic-location" label="Location" variant="standard" />
            </div>
        </div>
    )
    case 1: return(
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
    )
    case 2: return(
        <div>
            <h3>Education Details</h3>
             <div className="row p-3">
<TextField value={resumeDetailes.course} onChange={e=>setResumeDetails({...resumeDetailes,course:e.target.value})} id="standard-basic-course" label="Course Name" variant="standard" />
<TextField value={resumeDetailes.college} onChange={e=>setResumeDetails({...resumeDetailes,college:e.target.value})} id="standard-basic-college" label="College Name" variant="standard" />
<TextField value={resumeDetailes.university} onChange={e=>setResumeDetails({...resumeDetailes,university:e.target.value})} id="standard-basic-university" label="University" variant="standard" />
<TextField value={resumeDetailes.passoutYear} onChange={e=>setResumeDetails({...resumeDetailes,passoutYear:e.target.value})} id="standard-basic-year" label="Year Of Passout" variant="standard" />
            </div>
        </div>
    )
    case 3: return(
        <div>
            <h3>Proffessional Details</h3>
            <div className="row p-3">
<TextField value={resumeDetailes.jobType} onChange={e=>setResumeDetails({...resumeDetailes,jobType:e.target.value})} id="standard-basic-job" label="Job or Internship" variant="standard" />
<TextField value={resumeDetailes.company} onChange={e=>setResumeDetails({...resumeDetailes,company:e.target.value})} id="standard-basic-companyname" label="Company Name" variant="standard" />
<TextField value={resumeDetailes.cLocation} onChange={e=>setResumeDetails({...resumeDetailes,cLocation:e.target.value})} id="standard-basic-companyloc" label="Company Location" variant="standard" />
<TextField value={resumeDetailes.duration} onChange={e=>setResumeDetails({...resumeDetailes,duration:e.target.value})} id="standard-basic-duration" label="Duration" variant="standard" />
            </div>
        </div>
    )
    case 4: return(
        <div>
            <h3>Skills</h3>
            <div className="d-flex align-items-center justify-content-between p-3">
<input ref={skillRef} className='w-100' type="text" placeholder='Add Skills' />
<Button onClick={()=>addSkill(skillRef.current.value)} variant='text'>ADD</Button>
            </div>
            <h5>Suggestions</h5>
            <div className="d-flex flex-wrap justify-content-between my-3">
              {
                skillSuggestionArray.map((item,index)=>(
                  <Button onClick={()=>addSkill(item)} key={index}variant='outlined' className='m-2'>{item}</Button>
                ))
              }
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
    )
    case 5: return(
        <div>
            <h3>Summary</h3>
            <div className="p-3 row">
             <TextField onChange={e=>setResumeDetails({...resumeDetailes,summary:e.target.value})} id="standard-basic-summary" label="Write a short summary of yourself" variant="standard" multiline rows={7} defaultValue={'Hardworking and passionate individual with a strong commitment to excellence and continuous learning. Known for good behavior, dedication, and the ability to handle challenges with determination. A quick learner who combines sincerity and responsibility to achieve personal and team goals. Always eager to grow, contribute positively, and deliver quality results in every task.'} /> 
            </div>
        </div>
    )
    default: return null
}
}
const handleAddResume = async ()=>{
  const{username,jobTitle,location} = resumeDetailes
  if(!username && !jobTitle && !location){
    alert("please fill the form completely...")
  }else{
    // api
    console.log("api call");
    try{
      const result = await addResumeAPI(resumeDetailes)
      console.log(result);
      if(result.status==201){
        alert("Resume Added Successfully!!!")
        const {id} = result.data
 // success redirect view page
 navigate(`/resume/${id}/view`)
      }
    }catch(error){
      console.log(error);
       navigate(``)
    }
  }
}
  return (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};
          if (isStepOptional(index)) {
            labelProps.optional = (
              <Typography variant="caption">Optional</Typography>
            );
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
{/* render contents according to step */} 
<Box>
    {renderSteps(activeStep)}
</Box>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}
             {activeStep === steps.length - 1 ? <Button onClick={handleAddResume}>
             Finish
            </Button> : <Button onClick={handleNext}>
             Next
            </Button>}
          </Box>
        </React.Fragment>
      )}
    </Box>
  );
}

export default UserInput