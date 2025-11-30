import React from 'react'
import UserInput from '../components/UserInput'
import Preview from '../components/Preview'

function UserForm() {
   // create state for storing resume detailes
    const [resumeDetailes,setResumeDetails]= React.useState({
      username:"",
      jobTitle:"",
      location:"",
      email:"",
      mobile:"",
      github:"",
      linkedin:"",
      portfolio:"",
      course:"",
      college:"",
      university:"",
      passoutYear:"",
      jobType:"",
      company:"",
      cLocation:"",
      duration:"",
      userSkills:[],
      summary:""
    })
  return (
    <div className='container'>
<div className="row p-5">
  <div className="col-lg-6">
<UserInput resumeDetailes={resumeDetailes} setResumeDetails={setResumeDetails}/>
  </div>
  <div className="col-lg-6">{
    resumeDetailes.username &&
   <Preview resumeDetailes={resumeDetailes}/> 
   }

  </div>
</div>
    </div>
  )
}

export default UserForm