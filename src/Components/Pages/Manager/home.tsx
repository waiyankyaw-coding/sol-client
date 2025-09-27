import React, { useState ,useEffect} from "react";
import API from "../../../API/axios";
import axios from "axios";

import Mheader from "./M-header";
import {  User, Wallet } from "lucide-react"; 

const Managerhome: React.FC = () => {
  
  interface Datatype {
     data : string[],
     depositData:string[],
     profile:{name:string,email:string,phone:string,location:string},
  };

  const [data,setData] = useState<Datatype | null>(null);



  useEffect(()=>{
           const Runner = async() => {
               try{
                const Res = await API.get('/account/admin');
                setData(Res.data);
              }catch(error){
                     if(axios.isAxiosError(error)){

                     }
               }

           };
           Runner();
  },[]);


  return (
    <div className="bg-[#002b74] h-[100vh]  ">
            <Mheader/>
    <div>

      {/* Top Bar */}


      {/* Navigation Tabs */}
      

      {/* Content */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pl-6 pt-6">
          <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-2xl">
            <User className="w-8 h-8 text-blue-300 mb-2" />
            <h2 className="text-white text-lg font-semibold">Total Users</h2>
            <p className="text-white/80 text-2xl font-bold">{data ? data.data.length : 0}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-2xl">
            <Wallet className="w-8 h-8 text-green-300 mb-2" />
            <h2 className="text-white text-lg font-semibold">Total Deposits</h2>
            <p className="text-white/80 text-2xl font-bold">{data? data.depositData : 0} $</p>
          </div>
         
        </div>
   
</div>
      {/* {activeTab === "profile" && (
      < div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-2xl max-w-md">
          <h2 className="text-white text-xl font-semibold mb-4">My Profile</h2>
          <form>
          <div className="space-y-4">
            <div>
              <label className="text-white/70 text-sm">Username</label>
              <input
                type="text"
                placeholder={data?.profile.name}
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="text-white/70 text-sm">Email</label>
              <input
                type="email"
                placeholder={data?.profile.email}
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
            </div>
             <div>
              <label className="text-white/70 text-sm">Phone</label>
              <input
                type="text"
                placeholder={data?.profile.phone}
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
            </div>
             <div>
              <label className="text-white/70 text-sm">Location</label>
              <input
                type="text"
               placeholder={data? data.profile.location : 'user is not provide location..'}
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
            </div>
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold w-full py-2 rounded-lg shadow-lg transition">
              Save Changes
            </button>
          </div>
     </form>
          
        </div>
      )} */}
{/* 
      {activeTab === "agents" && (
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-2xl max-w-md">
          <h2 className="text-white text-xl font-semibold mb-4">Add New Agent</h2>
          <div className="space-y-4">
            <div>
              <label className="text-white/70 text-sm">Agent Name</label>
              <input
                type="text"
                placeholder="Enter agent name"
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="text-white/70 text-sm">Agent Email</label>
              <input
                type="email"
                placeholder="Enter agent email"
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
            </div>
             <div>
              <label className="text-white/70 text-sm">Password</label>
              <input
                type="password"
                placeholder="make a strong password"
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
            </div>
             <div>
              <label className="text-white/70 text-sm">Confrim Password</label>
              <input
                type="password"
                placeholder="confrim your password"
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
            </div>
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold w-full py-2 rounded-lg shadow-lg transition">
              Add Agent
            </button>
          </div>
        </div>
      )} */}

      {/* {activeTab === "changepassword" && (
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-2xl max-w-md">
          <h2 className="text-white text-xl font-semibold mb-4">Change Password</h2>
          <div className="space-y-4">
            <div>
              <label className="text-white/70 text-sm">Current Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="text-white/70 text-sm">New Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="text-white/70 text-sm">Confirm New Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
            </div>
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold w-full py-2 rounded-lg shadow-lg transition">
              Update Password
            </button>
          </div>
        </div>
      )} */}

      {/* {activeTab === "deposit" && (
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-2xl max-w-md">
          <h2 className="text-white text-xl font-semibold mb-4">Manage Deposits</h2>
        <div>
              <label className="text-white/70 text-sm">Client account id</label>
              <input
                type="text"
                placeholder="client account id..."
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
            </div>
            <div className="mt-[20px]">
              <label className="text-white/70 text-sm">Amount</label>
              <input
                type="text"
                placeholder="amount..."
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
            </div>
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold w-full py-2 rounded-lg shadow-lg transition mt-[30px]">
            View Deposits
          </button>
        </div>
      )}
            {activeTab === "withdraw" && (
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-2xl max-w-md">
          <h2 className="text-white text-xl font-semibold mb-4">Manage Withdraw</h2>
           <div>
              <label className="text-white/70 text-sm">Client account id</label>
              <input
                type="text"
                placeholder="client account id..."
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
            </div>
            <div className="mt-[20px]">
              <label className="text-white/70 text-sm">Amount</label>
              <input
                type="text"
                placeholder="amount..."
                className="w-full mt-1 p-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none"
              />
            </div>
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold w-full py-2 rounded-lg shadow-lg transition mt-[30px]">
            View Deposits
          </button>
        </div>
      )} */}
    </div>
  );
};

export default Managerhome;
