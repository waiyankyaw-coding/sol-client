import React from "react";
import { NavLink } from "react-router";
const Securityguideline:React.FC = () =>{
     return(
          <div>
               <div className="bg-[#002b74] ">
                    <div className="flex  pt-[30px] justify-between items-center">
                        <div className="flex justify-center items-center gap-[10px] ">
                         <h1 className="font-bold text-white  pl-[30px] min-[1920px]:ml-[60px] ">Account Policy</h1>
                         <div className=""><i className="fa-solid fa-shield text-[white]
                        
                         "></i></div>
                         </div>
                       <NavLink to={'/useraccount'}>    <div className="mr-[40px] text-[3.5vw]
                        min-[1024px]:text-[2vw]
                        min-[1560px]:text-[1.5vw]
                        min-[1920px]:mr-[70px]
                       "><i className="fa-solid fa-arrow-right text-[white]"></i></div></NavLink>
                    </div>
                    <div className="flex justify-center">
                          <div className="bg-[white]/10 backdrop-blur-[100px] border border-white/20 w-[430px] h-[330px] rounded-[7px] shadow-2xl mt-[20px]
                          min-[1024px]:w-[530px]
                          ">
                          <ul className="text-[white]">
                              <div className="ml-[20px] mt-[20px]"><h1 className="font-semibold">Account Creation Rules</h1></div>
                                  <div className="ml-[10px] mt-[10px] text-[2.9vw]
                                    min-[640px]:text-[2.2vw]
                                    min-[768px]:text-[2vw]
                                     min-[1024px]:text-[1.5vw]
                                     min-[1280px]:text-[1.2vw]
                                     min-[1560px]:text-[1vw]
                                     min-[1920px]:text-[0.8vw]
                                  ">
                                   <li>Users must provide accurate name, email, and phone number.</li>
                                   <li>Duplicate accounts are not allowed.</li>
                                   </div>
                          </ul>
                          <ul className="text-[white]">
                              <div className="ml-[20px] mt-[20px]"><h1 className="font-semibold">Account Activity</h1></div>
                                  <div className="ml-[10px] mt-[10px] text-[2.9vw]
                                    min-[640px]:text-[2.2vw]
                                    min-[768px]:text-[2vw]
                                     min-[1024px]:text-[1.5vw]
                                     min-[1280px]:text-[1.2vw]
                                      min-[1560px]:text-[1vw]
                                      min-[1920px]:text-[0.8vw]
                                  ">
                                   <li>Users are responsible for all activity under their account.</li>
                                   <li>Unauthorized access must be reported immediately.</li>
                                   </div>
                          </ul>
                          <ul className="text-[white]">
                              <div className="ml-[20px] mt-[20px]"><h1 className="font-semibold">Account Suspension</h1></div>
                                  <div className="ml-[10px] mt-[10px] text-[2.9vw]
                                    min-[640px]:text-[2.2vw]
                                    min-[768px]:text-[2vw]
                                    min-[1024px]:text-[1.5vw]
                                    min-[1280px]:text-[1.2vw]
                                     min-[1560px]:text-[1vw]
                                     min-[1920px]:text-[0.8vw]
                                  ">
                                   <li>Accounts may be suspended for fraud, abuse, or policy violations.</li>
                                   </div>
                          </ul>
                          </div>
                          </div>
                             {/* security guideline */}
                             <div className="flex items-center gap-[10px] pt-[30px]"> <h1 className="font-bold text-white  pl-[30px] min-[1920px]:ml-[60px] ">Security Guidelines</h1><div><i className="fa-solid fa-shield text-[white]"></i></div></div>
                    <div className="flex justify-center">
                          <div className="bg-[white]/10 backdrop-blur-[100px] border border-white/20 w-[430px] h-[430px] rounded-[7px] shadow-2xl mt-[20px] mb-[40px]
                          min-[1024px]:w-[530px]
                          ">
                          <ul className="text-[white]">
                              <div className="ml-[20px] mt-[20px]"><h1 className="font-semibold">Protect Your Password</h1></div>
                                  <div className="ml-[10px] mt-[10px] text-[2.9vw]
                                     min-[640px]:text-[2.2vw]
                                     min-[768px]:text-[2vw]
                                      min-[1024px]:text-[1.5vw]
                                      min-[1280px]:text-[1.2vw]
                                       min-[1560px]:text-[1vw]
                                       min-[1920px]:text-[0.8vw]
                                  ">
                                   <li>Never share your password with anyone.</li>
                                   <li>Use a password manager to store securely.</li>
                                   </div>
                          </ul>
                          <ul className="text-[white]">
                              <div className="ml-[20px] mt-[20px]"><h1 className="font-semibold">Recognize Suspicious Activity</h1></div>
                                  <div className="ml-[10px] mt-[10px] text-[2.9vw]
                                    min-[640px]:text-[2.2vw]
                                    min-[768px]:text-[2vw]
                                     min-[1024px]:text-[1.5vw]
                                     min-[1280px]:text-[1.2vw]
                                      min-[1560px]:text-[1vw]
                                      min-[1920px]:text-[0.8vw]
                                  ">
                                   <li>Check account history regularly.</li>
                                   <li>Report unknown transactions or logins.</li>
                                   </div>
                          </ul>
                          <ul className="text-[white]">
                              <div className="ml-[20px] mt-[20px]"><h1 className="font-semibold">Safe Usage</h1></div>
                                  <div className="ml-[10px] mt-[10px] text-[2.9vw]
                                   min-[640px]:text-[2.2vw]
                                   min-[768px]:text-[2vw]
                                    min-[1024px]:text-[1.5vw]
                                    min-[1280px]:text-[1.2vw]
                                     min-[1560px]:text-[1vw]
                                     min-[1920px]:text-[0.8vw]
                                  ">
                                   <li>Always log out from public devices.</li>
                                   <li>Avoid using public Wi-Fi for sensitive actions.</li>
                                   </div>
                          </ul>
                            <ul className="text-[white]">
                              <div className="ml-[20px] mt-[20px]"><h1 className="font-semibold">Data Privacy</h1></div>
                                  <div className="ml-[10px] mt-[10px] text-[2.9vw]
                                   min-[640px]:text-[2.2vw]
                                   min-[768px]:text-[2vw]
                                    min-[1024px]:text-[1.5vw]
                                    min-[1280px]:text-[1.2vw]
                                     min-[1560px]:text-[1vw]
                                     min-[1920px]:text-[0.8vw]
                                  ">
                                   <li>We will never ask for your password by email or phone.</li>
                                   <li>Your personal data is encrypted and protected.</li>
                                   </div>
                          </ul>
                          </div>
                          </div>
                              {/* copy right */}
                          <div className="flex justify-center items-cente gap-[5px] pb-[10px]"><small><i className="fa-regular fa-copyright pt-[4px] text-white"></i></small><small className="text-white">Sol by kiee, All right reserved.</small></div>

               </div>

            
               
         
          </div>
     );
};
export default Securityguideline;