import React from 'react'
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';

function Preview({resumeDetailes}) {
  return (
    <div style={{margin:'30px'}} className='shadow p-5 w-100 rounded text-center'>
      <h3>{resumeDetailes?.username}</h3>
      <h5>{resumeDetailes?.jobTitle}</h5>
      <h6><span className='mx-2'>{resumeDetailes?.location}</span>|<span className='mx-2'>{resumeDetailes?.email}</span>|<span className='mx-2'>{resumeDetailes?.mobile}</span></h6>
      <p className='my-3'>
        <a href={resumeDetailes?.github} target='_blank'>GITHUB</a>|
        <a href={resumeDetailes?.linkedin} target='_blank'>LINKEDIN</a>|
        <a href={resumeDetailes?.portfolio} target='_blank'>PORTFOLIO</a>
      </p>
       <Divider sx={{fontSize:'25px'}}>Summary</Divider>
       <p style={{textAlign:'justify'}}>{resumeDetailes?.summary}</p>
       <Divider sx={{fontSize:'25px'}}>Education</Divider>
       <h5 className='mt-2'>{resumeDetailes?.course}</h5>
      <h6><span className='mx-2'>{resumeDetailes?.college}</span>|<span className='mx-2'>{resumeDetailes?.university}</span>|<span className='mx-2'>{resumeDetailes?.passoutYear}</span></h6>
      <Divider sx={{fontSize:'25px'}}>Proffessional Experience</Divider>
      <h5 className='mt-2'>{resumeDetailes?.jobType}</h5>
<h6><span className='mx-2'>{resumeDetailes?.company}</span>|<span className='mx-2'>{resumeDetailes?.cLocation}</span>|<span className='mx-2'>{resumeDetailes?.duration}</span></h6>
<Divider sx={{fontSize:'25px'}}>Skills</Divider>
<div className="d-flex flex-wrap justify-content-between ">
  {
    resumeDetailes?.userSkills?.map((item,index)=>(
      <Button key={index} variant="contained" className='m-1'>{item}</Button>
    ))
  }
</div>
    </div>
  )
}

export default Preview