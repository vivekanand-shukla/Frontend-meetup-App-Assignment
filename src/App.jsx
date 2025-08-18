import "bootstrap/dist/css/bootstrap.min.css"
import Card from "./components/Card"
import useFetch from "./useFetch"
import { useState } from "react"
import {Link} from  'react-router-dom'
function App() {
  
  const {data, loading, error} =  useFetch(`https://backend-final-assignment-meetup-backend-czua1hdru.vercel.app/meetup`)
  const [filter ,setFilter] = useState("all")
  const [search ,setSearch] = useState("")
  
  function handleEventType(e){
      setFilter(e)
    
    }
 let eventfilterData = data || [];

if (filter !== "all") {
  eventfilterData = eventfilterData.filter(e => e.eventType === filter);
}
  

    
  function handleSearch(e){
       setSearch(e.target.value)
      }

      
if (search !== "") {
      eventfilterData = search === "" ? data : data.filter(e => e.name.toLowerCase().includes(search.toLowerCase())  || e.eventTags.find(e => e.toLowerCase().includes(search.toLowerCase()))  )
    // console.log(data)
}

  

  return (
    <div  style={{ backgroundColor: "rgb(233 233 233)",  minHeight:"120vh"} } >
  <div className="container">
      <div className="container d-flex justify-content-between py-3">
        <img src="https://logos-world.net/wp-content/uploads/2021/02/Meetup-Symbol-700x394.png" alt="meetup" height="50px" />

        <div >

          <input onChange={(e)=>handleSearch(e)} type="text" className="form-control" id="exampleFormControlInput1" placeholder="&#128269;search for the title and tags" />
        </div>

      </div>
      <div className="container">
       <hr />
      </div>
      <div className="container d-flex justify-content-between py-2">
        <h1>Meetup Events</h1>
        <div  style={{width:"270px"}}> 
        <select className="form-select" onChange={(e)=>handleEventType(e.target.value)} >
 
  <option value="all" >Both</option>
  <option value="online">Online Event</option>
  <option value="offline">Offline Event</option>
</select>
</div>
      </div>
       < div className="container p-2 py-3 d-flex  flex-wrap">
       { eventfilterData.length >0 && eventfilterData.map(d => <div key={d._id}><Link to={`/details/${d._id}`}>See More Detail about the meetup</Link>  <Card   data = {d}/>   </div>      ) } 
        <p>{error && <p>There might be some issue because not so well deployed somtime backed not work  error is : {error}</p>}</p>  
      { loading &&  <p>Loading ...</p> }
       </div>
  </div>
    </div>
  )

  
}

export default App
