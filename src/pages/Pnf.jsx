import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div>
      <div style={{height:'80vh'}} className="d-flex align-items-center justify-content-center flex-column">
<img style={{width:'400px'}} src="https://tse3.mm.bing.net/th/id/OIP.-eXZqFA01iXKHxB3wztaXwHaDt?rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
<h1>404!</h1>
<h4>Page Not Found</h4>
<Link className='btn btn-primary mt-2' to={'/'}>Go to Home</Link>
      </div>
    </div>
  )
}

export default Pnf