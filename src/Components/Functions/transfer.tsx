import React from "react";
import { NavLink } from "react-router";
import { useEffect,useState } from "react";
import API from "../../API/axios";
import axios from "axios";
import { useNavigate } from "react-router";

const  Transfers:React.FC = ()=>{
  const navigate = useNavigate();
       interface Userdata{

id: string
 name: string
  phone: string
   email: string
    email_verified_at: string
     role: string
      account_id:string
       created_at: string
        updated_at: string
        balance : string
        image : string
 }; 
 const [account_id,set_account_id] = useState<null|Userdata>(null);
  const [loading,setLoading] = useState<boolean>(true);
  const [error,setError] = useState<string>('');
  const load = loading? 'loading...' : 'loading......'
  const [validateError,setValidateError] = useState<string|null>(null);
    useEffect(()=>{
         const getUserData = async () => {
           try{
            const data =   await API.get('/userdata');
  
           if(data.status === 200){
            set_account_id(data.data.userdata);
           }

           }catch(error){
                      if(axios.isAxiosError(error)){
                        setError(error.response?.data.message);
           
                      }
           }finally{
            setLoading(false);
           };

                    

         };
         getUserData();
    },[]);
   if(error){
      console.log(error)
   };

   // this is account id posting to server process
 const [receiver_account_id,set_receiver_account_id] = useState<string>('');
   const sendToServer = {account_id:receiver_account_id,sender_id:account_id?.account_id};

   const postingAcount_id =async () => {               
     try{ const serverData =  await API.post('/transfer/getreceiverid',sendToServer,{
                headers:{
            'Accept': 'application/json',
        },withCredentials:true
           })
          if(serverData.status === 200){
             navigate('/transfer/info/')
          }
          }catch(error){
               if(axios.isAxiosError(error)){
                  setValidateError(error.response?.data.message);
               }
           };
         
     
   };

     const Submit = (e:React.FormEvent<HTMLFormElement>)=>{
                    e.preventDefault();
                    postingAcount_id();

     
        
     };

     const onChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        set_receiver_account_id(e.target.value)
     };

localStorage.setItem('receiver_account_id', receiver_account_id);

      return(
          <div className="bg-gradient-to-b from-[#002B74] to-[#24243e] h-[100vh] ">
             <div className="">
                  <div className="text-[white] text-[5vw] font-sans font-semibold pt-[30px] pl-[30px]
                  min-[640px]:text-[4.3vw] min-[640px]:pl-[50px]
                  min-[768px]:text-[3.5vw]
                  min-[1280px]:text-[2.5vw] min-[1280px]:pl-[100px]
                  min-[1920px]:text-[2.1vw]
                  ">Sol is everywhere. Let's transfer.</div>
             </div>
                      <div>
                          <div className="min-[1280px]:ml-[130px]
                          min-[1920px]:ml-[370px]
                          ">
                                <img src='../src/assets/Favicon/photo_2025-07-20_00-08-55-removebg-preview.png' className="w-[150px] pt-[80px] pl-[50px] 
                                min-[640px]:w-[230px] min-[640px]:pl-[120px]
                                min-[1024px]:pl-[240px] min-[1024px]:w-[380px]
                                min-[1280px]:w-[360px]
                                min-[1920px]:w-[400px]
                           
                                "/>
                          </div>
                      </div>
            <div className="flex flex-col justify-center items-center pt-[30px]">
                      <div className="bg-[white]/80 w-[400px] h-[350px] backdrop-blur-md border-white/30 shadow-2xl rounded-2xl
                      min-[768px]:w-[530px]
                      min-[1920px]:w-[700px]
                      ">
                            <form className=" pt-[50px] flex flex-col justify-center items-center  cursor-pointer" onSubmit={Submit}>
                                   <div className="flex gap-[20px] items-center" >
                                         <div className="font-semibold">FROM</div>  <input type='text'  value={account_id? account_id.account_id : load} className="w-[270px] h-[35px]   border-[1px]  pl-[20px] rounded-[5px]
                                         min-[768px]:w-[300px]
                                         min-[1920px]:w-[320px]
                                          " disabled/>
                                   </div>
                                   <div className="ml-[20px] flex gap-[20px] items-center mt-[50px]" >
                                      <div className="font-semibold" > TO </div> <input type='text'   placeholder="account id" className="w-[270px] h-[35px] border ] pl-[20px] rounded-[5px] 
                                      min-[768px]:w-[300px]
                                      min-[1920px]:w-[320px]
                                      " onChange={onChange}/>
                                   </div>
                                   {/* this is validation error text */}
                                   <div className="mt-[10px] mb-[20px] flex justify-center items-center ml-[30px]"><small className="text-red-500 font-bold">{validateError}</small></div>

                                   <div className="flex justify-center gap-[40px] items-center cursor-pointer mt-[30px]
                                   min-[768px]:gap-[70px]
                                   min-[1920px]:gap-[100px]
                                   ">
                                        <div className="w-[100px] h-[35px] bg-[#002B74] text-[white] text-center p-[5px] rounded-[7px]"><input type="submit" value='Get info'/></div>
                                      <NavLink to={'/useraccount'}><div className="w-[100px] h-[35px] bg-[#bb2124] text-white text-center  p-[5px] rounded-[7px] cursor-pointer" ><button type="button">Cancle</button></div></NavLink>
                                   </div>
                            </form>
                      </div>
                      <div className="w-[360px]
                      min-[640px]:w-[500px]
                      min-[768px]:w-[600px]
                      min-[1920px]:w-[700px]
                      ">
                              <div className="text-[white] mt-[40px] font-bold
                              min-[640px]:text-[2.8vw] min-[640px]:mt-[60px]
                              min-[768px]:text-[2.5vw]
                              min-[1024px]:text-[2vw]
                              min-[1280px]:text-[1.6vw]
                              min-[1920px]:text-[1.2vw]
                           
                              ">FYI</div>
                             <ul className="mt-[10px] text-[white] text-[2.9vw]
                             min-[640px]:text-[2.5vw]
                             min-[768px]:text-[2vw]
                             min-[1024px]:text-[1.4vw]
                             min-[1280px]:text-[1.2vw]
                             min-[1920px]:text-[0.8vw]
                             ">
                              <li >A bank transfer is a safe way to send money from your account to another person’s account.</li>
                              <li className="pt-[7px]" >You just need the receiver’s account id.</li>
                               <li className="pt-[7px]" >After you confirm, the bank will process the transfer and the money will reach the receiver, usually within a short time.</li>
                               <li className="pt-[7px]" >This method is secure, widely used, and convenient for both personal and business payments.</li>
                              </ul>
                      </div>
                      </div>
             
          </div>
      );
};
export default Transfers;