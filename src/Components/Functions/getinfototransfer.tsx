import React from "react";
import { useEffect,useState } from "react";
import API from "../../API/axios";
import axios from "axios";
import { NavLink } from "react-router";
import { useNavigate } from "react-router";


const Getinfototransfer:React.FC = () => {
   const navigate = useNavigate();
   const [amount,setAmmount] = useState<string>();
   const [validationError,setValidationError] = useState<string>();
   const [note,setNote] = useState<string>();
    interface Userinfo {
        name: string,
        image:string,
        account_id:string
    };
const account_id = localStorage.getItem('receiver_account_id');
   const [info,setInfo] = useState<Userinfo[]>([]);
   const [loading,setLoading] = useState<boolean>(true)
     useEffect(()=>{
           const Getinfo = async()=>{
              try{    const data = await API.get('/transfer/getinfo',{params:{account_id}});
                  setInfo(data.data.info);
                }catch(error){
                       if(axios.isAxiosError(error)){
                        console.log(error);
                       };
                  }finally{
                    setLoading(false);
                  };
               
             };
             Getinfo();
     },[]);
   const  onchangeHandler = (e:React.ChangeEvent<HTMLInputElement>) =>{
      setAmmount(e.target.value);
   };


     const Transfer = async () => {
                          const account_id = localStorage.getItem('receiver_account_id');
                          const data = {account_id:account_id,amount:amount,note:note};
                         try{ const Transfer =  await API.post('/transfer/toother',data,{
                           headers:{
                              'Accept':'application/json',
                           },withCredentials:true
                         })
                           if(Transfer.status === 200){
                              return  navigate('/transfer/transaction');
                           };
                        }catch(error){
                           if(axios.isAxiosError(error)){
                               setValidationError(error.response?.data.message);
                           }
                           
                         };
     };
     return( 
        <div>
            { loading && <div>loading.....</div>}
             { info.length === 0 && <div className="bg-[#002B74] h-[100vh]">
               
               <div className="flex flex-col justify-center items-center  font-bold text-[white] gap-[30px] cursor-pointer">
                               <div className="mt-[400px]"> SOL ACCOUNT NOT FOUND </div>
                                <NavLink to={'/useraccount/transfer'}>  <div className="w-[150px] h-[35px] bg-[white]/80 text-[black] font-bold text-center pt-[5px] text-[3.6vw] rounded-[7px] shadow-2xl shadow-black
                               min-[640px]:text-[2.7vw] min-[640px]:w-[110px]
                               min-[768px]:text-[2.3vw]
                               min-[1024px]:text-[1.6vw]
                               min-[1280px]:text-[1.3vw]
                               min-[1560px]:text-[1vw]
                               min-[1920px]:text-[0.9vw]
                               ">Back</div></NavLink>
                   </div>
                </div>}
           {! loading &&  info.length !== 0 && <div>

                 {/* <div>{info[0].name}</div> */}
                 <div className="bg-[#002B74] h-[100vh]">
                        <div>
                          <div className="flex justify-center items-center">
                             <div className="text-[white] font-semibold  mt-[40px] text-[4.5vw]
                             min-[768px]:text-[4vw]
                             min-[1024px]:text-[3vw]
                             min-[1280px]:text-[2.5vw]
                             min-[1560px]:text-[2vw]
                             min-[1920px]:text-[1.8vw]
                             ">Let's transfer with Sol</div>
                             </div>
                             <div>
                                <form onSubmit={(e)=>{
                                         e.preventDefault();
                                         Transfer();
                                }}>
                                         <div className="flex flex-col-reverse  justify-center items-center gap-[10px] mt-[80px]">
                                                 <div className="flex justify-center items-center gap-[5px] "><div className="text-[white] font-semibold">{info[0].name}</div><div><i className="fa-regular fa-circle-check pt-[5px] text-[3.2vw] text-green-500 font-semibold
                                                 min-[768px]:text-[2.1vw]
                                                 min-[1024px]:text-[1.5vw]
                                                 min-[1280px]:text-[1.1vw]
                                                 min-[1560px]:text-[1vw]
                                                 "></i></div></div>
                                                  <div><img src={info[0].image? `http://localhost:8000/userprofiles/${info[0].image}`:'../../src/assets/Images/blank-profile-picture-973460_1280.png'} className="w-[70px] h-[70px] border border-white border-2px rounded-[7px]"/></div>
                                          </div>
                                          {/* logo text */}
                                          <div className="min-[640px]:ml-[70px]
                                          min-[768px]:ml-[135px]
                                          min-[1024px]:ml-[190px]
                                          min-[1280px]:ml-[280px]
                                          min-[1560px]:ml-[425px]
                                          min-[1920px]:ml-[600px]
                                          ">
                                                 <div className="ml-[55px] mt-[50px]"><img src='../../src/assets/Favicon/photo_2025-07-20_00-08-55-removebg-preview.png ' className="w-[100px] "/></div>
                                          </div>
                                          {/* Ammount section */}
                                          <div className="flex justify-center">
                                          <div className="  justify-center bg-[white]/80 w-[380px]  rounded-[7px] shadow-2xl shadow-black mt-[30px]
                                          min-[1024px]:w-[530px] 
                                          min-[1280px]:w-[600px]

                                          ">
                                                  <div className="flex flex-col justify-center ml-[30px] gap-[8px] mt-[10px]
                                                    min-[1024px]:ml-[60px]
                                                    min-[1280px]:ml-[100px]
                                                  ">
                                                       <label htmlFor='ammount'><div className="mt-[10px] text-[3vw] font-semibold
                                                       min-[1024px]:text-[2vw]
                                                       min-[1280px]:text-[1.5vw]
                                                       min-[1560px]:text-[1.2vw]
                                                       min-[1920px]:text-[1vw]
                                                       ">Ammount</div></label>
                                                       <div>
                                                              <input type="number" id='ammount' placeholder="ammount to transfer..." className="w-[300px] h-[35px] border pl-[10px] pr-[10px] rounded-[5px] 
                                                              min-[1024px]:w-[340px]
                                                              "
                                                                 onChange={onchangeHandler}
                                                              />
                                                       </div>
                                                       </div>
                                                           <div className="flex flex-col justify-center ml-[30px] gap-[8px] mt-[10px]
                                                            min-[1024px]:ml-[60px]
                                                            min-[1280px]:ml-[100px]
                                                           ">
                                                       <label htmlFor='note'><div className="mt-[10px] text-[3vw] font-semibold
                                                       min-[1024px]:text-[2vw]
                                                       min-[1280px]:text-[1.5vw]
                                                       min-[1560px]:text-[1.2vw]
                                                       min-[1920px]:text-[1vw]
                                                       ">Note</div></label>
                                                       <div>
                                                              <input type="text" id='note' placeholder="take a note.." className="w-[300px] h-[35px] border pl-[10px] pr-[10px] rounded-[5px]
                                                              min-[1024px]:w-[340px]
                                                               "
                                                               onChange={(e:React.ChangeEvent<HTMLInputElement>)=>{
                                                                  setNote(e.target.value);
                                                               }}
                                                               />
                                                       </div>
                                                       </div>
                                                       {/* validation error */} 
                                                     { validationError && <div className="flex justify-center">
                                                             <small className="text-red-500 mt-[10px] font-semibold">{validationError}</small>
                                                       </div>}
                                                       <div className="flex justify-center mt-[50px] mb-[30px] gap-[50px]
                                                       min-[1024px]:gap-[90px]
                                                       ">
                                                             <div>
                                                                  <input type="submit" value='Transfer' className="w-[100px] h-[35px] bg-[#002B74] text-[white] rounded-[5px]"/>
                                                             </div>
                                                          <NavLink to={'/useraccount/transfer'}>     <div>
                                                                  <input type="button" value='Cancle' className="w-[100px] h-[35px] bg-[#CC0000] text-[white] rounded-[5px]"/>
                                                             </div> </NavLink>
                                                       </div>
                                          </div>
                                           
                                          </div>
                                          
                                </form>
                                   <div className="flex justify-center">
                                 <div className="w-[360px]
                                 min-[640px]:w-[400px]
                                 min-[768px]:w-[500px]
                                 ">
                              <div className="text-[white] mt-[40px] font-bold">Fast Pay, Safe Way</div>
                             <ul className="mt-[10px] text-[white] text-[2.9vw]
                             min-[640px]:text-[2.4vw]
                             min-[768px]:text-[2vw]
                             min-[1024px]:text-[1.6vw]
                             min-[1280px]:text-[1.3vw]
                             min-[1560px]:text-[1vw]
                             min-[1920px]:text-[0.8vw]
                             ">
                              <li >Your transfers are secure, reliable, and hassle-free.</li>
                              <li className="pt-[7px]" >Your money, your control.
Quick transfers with total security.
Banking made simple and safe.</li>
                               <li className="pt-[7px]" >Safe, secure, and trusted every step.
Your fastest way to send and receive funds.</li>
               
                              </ul>
                      </div>
                                   </div>
                                
                             </div>
                        </div>
                 </div>
                 </div>}
        </div>
     );
};
export default Getinfototransfer;