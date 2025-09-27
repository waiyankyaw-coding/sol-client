import React from "react";
import { NavLink } from "react-router";
import API from "../../API/axios";
import axios from "axios";
import { useState,useEffect } from "react";
import { useNavigate } from "react-router";
const Transactionhistory:React.FC  = () => {
  const navigate = useNavigate();
 interface DataType {
    id:string,
    created_at:string,
    updated_at:string,
    sender_name:string,
    sender_id:string,
    note:string,
    transaction_code:string
 };
    const [senderdata,setSenderData] = useState<DataType[]>([]);
    const[receiverdata,setReceiverData] = useState<DataType[]>([]);
    const [showin,setShowin] = useState<boolean>(true);
    const[showout,setShowout] = useState<boolean>(false);
  useEffect(()=>{
        const Run = async () => {
             try{
        const Res =await API.get('/transfer/transcation',{
            headers: {'Accept' : 'application/json'}
        });

        setSenderData(Res.data.senderDetails.data);
        setReceiverData(Res.data.receiverDetails.data);

      }catch(error){
         if(axios.isAxiosError(error)){

         }
      };
        };
        Run()
  },[]);;

// date formater function
function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

    return (
         <div className="h-[100vh] bg-[#002B74]">
                        {/* not found state */}
                         { senderdata?.length ===0 && <div className="flex flex-col items-center justify-center gap-[15px]">
                                        <div className="mt-[300px]"><h1 className="text-[white] font-bold text-[4vw]
                                        min-[640px]:text-[3vw]
                                        min-[1024px]:text-[2.5vw]
                                        min-[1280px]:text-[2vw]
                                        min-[1560px]:text-[1.5vw]
                                        min-[1920px]:text-[1.3vw]
                                        ">Transaction not found !</h1></div>
                                 <div>
                                   <NavLink to={'/useraccount'}> <div className="w-[100px] h-[30px] bg-[white] text-center pt-[3px] rounded-[5px]  shadow-black shadow-2xl cursor-pointer">Back</div></NavLink>
                                     </div>
                            </div>}
                            {/* it is transaction details */}
                          { senderdata?.length !== 0 && showin &&    <div className="flex flex-col justify-center items-center  ">
                            <div className="mt-[100px]">
                            <div className="text-[white] font-semibold mb-[10px] text-[4vw]
                            min-[640px]:text-[3.5vw]
                            min-[768px]:text-[3vw]
                            min-[1024px]:text-[2.3vw]
                            min-[1560px]:text-[2vw]
                            min-[1920px]:text-[1.5vw]
                            ">Transaction history (Money Out)</div>
                                 <div className="bg-white w-[400px] h-[500px]  rounded-[7px] shadow-2xl
                                 min-[1280px]:w-[550px]
                                  "> 
                                                  <div >
                                                       {senderdata.map((d)=>{
                                                        return(
                                                            <div key={d.id} className="h-[20px]  pt-[15px] mt-[20px]  " onClick={()=>{
                                                                     navigate(`/transfer/transaction/slip/${d.transaction_code}`);
                                                            }}>
                                                              <div className=" flex justify-between items-center mb-[10px] cursor-pointer hover:bg-[gray]/30 transition-all duration-[0.3s] ease-in-out"> 
                                                                <div className="ml-[15px]">  {formatDate(d.updated_at)} </div> 
                                                                <div className="">{d.transaction_code}</div> 
                                                                <div className="mr-[15px]"> <i className="fa-solid fa-arrow-up-right-from-square text-[#1414d8]"></i></div>
                                                                </div>
                                                              <div className="h-[1px] bg-[black]"></div>
                                                            </div>
                                                            
                                                        );
                                                       })}
                                                  </div>
                                 </div>
                                 </div>
                                 {/* this is controller buttons */}
                                   <div>
                                          <div className="flex justify-center items-center text-[black]  gap-[40px] mt-[40px]
                                          min-[1280px]:gap-[100px]
                                          ">
                                                <div className="w-[200px] h-[35px] bg-[white] shadow-2xl font-semibold flex justify-center items-center rounded-[4px] cursor-pointer" onClick={()=>{setShowin(false),setShowout(true)}}>Money In</div>
                                               <NavLink to={'/useraccount'}><div className="w-[100px] h-[35px] bg-[white] shadow-2xl font-semibold flex justify-center items-center rounded-[4px] cursor-pointer">Back</div></NavLink>
                                          </div>
                                   </div>
                             </div> }

                                                     {/* not found state */}
                         { receiverdata?.length ===0 && showout && <div className="flex flex-col items-center justify-center gap-[15px]">
                                        <div className="mt-[300px]"><h1 className="text-[white] font-bold text-[4vw]
                                        min-[640px]:text-[3vw]
                                        min-[1024px]:text-[2.5vw]
                                        min-[1280px]:text-[2vw]
                                        min-[1560px]:text-[1.5vw]
                                        min-[1920px]:text-[1.3vw]
                                        ">Transaction incoming not found !</h1></div>
                                 <div>
                                   <NavLink to={'/useraccount'}> <div className="w-[100px] h-[30px] bg-[white] text-center pt-[3px] rounded-[5px]  shadow-black shadow-2xl cursor-pointer">Back</div></NavLink>
                                     </div>
                            </div>}
                             {/* this si money  in */}
                              { receiverdata?.length !== 0 && showout &&   <div className="flex flex-col justify-center items-center  ">
                            <div className="mt-[100px]">
                            <div className="text-[white] font-semibold mb-[10px] text-[4vw]
                            min-[640px]:text-[3.5vw]
                            min-[768px]:text-[3vw]
                            min-[1024px]:text-[2.3vw]
                            min-[1560px]:text-[2vw]
                            min-[1920px]:text-[1.5vw]
                            ">Transaction history (Money In)</div>
                                 <div className="bg-white w-[400px] h-[500px]  rounded-[7px] shadow-2xl
                                 min-[1280px]:w-[550px]
                                  "> 
                                                  <div >
                                                       {receiverdata.map((d)=>{
                                                        return(
                                                            <div key={d.id} className="h-[20px]  pt-[15px] mt-[20px]  " onClick={()=>{
                                                                navigate(`/transfer/transaction/slip/${d.transaction_code}`);
                                                            }}>
                                                              <div className=" flex justify-between items-center mb-[10px] cursor-pointer hover:bg-[gray]/30 transition-all duration-[0.3s] ease-in-out"> 
                                                                <div className="ml-[15px]">  {formatDate(d.updated_at)} </div> 
                                                                <div className="">{d.transaction_code}</div> 
                                                                <div className="mr-[15px]"> <i className="fa-solid fa-circle-down text-[#05ad05]"></i></div>
                                                                </div>
                                                              <div className="h-[1px] bg-[black]"></div>
                                                            </div>
                                                            
                                                        );
                                                       })}
                                                  </div>
                                 </div>
                                 </div>
                                 {/* this is controller buttons */}
                                   <div>
                                          <div className="flex justify-center items-center text-[black]  gap-[40px] mt-[40px]
                                          min-[1280px]:gap-[100px]
                                          ">
                                                <div className="w-[200px] h-[35px] bg-[white] shadow-2xl font-semibold flex justify-center items-center rounded-[4px] cursor-pointer" onClick={()=>{setShowout(false),setShowin(true)}}>Money Out </div>
                                               <NavLink to={'/useraccount'}><div className="w-[100px] h-[35px] bg-[white] shadow-2xl font-semibold flex justify-center items-center rounded-[4px] cursor-pointer">Back</div></NavLink>
                                          </div>
                                   </div>
                             </div> }
         </div>
    );
};
export default Transactionhistory;