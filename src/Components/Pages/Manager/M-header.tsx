import React, { useState } from "react";
import API from "../../../API/axios";
import axios from "axios";
import { useNavigate } from "react-router";
import { useContext } from "react";
import AuthContext from "../../../Context/AuthContext";

import { LogOut, User, UserPlus, LayoutDashboard, Key, PlusCircle, BanknoteIcon } from "lucide-react"; 

const Mheader:React.FC = () => {
  const [activeTab, setActiveTab] = useState<"dashboard" | "profile" | "agents" | "changepassword" | "deposit"|'withdraw'>("dashboard");
  const Navigate = useNavigate();
    const {refresh,role} = useContext(AuthContext)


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
  
        <div className="bg-[#002b74] min-h-40px p-6 sticky top-0 z-10">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-8 ">
        <h1 className="text-white text-2xl font-bold"> Sol Manager Dashboard</h1>
        <button className="flex items-center gap-2 text-white/80 hover:text-red-500 transition cursor-pointer" onClick={()=>{Logout()}}>
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-4 mb-8 flex-wrap">
        <button
          onClick={() => Navigate('/manager/home')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${
            activeTab === "dashboard" ? "bg-white/20 text-white" : "bg-white/10 text-white/70 hover:text-white"
          }`}
        >
          <LayoutDashboard className="w-4 h-4" /> Dashboard
        </button>

        <button
          onClick={() => {setActiveTab("profile"),Navigate('/manager/profile')}}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${
            activeTab === "profile" ? "bg-white/20 text-white" : "bg-white/10 text-white/70 hover:text-white"
          }`}
        >
          <User className="w-4 h-4" /> Profile
        </button>

        { role === 'manager' && <button
          onClick={() => Navigate('/manager/addagents')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${
            activeTab === "agents" ? "bg-white/20 text-white" : "bg-white/10 text-white/70 hover:text-white"
          }`}
        >
          <UserPlus className="w-4 h-4" /> Add Agents
        </button>}

        <button
          onClick={() => Navigate('/manager/changepassword')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${
            activeTab === "changepassword" ? "bg-white/20 text-white" : "bg-white/10 text-white/70 hover:text-white"
          }`}
        >
          <Key className="w-4 h-4" /> Change Password
        </button>

        <button
          onClick={() => Navigate('/manager/deposit')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${
            activeTab === "deposit" ? "bg-white/20 text-white" : "bg-white/10 text-white/70 hover:text-white"
          }`}
        >
          <PlusCircle className="w-4 h-4" /> Deposits
        </button>
         <button
          onClick={() => Navigate('/manager/withdraw')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${
            activeTab === "withdraw" ? "bg-white/20 text-white" : "bg-white/10 text-white/70 hover:text-white"
          }`}
        >
          <PlusCircle className="w-4 h-4" /> Withdraw
        </button>
         { role === 'manager' && <button
          onClick={() => Navigate('/manager/users')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${
            activeTab === "withdraw" ? "bg-white/20 text-white" : "bg-white/10 text-white/70 hover:text-white"
          }`}
        >
          <User className="w-4 h-4" /> Users
        </button>}
         <button
          onClick={() => Navigate('/manager/transactions')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${
            activeTab === "withdraw" ? "bg-white/20 text-white" : "bg-white/10 text-white/70 hover:text-white"
          }`}
        >
          <BanknoteIcon className="w-4 h-4" /> Transactions
        </button>
      </div>
            
         </div>
        )};

export default Mheader;