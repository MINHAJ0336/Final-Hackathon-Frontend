import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSimulatedUnits } from '../features/bill/billSlice';
import { motion } from 'framer-motion';
import { BoltIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

const SimulationControls = () => {
  const dispatch = useDispatch();
  const { billData, simulatedUnits } = useSelector((state) => state.bill);

  const calculateSimulatedBill = (units) => {
    const baseUsage = units * billData.baseRate;
    const taxAmount = baseUsage * (billData.taxes / 100);
    const extraCharges = billData.extraCharges || 0;
    return baseUsage + taxAmount + extraCharges;
  };

  const currentBill = calculateSimulatedBill(billData.unitsConsumed);
  const simulatedBill = calculateSimulatedBill(simulatedUnits);
  const savings = currentBill - simulatedBill;
  const savingsPercent = ((savings / currentBill) * 100).toFixed(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card bg-gradient-to-br from-green-50 to-emerald-50"
    >
      <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
        <BoltIcon className="w-6 h-6 text-green-600 mr-2" />
        Simulate Your Savings
      </h3>

      <div className="space-y-6">
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Adjust Units Consumed</span>
            <span className="text-sm font-bold text-green-600">{simulatedUnits} units</span>
          </div>
          <input
            type="range"
            min="0"
            max={billData.unitsConsumed * 1.5}
            value={simulatedUnits}
            onChange={(e) => dispatch(setSimulatedUnits(parseInt(e.target.value)))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer 
                       accent-green-600"
          />
          <div className="flex justify-between mt-1 text-xs text-gray-500">
            <span>0 units</span>
            <span>Current: {billData.unitsConsumed} units</span>
            <span>{(billData.unitsConsumed * 1.5).toFixed(0)} units</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-xl">
            <p className="text-sm text-gray-600 mb-1">Current Bill</p>
            <p className="text-2xl font-bold text-gray-800">PKR {currentBill.toFixed(2)}</p>
          </div>
          <div className="bg-white p-4 rounded-xl">
            <p className="text-sm text-gray-600 mb-1">Simulated Bill</p>
            <p className="text-2xl font-bold text-green-600">PKR {simulatedBill.toFixed(2)}</p>
          </div>
        </div>

        {savings > 0 && (
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-4 rounded-xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <CurrencyDollarIcon className="w-6 h-6" />
                <span className="font-semibold">Potential Savings</span>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold">PKR {savings.toFixed(2)}</span>
                <span className="text-sm ml-2 text-white/90">({savingsPercent}%)</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default SimulationControls;