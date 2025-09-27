import React from "react";
import { useParams } from "react-router";
import { useState,useEffect } from "react";
import API from "../../API/axios";
import axios from "axios";
import { NavLink } from "react-router";
const Slip:React.FC = () => {
    interface ReceiptData {
        id:number,
        amount:string,
        created_at:string,
        updated_at:string,
        sender_id:string,
        sender_name:string,
        transaction_code:string,
        note:string,
        receiver_id:string
    };
 const tsCode = {code:useParams().transactioncode};
 const[receipt,setReceipt] = useState<ReceiptData[]>();
     useEffect(()=>{
              const codeSender = async() =>{
                      try{     const res = await API.post('transfer/receipt',tsCode,{
                        headers:{
                            'Accept':'application/json',
                        },withCredentials:true
                      });
                      setReceipt(res.data.receipt);
                      }catch(error){
                         if(axios.isAxiosError(error)){

                         };
                      }
              };
              codeSender();
     },[]);
     // date formater function
function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
const date =  receipt?.[0].updated_at;
 

    return(
        <div>
               <div className="h-[100vh] bg-[#002B74]">
                <div className="flex flex-col gap-[30px] justify-center items-center ">
                      <div className="w-[400px] h-[70vh] bg-[white] mt-[100px] rounded-[7px] shadow-2xl
                      min-[1920px]:w-[450px] min-[1920px]:h-[75vh]
                      
                      "> 
                          <div>
                             <div className="ml-[30px] mt-[20px] text-[3.5vw] font-semibold
                             min-[640px]:text-[3vw]
                             min-[768px]:text-[2.5vw]
                             min-[1024px]:text-[2vw]
                             min-[1280px]:text-[1.5vw]
                             min-[1560px]:text-[1.2vw]
                             min-[1920px]:text-[1.1vw]
                             ">Sol receipt</div>
                             <div className="ml-[30px] text-[2.5vw]
                              min-[640px]:text-[2vw]
                              min-[1024px]:text-[1.5vw]
                              min-[1280px]:text-[1.2vw]     
                              min-[1560px]:text-[1vw] 
                              min-[1920px]:text-[0.9vw]              
                                        ">{formatDate(date ?? "")}</div>
                          </div>
                             <div className="flex justify-center mt-[20px]">
                                <div className="flex justify-center items-center gap-[10px]">
                                     <h1 className="font-semibold">Completed</h1>
                                      <div><i className="fa-solid fa-circle-check text-[#05cf05]"></i></div>
                                      </div>
                             </div>

                               <div className="flex justify-center mt-[10px]">
                                    <div><h1 className="text-[6vw] font-serif font-semibold
                                    min-[768px]:text-[5vw]
                                    min-[1024px]:text-[3.5vw]
                                    min-[1280px]:text-[2.5vw]
                                    ">$ {receipt?.[0].amount}</h1></div>
                               </div>
                                     
                                  <div>
                                       <div className="ml-[30px] mt-[30px]">
                                               <div className="flex justify-between items-center">
                                                       <div className="text-[3vw] opacity-80
                                                        min-[640px]:text-[2.3vw]
                                                        min-[768px]:text-[2vw]
                                                        min-[1024px]:text-[1.5vw]
                                                        min-[1280px]:text-[1.2vw]
                                                        min-[1560px]:text-[1vw]
                                                        min-[1920px]:text-[0.8vw]
                                                        ">Transaction Id </div>
                                                       <div className="mr-[30px] text-[3vw] font-semibold
                                                       min-[640px]:text-[2.3vw]
                                                       min-[768px]:text-[2vw]
                                                       min-[1024px]:text-[1.5vw]
                                                       min-[1280px]:text-[1.2vw]
                                                       min-[1560px]:text-[1vw]
                                                       min-[1920px]:text-[0.8vw]
                                                       ">{receipt?.[0].transaction_code}</div>
                                               </div>

                                               <div className="flex justify-between items-center mt-[20px]">
                                                       <div className="text-[3vw] opacity-80 
                                                       min-[640px]:text-[2.3vw]
                                                       min-[768px]:text-[2vw]
                                                       min-[1024px]:text-[1.5vw]
                                                       min-[1280px]:text-[1.2vw]
                                                       min-[1560px]:text-[1vw]
                                                       min-[1920px]:text-[0.8vw]
                                                       ">Sender Name </div>
                                                       <div className="mr-[30px] text-[3vw] font-semibold
                                                       min-[640px]:text-[2.3vw]
                                                       min-[768px]:text-[2vw]
                                                       min-[1024px]:text-[1.5vw]
                                                       min-[1280px]:text-[1.2vw]
                                                       min-[1560px]:text-[1vw]
                                                       min-[1920px]:text-[0.8vw]
                                                       ">{receipt?.[0].sender_name}</div>
                                               </div>
                                               <div className="flex justify-between items-center mt-[20px]">
                                                       <div className="text-[3vw] opacity-80 
                                                       min-[640px]:text-[2.3vw]
                                                       min-[768px]:text-[2vw]
                                                       min-[1024px]:text-[1.5vw]
                                                       min-[1280px]:text-[1.2vw]
                                                       min-[1560px]:text-[1vw]
                                                       min-[1920px]:text-[0.8vw]
                                                       ">Transfer From </div>
                                                       <div className="mr-[30px] text-[3vw] font-semibold
                                                       min-[640px]:text-[2.3vw]
                                                       min-[768px]:text-[2vw]
                                                       min-[1024px]:text-[1.5vw]
                                                       min-[1280px]:text-[1.2vw]
                                                       min-[1560px]:text-[1vw]
                                                       min-[1920px]:text-[0.8vw]
                                                       ">{receipt?.[0].sender_id}</div>
                                               </div>
                                               <div className="flex justify-between items-center mt-[20px]">
                                                       <div className="text-[3vw] opacity-80 
                                                       min-[640px]:text-[2.3vw]
                                                       min-[768px]:text-[2vw]
                                                       min-[1024px]:text-[1.5vw]
                                                       min-[1280px]:text-[1.2vw]
                                                       min-[1560px]:text-[1vw]
                                                       min-[1920px]:text-[0.8vw]
                                                       ">Transfer To </div>
                                                       <div className="mr-[30px] text-[3vw] font-semibold
                                                       min-[640px]:text-[2.3vw]
                                                       min-[768px]:text-[2vw]
                                                       min-[1024px]:text-[1.5vw]
                                                       min-[1280px]:text-[1.2vw]
                                                       min-[1560px]:text-[1vw]
                                                       min-[1920px]:text-[0.8vw]
                                                       ">{receipt?.[0].receiver_id}</div>
                                               </div>
                                               <div className="flex justify-between items-center mt-[20px]">
                                                       <div className="text-[3vw] opacity-80
                                                       min-[640px]:text-[2.3vw]
                                                       min-[768px]:text-[2vw]
                                                       min-[1024px]:text-[1.5vw]
                                                       min-[1280px]:text-[1.2vw]
                                                       min-[1560px]:text-[1vw]
                                                       min-[1920px]:text-[0.8vw]
                                                        ">Fee </div>
                                                       <div className="mr-[30px] text-[3vw] font-semibold
                                                       min-[640px]:text-[2.3vw]
                                                       min-[768px]:text-[2vw]
                                                       min-[1024px]:text-[1.5vw]
                                                       min-[1280px]:text-[1.2vw]
                                                       min-[1560px]:text-[1vw]
                                                       min-[1920px]:text-[0.8vw]
                                                       ">Free</div>
                                               </div>
                                               <div className="flex justify-between items-center mt-[20px]">
                                                       <div className="text-[3vw] opacity-80 
                                                       min-[640px]:text-[2.3vw]
                                                       min-[768px]:text-[2vw]
                                                       min-[1024px]:text-[1.5vw]
                                                       min-[1280px]:text-[1.2vw]
                                                       min-[1560px]:text-[1vw]
                                                       min-[1920px]:text-[0.8vw]
                                                       ">Amount </div>
                                                       <div className="mr-[30px] text-[3vw] font-semibold
                                                       min-[640px]:text-[2.3vw]
                                                       min-[768px]:text-[2vw]
                                                       min-[1024px]:text-[1.5vw]
                                                       min-[1280px]:text-[1.2vw]
                                                       min-[1560px]:text-[1vw]
                                                       min-[1920px]:text-[0.8vw]
                                                       ">{receipt?.[0].amount} Dollar</div>
                                               </div>
                                               <div className="flex justify-between items-center mt-[20px]">
                                                       <div className="text-[3vw] opacity-80
                                                       min-[640px]:text-[2.3vw]
                                                       min-[768px]:text-[2vw]
                                                       min-[1024px]:text-[1.5vw]
                                                       min-[1280px]:text-[1.2vw]
                                                       min-[1560px]:text-[1vw]
                                                       min-[1920px]:text-[0.8vw]
                                                        ">Note </div>
                                                       <div className="mr-[30px] text-[3vw] font-semibold
                                                       min-[640px]:text-[2.3vw]
                                                       min-[768px]:text-[2vw]
                                                       min-[1024px]:text-[1.5vw]
                                                       min-[1280px]:text-[1.2vw]
                                                       min-[1560px]:text-[1vw]
                                                       min-[1920px]:text-[0.8vw]
                                                       ">{receipt?.[0].note ?? "no reasons"}</div>
                                               </div>
                              
                                           
                                       </div>
                                  </div>   
                                                   {/* underline */}
                                              <div className="mt-[40px] flex justify-center ">
                                                      <div className="h-[1px] bg-[#051229] w-[350px] "></div>
                                                </div>
                                                 <div>
                                                      <div className="ml-[30px] mt-[40px] font-semibold">support</div>
                                                      <div className="flex gap-[10px] items-center ">
                                                      <div><a href="mailto:kieekieepl@gmail.com" target="_blank" className="ml-[30px] text-[2.5vw]
                                                      min-[768px]:text-[2vw]
                                                      min-[1024px]:text-[1.5vw]
                                                      min-[1280px]:text-[1.2vw]
                                                      min-[1560px]:text-[1vw]
                                                      min-[1920px]:text-[0.8vw]
                                                      " >kieekieepl@gmail.com</a></div>
                                                      
                                                      </div>
                                                 </div>
                                  
                      </div>
                         
                         {/* back btn */}
                          <div className="flex justify-center items-center ">
                            <NavLink to={'/transfer/transaction'}><div className="w-[100px] h-[35px] bg-[white] rounded-[5px] shadow-2xl cursor-pointer "><div className="text-center pt-[4px] font-semibold">Done</div></div></NavLink>
                          </div>
                    </div>  
               </div>
        </div>
    );
};
export default Slip;