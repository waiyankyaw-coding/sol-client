import React from "react";
import { useNavigate } from "react-router-dom";
import { Banknote, MapPin, UserCheck, ArrowRight } from "lucide-react";

const Withdraw: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#002b74] h-[100vh] flex items-center justify-center">
      {/* Glass UI Card */}
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 w-[430px] p-8 rounded-2xl shadow-2xl text-white relative">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 right-4 flex items-center gap-1 text-white/70 hover:text-white transition"
        >
            
          <ArrowRight className="w-5 h-5" />
        
        </button>

        <h1 className="text-2xl font-bold text-center mb-6 mt-4">Withdraw Funds</h1>

        <div className="space-y-6">
          {/* Step 1 */}
          <div className="flex items-start gap-4">
            <Banknote className="w-6 h-6 text-green-300 mt-1" />
            <div>
              <p className="font-medium">Prepare Your Details</p>
              <p className="text-white/70 text-sm">
                Make sure you have your account ID or transaction reference number ready.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start gap-4">
            <MapPin className="w-6 h-6 text-blue-300 mt-1" />
            <div>
              <p className="font-medium">Visit a Branch or Agent</p>
              <p className="text-white/70 text-sm">
                Go to the nearest branch or authorized agent location to request a withdrawal.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-start gap-4">
            <UserCheck className="w-6 h-6 text-yellow-300 mt-1" />
            <div>
              <p className="font-medium">Verify Your Identity</p>
              <p className="text-white/70 text-sm">
                Show a valid ID and provide your account details to complete the process.
              </p>
            </div>
          </div>
        </div>

        {/* Info Note */}
        <p className="text-center text-white/50 text-xs mt-6">
          Withdrawals are available during business hours only.
        </p>
      </div>
    </div>
  );
};

export default Withdraw;
