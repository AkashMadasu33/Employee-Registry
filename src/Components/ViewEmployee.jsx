import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

const ViewEmployee = () => {
  let { id } = useParams()
  console.log(id)
  let [employee, setEmployee] = useState(null)
  let fetchData = async () => {
    let { data } = await axios.get(`http://localhost:3000/employee/${id}`)
    setEmployee(data)
  }
  useEffect(() => {
    fetchData()
  }, [])
  return (
    <div className="viewemp_div">
      {employee == null ? "Loading..." : <article className="employee_card">
        <img src={employee.upload} alt="Employee image...." id="img_card" /><br />
        <h1>{employee.name}</h1>
        <p>{employee.email}</p>
        <p>+91 {employee.phone}</p>
        <p>{employee.dob}</p>
        <p>{employee.designation}</p>
      </article>}
    </div>
  )
}

export default ViewEmployee
