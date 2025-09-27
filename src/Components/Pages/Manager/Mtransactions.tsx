import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import axios from "axios";
import API from "../../../API/axios";

const Transactionhistory: React.FC = () => {
  const navigate = useNavigate();

  interface DataType {
    id: string;
    created_at: string;
    updated_at: string;
    sender_name: string;
    sender_id: string;
    note: string;
    transaction_code: string;
  }

  const [senderdata, setSenderData] = useState<DataType[]>([]);
  const [receiverdata, setReceiverData] = useState<DataType[]>([]);
  const [showin, setShowin] = useState<boolean>(true);
  const [showout, setShowout] = useState<boolean>(false);

  useEffect(() => {
    const Run = async () => {
      try {
        const Res = await API.get("/transfer/transcation", {
          headers: { Accept: "application/json" },
        });

        setSenderData(Res.data.senderDetails.data);
        setReceiverData(Res.data.receiverDetails.data);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          console.error(error);
        }
      }
    };
    Run();
  }, []);

  // date formatter
  function formatDate(dateString: string) {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  // reusable transaction list component
  const TransactionList = ({
    data,
    emptyMessage,
    icon,
    isIncoming,
  }: {
    data: DataType[];
    emptyMessage: string;
    icon: React.ReactNode;
    isIncoming?: boolean;
  }) => {
    if (data.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center mt-[200px] text-white">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
            {emptyMessage}
          </h1>
          <NavLink to={"/manager/home"}>
            <div className="mt-4 w-[100px] h-[35px] bg-white text-black flex justify-center items-center rounded shadow-lg cursor-pointer">
              Back
            </div>
          </NavLink>
        </div>
      );
    }

    return (
      <div className="backdrop-blur-md bg-white/10 border border-white/30 rounded-2xl shadow-xl w-[90%] sm:w-[70%] md:w-[50%] lg:w-[40%] p-4 text-black">
        <h2 className="text-center text-white font-semibold text-xl mb-4">
          Transaction History ({isIncoming ? "Money In" : "Money Out"})
        </h2>

        {/* Scrollable container */}
        <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
          {data.map((d) => (
            <div
              key={d.id}
              className="p-3 mb-2 rounded-lg bg-white/20 hover:bg-white/30 transition cursor-pointer"
              onClick={() =>
                navigate(`/manager/mslip/${d.transaction_code}`)
              }
            >
              <div className="flex justify-between items-center">
                <span>{formatDate(d.updated_at)}</span>
                <span className="font-semibold text-white">{d.transaction_code}</span>
                {icon}
              </div>
            </div>
          ))}
        </div>

        {/* controller buttons */}
        <div className="flex justify-center items-center gap-6 mt-6">
          {isIncoming ? (
            <div
              className="px-6 py-2 bg-white text-black font-semibold rounded shadow-lg cursor-pointer"
              onClick={() => {
                setShowout(false);
                setShowin(true);
              }}
            >
              Money Out
            </div>
          ) : (
            <div
              className="px-6 py-2 bg-white text-black font-semibold rounded shadow-lg cursor-pointer"
              onClick={() => {
                setShowin(false);
                setShowout(true);
              }}
            >
              Money In
            </div>
          )}

          <NavLink to={"/manager/home"}>
            <div className="px-4 py-2 bg-white text-black font-semibold rounded shadow-lg cursor-pointer">
              Back
            </div>
          </NavLink>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-[#002B74] pt-[100px]">
      {showin && (
        <TransactionList
          data={senderdata}
          emptyMessage="No outgoing transactions found!"
          icon={<i className="fa-solid fa-arrow-up-right-from-square text-white"></i>}
        />
      )}

      {showout && (
        <TransactionList
          data={receiverdata}
          emptyMessage="No incoming transactions found!"
          icon={<i className="fa-solid fa-circle-down text-green-500"></i>}
          isIncoming
        />
      )}
    </div>
  );
};

export default Transactionhistory;
