import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { CameraIcon, PencilIcon } from '@heroicons/react/24/outline';
import OCRUpload from './OCRUpload';
import ManualEntry from './ManualEntry';
import { motion } from 'framer-motion';

const HomeScreen = ({ onProceed }) => {
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [billData, setBillData] = useState(null);
  const dispatch = useDispatch();

  const handleMethodSelect = (method) => {
    setSelectedMethod(method);
  };

  const handleDataSubmit = (data) => {
    setBillData(data);
    onProceed(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full"
      >
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4"
          >
            Utility Bill Analyzer
          </motion.h1>
          <p className="text-xl text-gray-600">Upload or enter your bill details for instant analysis</p>
        </div>

        {!selectedMethod ? (
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="card cursor-pointer"
              onClick={() => handleMethodSelect('ocr')}
            >
              <div className="flex flex-col items-center text-center p-8">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mb-6">
                  <CameraIcon className="w-12 h-12 text-blue-600" />
                </div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">Upload Bill Photo</h2>
                <p className="text-gray-600">Use OCR to automatically extract bill details from a photo</p>
                <span className="mt-6 text-sm bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium">
                  Recommended
                </span>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="card cursor-pointer"
              onClick={() => handleMethodSelect('manual')}
            >
              <div className="flex flex-col items-center text-center p-8">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mb-6">
                  <PencilIcon className="w-12 h-12 text-purple-600" />
                </div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">Manual Entry</h2>
                <p className="text-gray-600">Enter your bill details manually</p>
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <button
              onClick={() => setSelectedMethod(null)}
              className="text-blue-600 hover:text-blue-700 font-medium mb-6 flex items-center"
            >
              ← Back to options
            </button>
            
            {selectedMethod === 'ocr' ? (
              <OCRUpload onDataExtracted={handleDataSubmit} />
            ) : (
              <ManualEntry onSubmit={handleDataSubmit} />
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default HomeScreen;