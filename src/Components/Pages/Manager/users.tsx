import React, { useEffect, useState } from "react";
import axios from "axios";
import Mheader from "./M-header";
import API from "../../../API/axios";

interface UserType {
  id: number;
  account_id: string;
  role: string;
  email: string;
}

const Users: React.FC = () => {
  const [users, setUsers] = useState<UserType[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const Runner = async () => {
      try {
        const Res = await API.get("/account/users", {
          headers: { Accept: "application/json" },
          withCredentials: true,
        });
        setUsers(Res.data.data);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          console.error(error);
        }
      }
    };
    Runner();
  }, []);

  // Filter users based on search
  const filteredUsers = users.filter(
    (user) =>
      user.account_id.toLowerCase().includes(search.toLowerCase()) ||
      user.role.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );
    const handleDelete = async (id: string) => {
   
    try {
      await  API.post('/account/userdelete',{id},{
        headers:{'Accept':'application/json'},withCredentials:true
      });
        window.location.reload();

    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  return (
    <div className="bg-[#002b74] min-h-screen flex flex-col">
      <Mheader />
      <div className="flex justify-center items-start mt-[80px] flex-1">
        <div
          className="
          backdrop-blur-md bg-white/10 border border-white/30 
          rounded-2xl shadow-xl w-[80%] p-6 text-white
        "
        >
          <h2 className="text-2xl font-bold mb-6 text-center">
            User & Admin List
          </h2>

          {/* 🔎 Search Box */}
          <div className="flex justify-end mb-4">
            <input
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="
                w-[250px] px-4 py-2 rounded-lg bg-white/20 
                border border-white/30 text-white placeholder-gray-300
                focus:outline-none focus:ring-2 focus:ring-white/40
              "
            />
          </div>

          {/* Table Container with Scroll */}
          <div className="overflow-y-auto max-h-[400px] custom-scrollbar">
            <table className="min-w-full border-separate border-spacing-y-2">
              <thead>
                <tr className="text-left">
                  <th className="px-4 py-2">Account ID</th>
                  <th className="px-4 py-2">Role</th>
                  <th className="px-4 py-2">Email</th>
                  <th className="px-4 py-2 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="backdrop-blur-sm bg-white/20 rounded-lg hover:bg-white/30 transition"
                    >
                      <td className="px-4 py-2">{user.account_id}</td>
                      <td className="px-4 py-2 capitalize">{user.role}</td>
                      <td className="px-4 py-2">{user.email}</td>
                      <td className="px-4 py-2 text-center">
                      { user.role !== 'manager' && <button
                        onClick={()=>{
                            handleDelete(user.account_id);
                              
                        }
                    }
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg transition"
                        >
                          Delete
                        </button>}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="text-center py-4 text-gray-200">
                      No users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Users;
