import { useEffect, useState } from "react"
import "./App.css"

function App() {

  const [name, setName] = useState("");
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [seats, setSeats] = useState("");

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("busBooking"));

    if (savedData) {
      setName(savedData.name);
      setSource(savedData.source);
      setDestination(savedData.destination);
      setDate(savedData.date);
      setSeats(savedData.seats);
    }
  }, []);

  useEffect(() => {
    const busData = {
      name,
      source,
      destination,
      date,
      seats,
    };
    localStorage.setItem("busBooking", JSON.stringify(busData));
  }, [name, source, destination, date, seats]);

  const handleSubmitt = (e) => {
    e.preventDefault();

    const bookingData = {
      name, source, destination, date, seats,
    };
    localStorage.setItem("busBooking", JSON.stringify(bookingData));

    alert("Booking Successful");
  };

  return (
    <div className='container'>

      < div className="box" >
        <h1>Bus Booking Form</h1>
        <label>Full Name: </label><br />
        <input type="text" placeholder="Enter Your Name" value={name} onChange={(e) => setName(e.target.value)}
        /><br /><br />

        <label>Source: </label><br />
        <input type="text" placeholder="Enter Source" value={source} onChange={(e) => setSource(e.target.value)}
        /><br /><br />


        <label>Destination </label><br />
        <input type="text" placeholder="Enter Destination" value={destination} onChange={(e) => setDestination(e.target.value)}
        /><br /><br />


        <label> Journey Date</label><br />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
        /><br /><br />

        <label>Number Of Seats</label><br />
        <input type="Number" placeholder="Enter the Number" value={seats} onChange={(e) => setSeats(e.target.value)}

        /><br /><br />

        <button type="submitt" className="btn" onClick={handleSubmitt}>Book Now</button>
      </div>


    </div>
  )
}

export default App
