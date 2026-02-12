// import React, { useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { generateAIExplanation } from '../features/bill/billActions';
// import { SparklesIcon, ChatBubbleLeftRightIcon, LightBulbIcon } from '@heroicons/react/24/outline';
// import { motion, AnimatePresence } from 'framer-motion';
// import SimulationControls from './SimulationControls';

// const AIExplanation = () => {
//   const dispatch = useDispatch();
//   const { billData, aiExplanation, isHighUsage, showSimulation } = useSelector((state) => state.bill);
//   const [isExplaining, setIsExplaining] = useState(false);

//   const handleExplain = async () => {
//     setIsExplaining(true);
//     await dispatch(generateAIExplanation(billData));
//   };

//   return (
//     <motion.div 
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="space-y-6"
//     >
//       {/* AI Explanation Button */}
//       {!aiExplanation.text && (
//         <motion.button
//           whileHover={{ scale: 1.02 }}
//           whileTap={{ scale: 0.98 }}
//           onClick={handleExplain}
//           disabled={aiExplanation.isLoading}
//           className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-8 rounded-2xl 
//                      hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 
//                      shadow-xl hover:shadow-2xl disabled:opacity-50 group"
//         >
//           <div className="flex items-center justify-center space-x-4">
//             <div className="bg-white/20 p-4 rounded-full group-hover:scale-110 transition-transform">
//               <SparklesIcon className="w-8 h-8" />
//             </div>
//             <div className="text-left">
//               <h2 className="text-2xl font-bold mb-2">Explain My Bill</h2>
//               <p className="text-purple-100">Get AI-powered insights about your utility bill</p>
//             </div>
//           </div>
//         </motion.button>
//       )}

//       {/* AI Explanation Card */}
//       <AnimatePresence>
//         {aiExplanation.isLoading && (
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             className="card bg-gradient-to-br from-gray-50 to-gray-100"
//           >
//             <div className="flex items-center space-x-4">
//               <div className="animate-pulse">
//                 <div className="w-12 h-12 bg-purple-200 rounded-full"></div>
//               </div>
//               <div className="flex-1">
//                 <div className="h-4 bg-gray-200 rounded w-3/4 mb-2 animate-pulse"></div>
//                 <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
//               </div>
//             </div>
//           </motion.div>
//         )}

//         {aiExplanation.text && (
//           <>
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               className="card bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 border-2 border-purple-200"
//             >
//               <div className="flex items-start space-x-4">
//                 <div className="bg-gradient-to-br from-purple-600 to-indigo-600 p-3 rounded-full">
//                   <ChatBubbleLeftRightIcon className="w-6 h-6 text-white" />
//                 </div>
//                 <div className="flex-1">
//                   <h3 className="font-semibold text-gray-800 mb-3">AI Bill Analysis</h3>
//                   <p className="text-gray-700 leading-relaxed">{aiExplanation.text}</p>
                  
//                   {isHighUsage && (
//                     <div className="mt-4 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200">
//                       <div className="flex items-center space-x-3">
//                         <LightBulbIcon className="w-5 h-5 text-amber-600" />
//                         <p className="text-sm text-amber-800 font-medium">
//                           Tip: Try reducing AC temperature or unplugging unused devices
//                         </p>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </motion.div>

//             {/* Simulation Toggle */}
//             <motion.button
//               whileHover={{ scale: 1.01 }}
//               onClick={() => dispatch(toggleSimulation())}
//               className="w-full card border-2 border-dashed border-blue-300 hover:border-blue-500 
//                        transition-all bg-gradient-to-r from-blue-50 to-indigo-50 group"
//             >
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center space-x-3">
//                   <LightBulbIcon className="w-6 h-6 text-blue-600 group-hover:scale-110 transition-transform" />
//                   <span className="font-semibold text-gray-800">
//                     {showSimulation ? 'Hide' : 'Show'} Interactive Savings Simulator
//                   </span>
//                 </div>
//                 <span className="text-blue-600">→</span>
//               </div>
//             </motion.button>
//           </>
//         )}
//       </AnimatePresence>

//       {/* Simulation Controls */}
//       {showSimulation && <SimulationControls />}
//     </motion.div>
//   );
// };

// export default AIExplanation;


import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { generateAIExplanation, generateInteractiveTips } from '../features/bill/billActions';

const AIExplanation = ({ billId }) => {
  const dispatch = useDispatch();
  const { aiExplanation, currentBill, isHighUsage, loading } = useSelector((state) => state.bill);

  useEffect(() => {
    if (billId) {
      dispatch(generateAIExplanation(billId));
    }
  }, [billId, dispatch]);

  useEffect(() => {
    if (currentBill) {
      dispatch(generateInteractiveTips({
        unitsConsumed: currentBill.unitsConsumed,
        isHighUsage: currentBill.isHighUsage
      }));
    }
  }, [currentBill, dispatch]);

  if (loading && !aiExplanation.text) {
    return (
      <div className="ai-explanation loading">
        <div className="spinner"></div>
        <p>AI is analyzing your bill...</p>
      </div>
    );
  }

  return (
    <div className="ai-explanation">
      <div className="ai-header">
        <h3>🤖 AI Bill Explanation</h3>
        {aiExplanation.provider && (
          <span className="provider-badge">Powered by {aiExplanation.provider}</span>
        )}
      </div>
      
      {aiExplanation.text ? (
        <div className="explanation-card chat-like">
          <div className="ai-avatar">🤖</div>
          <div className="ai-message">
            <p>{aiExplanation.text}</p>
            {aiExplanation.generatedAt && (
              <small className="timestamp">
                {new Date(aiExplanation.generatedAt).toLocaleString()}
              </small>
            )}
          </div>
        </div>
      ) : (
        <div className="explanation-card chat-like">
          <div className="ai-avatar">🤖</div>
          <div className="ai-message">
            <p>Click 'Explain My Bill' to get AI-powered insights about your utility bill.</p>
          </div>
        </div>
      )}

      {aiExplanation.tips && aiExplanation.tips.length > 0 && (
        <div className="tips-section">
          <h4>💡 Energy Saving Tips</h4>
          <div className="tips-grid">
            {aiExplanation.tips.map((tip, index) => (
              <div key={index} className="tip-card">
                <span className="tip-icon">✨</span>
                <p>{tip}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIExplanation;