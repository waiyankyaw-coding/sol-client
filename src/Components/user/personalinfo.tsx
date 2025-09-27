import React from "react";
import { NavLink } from "react-router";
import API from "../../API/axios";
import axios from "axios";
import { useState,useEffect } from "react";
const Pinfo:React.FC = () => {
const [Info,setInfo] = useState<Infodata|null>(null);
interface Infodata {
      id:string,
      name:string,
      phone:string,
      email:string,
      location:string,
      image:string,
};
useEffect(()=>{

       const Runner = async()=>{
   try{ const Res = await API.get('/account/info',{
            headers:{
                'Accept' : 'application/json'
            }
          }
        );
        setInfo(Res.data.data);
    }catch(error){
        if(axios.isAxiosError(error)){
            console.log(error);
        };
    };
       };
       Runner();
},[]);

    return(
        <div>
                <div className="h-[100vh] bg-[#002B74]">
                     <div className="flex justify-center">
                       <div className="w-[430px] h-[600px] bg-[white] mt-[100px] rounded-[7px] shadow-2xl
                       min-[1920px]:w-[500px]
                       ">
                        <div className="flex justify-between items-center">
                        <div><h1 className="text-[4vw] font-bold p-[20px]
                        min-[640px]:text-[3vw]
                        min-[768px]:text-[2.5vw]
                        min-[1280px]:text-[2vw]
                        min-[1560px]:text-[1.5vw]
                        min-[1920px]:text-[1.2vw]
                        ">Account informations</h1></div>
                       <NavLink to={'/useraccount'}> <div className="mr-[30px] cursor-pointer"><i className="fa-solid fa-arrow-right text-[4vw] pt-[10px]
                       min-[640px]:text-[3.5vw]
                       min-[768px]:text-[3vw]
                       min-[1280px]:text-[1.8vw]
                       min-[1560px]:text-[1.3vw]
                       min-[1920px]:text-[1.2vw]
                        "></i></div></NavLink>
                        </div>
                             <div className="flex flex-row-reverse justify-center mt-[40px] ">
                                <div>
                                  {/* profle image */}
                                   <div className="flex justify-center items-center  mr-[30px]">
                                          <img src={Info?.image ?  `http://localhost:8000/userprofiles/${Info.image}` : "../src/assets/Images/blank-profile-picture-973460_1280.png" } alt="profile_image" className="w-[90px] rounded-[50%] mt-[30px] border"/> 
                                   </div>
                                   </div>
                                   <div className="ml-[30px]">
                                   {/* name */}
                                   <div>
                                      <input type='text' value={Info ? Info?.name : 'loading...'} disabled className="w-[150px] h-[35px] border  text-center rounded-[7px] mt-[30px] p-[10px] bg-[#E4E6E7]"/>
                                   </div>
                                   {/* email */}
                                   <div>
                                      <input type='text' value={Info ? Info.phone: 'loading...'} disabled className="w-[190px] h-[35px] border  text-center rounded-[7px] mt-[30px] p-[10px] bg-[#E4E6E7]"/>
                                   </div>
                                   {/* phone */}
                                    <div>
                                      <input type='text' value={Info ? Info.email: 'loading...'} disabled className="w-[220px] h-[35px] border  text-center rounded-[7px] mt-[30px] p-[10px] bg-[#E4E6E7]"/>
                                   </div>
                                   {/* location */}
                                   <div>
                                      <input type='text' value={Info?.location ? Info.location: 'user is not update loaction.'} disabled className="w-[250px] h-[35px] border  text-center rounded-[7px] mt-[30px] p-[10px] bg-[#E4E6E7]"/>
                                   </div>
                                   </div>
                             </div>
                             <div className="flex justify-center">
                               <div className="w-[350px] h-[1px] mt-[50px] bg-[black]"></div>
                               </div>
                                <div className="flex justify-center mt-[60px] gap-[30px]">
                                      <NavLink to={'/useraccount/personal/edit'}><div className="w-[100px] h-[30px] bg-[#002B74] rounded-[5px] text-center text-[white] pt-[3px] cursor-pointer">Edit Profile</div></NavLink>
                                     <NavLink to={'/transfer/changepassword'}> <div className="w-[200px] h-[30px] bg-[#002B74] rounded-[5px] text-center text-[white] pt-[3px] cursor-pointer">Change Password</div></NavLink>
                                    
                                </div>
                       </div> 
                       </div>
                </div>
        </div>
    );
};
export default Pinfo;