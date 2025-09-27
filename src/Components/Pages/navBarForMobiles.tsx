import React from "react";
import { Accordion, AccordionItem } from '@szhsin/react-accordion';
import API from "../../API/axios";
import axios from "axios";
import { useNavigate } from "react-router";
import AuthContext from "../../Context/AuthContext";
import { NavLink } from "react-router";
import { useContext } from "react";
const Navibile:React.FC = () => {
     const {refresh} = useContext(AuthContext);
     const Navigate = useNavigate();
    //     useEffect(()=>{
    //  API.get('/sanctum/csrf-cookie');
    //     },[])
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
            <div className="bg-[white]  h-[100vh]">
                              <div className="mt-[100px]">
    <Accordion >
        <div className="text-center mt-[40px] text-[4vw] font-bold font-sans cursor-pointer
        min-[768px]:text-[3vw]
        ">
     <AccordionItem header="Personal ">
                   <div className="mt-[20px]">
                        <ul className="text-[3vw] font-normal flex flex-col justify-center items-center gap-[20px]
                        min-[768px]:text-[2vw]
                         ">
                           <NavLink to={'/useraccount'}><li className="hover:text-[gray] hover:font-bold transistion-all duration-[0.3s] ease-in">Account</li></NavLink>
                           <NavLink to={'/useraccount/transfer'}>  <li className="hover:text-[gray] hover:font-bold transistion-all duration-[0.3s] ease-in">Money Transfer </li></NavLink>
                          <NavLink to={'/useraccount/customerservice'}><li className="hover:text-[gray] hover:font-bold transistion-all duration-[0.3s] ease-in">Help & Support</li></NavLink>
                        </ul>
                   </div>
      </AccordionItem>
           <AccordionItem header="About Sol " className='mt-[20px] text-[3.6vw]
           min-[768px]:text-[3vw]
           '>
                   <div className="mt-[20px]">
                        <ul className="text-[3vw] font-normal flex flex-col justify-center items-center gap-[20px]
                        min-[768px]:text-[2vw]
                         ">
                           <NavLink to={'/lobby/servicesandops'}><li className="hover:text-[gray] hover:font-bold transistion-all duration-[0.3s] ease-in"> service & operation</li></NavLink>
                        </ul>
                   </div>
      </AccordionItem>
            
            <div className="text-[4vw] mt-[20px]">
                  <ul>
                     <NavLink to={'/lobby/contactus'}><li className="hover:text-[gray] hover:font-bold transistion-all duration-[0.3s] ease-in
                      min-[768px]:text-[3vw]
                      ">Contact us</li></NavLink>
                  </ul>
            </div>
             <div className="flex justify-center items-center gap-[10px] mt-[50px] text-[red] 
             min-[768px]:text-[3vw]
              " onClick={()=>Logout()}>
                  <h3>Logout</h3>
                  <div><i className="fa-solid fa-arrow-right-from-bracket"></i></div>
             </div>
      </div>
  
    </Accordion>
                              </div>
            </div>
         </div>
    );
};
export default Navibile;