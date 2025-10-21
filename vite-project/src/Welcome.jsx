import axios from 'axios'
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "./context/Appcontext";
import { useEffect } from 'react';

import myImg from './assets/welcome-colorful-letters-banner-can-260nw-1313361116.webp'

const API_BASE_URL = 'http://localhost:3000';
function Welcome() {
    const [file, setFile] = useState(null);
    const [agents, setAgents] = useState([]);
    const [message, setMessage] = useState('');
    const { backendurl, setIsLoggedin, setUserData } = useContext(AppContext)
    const navigate = useNavigate()

    const fetchAgents = async () => {
        try {
            const response = await axios.get('/agents');
            //await axios.post(backendurl + '/api/auth/login', { email, password })
            setAgents(response.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    useEffect(() => {
        fetchAgents();
    }, []);


    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleUpload = async () => {
        if (!file) {
            setMessage('Please select a file.');
            return;
        }

        const formData = new FormData();
        formData.append('file', file);

        try {
            setMessage('Uploading and distributing...');
            const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setMessage('File uploaded and tasks distributed successfully!');
            fetchAgents();
        } catch (error) {
            setMessage(`Error: ${error.response ? error.response.data : error.message}`);
        }
    };

    const handlelogout = async () => {
        try {
            axios.defaults.withCredentials = true
            const { data } = await axios.post(backendurl + '/api/auth/logout',)
            data.success && setIsLoggedin(false)
            data.success && setUserData(false)
            navigate('/')
        } catch (error) {
            alert(error.message)

        }
    }

    return (
        <>
            <div className="App">
                <h1>Upload CSV/Excel and Distribute Lists</h1>
                <div className="upload-section">
                    <input
                        type="file"
                        onChange={handleFileChange}
                        accept=".csv,.xlsx,.xls"
                    />
                    <button onClick={handleUpload}>Upload and Distribute</button>
                </div>
                {message && <p>{message}</p>}

                <div className="distributed-lists">
                    {/* Check if agents is an array before mapping */}
                    {agents && Array.isArray(agents) && agents.map(agent => (
                        <div key={agent.agentId} className="agent-card">
                            <h2>Agent {agent.agentId}</h2>
                            {agent.tasks.length > 0 ? (
                                <ul>
                                    {agent.tasks.map((task, index) => (
                                        <li key={index}>
                                            <strong>{task.FirstName}:</strong> {task.Phone}, Notes: {task.Notes}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p>No tasks assigned.</p>
                            )}
                        </div>
                    ))}
                </div>

            </div>
            <button onClick={handlelogout}> logout</button>
        </>
    )
}

export default Welcome