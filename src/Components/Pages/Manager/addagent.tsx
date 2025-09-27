import React from "react";
import Mheader from "./M-header";
import API from "../../../API/axios";
import axios from "axios";
import { useNavigate } from "react-router";
import { useState} from "react";
const Addagents:React.FC = () => {
  interface AgentType {
      agentname? : string,
      email ?:string,
      password?:string,
      confrimpassword?:string,
  };
  interface validateType {
      agentname : string[],
      email:string[],
      password:string[],
      confirmpassword:string[],
  };
  const [agentData,setAgentData] = useState<AgentType|null>(null);
  const [validate,setValidate] = useState<validateType|null>(null);
  const navigate = useNavigate();
  const onChangeHandaler = (e:React.ChangeEvent<HTMLInputElement>) =>{
        const value = e.target.value;
        const id = e.target.id;
          setAgentData((pre)=>{
             return {...pre,[id]:value};
          });        
  };
          const AgentRunner = async() => {
              try{
                   const Res = await API.post('/account/agent',agentData,{
                    headers:{'Accept':'application/json'},withCredentials:true
                   });
                   if(Res.status === 200){
                     navigate('/manager/users');
                   }
              }catch(error){
                  if(axios.isAxiosError(error)){
                     setValidate(error.response?.data.errors);
                  }
              }
          };
 
     return(
<div className="bg-[#002b74] h-[100vh] ">
<Mheader/>
 <div className="flex justify-center mt-[30px]">
  <form onSubmit={(e)=>{
    e.preventDefault();
    AgentRunner();
  }}>
          <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-2xl w-[400px]">
          <h2 className="text-white text-xl font-semibold mb-4">Add New Agent</h2>
          <div className="space-y-4">
            <div>
              <label className="text-white/70 text-sm">Agent Name</label>
              <input
              onChange={onChangeHandaler}
                type="text"
                id="agentname"
                placeholder="Enter agent name"
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
              <small className="text-red-500 font-semibold">{validate?.agentname}</small>
            </div>
            <div>
              <label className="text-white/70 text-sm">Agent Email</label>
              <input
               onChange={onChangeHandaler}
                type="email"
                id='email'
                placeholder="Enter agent email"
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
              <small className="text-red-500 font-semibold">{validate?.email}</small>
            </div>
             <div>
              <label className="text-white/70 text-sm">Password</label>
              <input
               onChange={onChangeHandaler}
                type="password"
                id='password'
                placeholder="make a strong password"
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
              <small className="text-red-500 font-semibold">{validate?.password}</small>
            </div>
             <div>
              <label className="text-white/70 text-sm">Confrim Password</label>
              <input
               onChange={onChangeHandaler}
                type="password"
                id='confirmpassword'
                placeholder="confirm your password"
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
              <small className="text-red-500 font-semibold">{validate?.confirmpassword}</small>
            </div>
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold w-full py-2 rounded-lg shadow-lg transition">
              Add Agent
            </button>
          </div>
        </div>
        </form>
</div>

     </div>
    );
};
export default Addagents;