import React from "react";
import API from "../../API/axios";
import axios from "axios";
import { NavLink, useNavigate } from "react-router";
import { useState } from "react";
const Changepassword:React.FC = () =>{
       // data type
       interface DataType {
              currentPassword?: string;
              newPassword?: string;
              confirmNewPassword?:string;
       };
       interface Validate {
                 currentPassword: string[],
                 newPassword : string[],
                 confirmNewPassword :string[]
       };
       const navigate = useNavigate();
       const [data,setData] = useState<DataType>();
       const [validate,setValidate] = useState<Validate|null>(null);
       const onChangeHandaler = (e:React.ChangeEvent<HTMLInputElement>) =>{
               const value = e.target.value;
               const id = e.target.id;
                setData((pre)=>{
                     return{...pre,[id]:value}
                });
       };
// send to server
  const Runner = async() => {
  try{ const Res =  await API.post('/account/changepassword',data,{
              headers:{
                     'Accept' : 'application/json',
              },withCredentials:true,
        })
        if(Res.status === 200){
            navigate('/login',{state:{message:'Password is successfully change. pleasw login again.'}});   
            window.location.reload();
        }
       }catch(error){
             if(axios.isAxiosError(error)){
               setValidate(error.response?.data.errors);
             }
        };
        
  };

       return(
       <div>
                  <div className="h-[100vh] bg-[#002b74]">
                        <div className="flex justify-center">
                                <div className="bg-[white] h-[550px] w-[430px] rounded-[5px] shadow-2xl mt-[150px]">
                                   <div className="flex justify-between items-center mt-[20px]">
                                   <div className="text-[3.5vw] font-semibold ml-[20px] 
                                   min-[768px]:text-[2.5vw]
                                   min-[1024px]:text-[2vw]
                                   min-[1280px]:text-[1.5vw]
                                   min-[1560px]:text-[1.2vw]
                                   min-[1920px]:text-[1vw]
                                   ">Change The Password</div>
                                   <NavLink to={'/useraccount/personal'}><div><i className="fa-solid fa-arrow-right font-semibold mr-[20px] text-[3.5vw]
                                   min-[768px]:text-[2.5vw]
                                   min-[1024px]:text-[2vw]
                                   min-[1280px]:text-[1.5vw]
                                   min-[1560px]:text-[1.2vw]
                                   min-[1920px]:text-[1vw]
                                   "></i></div></NavLink>
                                   </div>

                                   <div>
                                           <form className="ml-[20px] " onSubmit={(e)=>{
                                                  e.preventDefault();
                                                  Runner();
                                           
                                           }}>
                                                   <div className="flex flex-col justify-center gap-[10px] ml-[30px] mt-[40px]">
                                                          <div><label htmlFor="currentPassword">Current password</label></div>
                                                          <input type="password" placeholder="current password..." id='currentPassword' className="w-[300px] h-[40px] border rounded-[5px] pl-[10px]" onChange={onChangeHandaler} />
                                                          <small className="text-red-500">{validate?.currentPassword}</small>
                                                   </div>
                                                    <div className="flex flex-col justify-center gap-[10px] ml-[30px] mt-[20px]">
                                                          <div><label htmlFor="newPassword">New Password</label></div>
                                                          <input type="password" placeholder="new password..." id='newPassword' className="w-[300px] h-[40px] border rounded-[5px] pl-[10px]" onChange={onChangeHandaler} />
                                                           <small className="text-red-500">{validate?.newPassword}</small>
                                                   </div>
                                                    <div className="flex flex-col justify-center gap-[10px] ml-[30px] mt-[20px]">
                                                          <div><label htmlFor="confirmNewPassword">Confirm new password</label></div>
                                                          <input type="password" placeholder="confirm new password..." id='confirmNewPassword' className="w-[300px] h-[40px] border rounded-[5px] pl-[10px]" onChange={onChangeHandaler} />
                                                           <small className="text-red-500">{validate?.confirmNewPassword}</small>
                                                   </div>
                                                   <div className="flex justify-center mt-[40px]">
                                                          <input type="submit" value={'Change'} className="w-[120px] h-[35px] bg-[#002b74] text-[white] rounded-[5px]"/>
                                                   </div>
                                           </form>
                                   </div>

                                </div>
                        </div>
                  </div>
       </div>
       );
};
export default Changepassword;