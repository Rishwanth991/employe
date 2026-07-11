import {useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Addemp()

{
    const saveEmp=()=>{
        alert("Employee Added");
    }
    const navigate=useNavigate();
    const[emp,setEmp]=useState({
        "id":0,
        "ename":"",
        "job":"",
        "salary":0.0,
        "email":"",
        "pswd":"",
       });
       const addemp=(e)=>
       {
        e.preventDefault();
        console.log(emp);
        axios.post("http://localhost:4500/employee",emp)
        .then((response)=>{"new employee added"}
    )
       }
    return(

        <div>
            <h1 style={{textAlign:"center"}}><b>NEW  EMPLOYEE REGISTRATION</b></h1>
            <hr/>
            <p style={{textAlign:"center"}}>
                <Link to="/login" className='btn btn-primary bt-sm'>Login</Link>
                &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
                 <Link to="/register" className='btn btn-primary bt-sm'>Register EMPLOYEE</Link>
                   &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;

                <Link to="/addemp" className='btn btn-primary bt-sm'>View employee</Link>
                &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
                
                   
                    <Link to="/viewaOne" className='btn btn-primary bt-sm'>Single Employee Record</Link>
                 </p>
                 <hr/>
                 <form method="post" onSubmit={addemp}>
                    <p style={{textAlign:"center"}}>
       
        <label>Enter Employee id</label> <label style={{color:"red"}}>*</label><br></br>
        <input type="text" placeholder="Employee id" onChange={(e)=>{setEmp({...emp,id:e.target.value})}}/>
        <br>
        </br>
        <label>Enter Employee name</label><label style={{color:"red"}}>*</label><br></br>
        <input type="text" placeholder="Employee name" onChange={(e)=>{setEmp({...emp,ename:e.target.value})}}/>
        <br>
        </br>
        <label>Enter Employee Job</label><label style={{color:"red"}}>*</label><br></br>
        <input type="text" placeholder="Employee jod" onChange={(e)=>{setEmp({...emp,job:e.target.value})}}/>
        <br></br>
        <label> Enter Employee Salary</label><label style={{color:"red"}}>*</label><br></br>
        <input type="text"placeholder="Employee salary"onChange={(e)=>{setEmp({...emp,salary:e.target.value})}}/>
        <br>
        </br>
        <label>Enter employee mail</label><label style={{color:"red"}}>*</label><br></br>
        <input type="text"placeholder="Employee mail" onChange={(e)=>{setEmp({...emp,email:e.target.value})}}/>
        <br></br>
        <label>Enter employee passcode</label><label style={{color:"red"}}>*</label><br></br>
        <input type="text" placeholder="Employee pswd" onChange={(e)=>{setEmp({...emp,pswd:e.target.value})}}/>
        <br></br>
        <br></br>
        <input type="submit" value="Add-Here"  className="btn btn-success"/>
        </p>
        </form>

        </div>
    );
}
export default Addemp;