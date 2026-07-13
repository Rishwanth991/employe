import { useNavigate, Link, useParams } from "react-router-dom";
import axios from "axios";
import { useEffect,useState } from "react";

function Viewone()
{
    const navigate=useNavigate(); 
    const{id}=useParams();
    console.log("ID=",id)
    const[emp,setEmp]=useState({});
    
    
    useEffect(() => {
        console.log("ID=",id)
    axios.get("http://localhost:4500/employee/" +id)
        .then((res) => {
            console.log(res);
            setEmp(res.data);
        });
}, [id,navigate]);
    
    

    return(
        <div>
        <h1 style={{textAlign:"center"}}><i>Single record</i></h1>
        <hr/>
        <h2><b><i>Welcome to the Employee Details of {emp.ename}</i></b>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
        <Link to="/login" className='btn btn-danger bt-sm'>Log-out</Link></h2>
        
        <table className="table table-info table-striped">
            <thead>
                <tr>
                    <th>Employee id</th>
                    <th>Employee name</th>
                    <th>Employee job</th>
                    <th>Employee salary</th>
                    <th>Employee Email</th>
                    <th>Employee password</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>{emp.id}</td>
                    <td>{emp.ename}</td>
                    <td>{emp.job}</td>
                    <td>{emp.salary}</td>
                    <td>{emp.email}</td>
                    <td>{emp.pswd}</td>
                </tr>
            </tbody>
        </table>


       
           
            

        </div>
    );
}
export default Viewone;