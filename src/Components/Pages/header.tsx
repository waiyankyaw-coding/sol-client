import React from "react";
import Navibile from "./navBarForMobiles";
import { useState } from "react";
import { Accordion, AccordionItem } from '@szhsin/react-accordion';
import API from "../../API/axios";
import axios from "axios";
import {  useNavigate } from "react-router";
import { useContext } from "react";
import AuthContext from "../../Context/AuthContext";
import { NavLink } from "react-router";
const Header:React.FC = () => {
     const {refresh} = useContext(AuthContext)
 const Navigate = useNavigate();
const [mobileNav,setMobileNav] = useState<boolean>(false);
  const forMobileNav = () => {
      setMobileNav(true);     
      const home = document.getElementById('home');
      const footer  = document.getElementById('foot');
      home?.classList.add('hidden');
      footer?.classList.add('hidden');
  };
  const ResetNav = () =>{
       setMobileNav(false);
      const home = document.getElementById('home');
      const footer  = document.getElementById('foot');
      home?.classList.remove('hidden');
      footer?.classList.remove('hidden');

  };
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


    return(
        <div>
              <div className="nav-bar " >
                           <div className="bg-[#002B74] h-[60px] flex items-center justify-between cursor-pointer
                           min-[768px]:h-[80px]
                             ">
                                  <div><h1 className="text-[6vw] pl-[30px] font-bold font-sans text-[white]
                                  min-[1024px]:text-[3vw] min-[1024px]:pl-[60px]
                                  min-[1920px]:text-[2vw] min-[1920px]:pl-[100px]
                                  ">Sol Bank</h1></div>
                                  <div>
                                       <div className=" min-[0px]:hidden min-[1024px]:block min-[1024px]:mr-[60px] min-[1024px]text-[1.8vw] min-[1024px]:text-[white]
                                       min-[1920px]:mr-[120px]
                                       ">
                                               <ul className="flex justify-center items-center gap-[80px] ">
                                                   <NavLink to={'/lobby'} className={({isActive})=>
                                                         isActive? 'text-red-500 font-bold':''
                                                   }> <li>Home</li></NavLink>
                                                     <NavLink to={'/lobby/servicesandops'}><li>About Sol</li></NavLink>
                                                    <NavLink to={'/lobby/contactus'}> <li>Contact Us</li></NavLink>
                                                     <Accordion>
                                                        <div className=""><AccordionItem className='flex flex-col  relative' header={<i className="fa-regular fa-user w-[50px] "></i>} >
                                                              <li>
                                                                   <div className="absolute top-[33px] right-[-90px]
                                                                   min-[1024px]:right-[-50px]
                                                                   ">
                                                                                  <div className="w-[180px] h-[120px] bg-[#002B74] rounded-[14px]
                                                                                  min-[1024px]:w-[130px] min-[1024px]:h-[100px]
                                                                                   ">
                                                                                                  <ul className="flex flex-col justify-center items-center gap-[20px] pt-[20px] ">
                                                                                                       <div className="flex justify-center items-center gap-[10px]  hover:font-bold transition-all duration-[0.2s] ease-in-out" onClick={()=> Navigate('/useraccount')}> 
                                                                                                              <li>account</li>
                                                                                                              <i className="fa-regular fa-circle-user"></i>
                                                                                                         </div>
                                                                                                         <div className="flex justify-center items-center gap-[10px] hover:text-[red] hover:font-bold transition-all duration-[0.2s] ease-in-out " onClick={()=> Logout()}> 
                                                                                                              <li>logout</li>
                                                                                                              <i className="fa-solid fa-arrow-right-from-bracket"></i>
                                                                                                         </div>
                                                                                                  </ul>
                                                                                  </div>
                                                                   </div>
                                                              </li>
                                                          </AccordionItem>
                                                          </div>
                                                     </Accordion>
                                               </ul>
                                       </div>      
                                  </div>
                  
                                  {/* for mobile */}
                                 { mobileNav === false &&  <div className="text-[6vw] mr-[40px] text-[white]
                                 min-[1024px]:hidden
                                 " onClick={()=> forMobileNav()}><i className="fa-solid fa-bars"></i></div> }
                                  { mobileNav && <div className="text-[6vw] mr-[25px] text-[white] flex justify-center items-center p-[10px] w-[50px] h-[50px] rounded-[50px] hover:bg-[gray]/50  transition-all duration-[0.4s] ease-in-out" onClick={()=> ResetNav()}><i className="fa-solid fa-xmark"></i></div> }

                           </div>
                  </div> 

                             {/* Nav bar section for mobile devices */}
                               { mobileNav &&  <div>
                                        <Navibile/>
                                </div>}
      </div>            
    );
};
export default Header;