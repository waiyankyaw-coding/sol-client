import React from "react";
import { useNavigate } from "react-router-dom";
import { Wallet, Banknote, CheckCircle, ArrowRight } from "lucide-react";

const Deposit: React.FC = () => {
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

        <h1 className="text-2xl font-bold text-center mb-6 mt-4">Deposit Funds</h1>

        <div className="space-y-6">
          {/* Step 1 */}
          <div className="flex items-start gap-4">
            <Wallet className="w-6 h-6 text-blue-300 mt-1" />
            <div>
              <p className="font-medium">Choose Deposit Method</p>
              <p className="text-white/70 text-sm">
                Decide whether you want to deposit via cash, bank transfer, or through an authorized agent.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start gap-4">
            <Banknote className="w-6 h-6 text-green-300 mt-1" />
            <div>
              <p className="font-medium">Provide Your Account ID</p>
              <p className="text-white/70 text-sm">
                Give the teller or agent your account number or account ID to ensure your funds are credited correctly.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-start gap-4">
            <CheckCircle className="w-6 h-6 text-yellow-300 mt-1" />
            <div>
              <p className="font-medium">Confirm Your Deposit</p>
              <p className="text-white/70 text-sm">
                Double-check your details and collect a receipt as proof of the deposit.
              </p>
            </div>
          </div>
        </div>

        {/* Info Note */}
        <p className="text-center text-white/50 text-xs mt-6">
          Deposits are processed instantly during business hours.
        </p>
      </div>
    </div>
  );
};
export default Deposit;
