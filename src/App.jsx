import React, { useState } from 'react';
import { Provider } from 'react-redux';
import { store } from './app/store';
import { useDispatch } from 'react-redux';
import HomeScreen from './components/HomeScreen';
import BillSummary from './components/BillSummary';
import AIExplanation from './components/AIExplanation';
import { setUnitsConsumed, setExtraCharges } from './features/bill/billSlice';
import { motion, AnimatePresence } from 'framer-motion';

const BillAnalyzer = () => {
  const [currentScreen, setCurrentScreen] = useState('home');
  const dispatch = useDispatch();

  const handleBillDataSubmit = (data) => {
    dispatch(setUnitsConsumed(data.unitsConsumed));
    if (data.extraCharges) {
      dispatch(setExtraCharges(data.extraCharges));
    }
    setCurrentScreen('summary');
  };

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        {currentScreen === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <HomeScreen onProceed={handleBillDataSubmit} />
          </motion.div>
        )}

        {currentScreen === 'summary' && (
          <motion.div
            key="summary"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-6xl mx-auto px-4 py-8"
          >
            <div className="mb-8 flex justify-between items-center">
              <button
                onClick={() => setCurrentScreen('home')}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <span>←</span>
                <span>New Bill</span>
              </button>
              <h1 className="text-2xl font-bold text-gray-800">Bill Analysis Dashboard</h1>
              <div className="w-20"></div>
            </div>
            
            <div className="space-y-8">
              <BillSummary />
              <AIExplanation />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <BillAnalyzer />
    </Provider>
  );
}

export default App;