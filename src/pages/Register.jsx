import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { registerUserAPI } from "../services/allAPI"

function Register() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "staff"
    })
    const handleRegister = async () => {
        try {
            const res = await registerUserAPI(formData)

            if (res.status === 200) {
                sessionStorage.setItem("userData", JSON.stringify(res.data.newUser))
                sessionStorage.setItem("token", res.data.token)
                navigate("/")
            }
        } catch (err) {
            if (err.response && err.response.status === 404) {
                alert("Email already exists. Please login!")
            } else {
                alert("Something went wrong")
                console.log(err)
            }
        }
    }

    return (
        <div className="h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-6 rounded shadow w-80">
                <h2 className="text-xl font-bold mb-4">Register</h2>
                <input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="border w-full p-2 mb-3" placeholder="Password" type="text" />
                <input value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="border w-full p-2 mb-3" placeholder="Email" />
                <input value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="border w-full p-2 mb-3" placeholder="Password" type="password" />
                <button onClick={handleRegister} className="bg-blue-600 text-white w-full py-2 rounded">
                    Register
                </button>
                <p className="mt-2">Already Have an account? <Link className="text-blue-600" to='/login'>Login</Link></p>
            </div>
        </div>
    )
}
export default Register
