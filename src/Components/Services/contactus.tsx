import React from "react";
import { Mail, Phone, MapPin,Facebook } from "lucide-react";
import { NavLink } from "react-router";

const Contactus: React.FC = () => {
  return (
    <div className="bg-[#002b74] h-[100vh] ">
         <div className="flex justify-between items-center pt-[30px]">
              <div className="text-[white] text-[4vw] ml-[30px]
              min-[640px]:text-[3vw]
              min-[768px]:text-[2.5vw]
              min-[1024px]:text-[2.3vw]
              min-[1280px]:text-[2vw]
              min-[1560px]:text-[1.5vw] min-[1560px]:ml-[60px]
               ">Contact us</div>
             <NavLink to={'/lobby'}><div className="mr-[30px] text-[4vw]
             min-[640px]:text-[3vw]
             min-[768px]:text-[2.5vw]
             min-[1024px]:text-[2.3vw]
             min-[1280px]:text-[2vw]
             min-[1560px]:text-[1.5vw] min-[1560px]:mr-[60px]
             "><i className="fa-solid fa-arrow-right text-[white]"></i></div></NavLink>
        </div>
    <div className="flex items-center justify-center">
       
      {/* Glass UI Card */}
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 w-[400px] p-8 rounded-2xl shadow-2xl text-white mt-[120px]
      min-[1024px]:w-[500px]
      min-[1560px]:w-[600px]
      ">
        <h1 className="text-2xl font-bold text-center mb-6">Say hello </h1>

        <div className="space-y-6">
          {/* Email */}
          <div className="flex items-center gap-4">
            <Mail className="w-6 h-6 text-blue-300" />
            <div>
              <p className="text-white/70 text-sm">Email</p>
              <p className="font-medium">kieekieepl@gmail.com</p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-4">
            <Phone className="w-6 h-6 text-blue-300" />
            <div>
              <p className="text-white/70 text-sm">Phone</p>
              <p className="font-medium">+971553307693</p>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-4">
            <MapPin className="w-6 h-6 text-blue-300" />
            <div>
              <p className="text-white/70 text-sm">Location</p>
              <p className="font-medium">Dubai, United Arab Emirates</p>
            </div>
          </div>
              {/* Facebook */}
          <div className="flex items-center gap-4">
            <Facebook className="w-6 h-6 text-blue-300" />
            <div>
              <p className="text-white/70 text-sm">Page</p>
              <p className="font-medium">Solar Bank</p>
            </div>
          </div>
        </div>
        

        {/* Footer */}
        <p className="text-center text-white/70 text-xs mt-6">
          We are available Mon - Fri, 8AM - 6PM
        </p>
      </div>
    </div>
    </div>
  );
};

export default Contactus;
