import React from "react";
import { NavLink } from "react-router";
import AuthContext from "../../Context/AuthContext";
import { useContext } from "react";
import API from "../../API/axios";
import { useNavigate } from "react-router";
import axios from "axios";
import { useEffect,useState } from "react";
import { useLocation } from "react-router";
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
const Useraccount:React.FC = () => {
  const [data,setdata] = useState<null|Userdata>(null);
  const [loading,setLoading] = useState<boolean>(true);
  const [error,setError] = useState<string>('');
  const [show,setShow] = useState<boolean>(true);
  const Navigate = useNavigate();
  const {refresh} = useContext(AuthContext);
       const location = useLocation();
    let successMessage = location.state?.message;
      const Logout =  async () => {
          try{
                  const res = await API.post('/logout');
                  if(res.status === 200){
                       await refresh();
                       Navigate('/login');
                  };
    
          }catch(error){
                      if(axios.isAxiosError(error)){
                        console.log(error.message);
                      }
          }
    };
    useEffect(()=>{
         const getUserData = async () => {
           try{
            const data =   await API.get('/userdata');
  
           if(data.status === 200){
            setdata(data.data.userdata);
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
              //  if error
                       if(error){
                        console.log(error);
                       }
useEffect(()=>{
    if(successMessage){
    setTimeout(()=>{
        setShow(false);
    },3000)
};
},[])

    return(
        <div className="h-[100vh]">
           {loading=== true && 
          //  loading section
           <div>
                       <div>Loading....</div>
          </div>
            }
             {  loading === false &&     <div>
                           <div className="flex   items-center  justify-between mr-[30px]  cursor-pointer flex-row-reverse bg-[#002B74] w-full h-[125px]">
                                  <NavLink to={'/useraccount/personal'}><div className=" border-2 rounded-[10%] border-[#002B74]  w-[60px] h-[60px] overflow-hidden mt-[25px] mb-[10px] mr-[30px]
                                  min-[640px]:mr-[50px]
                                  min-[768px]:mr-[70px]
                                  min-[1024px]:mr-[140px]
                                  min-[1280px]:mr-[180px]
                                  min-[1920px]:mr-[210px]
                                   ">
                                    <img className="" src= { data?.image? `http://localhost:8000/userprofiles/${data?.image}`:"src/assets/Images/blank-profile-picture-973460_1280.png"} alt="user_photo"/>
                                  </div></NavLink>
                                  <div className="flex  items-center flex-col ml-[30px] text-white mt-[25px] mb-[10px]
                                  min-[768px]:ml-[50px]
                                  min-[1024px]:ml-[100px]
                                  min-[1280px]:ml-[160px]
                                  min-[1920px]:ml-[200px]
                                  ">
                                    <h1 className="text-[4vw] font-bold
                                    min-[768px]:text-[3vw]
                                    min-[1024px]:text-[2.2vw]
                                    min-[1280px]:text-[2vw]
                                    min-[1920px]:text-[1.2vw]
                                    ">Your Balance,</h1>
                                    <h1 className="text-[4vw] font-semibold font-sans 
                                    min-[768px]:text-[3vw]
                                    min-[1024px]:text-[2.2vw]
                                    min-[1280px]:text-[2vw]
                                    min-[1920px]:text-[1.2vw]
                                    ">{data?.balance ? data?.balance : '00.00'} USD </h1>
                                    </div>
                                  
                           </div>
                           {/* This is user name */}
                                <div className="font-sans text-[4.3vw] font-semibold pl-[30px] pt-[30px]
                                min-[768px]:pl-[50px] min-[768px]:text-[3.4vw]
                                min-[1024px]:pl-[100px] min-[1024px]:text-[2.8vw]
                                min-[1280px]:pl-[130px] min-[1280px]:text-[2.3vw]
                                min-[1920px]:pl-[190px] min-[1920px]:text-[2vw]

                                ">
                                        <h1 >Hello, {data?.name}</h1>
                                         <div className="flex gap-[4px] items-center text-[2.8vw] mt-[10px] opacity-70
                                         min-[640px]:text-[2.2vw]
                                         min-[768px]:text-[1.9vw]
                                         min-[1024px]:text-[1.4vw]
                                         min-[1280px]:text-[1.2vw]
                                         min-[1920px]:text-[0.8vw]
                                         ">
                                              <div className="">account id :</div>
                                              <div className="">{data?.account_id}</div>
                                         </div>
                                </div>
                                {/* message from help and support */}
                              { show === true  && successMessage &&  <div className=" flex justify-center  absolute  top-[20px]
                              min-[500px]:left-[180px]
                              min-[640px]:left-[240px]
                              min-[768px]:left-[300px]
                              min-[1024px]:left-[400px]
                              min-[1280px]:left-[550px]
                              min-[1560px]:left-[700px]
                              min-[1920px]:left-[900px]
                              "><div className=" bg-sky-800 w-[190px] h-[33px] flex justify-center items-center gap-[10px] rounded-[7px] ">
                                           <div className="text-[white] font-semibold">{successMessage}</div>
                                           <div><i className="fa-solid fa-circle-check text-green-500"></i></div>
                                </div>
                                </div>}
                                {/* account menu   */} 
                           <div className=''>
                                   <div className="flex justify-center items-center gap-[100px] mt-[60px] cursor-pointer
                                   min-[768px]:gap-[120px]
                                   min-[1280px]:gap-[150px]
                                   min-[1920px]:gap-[200px]
                                   ">
                                         <NavLink to='/useraccount/transfer'><div className="text-[5vw] flex flex-col items-center gap-[5px] text-[#002B74]
                                         min-[768px]:text-[4vw] min-[768px]:gap-[10px]
                                         min-[1024px]:text-[3vw]
                                         min-[1280px]:text-[2.5vw]
                                         min-[1920px]:text-[2vw]
                                          ">
                                            <i className="fa-solid fa-money-bill-transfer"></i>
                                             <div className="text-[3vw]
                                             min-[768px]:text-[2vw]
                                             min-[1024px]:text-[1.5vw]
                                             min-[1280px]:text-[1.1vw]
                                             min-[1920px]:text-[0.8vw]
                                             ">Transfer</div>
                                         </div></NavLink>

                                      <NavLink to={'/useraccount/withdraw'}> <div className="text-[5vw] flex flex-col items-center gap-[5px] text-[#002B74] 
                                         min-[768px]:text-[4vw] min-[768px]:gap-[10px]
                                         min-[1024px]:text-[3vw]
                                         min-[1280px]:text-[2.5vw]
                                         min-[1920px]:text-[2vw]
                                          ">
                                            <i className="fa-solid fa-download"></i>
                                             <div className="text-[3vw]
                                             min-[768px]:text-[2vw]
                                             min-[1024px]:text-[1.5vw]
                                             min-[1280px]:text-[1.1vw]
                                             min-[1920px]:text-[0.8vw]
                                             ">Withdraw</div>
                                         </div></NavLink>

                                      <NavLink to={'/useraccount/deposit'}><div className="text-[5vw] flex flex-col items-center gap-[5px] text-[#002B74] 
                                         min-[768px]:text-[4vw] min-[768px]:gap-[10px]
                                         min-[1024px]:text-[3vw]
                                         min-[1280px]:text-[2.5vw]
                                         min-[1920px]:text-[2vw]
                                          ">
                                           <i className="fa-solid fa-up-right-from-square"></i>
                                             <div className="text-[3vw]
                                             min-[768px]:text-[2vw]
                                             min-[1024px]:text-[1.5vw]
                                             min-[1280px]:text-[1.1vw]
                                             min-[1920px]:text-[0.8vw]
                                             ">Deposit</div>
                                         </div></NavLink>

                                   </div>
                           </div>
                           {/* account links */}
                           <div className="flex justify-center mt-[40px]">
                                <div className="w-[400px] h-[3px] bg-[#002B74]/70
                                min-[640px]:w-[500px] min-[640px]:text-[2vw]
                                min-[768px]:w-[600px] min-[768px]:text-[1.5vw]
                                min-[1024px]:w-[800px] min-[1024px]:h-[2px]
                                min-[1280px]:w-[900px] min-[1280px]:h-[1.5px]
                                min-[1920px]:w-[1100px] min-[1920px]:h-[1.6px]
                                 "></div>
                           </div>
                           <div> 
                               <div className="mt-[80px] ml-[40px]
                               min-[640px]:ml-[70px]
                               min-[768px]:ml-[100px]
                               min-[1024px]:ml-[130px]
                               min-[1280px]:ml-[190px]
                               min-[1920px]:ml-[410px]
                               ">
                                        <ul className="flex flex-col gap-[40px] font-semibold w-[300px]">
                                        <NavLink to={'/useraccount/personal'}>      <div className="flex gap-[10px] items-center cursor-pointer hover:text-[#F48A20]  transition-all duration-[0.3s] ease-in-out">
                                                     <li className="">Personal Info</li>
                                                      <i className="fa-solid fa-user "></i>
                                              </div> </NavLink>
                                            <NavLink to={'/transfer/transaction'}> <div className="flex gap-[10px] items-center cursor-pointer hover:text-[#F48A20]  transition-all duration-[0.3s] ease-in-out">
                                                     <li>Transaction History</li>
                                                      <i className="fa-solid fa-file-invoice-dollar"></i>
                                              </div></NavLink>
                                          <NavLink to={'customerservice/'}> <div className="flex gap-[20px] items-center cursor-pointer hover:text-[#F48A20]  transition-all duration-[0.3s] ease-in-out">
                                                     <li>Help and Support</li>
                                                      <i className="fa-solid fa-headphones"></i>
                                              </div></NavLink>
                                              <NavLink to={'/useraccount/securityguideline'}><div className="flex gap-[10px] items-center cursor-pointer hover:text-[#F48A20]  transition-all duration-[0.3s] ease-in-out">
                                                    <li>Account Policy  & Secuiity Guideline</li>
                                                     <i className="fa-solid fa-shield-halved"></i>
                                                </div></NavLink>
                                                <div className="flex gap-[10px] items-center cursor-pointer hover:text-red-500  transition-all duration-[0.3s] ease-in-out">
                                                     <li onClick={()=>Logout()}>Logout</li>
                                                     <i className="fa-solid fa-arrow-right-from-bracket"></i>
                                                </div>
                                        </ul>
                              </div>
                           </div>
                       <NavLink to={'/lobby'}>
                          <div className="flex justify-center mt-[40px]  ">
                                <div className="flex items-center justify-center gap-[10px]  w-[150px] text-[3vw] h-[40px] bg-[#002B74]/80   rounded-[10px] mt-[30px] text-[white] hover:bg-[#002B74] transition-all duration-[0.3s] ease-inpx
                                min-[640]:w-[200px] min-[640px]:text-[2vw]
                                min-[768px]:text-[1.6vw]
                                min-[1024px]:text-[1.2vw]
                                min-[1280px]:text-[1.1vw]
                                min-[1560px]:text-[0.9vw]
                                min-[1920px]:text-[0.7vw]
                                
                                "><h2>BACK TO HOME <i className="fa-solid fa-home-user text-[3vw]
                                min-[640px]:text-[2.2vw]
                                min-[768px]:text-[1.9vw]
                                min-[1024px]:text-[1.5vw]
                                min-[1280px]:text-[1.3vw]
                                min-[1920px]:text-[0.9vw]
                                "></i></h2></div>
                           </div>
                    </NavLink>
                   </div> }
        </div> 
    );
};
export default Useraccount;