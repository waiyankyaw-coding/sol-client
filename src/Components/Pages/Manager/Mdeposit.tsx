import React from "react";
import Mheader from "./M-header";
import { useState } from "react";
import API from "../../../API/axios";
import axios from "axios";
import { useNavigate } from "react-router";
const Mdeposit:React.FC  = ()=>{
  const navigate = useNavigate();
  interface Depotype {
     account_id? : string;
  };
  interface Validate {
     account_id : string[],
  };
  const [Depodata,setDepoData] = useState<Depotype|null>(null); 
  const [validate,setValidate] = useState<Validate|null>(null);
    const onChangeHandaler = (e:React.ChangeEvent<HTMLInputElement>) => {
         const value  = e.target.value;
         const id = e.target.id;
           setDepoData((pre)=>{
             return {...pre,[id]:value}
           });
    };
 const DepoRunner  = async () => {
  try{
      const Res = await API.post('/account/mdeposit',Depodata,{
        headers:{'Accept':'application/json'},withCredentials:true,
      });
      console.log(Res)
      if(Res.status === 200){
         navigate('/manager/confirmdeposit',{state:{account_id: Depodata?.account_id}});
      };
  }catch(error){
      if(axios.isAxiosError(error)){
         setValidate(error.response?.data.errors);
      }
  }
 };
    return(
         <div className="bg-[#002b74] h-[100vh]">
               <Mheader/>
               <div className="flex justify-center mt-[80px]">
                <form onSubmit={(e)=>{
                   e.preventDefault();
                   DepoRunner();

                }}>
                            <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-2xl max-w-md">
          <h2 className="text-white text-xl font-semibold mb-4">Manage Deposits</h2>
        <div>
              <label className="text-white/70 text-sm">Client account id</label>
              <input
              onChange={onChangeHandaler}
              id='account_id'
                type="text"
                placeholder="client account id..."
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
              <small className="text-red-500 font-semibold">{validate?.account_id}</small>
            </div>


          <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold w-full py-2 rounded-lg shadow-lg transition mt-[30px]">
            View Deposits
          </button>
        </div>
        </form>
                </div>
         </div>
    );
};
export default Mdeposit;