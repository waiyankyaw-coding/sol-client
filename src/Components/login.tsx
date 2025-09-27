import React from "react";
import { NavLink } from "react-router";
import { useState } from "react";
import API from "../API/axios";
import { useNavigate } from "react-router";
import axios from "axios";
import { useEffect } from "react";
import AuthContext from "../Context/AuthContext";
import { useContext } from "react";
import { useLocation } from "react-router";
const Login:React.FC  = () => {
     const location = useLocation();
  const successMessage = location.state?.message;
    const { refresh,role,auth } = useContext(AuthContext);
    const navigate = useNavigate();
    interface LoginData {
        email : string,
        password: string,
    };
    interface LoginErrors {
        email: string[],
        password:string[],
    }
const [loginData,setLoginData] = useState<LoginData>({} as LoginData );
const [loginErrors,setLoginErrors] = useState<LoginErrors>({} as LoginErrors);
    const Onchangehandler = (e:React.ChangeEvent<HTMLInputElement>) => {
const value = e.target.value;
const id = e.target.id;

                setLoginData((pre)=>{
                    return  {...pre,[id]:value}
                })
    };
// const getCookie = (name: string): string | null => {
//   const value = `; ${document.cookie}`;
//   const parts = value.split(`; ${name}=`);
//   if (parts.length === 2) return decodeURIComponent(parts.pop()!.split(';').shift()!);
//   return null;
// };
useEffect(()=>{
 API.get('/sanctum/csrf-cookie');
},[])

const LoginDataPaostingToServer =async () =>{
    try{
       

     const res = await API.post('/login',loginData,{
        headers:{
            'Accept': 'application/json',
            // 'X-XSRF-TOKEN' : getCookie('XSRF-TOKEN'),
        },withCredentials:true
     });
  if(res.status === 200){        
          await refresh();
  };
    }catch(error){
        if(axios.isAxiosError(error)){
           setLoginErrors ( error.response?.data.errors);
  
        }
      
    };
};
useEffect(()=>{
              // authurisation 
            if(auth.authenticated && role==='user'){
                navigate('/lobby');
            };
            if( auth.authenticated && role ==='manager' || auth.authenticated && role ==='agent'){
                navigate('/manager/home');
            };            
},[role,navigate,auth])



    return(
        <div className="login-container">
            
                <div className="bg-gradient-to-l from-[#eaecc6] to-[#2bc0e4]  h-[100vh] flex flex-col justify-center items-center    ">
                    {/* password changes message */}
                    <div className="mt-[40px] text-red-500
                    
                    ">{successMessage? successMessage : null}</div>
                      <div className="
                      bg-[#516395]/30 w-[350px] h-[580px] mt-[70px] backdrop-blur-md rounded-[7px] border border-white/10 shadow-2xl 
                      min-[640px]:w-[420px]
                      min-[1024px]:w-[600px]
                      min-[1920px]:mt-[70px]
                       ">
                          
                      
                               <div>
                                     <form onSubmit={(e)=>{
                                                       e.preventDefault()
                                           LoginDataPaostingToServer();
                             
                                            

                                    
                                     }}>
                                        <div className="flex flex-col items-center justify-center">
                                          
                                              < div className="">
                                               
                                                   <div className="
                                                   h-[50px] text-center text-[5.6vw] font-bold text-white pt-[20px]
                                                   min-[640px]:text-[5vw]
                                                   min-[768px]:text-[4vw]
                                                   min-[1024px]:text-[3vw]
                                                   min-[1280px]:text-[2vw]
                                                   min-[1920px]:text-[1.3vw]
                                                   "><h1>Sol is always with you</h1></div>
                                                </div>

                                            <div className="
                                            mt-[50px]
                                            min-[500px]:mt-[40px]
                                            min-[1024px]:mt-[50px]
                                            ">
                                                <div><label htmlFor="email" className="
                                                ml-[20px] text-[5vw] text-white font-bold font-mono
                                                min-[500px]:text-[3.5vw] 
                                                min-[640px]:text-[2.5vw]
                                                min-[1024px]:text-[2w]
                                                min-[1280px]:text-[1.8vw]
                                                min-[1920px]:text-[1.2vw]
                                                ">Email</label></div>
                                            <input type="text" id="email"  placeholder="Email ..."
                                              onChange={Onchangehandler}
                                             className="
                                            w-[300px] h-[50px] bg-white/20 text-white font-bold border border-white/30 backdrop-blur-md rounded-[10px] shadow-2xl pl-[30px] mt-[12px]  focus:outline-white/40 focus:outline-1
                                            min-[500px]:text-[3vw]
                                            min-[640px]:text-[2vw]
                                            min-[1024px]:w-[400px] min-[1024px]:text-[1.5vw]
                                            min-[1280px]:text-[1.2vw]
                                            min-[1920px]:text-[0.9vw]
                                            " / >
                                                  { loginErrors?.email&& <div className="mt-[10px] pl-[20px] border border-white/30 rounded-[7px] shadow-2xl ml-[0px] bg-white/20 backdrop-blur-md  
                                                        
                                                  ">
                                                            <p className="
                                                            text-[red] text-[2vw]
                                                            min-[500px]:text-[2.6vw]
                                                            min-[640px]:text-[2.3vw]
                                                            min-[768px]:text-[1.8vw]
                                                            min-[1024px]:text-[1.4vw]
                                                            min-[1280px]:text-[1vw]
                                                            min-[1920px]:text-[0.7vw]
                                                            ">{loginErrors?.email}</p>
                                                      </div> }
                                            </div>
                                                        

                                                <div className="mt-[40px]">
                                                <div><label htmlFor="password" className="
                                                ml-[20px] text-[5vw] text-white font-bold font-mono
                                                min-[500px]:text-[3.5vw]
                                                min-[640px]:text-[2.5vw]
                                                min-[1024px]:text-[2vw]
                                                min-[1280px]:text-[1.8vw]
                                                min-[1920px]:text-[1.2vw]
                                                ">Password</label></div>
                                            <input type="password" id="password"  placeholder="Password ..." 
                                            onChange={Onchangehandler}
                                            className="
                                            w-[300px] h-[50px] bg-white/20 text-white font-bold border border-white/30 backdrop-blur-md rounded-[10px] shadow-2xl pl-[30px] mt-[12px]  focus:outline-white/40 focus:outline-1
                                            min-[500px]:text-[3vw]
                                            min-[640px]:text-[2vw]
                                            min-[1024px]:w-[400px] min-[1024px]:text-[1.5vw]
                                            min-[1280px]:text-[1.2vw]
                                            min-[1920px]:text-[0.9vw]
                                            " / >
                                                  { loginErrors?.password&& <div className="mt-[10px] pl-[20px] border border-white/30 rounded-[7px] shadow-2xl ml-[0px] bg-white/20 backdrop-blur-md">
                                                            <p className="
                                                            text-[red] text-[2vw]
                                                            min-[500px]:text-[2.6vw]
                                                            min-[640px]:text-[2.3vw]
                                                            min-[768px]:text-[1.8vw]
                                                            min-[1024px]:text-[1.4vw]
                                                            min-[1280px]:text-[1vw]
                                                            min-[1920px]:text-[0.7vw]
                                                            ">{loginErrors?.password}</p>
                                                      </div> }
                                            </div>

                                            <div className="mt-[40px] hover:scale-110 transition-all duration-[0.5s] ease-in-out "><input value="Login" type="submit" className="
                                            w-[100px] h-[40px] bg-white/20 border border-white/40 shadow-2xl backdrop-blur-md rounded-[10px] text-white font-bold text-center 
                                            min-[1024px]:w-[150px]
                                            "/ ></div>

                                            </div>
                                     </form>
                               </div>
                                              <div className="mt-[30px] ">
                                                 <div className="flex gap-[6px] justify-center items-center"><p className="
                                                 min-[500px]:text-[3.1vw]
                                                 text-white text-[4vw] p-[12px]
                                                 min-[640px]:text-[2.5vw]
                                                 min-[1024px]:text-[1.5vw]
                                                 min-[1280px]:text-[1.2vw]
                                                 min-[1536px]:text-[1.1vw]
                                                 min-[1920px]:text-[1vw]
                                                 ">You don't have an account ?</p><NavLink to={'/signup'}><div className="
                                                 w-[85px] h-[30px] bg-white/20 backdrop-blur-md rounded-[7px] text-white border border-white/30 text-center p-[2px] hover:scale-110 duration-[0.4s] transition-all ease-in-out
                                                 min-[1024px]:w-[100px]
                                                 ">Sign up</div></NavLink></div>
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
                        min-[500px]:text-[3.1vw]
                        text-black/50 text-[4vw]
                        min-[640px]:text-[2.3vw]
                        min-[1024px]:text-[1.7vw]
                        min-[1280px]:text-[1.3vw] min-[1280px]:p-[20px]
                        min-[1536px]:text-[1.2vw]
                        min-[1920px]:text-[1vw]
                        ">Beacuse you deserve more than just a bank.<br/>Sol Bank gives you speed,simplicity and sustainability - all in one smart place.</p>
                        </div>
                       </div>
                      
                </div>
 
        </div>
    );
};
export default Login; 