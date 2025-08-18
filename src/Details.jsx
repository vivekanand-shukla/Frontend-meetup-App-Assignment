import React from 'react'
import { useParams } from 'react-router-dom'
import useFetch from './useFetch'
// https://backend-final-assignment-meetup-bac-gamma.vercel.app/meetup
const Details = () => {
  const { id } = useParams()
  const { data, loading, error } = useFetch(`https://backend-final-assignment-meetup-bac-gamma.vercel.app/meetup/${id}`)

  if (loading) return <div className="text-center mt-5">Loading...</div>
  if (error) return <div className="text-center mt-5 text-danger">Error loading data</div>
  if (!data) return null
    console.log(data)
   return  (
    <div  style={{ backgroundColor: "rgb(233 233 233)",  }} className='pb-5'>
      <div  className='container'>
        <div className="container d-flex justify-content-between py-3">
          <img src="https://logos-world.net/wp-content/uploads/2021/02/Meetup-Symbol-700x394.png" alt="meetup" height="50px" />
          <div style={{ width: "300px"  , }}>
            <input type="text" className="form-control container-fluid" placeholder="🔍 search for the title and tags" />
          </div>
        </div>

        <div className="container">
          <hr />
        </div>

        <div className="container my-4">
        
          <h2>{data.name}</h2>
          <p>Hosted By: <b>{data.hostedBy}</b></p>

          <div className="row">
           
            <div className="col-md-8">
              <img src={data.eventUrl} alt={data.name}  style={{height:"500px", width:"1000px"}} className="img-fluid rounded mb-3" />

              <h5>Details:</h5>
              <p>{data.details}</p>

              <h5>Additional Information:</h5>
              <p><b>Dress Code:</b> {data.dressCode}</p>
              <p><b>Age Restrictions:</b> {data.age} and above</p>

              <h5 className='my-3 mb-5'>Event Tags:</h5>
              <div>
                {data.eventTags.map((tag, i) => (
                  <span key={i} className="text-light bg-danger rounded p-2 mx-2 my-3 ">{tag}</span>
                ))}
              </div>
            </div>

            
            <div className="col-md-4 mt-5">
              <div className="card mb-3 p-3">
                <p>{new Date(data.eventStart).toLocaleString()} <br /> to <br /> {new Date(data.eventEnd).toLocaleString()}</p>
                <p> {data.venue}</p>
                <p> ₹{data.price}</p>
              </div>

              <h5>Speakers: ({data.speakers.length})</h5>
              <div className="d-flex flex-wrap gap-2">
                {data.speakers.map(speaker => (
                  <div key={speaker._id} className="card p-2 text-center" style={{ width: "130px" }}>
                    <div className="rounded-circle bg-light mx-auto mb-2" style={{ width: "60px", height: "60px" }}><img height="60px" width="60px" style={{borderRadius:"50%"}} src={speaker.imgurl}/></div>
                    <b>{speaker.name}</b>
                    <p className="mb-0 small text-muted">{speaker.post}</p>
                  </div>
                ))}
              </div>

              
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Details
