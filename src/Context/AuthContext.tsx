import axios from "axios";
import { createContext ,useState,useEffect, type ReactNode} from "react";
import React from "react";
interface  Authuser {
 authenticated : boolean,
};
interface AuthContextType {
    auth : Authuser,
    loading : boolean,
    role : string|null,
    refresh  : ()=>Promise<void>,  
};
 const defaultContext: AuthContextType = {
    auth : {authenticated:false},
    loading : false,
    role: '',
    refresh : async () => {},
 }

const AuthContext  = createContext<AuthContextType>(defaultContext);

export const AuthProvider: React.FC<{children:ReactNode}> = ({children}) => {
 const  [auth,setAuth] = useState<Authuser> ({authenticated:false});
 const [role,setrole] = useState<string|null>(null);
 const [loading,setLoading] = useState(true);
     const  refresh  = async () => {
              setLoading(true);
              try{
              await axios.get('http://localhost:8000/sanctum/csrf-cookie',{withCredentials:true});
             const data =  await axios.get('http://localhost:8000/api/lobby',{withCredentials:true});
             
              setAuth({authenticated:true})
              setrole(data?.data?.role);
              }catch(error){
                setAuth({authenticated:false});
              }finally{
                setLoading(false);
              };
     };
     useEffect(()=>{
         void refresh();
     },[])

  

 return(
    <AuthContext.Provider value={{auth,loading,refresh,role}}>
        {children}
    </AuthContext.Provider>
 );
 
};
export default AuthContext;
