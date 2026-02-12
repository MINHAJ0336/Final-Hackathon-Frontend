import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setUnitsConsumed, setExtraCharges } from '../features/bill/billSlice';
import { BoltIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

const ManualEntry = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    unitsConsumed: '',
    extraCharges: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      unitsConsumed: parseFloat(formData.unitsConsumed) || 0,
      extraCharges: parseFloat(formData.extraCharges) || 0,
      method: 'manual',
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Manual Bill Entry</h2>
        <p className="text-gray-600">Enter your utility bill details below</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="flex items-center space-x-2">
                <BoltIcon className="w-4 h-4 text-blue-600" />
                <span>Units Consumed</span>
              </span>
            </label>
            <div className="relative">
              <input
                type="number"
                value={formData.unitsConsumed}
                onChange={(e) => setFormData({ ...formData, unitsConsumed: e.target.value })}
                className="input-field pl-4 pr-12"
                placeholder="Enter units (e.g., 150)"
                required
                min="0"
                step="0.01"
              />
              <span className="absolute right-4 top-3 text-gray-500">units</span>
            </div>
            <p className="mt-1 text-sm text-gray-500">Base rate: 10 PKR/unit</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="flex items-center space-x-2">
                <CurrencyDollarIcon className="w-4 h-4 text-amber-600" />
                <span>Extra Charges (Optional)</span>
              </span>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-gray-500">PKR</span>
              <input
                type="number"
                value={formData.extraCharges}
                onChange={(e) => setFormData({ ...formData, extraCharges: e.target.value })}
                className="input-field pl-12"
                placeholder="0.00"
                min="0"
                step="0.01"
              />
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-xl">
            <h4 className="text-sm font-semibold text-blue-800 mb-2">Bill Breakdown Preview</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Base Rate:</span>
                <span className="font-medium">10 PKR/unit</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Taxes:</span>
                <span className="font-medium">5%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex space-x-4">
          <button type="submit" className="btn-primary flex-1">
            Analyze Bill
          </button>
        </div>
      </form>
    </div>
  );
};

export default ManualEntry;