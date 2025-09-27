import React from "react";
import { useParams, NavLink } from "react-router";
import { useState, useEffect } from "react";
import API from "../../../API/axios";
import axios from "axios";

const Mslip: React.FC = () => {
  interface ReceiptData {
    id: number;
    amount: string;
    created_at: string;
    updated_at: string;
    sender_id: string;
    sender_name: string;
    transaction_code: string;
    note: string;
    receiver_id: string;
  }

  const tsCode = { code: useParams().code };
  const [receipt, setReceipt] = useState<ReceiptData[]>();

  useEffect(() => {
    const codeSender = async () => {
      try {
        const res = await API.post("transfer/receipt", tsCode, {
          headers: {
            Accept: "application/json",
          },
          withCredentials: true,
        });
        setReceipt(res.data.receipt);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          console.error("Error fetching receipt:", error);
        }
      }
    };
    codeSender();
  }, []);

  function formatDate(dateString: string) {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  const date = receipt?.[0]?.updated_at;
console.log(receipt);
  return (
    <div className="h-[100vh] bg-gradient-to-br from-[#001d52] to-[#003f88] flex justify-center items-center">
      <div className="flex flex-col items-center gap-6">
        {/* Glass Card */}
        <div className="w-[400px] min-[1920px]:w-[450px] min-[1920px]:h-[75vh] bg-white/20 backdrop-blur-md rounded-2xl shadow-2xl border border-white/30 p-6 mt-[30px]">
          {/* Header */}
          <div className="text-white">
            <h1 className="text-[3vw] font-semibold min-[640px]:text-[2.5vw] min-[1024px]:text-[1.5vw]">
              Sol Receipt
            </h1>
            <p className="opacity-80 text-[2vw] min-[1024px]:text-[1vw]">
              {formatDate(date ?? "")}
            </p>
          </div>

          {/* Status */}
          <div className="flex justify-center mt-4">
            <div className="flex items-center gap-2 text-white font-semibold">
              <span>Completed</span>
              <i className="fa-solid fa-circle-check text-[#05cf05]"></i>
            </div>
          </div>

          {/* Amount */}
          <div className="flex justify-center mt-3">
            <h1 className="text-[6vw] min-[1024px]:text-[3vw] font-bold text-white drop-shadow">
              ${receipt?.[0]?.amount}
            </h1>
          </div>

          {/* Transaction Details */}
          <div className="mt-6 space-y-4">
            {[
              ["Transaction Id", receipt?.[0]?.transaction_code],
              ["Sender Name", receipt?.[0]?.sender_name],
              ["Transfer From", receipt?.[0]?.sender_id],
              ["Transfer To", receipt?.[0]?.receiver_id],
              ["Fee", "Free"],
              ["Amount", `${receipt?.[0]?.amount} Dollar`],
              ["Note", receipt?.[0]?.note ?? "No reasons"],
            ].map(([label, value], index) => (
              <div
                key={index}
                className="flex justify-between items-center text-white"
              >
                <span className="opacity-70 text-[2.5vw] min-[1024px]:text-[1vw]">
                  {label}
                </span>
                <span className="font-semibold text-[2.5vw] min-[1024px]:text-[1vw]">
                  {value}
                </span>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="my-6 border-t border-white/30"></div>

          {/* Support */}
          <div className="text-white">
            <p className="font-semibold">Support</p>
            <a
              href="mailto:kieekieepl@gmail.com"
              target="_blank"
              className="text-[2vw] min-[1024px]:text-[1vw]  hover:text-blue-300 transition no-underline "
            >
              kieekieepl@gmail.com
            </a>
          </div>
        </div>

        {/* Done Button */}
        <NavLink to={"/manager/home"}>
          <div className="w-[100px] h-[40px] bg-white/20 backdrop-blur-md rounded-lg shadow-lg border border-white/30 flex justify-center items-center text-white font-semibold hover:bg-white/30 transition">
            Done
          </div>
        </NavLink>
      </div>
    </div>
  );
};

export default Mslip;
