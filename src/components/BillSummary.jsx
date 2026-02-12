import React from 'react';
import { useSelector } from 'react-redux';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion } from 'framer-motion';
import { 
  ExclamationTriangleIcon,
  BoltIcon,
  CurrencyDollarIcon,
  ReceiptPercentIcon 
} from '@heroicons/react/24/outline';
import { formatCurrency } from '../utils/tariffCalculator';

const BillSummary = () => {
  const { billData, isHighUsage } = useSelector((state) => state.bill);
  
  // Default values agar data na ho
  const breakdown = billData?.breakdown || {
    baseUsage: 0,
    taxAmount: 0,
    totalExtraCharges: 0
  };
  
  const totalBill = billData?.totalBill || 0;
  const unitsConsumed = billData?.unitsConsumed || 0;

  // Pie chart data - filter out zero values
  const pieData = [
    { name: 'Base Usage', value: breakdown.baseUsage || 0, color: '#3b82f6' },
    { name: 'Taxes', value: breakdown.taxAmount || 0, color: '#8b5cf6' },
    { name: 'Extra Charges', value: breakdown.totalExtraCharges || 0, color: '#f59e0b' },
  ].filter(item => item.value > 0);

  // Agar sab zero hai toh dummy data show karo
  const chartData = pieData.length > 0 ? pieData : [
    { name: 'No Data', value: 1, color: '#9ca3af' }
  ];

  const COLORS = ['#3b82f6', '#8b5cf6', '#f59e0b', '#9ca3af'];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 p-4"
    >
      {/* Total Bill Card */}
      <motion.div 
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-xl"
      >
        <div className="flex justify-between items-center">
          <div>
            <p className="text-blue-100 mb-1">Total Bill Amount</p>
            <h1 className="text-4xl md:text-5xl font-bold">
              {formatCurrency(totalBill)}
            </h1>
            <p className="text-blue-100 mt-2">
              Units Consumed: {unitsConsumed} units
            </p>
          </div>
          <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full flex items-center justify-center">
            <CurrencyDollarIcon className="w-8 h-8 md:w-10 md:h-10 text-white" />
          </div>
        </div>
      </motion.div>

      {/* High Usage Alert */}
      {isHighUsage && (
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-4 text-white shadow-lg flex items-center space-x-3"
        >
          <div className="bg-white/20 p-2 rounded-full">
            <ExclamationTriangleIcon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold">High Usage Alert!</h3>
            <p className="text-sm text-white/90">
              Your consumption is above 30 units. Consider reducing usage.
            </p>
          </div>
        </motion.div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <BoltIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-600">Base Usage</p>
              <p className="text-lg font-bold text-gray-800">
                {formatCurrency(breakdown.baseUsage)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-xl shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="bg-purple-600 p-2 rounded-lg">
              <ReceiptPercentIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-600">Taxes (5%)</p>
              <p className="text-lg font-bold text-gray-800">
                {formatCurrency(breakdown.taxAmount)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-xl shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="bg-amber-600 p-2 rounded-lg">
              <CurrencyDollarIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-600">Extra Charges</p>
              <p className="text-lg font-bold text-gray-800">
                {formatCurrency(breakdown.totalExtraCharges)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pie Chart - FIXED HEIGHT */}
        <div className="bg-white p-4 rounded-xl shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Bill Breakdown
          </h3>
          {/* ✅ FIXED: Container with explicit height */}
          <div style={{ width: '100%', height: '280px' }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => 
                    chartData.length === 1 && name === 'No Data' 
                      ? 'No Data' 
                      : `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color || COLORS[index % COLORS.length]} 
                    />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => formatCurrency(value)}
                  wrapperStyle={{ zIndex: 1000 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Area Chart - FIXED HEIGHT */}
        <div className="bg-white p-4 rounded-xl shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Usage Overview
          </h3>
          {/* ✅ FIXED: Container with explicit height */}
          <div style={{ width: '100%', height: '280px' }}>
            <ResponsiveContainer>
              <AreaChart
                data={[
                  { name: 'Base', amount: breakdown.baseUsage || 0 },
                  { name: 'Tax', amount: breakdown.taxAmount || 0 },
                  { name: 'Extra', amount: breakdown.totalExtraCharges || 0 },
                ]}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip 
                  formatter={(value) => formatCurrency(value)}
                  wrapperStyle={{ zIndex: 1000 }}
                />
                <Area 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#3b82f6" 
                  fill="#93c5fd" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* No Data Message */}
      {totalBill === 0 && (
        <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
          <p className="text-lg">📄 No bill data available</p>
          <p className="text-sm mt-1">Please upload or enter bill information</p>
        </div>
      )}
    </motion.div>
  );
};

export default BillSummary;