import React from "react";
import Mheader from "./M-header";
import { useState } from "react";
import API from "../../../API/axios";
import axios from "axios";
import { useNavigate } from "react-router";
const Mchangepassword :React.FC= () => {
  interface PassDataType {
      currentpassword?: string,
      newpasswod?: string,
      confirmpassword ?: string,
  };
  interface ValidateType{
      currentpassword: string[],
      newpassword:string[],
      confirmpassword:string[],
  };
  const navigate = useNavigate();
  const[ PassData,setPassData] = useState<PassDataType|null>(null);
  const [validate,setValidate] = useState<ValidateType|null>(null);

  const  onChangeHandler = (e:React.ChangeEvent<HTMLInputElement>) => {
         const value = e.target.value;
         const id = e.target.id;
           setPassData((pre)=>{
           return {...pre,[id]:value}
           });
  };
  const PassRunner = async() => {
         try{
            const Res = await API.post('/account/managerchangepassword',PassData,{
              headers:{'Accept':'application/json'},withCredentials:true
            });
             if (Res.status === 200){
                    navigate('/login',{state:{message:'Password is successfully change. pleasw login again.'}});   
                    window.location.reload();
             }
         }catch(error){
                 if(axios.isAxiosError(error)){
                        setValidate(error.response?.data.errors)
                 }
         }
  };
  
     return(
         <div className="bg-[#002b74] h-[100vh] ">
            <Mheader/>
              <div className="flex justify-center mt-[30px]">
                <form onSubmit={(e)=>{
                   e.preventDefault();
                   PassRunner();
                }}>
                     <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-2xl max-w-md">
          <h2 className="text-white text-xl font-semibold mb-4">Change Password</h2>
          <div className="space-y-4">
            <div>
              <label className="text-white/70 text-sm">Current Password</label>
              <input
              onChange={onChangeHandler}
              id='currentpassword'
                type="password"
                placeholder="••••••••"
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
              <small className="text-red-500 font-semibold">{validate?.currentpassword}</small>
            </div>
            <div>
              <label className="text-white/70 text-sm">New Password</label>
              <input
              onChange={onChangeHandler}
              id='newpassword'
                type="password"
                placeholder="••••••••"
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
              <small className="text-red-500 font-semibold">{validate?.newpassword}</small>
            </div>
            <div>
              <label className="text-white/70 text-sm">Confirm New Password</label>
              <input
              onChange={onChangeHandler}
              id='confirmpassword'
                type="password"
                placeholder="••••••••"
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
              <small className="text-red-500 font-semibold">{validate?.confirmpassword}</small>
            </div>
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold w-full py-2 rounded-lg shadow-lg transition">
              Update Password
            </button>
          </div>
        </div>
        </form>
              </div>
         </div>
     );
};
export default Mchangepassword;