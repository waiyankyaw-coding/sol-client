import React from "react";
import API from "../../API/axios";
import axios from "axios";
import { useState,useEffect } from "react";
import { NavLink } from "react-router";
import { useNavigate } from "react-router";
const Personaledit:React.FC = ()=>{
    const navigate = useNavigate();
interface Validate {
    errors: {
        image?: string[];         // array of strings
        'info.name'?: string[];
        'info.email'?: string[];
        'info.phone'?: string[];
        'info.location'?: string[];
    };
}

    const [validate,setValidate] = useState<Validate|null>(null);
    const [file,setFile] = useState<File>();
        const fileHandaler =(e:React.ChangeEvent<HTMLInputElement>)=>{
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        };
    };
    const [data,setData] = useState({
             name: '',
        email:'',
        phone:'',
        location:'',
    });

    const onChangeHandaler =(e:React.ChangeEvent<HTMLInputElement>) =>{
           const value = e.target.value;
           const id = e.target.id
               setData((pre)=>{
                return{...pre,[id]:value};
               })
    };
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
const sendToServerData = {info:data,image:file};

     const Runner= async()=>{
     try{
        const Res = await API.post('/account/edit',sendToServerData,{
             headers: { "Content-Type": "multipart/form-data" },withCredentials:true,
        });
        if(Res.status === 200){
             navigate('/useraccount/personal');
        }

     }catch(error){
        if(axios.isAxiosError(error)){
                  setValidate(error.response?.data);
        }
     };
     };

      return(
          <div>
                  <div className="h-[100vh] bg-[#002B74]">
                    <div className="flex justify-center ">
                    <div className="w-[430px] bg-[white] h-[730px]  mt-[100px] rounded-[5px] shadow-2xl]">
                        <form onSubmit={(e)=>{
                             e.preventDefault();
                             Runner();
                               

                                }} encType="multipart/form-data">
                            <div className="ml-[30px] mt-[30px] text-[4vw] font-semibold
                            min-[768px]:text-[3vw]
                            min-[1024px]:text-[2vw]
                            min-[1280px]:text-[1.8vw]
                            min-[1560px]:text-[1.5vw]
                            min-[1920px]:text-[1.1vw]
                            "><h1>Edit your profile</h1></div>
                              <div className="flex justify-between  items-center mt-[30px]">
                               <div className="flex flex-col justify-center ml-[30px] gap-[10px] "> 
                                <div><label htmlFor="image" className="font-semibold">Select image</label></div>
                                <input type="file" id="image" className=" w-[200px] border rounded-[3px] pl-[10px]"onChange={(e)=>{
                                    fileHandaler(e);
                                    // image preview
                                    const reader = new FileReader();
                                      reader.onload = () => {
                                          const img = document.getElementById('outputimage') as HTMLImageElement | null;
                                          if (img && reader.result) {
                                              img.src = reader.result as string;
                                          } 
                                      };
                                          if (e.target.files && e.target.files[0]) {
                                              reader.readAsDataURL(e.target.files[0]);
                                          }
                                }}/>
                                     <small className="text-red-500">{validate?.errors?.image}</small>
                                </div>
                                <img src={Info?.image? `http://localhost:8000/userprofiles/${Info.image}`:"../../src/assets/Images/blank-profile-picture-973460_1280.png"} id="outputimage" alt="profile_image" className="w-[90px] border rounded-[50%] mr-[50px]"/>
                                
                                 </div>

                                 <div className="flex flex-col gap-[10px] ml-[30px] mt-[10px]">
                                       <label htmlFor="name" className="font-semibold">Name</label>
                                       <input type="text" id="name"  placeholder={Info?.name} className="w-[200px] border h-[35px] rounded-[4px] pl-[10px]" onChange={onChangeHandaler}/>
                                       <small className="text-red-500">{validate?.errors["info.name"]}</small>
                                 </div>
                                  <div className="flex flex-col gap-[10px] ml-[30px] mt-[10px]">
                                       <label htmlFor="email" className="font-semibold">Email</label>
                                       <input type="text"  id="email" placeholder={Info?.email}  className="w-[220px] border h-[35px] rounded-[4px] pl-[10px]" onChange={onChangeHandaler}/>
                                       <small className="text-red-500">{validate?.errors["info.email"]}</small>
                                 </div>
                                  <div className="flex flex-col gap-[10px] ml-[30px] mt-[10px]">
                                       <label htmlFor="phone" className="font-semibold">Phone</label>
                                       <input type="text" placeholder={Info?.phone} id="phone" className="w-[260px] border h-[35px] rounded-[4px] pl-[10px]"onChange={onChangeHandaler}/>
                                       <small className="text-red-500">{validate?.errors?.["info.phone"]}</small>
                                 </div>
                                  <div className="flex flex-col  gap-[10px] ml-[30px] mt-[10px]">
                                       <label htmlFor="location" className="font-semibold">Location</label>
                                       <input type="text" placeholder={Info?.location}  id="location" className="w-[300px] border h-[35px] rounded-[4px] pl-[10px]"onChange={onChangeHandaler}/>
                                       <small className="text-red-500">{validate?.errors?.["info.location"]}</small>
                                 </div>
                                 <div className="flex justify-center gap-[100px] mt-[50px]
                                 min-[768px]:mt-[40px]
                                 ">
                                       <NavLink to={'/useraccount'}><input type="button" value='Cancle' className="w-[100px] h-[30px] bg-[#002b74] text-[white] rounded-[5px]"/></NavLink>
                                       <input type="submit" value='Save' className="w-[100px] h-[30px] bg-[#002b74] text-[white] rounded-[5px]"/>
                                        
                                 </div>
                        </form>
                        </div>
                        </div>
                  </div>
          </div>
      );
};
export default Personaledit;