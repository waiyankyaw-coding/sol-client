import React from "react";
import Header from "./header";
import Footer from "./footer";
import Home from "./homepage";
  

const Lobby:React.FC = () => {

    return (
        <div>
                {/* header */}
            <div className="sticky top-0 z-50"> <Header/> </div>
                               {/* Home */}
                               <Home/>
                 {/* footer */}
                 <Footer/>

   
        </div>
    );
};
export default Lobby;