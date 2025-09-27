import React from "react";
import { NavLink } from "react-router";
import API from "../../API/axios";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";
const  HelpNsupport:React.FC = () => {
    interface Datatype {
         phone?: string,
         message?:string,
    };
    interface Validatetype {
        message : string,
        phone : string,
    };
    const [data,setData] = useState<Datatype|null>(null);
    const [validate,setValidate] = useState<Validatetype|null>(null);
    const navigate = useNavigate();
    const onChangeHandaler = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const value = e.target.value;
        const id = e.target.id;
        setData((pre) => {
            return { ...pre, [id]: value };
        });
    };
   const Runner = async() =>{
       try{
        const Res = await API.post('/account/customerservice',data,{headers:{'Accept':'application/json'},withCredentials:true});
        console.log(Res);
        if(Res.status === 200){
              navigate('/useraccount',{state:{message:'successfully sent'}});
        }
         
    }catch(error){
         if(axios.isAxiosError(error)){
               setValidate(error.response?.data.errors)
         }
    };
   };

     return(
         <div>
                   <div className="bg-[#002b74] h-[100vh]">
                    <div className="flex justify-center">
                        <div className="w-[430px] h-[580px] bg-[white] mt-[100px] rounded-[5px] shadow-2xl
                        min-[640px]:h-[600px]
                        ">
                             <div className="flex justify-between items-center mt-[20px]">
                                   <div className="text-[3.5vw] font-semibold ml-[20px] 
                                   min-[640px]:text-[3vw]
                                   min-[768px]:text-[2.5vw]
                                   min-[1024px]:text-[2vw]
                                   min-[1280px]:text-[1.5vw]
                                   min-[1560px]:text-[1.2vw]
                                   min-[1920px]:text-[1vw]
                                   ">Leave a message for us</div>
                                   <NavLink to={'/useraccount'}><div><i className="fa-solid fa-arrow-right font-semibold mr-[20px] text-[3.5vw]
                                   min-[640px]:text-[2.5vw]
                                   min-[768px]:text-[2.5vw]
                                   min-[1024px]:text-[2vw]
                                   min-[1280px]:text-[1.5vw]
                                   min-[1560px]:text-[1.2vw]
                                   min-[1920px]:text-[1vw]
                                   "></i></div></NavLink>
                                   </div>
                              <form onSubmit={(e)=>{
                                 e.preventDefault();
                                 Runner();
                              }}>
                                         <div className='flex flex-col mt-[40px] ml-[30px] gap-[10px] '>
                                             <label htmlFor="phone" className="font-semibold text-[3vw]
                                             min-[768px]:text-[2vw]
                                             min-[1024px]:text-[1.5vw]
                                              min-[1280px]:text-[1.1vw]
                                              min-[1560px]:text-[1vw]
                                               min-[1920px]:text-[0.8vw]
                                             ">Mobile Phone</label>
                                             <div><input type='text' placeholder="phone..." className="pl-[10px] w-[200px] h-[40px] rounded-[4px] border" onChange={onChangeHandaler} id='phone'/ ></div>
                                             <small className="text-red-500">{validate?.phone[0]}</small>
                                         </div>
                                          <div className='flex flex-col mt-[30px] ml-[30px] gap-[10px] '>
                                             <label htmlFor="message" className="font-semibold text-[3vw]
                                             min-[768px]:text-[2vw]
                                              min-[1024px]:text-[1.5vw]
                                              min-[1280px]:text-[1.1vw]
                                               min-[1560px]:text-[1vw]
                                               min-[1920px]:text-[0.8vw]
                                             ">Your problems</label>
                                             <small className="text-red-500">{validate?.message[0]}</small>
                                             <div><textarea className="w-[350px] h-[200px] border rounded-[4px] pl-[10px] pt-[7px]" id='message' placeholder="text a message .." onChange={onChangeHandaler}></textarea></div>
                                         </div>
                                         <div className="flex justify-center mt-[30px]"><input type="submit" value={'Submit'} className="w-[120px] h-[35px] border rounded-[7px] bg-[#002b74] text-[white]"/></div>
                              </form>
                        </div>
                        </div>
                   </div>
         </div>
     );
};
export default HelpNsupport;