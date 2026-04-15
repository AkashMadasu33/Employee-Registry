import axios from "axios"
import { useFormik } from "formik"
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom"
import { ToastContainer, toast } from 'react-toastify';

const UpdateEmployee = () => {
  let {id} = useParams()
  let navigate = useNavigate()
  let formik = useFormik({
    initialValues: {
      name: "",
      designation: "",
      phone: "",
      dob: "",
      email: "",
      upload: ""
    },
    onSubmit: (details, { resetForm }) => {
      axios.put(`http://localhost:3000/employee/${id}`,details)
      resetForm()
      toast.success("Updated Successfully")

      setTimeout(()=>{
        navigate("/")
      },4000)
    }
  })
  let { name, designation, email, phone, dob, upload } = formik.values
  let { handleChange, handleSubmit } = formik

  let handleUploadChange = (e) => {
    let file = e.target.files[0]
    if (file) {
      let reader = new FileReader()
      reader.onload = () => {
        formik.setFieldValue("upload", reader.result)
      }
      reader.readAsDataURL(file)
    }
  }
  let fetchdata = async ()=>{
    let {data} =  await axios.get(`http://localhost:3000/employee/${id}`)
    formik.setValues(data)
  }
  useEffect(()=>{
    fetchdata()
  },[])

  return (
    <>
      <div id="emp_form">
        <form onSubmit={handleSubmit}>
          <h3>Update Employee Details</h3>
          <label htmlFor="name">Name: </label>
          <input type="name" name="name" id="name" placeholder="Enter your Name" value={name} onChange={handleChange} />
          <br /><br />
          <label htmlFor="designation">Designation: </label>
          <input type="text" name="designation" id="designation" placeholder="Enter your designation" value={designation} onChange={handleChange} />
          <br /><br />
          <label htmlFor="phone">Phone: </label>
          <input type="tel" name="phone" id="phone" placeholder="Enter your contact" value={phone} onChange={handleChange} />
          <br /><br />
          <label htmlFor="dob">DOB: </label>
          <input type="date" name="dob" id="dob" placeholder="Enter your Name" value={dob} onChange={handleChange} />
          <br /><br />
          <label htmlFor="email">Email: </label>
          <input type="email" name="email" id="email" value={email} placeholder="Enter your email" onChange={handleChange} />
          <br /><br />
          <label htmlFor="upload">Upload ID: </label>
          <input type="file" name="upload" id="upload" onChange={handleUploadChange} />
          <br /><br />
          <input type="submit" value="Update" />
        </form>
        <ToastContainer />
        <br />
        <button onClick={() => navigate("/")} id="gotohome_btn">Go to Home</button>
      </div>
    </>
  )
}

export default UpdateEmployee
