import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "./context/Appcontext";
import axios from 'axios';

function Loginpage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const { backendurl, setIsLoggedin } = useContext(AppContext)

    const handleClick = async (e) => {
        try {
            e.preventDefault();
            axios.defaults.withCredentials = true
            if (email && password) {
                const { data } = await axios.post(backendurl + '/api/auth/login', { email, password })
                if (data.success) {
                    setIsLoggedin(true)
                    navigate('/W')
                }
                else {
                    alert(data.message)
                }
            }
        } catch (err) {
            alert(data.message)
        }
    }

    return (
        <>
            <button onClick={() => navigate("/")}>Back</button>
            <header className="page">Login page</header>

            <div className="Authbox">
                <br />
                <br />
                <p className="emaillogo">Email</p>
                <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
                <br />
                <p className="password">password</p>
                <input className="inputpass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <br />
                <button className="loginbutton" onClick={handleClick} >Login</button>
                <button onClick={() => navigate("/register")}>Register</button>
            </div>
        </>
    );
}
export default Loginpage;
