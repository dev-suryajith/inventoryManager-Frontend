import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUserAPI } from "../services/allAPI";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })
  const navigate = useNavigate()
  const handleLogin = async () => {
    try {
      const res = await loginUserAPI(formData)
      console.log(res.status)

      if (res.status == 200) {
        sessionStorage.setItem("userData", JSON.stringify(res.data.existingUser))
        sessionStorage.setItem("token", res.data.token)
        navigate("/")
      }
    } catch (err) {
      if (err.response && err.response.status == 404) {
        alert("User Not Found!")
      } else if (err.response && err.response.status == 500) {
        alert("Something went wrong")
        console.log(err)
      } else if (err.response && err.response.status == 401) {
        alert("Incorrect Password")
        console.log(err)
      }
    }
  }
  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl font-bold mb-4">Login</h2>
        <input value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="border w-full p-2 mb-3" placeholder="Email" />
        <input value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="border w-full p-2 mb-3" placeholder="Password" type="password" />
        <button onClick={handleLogin} className="bg-blue-600 text-white w-full py-2 rounded">
          Login
        </button>
        <p className="mt-2">Don't have an account? <Link className="text-blue-600" to='/register'>Register</Link></p>
      </div>
    </div>
  );
}
export default Login;
