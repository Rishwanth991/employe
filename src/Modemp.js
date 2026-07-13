import { useNavigate,useParams,Link } from "react-router-dom";
import { useState,useEffect } from "react";
import axios from "axios";
function Modemp()
{
     const navigate=useNavigate();
     const{id}=useParams();
     const[std,setStd]=useState({});
     useEffect(()=>
    {
        axios.get("http://localhost:4500/employee/"+id)
        .then((res)=>
        {
            console.log(res.data)
            setStd(res.data);
        })
    },[id]);
    const Updatestd=(e)=>
    {
        e.preventDefault();
        axios.put("http://localhost:4500/employee/"+id,std)
        .then((res)=>
        {
            navigate("/viewall");
        });
    }
    return(
        <div>
           
            <hr/>
            <p style={{textAlign:"center"}}>
                <Link to="/login" className='btn btn-primary bt-sm'>Login portal</Link>
                &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
                <Link to="/register" className='btn btn-primary bt-sm'>Register EMPLOYEE</Link>
                   &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
                <Link to="/viewall" className='btn btn-primary bt-sm'>View employee</Link>
                
      <br></br><br></br>
      </p>
         <h1 style={{textAlign:"center"}}>MODIFY EMPLOYEE</h1>
         <hr/>
         <form action="post" onSubmit={Updatestd}>
            <p style={{textAlign:"center"}}>
                <label>Employee id</label><br></br>
                <input type="text" name="empid" value={std.id}
                onChange={(e)=>{setStd({...std,id:e.target.value})}}/><br/>
                <label>Employee id</label><br></br>
                <input type="text" name="empname" value={std.ename}
                onChange={(e)=>{setStd({...std,ename:e.target.value})}}/><br/>
                <label>Employee id</label><br></br>
                <input type="text" name="empjob" value={std.job}
                onChange={(e)=>{setStd({...std,job:e.target.value})}}/><br/>
                <label>Employee id</label><br></br>
                <input type="text" name="empsalary" value={std.salary}
                onChange={(e)=>{setStd({...std,salary:e.target.value})}}/><br/>
                <label>Employee id</label><br></br>
                <input type="text" name="empemail" value={std.email}
                onChange={(e)=>{setStd({...std,email:e.target.value})}}/><br/>
                <label>Employee id</label><br></br>
                <input type="text" name="empswd" value={std.pswd}
                onChange={(e)=>{setStd({...std,pswd:e.target.value})}}/><br/>
                <br></br><br></br>
                <input type="submit" value="Update" className="btn btn-success"/>
             
                <tr>
                
                </tr>
            </p>
         </form>
        </div>
    );
}
export default Modemp;