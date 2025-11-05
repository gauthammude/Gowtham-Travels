import React,{useState,useEffect} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import '../style/BusList.css'
const BusList = () => {
    const[buses,setBuses]=useState([])
    
    const navigate=useNavigate()

    useEffect(()=>{
        const fetchBuses=async()=>{
            try{
                const response=await axios.get("http://localhost:8000/api/buses/")
                setBuses(response.data)
            }
            catch(error){
                console.log("error in fetching buses",error)

            }
        }
        fetchBuses()
    },[])
    
    const handleViewSeats=(id)=>{
        navigate(`/bus/${id}`)

    }



  return (
    <div class="bus-div">
      {buses.map((item)=>{
        return(
            <div class="div-bus"key={item.id}>
                <div>Bus Name:{item.bus_name}</div>
                <div>Number:{item.number}</div>
                <div>Origin:{item.origin}</div>
                <div>Destination:{item.destination}</div>
                <div>Features:{item.features}</div>
                <div>Start Time:{item.start_time}</div>
                <div>Reach Time:{item.reach_time}</div>
                <div>Number of Seats:{item.no_of_seats}</div>
                <div>Price:{item.price}</div>
                <button class="viewseats"onClick={()=>handleViewSeats(item.id)}>View Seats</button>
                <hr/>
            </div>
        )
      })}
    </div>
  )
}

export default BusList
