import React from 'react'
import { useParams } from 'react-router-dom'
import { DATA } from '../../mock'

const SingleRoute = () => {
  const params=useParams()
const data=DATA.find((item)=>item.id==params.id)
  return (
    <div style={{textAlign:"center",}}>
      <img style={{width:"200px",height:"200px"}}  src={data.img} alt="/" />
     <div>
       <h3>{data.title}</h3>
      <b>{data.price}</b>
      <p style={{color:"grey",fontSize:"18px",fontWeight:"400"}}>Brend:.......................{data.brend}</p>
        <p style={{color:"grey",fontSize:"18px",fontWeight:"400"}}>Model:......................{data.model}</p>
     </div>
        
    </div>
  )
}

export default SingleRoute
