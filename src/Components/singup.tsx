import React from "react";
import API from "../API/axios";
import {  NavLink} from "react-router";
import { useNavigate } from "react-router";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import AuthContext from "../Context/AuthContext";
import { useContext } from "react";
const Signup:React.FC = () => {
    const {refresh,role,auth} = useContext(AuthContext);
    const navigate = useNavigate();
    const [data,setData] = useState<{}>({
        username:"",
        email:"",
        phone:"",
        password:"",
        confirmPassword:"",
    });
    interface ValidationErrors{
        username?: string[],
        email?:string[],
        phone?: string[],
        password?:string[],
        confirmPassword?:string[]
    }
    
    const [validationErrors,setValidationErrors] = useState<ValidationErrors>({} as ValidationErrors);
    const onChangeHandaler = (e:React.ChangeEvent<HTMLInputElement>)=>{
                          const value = (e.target.value);
                          const id = (e.target.id);             
                            setData((pre)=>{
                            return {...pre,[id]:value}
                            })
    };
// const getCookie = (name: string): string | null => {
//   const value = `; ${document.cookie}`;
//   const parts = value.split(`; ${name}=`);
//   if (parts.length === 2) return decodeURIComponent(parts.pop()!.split(';').shift()!);
//   return null;
// };
 useEffect(()=>{API.get('/sanctum/csrf-cookie')},[]);
 
    const postingFormData =async () => {
        try{

           const res = await API.post('/register',data,{
                headers:{
            'Accept': 'application/json',
            // 'X-XSRF-TOKEN' : getCookie('XSRF-TOKEN'),
        },withCredentials:true
           });
           if(res.status === 200){
    
                   await refresh();
         
  }
        }catch(error){
                 if(axios.isAxiosError(error)){
                    
                    setValidationErrors ( error.response?.data.errors);
                 }
        };
                  
    };
    useEffect(()=>{
                  // authurisation 
                if(auth.authenticated && role==='user'){
                    navigate('/lobby');
                };
                if( auth.authenticated && role ==='manager'){
                    navigate('/manager/home');
                };            
    },[role,navigate,auth])

    return(
    <div className="singup-container">
                 
       
                <div className="bg-gradient-to-l from-[#eaecc6] to-[#2bc0e4]  h-[140vh] flex flex-col justify-center items-center    ">
                      <div className="
                      bg-[#516395]/30 w-[350px]  mt-[150px] backdrop-blur-md rounded-[7px] border border-white/10 shadow-2xl 
                      min-[640px]:w-[420px]
                      min-[1024px]:w-[600px]
                      min-[1536px]:mt-[50px]
                      min-[1920px]:mt-[0px]
                       ">
                      
                               <div>
                                     <form onSubmit={(e)=>{
                                         e.preventDefault();
                                         postingFormData() // this function is posting form datas to server
                                     }}>
                                        <div className="flex flex-col items-center justify-center">
                                              < div className="">
                                                   <div className="
                                                   h-[50px] text-center text-[7vw] font-bold text-white pt-[20px]
                                                   min-[500px]:text-[4.5vw]
                                                   min-[640px]:text-[4vw]
                                                   min-[768px]:text-[3.4vw]
                                                   min-[1024px]:text-[3vw]
                                                   min-[1280px]:text-[2vw]
                                                   min-[1920px]:text-[1.3vw]
                                                   "><h1>Brighten your future with Sol</h1></div>
                                                </div>

                                                         {/* username input */}
                                                 <div className="mt-[50px]">
                                                <div><label htmlFor="username" className="
                                                ml-[20px] text-[5vw] text-white font-bold font-mono
                                                min-[500px]:text-[3.5vw]
                                                min-[640px]:text-[2.5vw]
                                                min-[1024px]:text-[2vw]
                                                min-[1280px]:text-[1.4vw]
                                                min-[1920px]:text-[1.1vw] min-[1920px]:mt-[10px]
                                                ">Username</label></div>
                                            <input type="text" id="username"  placeholder="Username ..."
                                               onChange={onChangeHandaler}
                                            
                                            className=" 
                                            
                                            w-[300px] h-[50px] bg-white/20 text-white font-bold border border-white/30 backdrop-blur-md rounded-[10px] shadow-2xl pl-[30px] mt-[12px]  focus:outline-white/40 focus:outline-1
                                            min-[500px]:text-[3vw]
                                            min-[640px]:text-[2.1vw]
                                            min-[1024px]:w-[400px] min-[1024px]:text-[1.4vw]
                                            min-[1280px]:text-[1.2vw]
                                            min-[1920px]:text-[0.8vw]
                                            " / >
                                                    { validationErrors?.username && <div className="mt-[10px] pl-[20px] border border-white/30 rounded-[7px] shadow-2xl ml-[0px] bg-white/20 backdrop-blur-md">
                                                            <p className="
                                                            text-[red] text-[0.8vw]
                                                            min-[500px]:text-[2.6vw]
                                                            min-[640px]:text-[2.1vw]
                                                            min-[1024px]:text-[1.4vw]
                                                            min-[1280px]:text-[1.1vw]
                                                            min-[1920px]:text-[0.7vw] 
                                                            ">{validationErrors.username?.[0]}</p>
                                                      </div> }
                                            </div>
                                        
                                              {/* email input */}
                                            <div className="mt-[30px]">
                                                <div><label htmlFor="email"
                                                className="
                                                ml-[20px] text-[5vw] text-white font-bold font-mono
                                                min-[500px]:text-[3.5vw]
                                                min-[640px]:text-[2.5vw]
                                                min-[1024px]:text-[2vw]
                                                min-[1280px]:text-[1.4vw]
                                                min-[1920px]:text-[1.1vw]  min-[1920px]:mt-[10px]
                                                ">Email</label></div>
                                            <input type="text" id="email"  placeholder="Email ..." 
                                            onChange={onChangeHandaler}
                                            className="
                                            w-[300px] h-[50px] bg-white/20 text-white font-bold border border-white/30 backdrop-blur-md rounded-[10px] shadow-2xl pl-[30px] mt-[12px]  focus:outline-white/40 focus:outline-1
                                            min-[500px]:text-[3vw]
                                            min-[640px]:text-[2.1vw]
                                            min-[1024px]:w-[400px] min-[1024px]:text-[1.4vw]
                                            min-[1280px]:text-[1.2vw]
                                            min-[1920px]:text-[0.8vw]
                                            " / >
                                                     { validationErrors?.email && <div className="mt-[10px] pl-[20px] border border-white/30 rounded-[7px] shadow-2xl ml-[0px] bg-white/20 backdrop-blur-md">
                                                            <p className="
                                                            text-[red] text-[0.8vw]
                                                            min-[500px]:text-[2.6vw]
                                                            min-[640px]:text-[2.1vw]
                                                            min-[1024px]:text-[1.4vw]
                                                            min-[1280px]:text-[1.1vw]
                                                            min-[1920px]:text-[0.7vw] 
                                                            ">{validationErrors.email?.[0]}</p>
                                                      </div>}
                                            </div>
                                                    {/* phone input */}
                                             <div className="mt-[30px]">
                                                <div><label htmlFor="phone" className="
                                                ml-[20px] text-[5vw] text-white font-bold font-mono
                                                min-[500px]:text-[3.5vw]
                                                min-[640px]:text-[2.5vw]
                                                min-[1024px]:text-[2vw]
                                                min-[1280px]:text-[1.4vw]
                                                min-[1920px]:text-[1.1vw]  min-[1920px]:mt-[10px]
                                                ">Phone</label></div>
                                            <input type="text" id="phone"  placeholder="Phone ..." 
                                             onChange={onChangeHandaler}
                                            className="
                                            w-[300px] h-[50px] bg-white/20 text-white font-bold border border-white/30 backdrop-blur-md rounded-[10px] shadow-2xl pl-[30px] mt-[12px]  focus:outline-white/40 focus:outline-1
                                            min-[500px]:text-[3vw]
                                            min-[640px]:text-[2.1vw] 
                                            min-[1024px]:w-[400px] min-[1024px]:text-[1.4vw]
                                            min-[1280px]:text-[1.2vw]
                                            min-[1920px]:text-[0.8vw]
                                            " / >
                                                       { validationErrors?.phone && <div className="mt-[10px] pl-[20px] border border-white/30 rounded-[7px] shadow-2xl ml-[0px] bg-white/20 backdrop-blur-md">
                                                            <p className="
                                                            text-[red] text-[0.8vw]
                                                            min-[500px]:text-[2.6vw]
                                                            min-[640px]:text-[2.1vw]
                                                            min-[1024px]:text-[1.4vw]
                                                            min-[1280px]:text-[1.1vw]
                                                            min-[1920px]:text-[0.7vw] 
                                                            ">{validationErrors.phone?.[0]}</p>
                                                      </div>}
                                            </div>      

                                                    {/* password input */}
                                                <div className="mt-[30px]">
                                                <div><label htmlFor="password"
                                                 className="
                                                ml-[20px] text-[5vw] text-white font-bold font-mono
                                                min-[500px]:text-[3.5vw]   
                                                min-[640px]:text-[2.5vw]
                                                min-[1024px]:text-[2vw]
                                                min-[1280px]:text-[1.4vw]
                                                min-[1920px]:text-[1.1vw]  min-[1920px]:mt-[10px]
                                                ">Password</label></div>
                                            <input type="password" id="password"  placeholder="Password ..."
                                            onChange={onChangeHandaler}
                                             className="
                                            w-[300px] h-[50px] bg-white/20 text-white font-bold border border-white/30 backdrop-blur-md rounded-[10px] shadow-2xl pl-[30px] mt-[12px]  focus:outline-white/40 focus:outline-1
                                            min-[500px]:text-[3vw]
                                            min-[640px]:text-[2.1vw] 
                                            min-[1024px]:w-[400px] min-[1024px]:text-[1.4vw]
                                            min-[1280px]:text-[1.2vw]
                                            min-[1920px]:text-[0.8vw]
                                            " / >
                                               { validationErrors?.password &&     <div className="mt-[10px] pl-[20px] border border-white/30 rounded-[7px] shadow-2xl ml-[0px] bg-white/20 backdrop-blur-md">
                                                            <p className="
                                                            text-[red] text-[0.8vw]
                                                            min-[500px]:text-[2.6vw]
                                                            min-[640px]:text-[2.1vw]
                                                            min-[1024px]:text-[1.4vw]
                                                            min-[1280px]:text-[1.1vw]
                                                            min-[1920px]:text-[0.7vw]
                                                            ">{validationErrors.password?.[0]}</p>
                                                      </div> }
                                            </div>
                                                     {/* confirm password input*/}
                                             <div className="mt-[30px]">
                                                <div><label htmlFor="confirmpassword" className="
                                                ml-[20px] text-[5vw] text-white font-bold font-mono
                                                min-[500px]:text-[3.5vw]       
                                                min-[640px]:text-[2.5vw]
                                                min-[1024px]:text-[2vw]
                                                min-[1280px]:text-[1.4vw]
                                                min-[1920px]:text-[1.1vw]
                                                ">Confirm Password</label></div>
                                            <input type="password" id="confirmPassword"  placeholder="Confirm Password ..."
                                            onChange={onChangeHandaler}
                                            className="
                                            w-[300px] h-[50px] bg-white/20 text-white font-bold border border-white/30 backdrop-blur-md rounded-[10px] shadow-2xl pl-[30px] mt-[12px]  focus:outline-white/40 focus:outline-1
                                            min-[500px]:text-[3vw]
                                            min-[640px]:text-[2.1vw] 
                                            min-[1024px]:w-[400px] min-[1024px]:text-[1.4vw]
                                            min-[1280px]:text-[1.2vw]
                                            min-[1920px]:text-[0.8vw]
                                            " / >
                                                 { validationErrors?.confirmPassword &&    <div className="mt-[10px] pl-[20px] border border-white/30 rounded-[7px] shadow-2xl ml-[0px] bg-white/20 backdrop-blur-md">
                                                            <p className="
                                                            text-[red] text-[0.8vw]
                                                            min-[500px]:text-[2.6vw]
                                                            min-[640px]:text-[2.1vw]
                                                            min-[1024px]:text-[1.4vw]
                                                            min-[1280px]:text-[1.1vw]
                                                            min-[1920px]:text-[0.7vw]
                                                            ">{validationErrors.confirmPassword?.[0]}</p>
                                                      </div> }
                                            </div>

                                            <div className="mt-[40px] hover:scale-110 transition-all duration-[0.5s] ease-in-out "><input value="Singup" type="submit" className="
                                            w-[100px] h-[40px] bg-white/20 border border-white/40 shadow-2xl backdrop-blur-md rounded-[10px] text-white font-bold text-center cursor-pointer
                                            min-[1024px]:w-[150px]
                                            "/ ></div>

                                            </div>
                                     </form>
                               </div>
                                              <div className="mt-[30px] mb-[30px] ">
                                                 <div className="flex gap-[6px] justify-center items-center"><p className="
                                                 text-white text-[4vw] p-[12px]
                                                 min-[500px]:text-[3.1vw]
                                                 min-[640px]:text-[2.5vw]
                                                 min-[1024px]:text-[1.5vw]
                                                 min-[1280px]:text-[1.3vw]
                                                 min-[1536px]:text-[1.1vw]
                                                 min-[1920px]:text-[0.9vw]
                                                 ">Already have an account ?</p><NavLink to={'/login'}><div className="
                                                 w-[85px] h-[30px] bg-white/20 backdrop-blur-md rounded-[7px] text-white border border-white/30 text-center p-[2px] hover:scale-110 duration-[0.4s] transition-all ease-in-out
                                                 min-[1024px]:w-[100px]
                                                 ">Login</div></NavLink></div>
                                             </div>
                      </div>
                       <div className=" mt-[20px]">
                          <h1 className="
                           text-white font-bold text-[5vw] pb-[10px]
                           min-[640px]:text-[3.3vw]
                           min-[768px]:text-[3vw]
                           min-[1024px]:text-[2vw]
                           min-[1280px]:text-[1.5vw]
                           min-[1920px]:text-[1.2vw]
                           ">Why Sol Bank?</h1>
                       <div className="
                       bg-white/10 p-[12px] w-[350px] border border-white/30 backdrop-blur-md rounded-[7px] shadow-2xl
                       min-[640px]:w-[420px]
                       min-[1024px]:w-[600px]
                       ">
                        <p className="
                        text-black/50 text-[4vw]
                        min-[500px]:text-[3vw]
                        min-[640px]:text-[2.3vw]
                        min-[1024px]:text-[1.7vw]
                        min-[1280px]:text-[1.3vw] min-[1280px]:p-[20px]
                        min-[1536px]:text-[1.2vw]
                        min-[1920px]:text-[1vw]
                        ">We are not just a bank .We are your bright future - clean,digital,and always with you.</p>
                        </div>
                       </div>
                      
                </div>
 
        </div>
    );
};
export default Signup;