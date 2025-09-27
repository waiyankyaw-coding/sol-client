import { Outlet, Navigate } from "react-router";
import React from "react";
import { useContext } from "react";
 import AuthContext from "./Context/AuthContext";


const LobbyRouteProtections:React.FC  = ( ) => {

           const {auth,loading,role} = useContext(AuthContext);
  
           
           if(loading){
              return <div> Checking authentication ...</div>
           }

           if(!auth.authenticated){

            return <Navigate to='/'  />
           };
         if(auth.authenticated && role === 'user' ){
            return <Outlet/>
         };
        
              return <Navigate to='/' replace />
};
export default LobbyRouteProtections;