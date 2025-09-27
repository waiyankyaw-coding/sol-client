import React from "react";
import API from "../../../API/axios";
import axios from "axios";
import { useEffect,useState } from "react";
import Mheader from "./M-header";
import { useNavigate } from "react-router";
const Mprofile:React.FC = ()=>{
      interface Datatype {
     data : string[],
     depositData:string[],
     profile:{name:string,email:string,phone:string,location:string},
  };
  interface ProfileDataType {
    username?:string|undefined,
    email?:string|undefined,
    phone?:string|undefined,
    location?:string|undefined,
  };
interface validateType {
  username: string[],
  email?:string[],
    phone?:string[],
    location?:string[],
}
  const [data,setData] = useState<Datatype | null>(null);
  const [profileData,setProfileData] = useState<ProfileDataType|null>(null);
  const [validate,setValidate] = useState<validateType|null>(null);
  const navigate = useNavigate();



  useEffect(()=>{
           const Runner = async() => {
               try{
                const Res = await API.get('/account/admin');
                setData(Res.data);
              }catch(error){
                     if(axios.isAxiosError(error)){

                     }
               }

           };
           Runner();
  },[]);
  const onChnageHandaler = (e:React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const id = e.target.id;
    setProfileData((pre)=>{
       return {...pre,[id]:value}
    });
  };

  const ProfileRunner = async() => {
     try{
        const Res = await API.post('/account/profile',profileData,{
          headers:{'Accept':'application/json'},withCredentials:true,
        });
      if (Res.status === 200){
         navigate('/manager/home');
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
                   < div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-2xl w-[400px]">
          <h2 className="text-white text-xl font-semibold mb-4">My Profile</h2>
          <form onSubmit={(e)=>{
             e.preventDefault();
             ProfileRunner();
          }}>
          <div className="space-y-4">
            <div>
              <label className="text-white/70 text-sm">Username</label>
              <input
              onChange={onChnageHandaler}
                type="text"
                id='username'
                placeholder={data?.profile.name}
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
              <small className="text-red-500 font-semibold">{validate?.username}</small>
            </div>
            <div>
              <label className="text-white/70 text-sm">Email</label>
              <input
              onChange={onChnageHandaler}
                type="email"
                id='email'
                placeholder={data?.profile.email}
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
              <small className="text-red-500 font-semibold">{validate?.email}</small>
            </div>
             <div>
              <label className="text-white/70 text-sm">Phone</label>
              <input
              onChange={onChnageHandaler}
                type="text"
                id='phone'
                placeholder={data?.profile.phone}
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
              <small className="text-red-500 font-semibold">{validate?.phone}</small>
            </div>
             <div>
              <label className="text-white/70 text-sm">Location</label> 
              <input
              onChange={onChnageHandaler}
                type="text"
                id='location'
               placeholder={data? data.profile.location : 'user is not provide location..'}
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
              <small className="text-red-500 font-semibold">{validate?.location}</small>
            </div>
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold w-full py-2 rounded-lg shadow-lg transition">
              Save Changes
            </button>
          </div>
     </form>
          
        </div>
             </div>

         </div>
     );
};
export default Mprofile;