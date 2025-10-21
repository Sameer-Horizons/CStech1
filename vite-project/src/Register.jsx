import axios from "axios";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "./context/Appcontext";
function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobileno, setMobileno] = useState("");
    const [password, setPassword] = useState("");
    const { backendurl, setUserData } = useContext(AppContext)
    const navigate = useNavigate();
    const handleregister = async (e) => {
        try {
            e.preventDefault();
            axios.defaults.withCredentials = true
            if (name && email && mobileno && password) {
                const { data } = await axios.post(backendurl + "/api/auth/register", { name, email, mobileno, password })
                if (data.success) {
                    setUserData(true)
                    navigate('/w')
                }
                else {
                    alert(data.message)
                }
            }
        } catch (error) {
            alert(data.message)
        }

    }

    return (
        <>
            <button onClick={() => navigate("/")}>Back</button>
            <div className="page">
                Create new account
            </div>
            <div className="Authbox">
                <p className="">Name</p>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                <br />
                <p className="">Email</p>
                <input className="inputpass" type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
                <br />
                <p className="">Mobileno</p>
                <input type="text" value={mobileno} onChange={(e) => setMobileno(e.target.value)} />
                <br />
                <p className="">Password</p>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button onClick={handleregister} className="signbutton" >Sign Up</button>
                <p>Already have a account?</p>
                <span onClick={() => navigate("/login")}> login</span>
            </div>
        </>
    )
}

export default Register;