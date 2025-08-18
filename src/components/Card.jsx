import React from 'react'

const Card = ({data}) => {
    const eventDate = new Date(data.eventStart);  


  return (
    <div className='p-2'>
        <img src={data.eventUrl} alt="image not found"  style={{height:"240px", width:"400px"}}   className='rounded img-fluid'/>
          <div style={{ position:'relative', bottom:"229px", width:"150px"}} className=" mx-2 px-1 py-0.5 bg-light rounded ">{data.eventType ==="offline" ?"Offline Event":"Online Event"} </div>  
         <div style={{color:"gray"}}> {eventDate.toDateString()} • {eventDate.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" })} IST</div>
         <h3>{data.name}</h3>
       
    </div>
  )
}

export default Card



