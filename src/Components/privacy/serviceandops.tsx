import React from "react";
import { NavLink } from "react-router";
const Servicesandops:React.FC = () =>{
     return(
         <div>
     <div className="bg-[#002b74] h-[100vh]">
         <div className="flex justify-between items-center text-[white] pt-[30px]">
               <div className="ml-[30px] font-semibold text-[4vw]
               min-[640px]:text-[3vw]
               min-[1024px]:text-[2vw]
               min-[1280px]:text-[1.5vw]
               min-[1560px]:text-[1.4vw]
               min-[1920px]:text-[1.3vw]
               ">Services & Ops</div>
               <NavLink to={'/lobby'}><div className="mr-[40px] text-[3.5vw]
               min-[640px]:text-[3vw]
               min-[1024px]:text-[2vw]
               min-[1280px]:text-[1.5vw]
                min-[1560px]:text-[1.4vw]
                min-[1920px]:text-[1.3vw] min-[1920px]:mr-[70px]
               "><i className="fa-solid fa-arrow-right"></i></div></NavLink>
         </div>
     <div className="flex justify-center">
  <div className="bg-white/10  w-[430px] backdrop-blur-md p-6 rounded-xl shadow-lg mt-[40px] border border-white/20
  min-[1024px]:w-[530px]
  min-[1560px]:w-[600px]
  ">
           <div>
                   <h3 className="text-xl font-semibold text-white">Money Transfers</h3>
                   <p className="text-white/70">Send and receive money in seconds.</p>
            </div> 
            <div className="mt-[20px]">
                 <h3 className="text-xl font-semibold text-white">Transaction History</h3>
                  <p className="text-white/70">View your past transactions anytime.</p>
           </div>
           <div className="mt-[20px]">
                 <h3 className="text-xl font-semibold text-white">Security Monitoring</h3>
                  <p className="text-white/70">Fraud detection & suspicious login alerts.</p>
           </div>
            <div className="mt-[20px]">
                 <h3 className="text-xl font-semibold text-white">Customer Support</h3>
                  <p className="text-white/70">Live chat and 24/7 support options.</p>
           </div>
           <div className="mt-[20px]">
                 <h3 className="text-xl font-semibold text-white">Account Management</h3>
                  <p className="text-white/70">Easy account creation, profile updates, and transaction history.</p>
           </div>
           <div className="mt-[20px]">
                 <h3 className="text-xl font-semibold text-white">Register or Log In</h3>
                  <p className="text-white/70">Create your secure account.</p>
           </div>
           <div className="mt-[20px]">
                 <h3 className="text-xl font-semibold text-white">Choose Service</h3>
                  <p className="text-white/70">Select transfer, deposit, or withdrawal.</p>
           </div>
           <div className="mt-[20px]">
                 <h3 className="text-xl font-semibold text-white">Confirm & Pay</h3>
                  <p className="text-white/70">Review details and approve securely.</p>
           </div>
            <div className="mt-[20px]">
                 <h3 className="text-xl font-semibold text-white">Track Status</h3>
                  <p className="text-white/70">View real-time status updates.</p>
           </div>
  </div>
</div>
</div>

         </div>
     );
};
export default Servicesandops;