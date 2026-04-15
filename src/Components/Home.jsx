import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

const Home = () => {
  let [details, setDetails] = useState(null)
  let navigate = useNavigate()
  let fetchData = async () => {
    let { data } = await axios.get("http://localhost:3000/employee")
    setDetails(data);
  }
  useEffect(() => {
    fetchData()
  }, [])

  let handleDelete = (id) => {
    axios.delete(`http://localhost:3000/employee/${id}`)
    location.reload()
  }
  return (
    <section id="home">
      <nav id="nav_bar_hp">
        <h1 >Employee Registry</h1>
        <button onClick={() => navigate("/create-employee")}>+ Create Employee</button>
      </nav>

      <main className="emp_container">
        {details == null ? <h1 style={{ color: "white", fontWeight: 300 }}>Loading...</h1> : details.map((employee) => {
          return <><article id="emp_card" key={employee.name}>
            <h1>{employee.name}</h1>
            <p>{employee.email}</p>
            <p>+91 {employee.phone}</p>
            <p>{employee.dob}</p>
            <p>{employee.designation}</p>
            <img src={employee.upload} alt="Employee image...." /><br />

            <div id="btn_emp">
              <button onClick={() => navigate(`/view-employee/${employee.id}`)}>View</button>
              <button onClick={()=>navigate(`/update-employee/${employee.id}`)}>Update</button>
              <button onClick={() => handleDelete(employee.id)}>Delete</button>
            </div>
          </article> </>
        })}
      </main>
    </section>
  )
}

export default Home
