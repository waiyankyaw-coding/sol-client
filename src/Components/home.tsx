
import React from "react";
import { useTypewriter } from "react-simple-typewriter";
import { NavLink } from "react-router";

const Home:React.FC = () => {

    const [text] = useTypewriter({
        words:['SOL BANK...','SECURE YOUR FUTURE...','POWER YOUR WALLET...','YOUR TRUST,OUR PRIORITY...'],
        loop: 0,
        typeSpeed: 100,
        delaySpeed: 100,
        deleteSpeed:100,

    });

    return(
        <div>
        <div className='
        flex flex-col justify-center items-center  gap-[5px] bg-gradient-to-r from-gray-200 via-[#e7e2b4] to-[#bb99b8] h-[100vh] pb-[200px] ]
        min-[1920px]:pb-[90px] min-[1920px]:pt-[60px]
        '>

       <div className="
       bg-white/15 w-[370px] rounded-[14px] mb-[20px]
       min-[1024px]:w-[500px] 
  
       ">
                 <div className="
                 text-[7vw] font-sans  font-extrabold text-[#e48512]  border-[1px] border-white/20 p-[10px] backdrop-blur-md rounded-[14px]  text-center
                 min-[500px]:text-[5vw]
                 min-[640px]:text-[4vw] min-[640px]:text-center min-[640px]:
                 min-[1024px]:text-[2.3vw]
                 min-[1920px]:text-[1vw]
                 "><h1>Your Trust,Our Priority</h1></div>
       </div>

            <div className="
            bg-gradient-to-b from-[#f5bbadf1] via-[#ebb16a] to-[#e4ce56] w-[370px] h-[450px] flex  flex-col  items-center rounded-[14px]  shadow-2xl pt-[70px] gap-[30px]
            min-[1024px]:w-[500px]
             ">

           
                        <div className="
                        w-[300px] h-[60px] bg-white/30 backdrop-blur-2xl border border-white/10 font-bold rounded-2xl text-center p-4 text-white text-[4vw] shadow-2xl
                        min-[640px]:text-[2.5vw]
                        min-[768px]:text-[2.3vw]
                        min-[1024px]:w-[400px] min-[1024px]:text-[2.1vw]
                        min-[1280px]:text-[1.5vw]
                        min-[1920px]:text-[1vw]
                        ">{text}</div>
            
             

               <div className="
               backdrop-blur-lg bg-white/30 border border-white/30 rounded-[14px] shadow-lg p-10 w-[300px] h-[150px] text-center 
               min-[1024px]:w-[400px]
                ">
                   <h2 className="
                   text-white -600 text-2xl font-bold mb-2
                   min-[1024px]:text-[2.5vw]
                   min-[1920px]:text-[1.5vw]
                    ">SOLAR BANK</h2>
                        <p className="
                        text-white text-sm text-[2.5vw]
                        min-[1024px]:text-[2vw]
                        min-[1280px]:text-[1.3vw]
                        min-[1920px]:text-[1vw]
                        ">
                             Sol Bank is with you every second
                        </p>
               </div>

                   <div className="
                   w-[300px] h-[60px] bg-white/30 backdrop-blur-2xl border border-white/10 font-bold rounded-2xl text-center p-4 text-white shadow-2xl text-[2.8vw]
                   min-[640px]:text-[2vw]
                   min-[768px]:text-[1.6vw]
                   min-[1024px]:w-[400px]
                   min-[1280px]:text-[1.2vw]
                   min-[1920px]:text-[0.8vw]
                   ">Smart banking for a solar-powered future.</div>

               </div> 
                    

                     <div className="pt-[20px]">
                           <div className="
                           flex gap-[50px]   bg-gradient-to-l from-[#6fa9bb] via-[#bda565] to-[#e7a962] w-[370px] h-[100px] rounded-[14px] justify-center items-center shadow-[100px]
                           min-[1024px]:w-[500px] min-[1024px]:gap-[100px]
                           ">
                         < NavLink to={'/login'}>
                         <button className="cursor-pointer hover:scale-120 duration-[0.5s] transition-transform ease-in-out">
                           <div className="w-[100px] h-[40px] bg-white/15 backdrop-blur-md border border-white/40 shadow-2xl rounded-[14px]  flex justify-center items-center text-white">
                                    Login
                           </div>
                           </button>
                         </NavLink>
                            <NavLink to={'/signup'}>
                             <button className="cursor-pointer hover:scale-120 transition-transform ease-in-out duration-[0.5s]">
                              <div  className="w-[150px] h-[40px] bg-white/15 backdrop-blur-md border border-white/30 shadow-2xl text-white flex justify-center items-center rounded-[12px]">
                                    Create an account
                           </div>
                           </button>
                           </NavLink>

                           </div>
                     </div>
        </div>
        
        </div>
    );
};
export default Home;