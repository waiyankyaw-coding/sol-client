import React from "react";
import Mheader from "./M-header";
import { useState } from "react";
import API from "../../../API/axios";
import axios from "axios";
import { useNavigate } from "react-router";
const Mwithdraw:React.FC  = ()=>{

    interface Wdrawtype {
       account_id? : string;
    };
    interface Validate {
       account_id : string[],
    };
    const navigate = useNavigate();
   const [Wdrawdata,setWdrawData] = useState<Wdrawtype|null>(null); 
    const [validate,setValidate] = useState<Validate|null>(null);
      const onChangeHandaler = (e:React.ChangeEvent<HTMLInputElement>) => {
           const value  = e.target.value;
           const id = e.target.id;
             setWdrawData((pre)=>{
               return {...pre,[id]:value}
             });
      };
       const WdrawRunner  = async () => {
  try{
      const Res = await API.post('/account/mwithdraw',Wdrawdata,{
        headers:{'Accept':'application/json'},withCredentials:true,
      });
      console.log(Res)
      if(Res.status === 200){
         navigate('/manager/confirmwithdraw',{state:{account_id: Wdrawdata?.account_id}});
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
                     WdrawRunner()
;                  }}>
                        <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-2xl max-w-md">
          <h2 className="text-white text-xl font-semibold mb-4">Manage Withdraw</h2>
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
            View Withdraw
          </button>
        </div>
        </form>
                </div>
         </div>
    );
};
export default Mwithdraw;