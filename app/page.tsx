"use client";
import { useState } from "react";

interface BillFormProps{
  bill: string;
  setBill: (value: string) => void;
}

const BillForm = ({bill, setBill}: BillFormProps) => {

  return (
    <div className="space-y-2">
      <p className="text-[#000004] font-bold">Bill Amount</p>
      <input type="number" onChange={(e) => setBill((e.target.value))} className="border p-3 w-full bg-transparent text-[#000004]"/>
    </div>
  )
}

interface handleTipProps{
  tip: number;
  setTip: (value: number) => void;
}

const HandleTip = ({tip, setTip}: handleTipProps) => {

  return (
    <div className="space-y-2">
      <p className="text-[#000004] font-bold">Tip Percentage</p>
      <button onClick={() => setTip(5)} className="bg-[#0C6291] hover:bg-[#084363] transition-colors rounded-md p-2 m-1 text-lg text-white">5%</button>
    </div>
  )
}

interface ShowSummaryProps{
  tipTotal: string;
  billTotal: string;
}

const ShowSummary = ({tipTotal, billTotal}: ShowSummaryProps) => {

  return (
    <div className="mt-5 border-t pt-4 text-[#000004]">
      <p>Tip Total : <b>{tipTotal}</b></p>
      <p>Bill Total : <b>{billTotal}</b></p>
    </div>
  )
}

const TipCalculator = () => {
  const [bill, setBill] = useState ("")
  const [tip, setTip] = useState (0);
  const [totalTip, setTotalTip] = useState ("0.00");
  const [totalBill, setTotalBill] = useState ("0.00");


  const handleCalculate = () => {
    const billNumber = Number(bill) || 0;
    const tipAmount = (billNumber * tip) / 100;
    const totalAmount = billNumber + tipAmount;

    setTotalTip(tipAmount.toFixed(2));
    setTotalBill(totalAmount.toFixed(2));
  };

  return (
    <div className="grid min-h-screen place-items-center bg-blue-100 p-4">
      <div className="w-full max-w-xl p-10 border-2 border-[#0C6291] rounded-3xl space-y-4 font-mono bg-[#FBFEF9]">
        <h1 className="text-5xl font-bold text-center text-[#000004]">Tip Calculator</h1>
      
        <BillForm bill={bill} setBill={setBill} />
        <HandleTip tip={tip} setTip={setTip} />

        <button 
          onClick={handleCalculate} className="w-full h-12 bg-[#A63446] text-white font-bold text-xl p-2 rounded hover:bg-[#7E1946] transition-colors">Calculate
        </button>

        <ShowSummary tipTotal={totalTip} billTotal={totalBill} />
      </div>
  </div>
  )
}
export default TipCalculator