import {Link, useNavigate} from "react-router-dom";
import axios from "axios";
import { useEffect,useState  } from "react";
import { useParams } from "react-router-dom";
function Showemp()
{

    const[emp,setEmp]=useState({});
    const{id}=useParams();
    const navigate=useNavigate();
    useEffect(() => {
        axios.get("http://localhost:4500/employee/"+ id)
            .then((res) => {
                console.log(res.data);
                setEmp(res.data);

            });
    }, [id,navigate]);

  

    
    return(
        <div>
            <p textAlign="center">
                 <h2><b><i>Welcome to the Employee Details of {emp.ename}</i></b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <Link to="/login" className='btn btn-danger bt-sm'>Log-out</Link></h2>
            </p>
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
export default Showemp;