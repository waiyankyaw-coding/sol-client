import React from "react";
import Mheader from "./M-header";
import { useLocation } from "react-router";
import API from "../../../API/axios";
import axios from "axios";
import { useState,useEffect } from "react";
import { NavLink } from "react-router";
import { useNavigate } from "react-router";
const Mconfirmwithdraw:React.FC  = ()=>{
    interface DataType {
            
             name?:string,
             image?:string,
             account_id?: string,
             
    };
      const location = useLocation();
  const accountId = location.state?.account_id;
   const Infodata = {
     account_id : accountId,
   };
   interface AmountType {
     amount?: string;
   };
   interface AmountValidate {
      amount: string[],
   };
  const [loading,setLoading] = useState<boolean>(true);
  const [data,setData] = useState<DataType|null>(null);
  const [Amount,setAmount] = useState<AmountType|null>(null);
  const [amountValidate,setAmountValidate] = useState<AmountValidate|null>(null);
  const navigate = useNavigate();
    useEffect(()=>{
          const Runner = async() =>{
          try{  const Res = await API.post('/account/minfo',Infodata,{
                headers:{'Accept':'application/json'},withCredentials:true,
             });
             setData(Res.data.data[0]);
              
            
            }catch(error){
               
             }finally{setLoading(false)};

          };
          Runner();
    },[]);
const onChangeHadaler = (e:React.ChangeEvent<HTMLInputElement>) => {
     const id = e.target.id;
     const value = e.target.value;
     setAmount((pre)=>{
  return {...pre,[id]:value}
     });
};
const Atoserver = {
      amount:Amount?.amount,
      account_id : data?.account_id 
}
 const Amountsender = async() => {
     try{
          const Res = await API.post('/account/mwdraw',Atoserver,{
            headers:{'Accept':'application/json'},withCredentials:true,
          });
           if(Res.status === 200){
               navigate('/manager/transactions');
           }
     }catch(error){
                if(axios.isAxiosError(error)){
                          if(axios.isAxiosError(error)){
                              setAmountValidate(error.response?.data.errors)
                          }
                     }
     }
 };

    return(
         <div className="bg-[#002b74] h-[100vh]">
               <Mheader/>

                                       { loading && <div>loading.....</div>}
             {  !data && <div className="bg-[#002B74] ">
               
               <div className="flex flex-col justify-center items-center  font-bold text-[white] gap-[30px] cursor-pointer">
                               <div className="mt-[220px]"> SOL ACCOUNT NOT FOUND </div>
                                <NavLink to={'/manager/withdraw'}>  <div className="w-[150px] h-[35px] bg-[white]/80 text-[black] font-bold text-center pt-[5px] text-[3.6vw] rounded-[7px] shadow-2xl shadow-black
                               min-[640px]:text-[2.7vw] min-[640px]:w-[110px]
                               min-[768px]:text-[2.3vw]
                               min-[1024px]:text-[1.6vw]
                               min-[1280px]:text-[1.3vw]
                               min-[1560px]:text-[1vw]
                               min-[1920px]:text-[0.9vw]
                               ">Back</div></NavLink>
                   </div>
                </div>}

            { data &&     <div className="flex justify-center mt-[80px]">
      
                           <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-2xl w-[430px]">
                           <form onSubmit={(e)=>{
                            e.preventDefault();
                            Amountsender();
                           }}>
                           <div className="flex justify-between items-center ">
          <h2 className="text-white text-xl font-semibold ">Manage Transfer</h2>
         <NavLink to={'/manager/withdraw'}><div><i className="fa-solid fa-arrow-right text-white text-xl mr-[10px]"></i></div></NavLink>
          </div>
            <div className="flex flex-col items-center justify-center gap-[10px] mt-[30px]">
                <div> <img src={data?.image ? `http://localhost:8000/userprofiles/${data.image}` :"../.././src/assets/Images/blank-profile-picture-973460_1280.png"} alt="account_image " className="w-[90px] rounded-[5px] border"/></div>
                   <div><h2 className="text-white text-xl ">{data?.name}</h2></div>
            </div>
           <div>
              <label className="text-white/70 text-sm">Amount</label>
              <input
              onChange={onChangeHadaler}
              id='amount'
                type="number"
                placeholder="Amount"
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
              <small className="text-red-500 font-semibold">{amountValidate?.amount}</small>
            </div>
 
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold w-full py-2 rounded-lg shadow-lg transition mt-[30px]">
                Deposit
          </button>
          </form>
        </div>
                </div>}
         </div>
    );
};
export default Mconfirmwithdraw;