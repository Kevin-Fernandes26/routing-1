import React from 'react'
import { useParams, useSearchParams } from 'react-router-dom'

function Contact() {
  const [searchParams,setSearchParams] = useSearchParams()
  return (
    <div>
      {/* http://localhost:5173/contact?name=ABC ---- the name thing is manually put */}
      <p>Name:{searchParams.get("name")}</p>
      {/* http://localhost:5173/contact?name=ABC&phoneNo=544131541 ----- same thing */}
      <p>Phone No: {searchParams.get("phoneNo")}</p>

      <button className="btn-primary m-3"
      onClick={()=>setSearchParams({email:'kevinkdf2004@gmail.com'})
    }>Set Search Parameters 
      </button>
    </div>
  )
}

export default Contact