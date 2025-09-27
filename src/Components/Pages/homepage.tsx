import React from "react";
const Home:React.FC = () => {
    return(
                   <div className="contents  " id="home">
                    <div className="min-[1024px]:flex min-[1024px]:gap-[50px]
                    min-[1280px]:justify-center min-[1280px]:gap-[100px]
                    min-[1920px]:justify-center min-[1920px]:gap-[200px]
                    ">
                                <div className="">
                                      <div className=''><h1 className="text-[5vw] pl-[40px] font-serif pt-[40px] font-semibold text-[#003DA6] 
                                      min-[1024px]:text-[3vw] min-[1024px]:pt-[80px]
                                      min-[1920px]:text-[2vw]
                                      "> The value of Sol </h1></div>
                                      <div className="pl-[40px] pt-[10px]  pr-[40px] text-[#002B74]
                                      min-[640px]:w-[600px] min-[640px]:pl-[40px]
                                      min-[1024px]:w-[500px]
                                       ">
                                           <p>
                                               At Solar Bank, we're driven by more than just financing – we're powered by purpose. 
                                               Our work is guided by three core principles: kindness in understanding each customer's unique needs,
                                                perseverance in finding the right solar solutions, and courage to lead the transition to renewable energy.
                                                We believe every solar panel we finance represents a step toward a cleaner future and a brighter tomorrow.
                                                This is banking with vision – where financial services meet environmental responsibility.
                                           </p>
                                      </div>

                                </div>
                           <div className="h-[400px] flex justify-center mt-[40px]  ">
                                  <div className="w-[380px] h-[380px] overflow-hidden rounded-tl-[14px] rounded-br-[14px] relative
                                  min-[500px]:h-[340px]
                                  min-[640px]:w-[450px] min-[640px]:h-[430px]
                                  min-[1024px]:w-[300px] min-[1024px]:h-[300px] min-[1024px]:mt-[40px]
                                  ">
                                    <img src="/src/assets/Images/preview.webp" alt="prewiew photo" className="hover:scale-150  transistion-all ease-in duration-[0.3s] "/>
                                      <div className=" text-[white] absolute  bottom-[15px] left-[30px] w-[200px] h-[40px] bg-[white]/30 rounded-2xl flex justify-center items-center backdrop-blur-[5px] shadow-2xl border border-white/40 gap-[10px] cursor-pointer
                                      min-[640px]:bottom-[25px] min-[640px]:left-[30px]
                                      min-[768px]:left-[30px]
                                      ">
                                            <p className="">learn more </p>
                                            <i className="fa-solid fa-arrow-right text-[#da5959]"></i>
                                        </div>
                                  </div>
                                  
                           </div>
                           </div>
                                     <div className="min-[1024px]:flex min-[1024px]:flex-row-reverse min-[1024px]:gap-[50px]
                                     min-[1280px]:justify-center min-[1280px]:gap-[100px] min-[1280px]:pl-[100px]
                                     min-[1920px]:justify-center min-[1920px]:gap-[200px]
                                     ">
                                <div className="min-[1024px]:mr-[60px] min-[1024px]:mt-[80px]">
                                      <div className=''><h1 className="text-[5vw] pl-[40px] font-serif pt-[40px] font-semibold text-[#003DA6]
                                      min-[1024px]:text-[3vw]
                                      min-[1920px]:text-[2vw]
                                       "> Security Updates </h1></div>
                                      <div className=''><h1 className="text-[3.5vw] pl-[40px] font-serif pt-[10px] font-bold text-[#003DA6]
                                      min-[1024px]:w-[530px] min-[1024px]:text-[2vw]
                                      min-[1920px]:text-[1.5vw]
                                       "> Safeguard your details and protect yourself from fraud </h1></div>
                                      <div className="pl-[40px] pt-[10px]  pr-[40px] text-[#002B74]
                                      min-[640px]:pl-[40px]
                                      min-[1024px]:w-[500px]
                                       ">
                                           <p>
                                                Sol Team will never ask you for any sensitive information like Account number,Email,Password.
                                           </p>
                                      </div>

                                </div>

                           <div className="h-[400px] flex justify-center mt-[40px]   mb-[40px]
                           min-[640px]:mb-[120px]
                        
                           ">
                                  <div className="w-[380px] h-[380px] overflow-hidden rounded-tl-[14px] rounded-br-[14px] relative
                                  min-[500px]:h-[340px]
                                  min-[640px]:w-[450px] min-[640px]:h-[430px]
                                  min-[1024px]:w-[300px] min-[1024px]:h-[300px] min-[1024px]:mt-[50px]
                                  ">
                                    <img src="/src/assets/Images/photo_2025-08-10_23-53-16.jpg" alt="prewiew photo" className="hover:scale-150  transistion-all ease-in duration-[0.3s]"/>
                                      <div className=" text-[white] absolute  bottom-[15px] left-[30px] w-[200px] h-[40px] bg-[white]/30 rounded-2xl flex justify-center items-center backdrop-blur-[5px] shadow-2xl border border-white/40 gap-[10px] cursor-pointer
                                       min-[640px]:bottom-[25px] min-[640px]:left-[30px]
                                       min-[768px]:left-[30px]
                                       
                                      ">
                                            <p className="">learn more </p>
                                            <i className="fa-solid fa-arrow-right text-[#da5959]"></i>
                                        </div>
                                  </div>
                                  
                           </div>
                           </div>
                 </div>
    );
};
export default Home;