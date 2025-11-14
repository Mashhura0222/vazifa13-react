import React from 'react'
import { DATA } from '../../mock'
import { Link } from 'react-router-dom'
import "./Banner.css"
const Banner = () => {
  return (
    <div className='banner_box' style={{display:"grid",gridTemplateColumns:"repeat(3,400px)",gap:"40px",alignContent:"center" ,padding:"20px 50px"}}>
      {DATA.map((item,index)=>{
        return(
          <div className='banner_card' key={index} style={{width:"380px",height:"550px",padding:"20px 20px"}}>
           <div key={index}>
              <Link to={`/product/${item.id}`}>
<img style={{width:"300px",height:"270px"}} src={item.img} alt="/" />
        </Link>
        <h3 style={{fontSize:"20px" ,fontWeight:"400",color:"black" ,}}>{item.title}</h3>
        <b style={{fontSize:"20px",color:"blue"}}>{item.price}</b>
        <p style={{color:"black",fontSize:"18px",fontWeight:"400"}}>Brend:.......................{item.brend}</p>
        <p style={{color:"black",fontSize:"18px",fontWeight:"400"}}>Model:......................{item.model}</p>
        <div style={{display:"flex",alignContent:"center", gap:"20px"}}>
          <button className='btn'  style={{width:"120px",height:"40px",border:'none',fontSize:'14px',borderRadius:'10px'}}>{item.btn}</button>
          <button className='btn' style={{width:"120px",height:"40px",border:'none',fontSize:'14px',borderRadius:'10px',}}>{item.dtn}</button>
           </div>
        </div>
          </div>
        )
      })}
      
    </div>
  )
}

export default Banner
