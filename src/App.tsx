import React from "react";
import { createBrowserRouter,RouterProvider } from "react-router";
import Home from "./Components/home";
import Login from "./Components/login";
import Signup from "./Components/singup";
import Lobby from "./Components/Pages/lobby";
import { AuthProvider } from "./Context/AuthContext";
import LobbyRouteProtections from "./protectedRoutes";
import Useraccount from "./Components/user/account";
import Managerhome from "./Components/Pages/Manager/home";
import ManagerRouteProtection from "./managerprotection";
import Transfers from "./Components/Functions/transfer";
import Getinfototransfer from "./Components/Functions/getinfototransfer";
import Transactionhistory from "./Components/Transsaction/transactionhistory";
import Slip from "./Components/Transsaction/slip";
import Pinfo from "./Components/user/personalinfo";
import Personaledit from "./Components/user/personaledit";
import Changepassword from "./Components/privacy/changepassword";
import HelpNsupport from "./Components/Services/helpandsupport";
import Securityguideline from "./Components/privacy/securityguideline";
import Servicesandops from "./Components/privacy/serviceandops";
import Contactus from "./Components/Services/contactus";
import Deposit from "./Components/Functions/deposit";
import Withdraw from "./Components/Functions/withdrae";
import Mprofile from "./Components/Pages/Manager/profile";
import Addagents from "./Components/Pages/Manager/addagent";
import Mchangepassword from "./Components/Pages/Manager/Mchangepassword";
import Mdeposit from "./Components/Pages/Manager/Mdeposit";
import Mwithdraw from "./Components/Pages/Manager/Mwithdraw";
import Mtransaction from "./Components/Pages/Manager/Mtransactions";
import Users from "./Components/Pages/Manager/users";
import Mtransfer from "./Components/Pages/Manager/Mtransfer";
import Mconfirmwithdraw from "./Components/Pages/Manager/Mconfirmwithdraw";
import Mslip from "./Components/Pages/Manager/Mslip";
const Router = createBrowserRouter([
 {
  path:'/', element: <Home/>,errorElement:<div>404 SolBank</div>
},
{
  path:'/login',element:<Login/>
},
{
  path:'/signup',element:<Signup/>
},
{
  path:'/lobby',element: <LobbyRouteProtections />,children:[{
    path:'', element:<Lobby/>
  }]
  
},
// user account
{
  path:'/useraccount',element: <LobbyRouteProtections  />,children:[{
    path:'', element:<Useraccount/>
  }]
},
//withdraw
{
  path:'/useraccount/withdraw',element:<LobbyRouteProtections/>,children:[
    {
      path:'',element:<Withdraw/>
    }
  ]
},
//deposit
{
   path:"/useraccount/deposit",element:<LobbyRouteProtections/>,children:[
    {
      path:'',element:<Deposit/>
    }
   ]
},
// transfer
{
  path:'/useraccount/transfer',element: <LobbyRouteProtections  />,children:[{
    path:'', element:<Transfers/>
  }]
},
// profile
{
 path:'/useraccount/personal', element:<LobbyRouteProtections/>, children:[
  {
     path:'', element: <Pinfo/>
  }
 ]
},
//  profile edit
{
  path:'/useraccount/personal/edit',element:<LobbyRouteProtections/>,children:[
    {
      path:'', element:<Personaledit/>
    }
  ]
},
// info for transfer
{
  path:'/transfer/info',element: <LobbyRouteProtections  />,children:[{
    path:'', element:<Getinfototransfer/>
  }]
},
// transistion
{
  path:'transfer/transaction' ,element:<LobbyRouteProtections/>,children:[
    {
      path:'',element:<Transactionhistory/>
    }
  ]
},
// transistion details
{
  path:'transfer/transaction/slip/:transactioncode',element:<LobbyRouteProtections/>,children:[
    {
      path:'',element:<Slip/>
    }
  ]
},
//contactus
{
  path:'/lobby/contactus',element:<LobbyRouteProtections/>,children:[
    {
      path:'',element:<Contactus/>
    }
  ]
},
// help and support
{
 path:'useraccount/customerservice', element:<LobbyRouteProtections/>,children:[
   {
    path:'' , element:<HelpNsupport/>
   }
 ]
},
// security guideline
{
   path:'useraccount/securityguideline',element:<LobbyRouteProtections/>,children:[
      {
        path:'',element:<Securityguideline/>
      }
   ]
},
// services&ops
{
  path:'/lobby/servicesandops',element:<LobbyRouteProtections/>,children:[
     {
      path:'', element:<Servicesandops/>
     }
  ]
},
// change password
{
 path:'transfer/changepassword' ,element:<LobbyRouteProtections/>, children:[
  {
    path:'' , element:<Changepassword/>
  }
 ]
},
//manager home
{
  path:'/manager/home',element: <ManagerRouteProtection />,children:[{
    path:'', element:<Managerhome/>
  }]
},
//Manager profile
{
 path:'/manager/profile',element:<ManagerRouteProtection/>,children:[
   {
    path:'',element:<Mprofile/>
   }
 ]
},
//add agents
{
   path:'/manager/addagents', element:<ManagerRouteProtection/>,children:[
    {
      path:'',element:<Addagents/>
    }
   ]
},
// M change password
{
   path:'/manager/changepassword',element:<ManagerRouteProtection/>,children:[
    {
      path:'',element:<Mchangepassword/>
    }
   ]
},
// manager deposit
{
  path:'/manager/deposit',element:<ManagerRouteProtection/>,children:[
    {
      path:'',element:<Mdeposit/>
    }
  ]
},
//manager withdraw
{
path:'/manager/withdraw',element:<ManagerRouteProtection/>, children:[
  {
    path:'',element:<Mwithdraw/>
  }
]
},
//Users
{
  path:'/manager/users',element:<ManagerRouteProtection/>,children:[
    {
      path:'',element:<Users/>
    }
  ]
},
// M Transaction
{
  path:'/manager/transactions',element:<ManagerRouteProtection/>,children:[
    {
      path:'',element:<Mtransaction/>
    }
  ]
},
//m transfer
{
   path:'/manager/confirmdeposit',element:<ManagerRouteProtection/>,children:[
    {
      path:'',element:<Mtransfer/>
    }
   ]
},
//Manager confirm withdraw
{
   path:'/manager/confirmwithdraw',element:<ManagerRouteProtection/>,children:[
    {
      path:'',element:<Mconfirmwithdraw/>
    }
   ]
},
//manager slip
{
  path:'/manager/mslip/:code',element:<ManagerRouteProtection/>,children:[
    {
      path:'',element:<Mslip/>
    }
  ]
},

]);
const App:React.FC = () => {
  return (
    <AuthProvider>
     <RouterProvider router={Router}/>
     </AuthProvider>        
  );
};
export default App;