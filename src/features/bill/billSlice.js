// import { createSlice } from '@reduxjs/toolkit';
// import { calculateBill, generateAIExplanation } from './billActions';

// const initialState = {
//   billData: {
//     unitsConsumed: 0,
//     baseRate: 10,
//     taxes: 5,
//     extraCharges: 0,
//     totalBill: 0,
//     breakdown: {
//       baseUsage: 0,
//       taxAmount: 0,
//       totalExtraCharges: 0,
//     }
//   },
//   aiExplanation: {
//     text: '',
//     isLoading: false,
//     error: null,
//   },
//   isHighUsage: false,
//   simulatedUnits: 0,
//   showSimulation: false,
//   ocrData: null,
//   loading: false,
//   error: null,
// };

// const billSlice = createSlice({
//   name: 'bill',
//   initialState,
//   reducers: {
//     setUnitsConsumed: (state, action) => {
//       state.billData.unitsConsumed = action.payload;
//       state.simulatedUnits = action.payload;
//       calculateBill(state);
//     },
//     setExtraCharges: (state, action) => {
//       state.billData.extraCharges = action.payload;
//       calculateBill(state);
//     },
//     setSimulatedUnits: (state, action) => {
//       state.simulatedUnits = action.payload;
//       const tempBill = { ...state.billData, unitsConsumed: action.payload };
//       calculateBillWithValues(state, tempBill);
//     },
//     toggleSimulation: (state) => {
//       state.showSimulation = !state.showSimulation;
//       if (!state.showSimulation) {
//         state.simulatedUnits = state.billData.unitsConsumed;
//         calculateBill(state);
//       }
//     },
//     setOCRData: (state, action) => {
//       state.ocrData = action.payload;
//     },
//     clearBillData: (state) => {
//       Object.assign(state, initialState);
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(generateAIExplanation.pending, (state) => {
//         state.aiExplanation.isLoading = true;
//         state.aiExplanation.error = null;
//       })
//       .addCase(generateAIExplanation.fulfilled, (state, action) => {
//         state.aiExplanation.isLoading = false;
//         state.aiExplanation.text = action.payload;
//       })
//       .addCase(generateAIExplanation.rejected, (state, action) => {
//         state.aiExplanation.isLoading = false;
//         state.aiExplanation.error = action.payload || 'Failed to generate explanation';
//       });
//   },
// });

// const calculateBillWithValues = (state, billData) => {
//   const baseUsage = billData.unitsConsumed * billData.baseRate;
//   const taxAmount = baseUsage * (billData.taxes / 100);
//   const totalExtraCharges = billData.extraCharges || 0;
//   const totalBill = baseUsage + taxAmount + totalExtraCharges;
  
//   state.billData.totalBill = totalBill;
//   state.billData.breakdown = {
//     baseUsage,
//     taxAmount,
//     totalExtraCharges,
//   };
  
//   state.isHighUsage = billData.unitsConsumed > 30;
// };

// export const {
//   setUnitsConsumed,
//   setExtraCharges,
//   setSimulatedUnits,
//   toggleSimulation,
//   setOCRData,
//   clearBillData,
// } = billSlice.actions;

// export default billSlice.reducer;


import { createSlice } from '@reduxjs/toolkit';
import { 
  calculateBill,
  createManualBill,
  uploadBillPhoto,
  generateAIExplanation,
  generateInteractiveTips,
  simulateSavings,
  getDashboardSummary,
  getAIExplanationHistory,
  getBillById,
  getAllBills
} from './billActions';

const initialState = {
  // Bill data
  currentBill: null,
  bills: [],
  dashboardSummary: null,
  
  // Form data
  billData: {
    unitsConsumed: '',
    baseRate: 10,
    taxes: 5,
    extraCharges: 0,
    totalBill: 0,
    breakdown: null
  },
  
  // OCR data
  ocrData: {
    unitsDetected: null,
    confidence: null,
    rawText: null
  },
  
  // AI data
  aiExplanation: {
    text: null,
    tips: null,
    provider: null,
    generatedAt: null,
    history: null
  },
  
  // Simulation
  simulation: {
    currentBill: null,
    currentUnits: null,
    targetUnits: null,
    savings: null,
    newTotal: null,
    percentageSaved: null
  },
  
  // UI states
  isHighUsage: false,
  usageAlert: '',
  loading: false,
  error: null,
  success: false,
  
  // Simulation toggle - add this
  showSimulation: false,
  simulatedUnits: 0
};

const billSlice = createSlice({
  name: 'bill',
  initialState,
  reducers: {
    // ✅ UNITS CONSUMED SET KARO
    setUnitsConsumed: (state, action) => {
      state.billData.unitsConsumed = action.payload;
      state.simulatedUnits = action.payload;
      calculateBill(state);
    },
    
    // ✅ EXTRA CHARGES SET KARO - YEH MISSING THA
    setExtraCharges: (state, action) => {
      state.billData.extraCharges = action.payload;
      calculateBill(state);
    },
    
    // ✅ SIMULATION UNITS SET KARO
    setSimulatedUnits: (state, action) => {
      state.simulatedUnits = action.payload;
      // Temporary calculation for simulation
      const tempBillData = {
        ...state.billData,
        unitsConsumed: action.payload
      };
      const baseUsage = tempBillData.unitsConsumed * tempBillData.baseRate;
      const taxAmount = baseUsage * (tempBillData.taxes / 100);
      const totalExtraCharges = tempBillData.extraCharges || 0;
      const totalBill = baseUsage + taxAmount + totalExtraCharges;
      
      state.billData.totalBill = totalBill;
      state.billData.breakdown = {
        baseUsage,
        taxAmount,
        totalExtraCharges,
        total: totalBill
      };
    },
    
    // ✅ SIMULATION TOGGLE KARO
    toggleSimulation: (state) => {
      state.showSimulation = !state.showSimulation;
      if (!state.showSimulation) {
        state.simulatedUnits = state.billData.unitsConsumed;
        calculateBill(state);
      }
    },
    
    // ✅ OCR DATA SET KARO
    setOCRData: (state, action) => {
      state.ocrData = action.payload;
    },
    
    // ✅ BILL DATA CLEAR KARO
    clearBillData: (state) => {
      Object.assign(state, initialState);
    },
    
    // Manual calculation (existing)
    calculateBillManually: (state, action) => {
      state.billData = { ...state.billData, ...action.payload };
      calculateBill(state);
    },
    
    // Update form fields (existing)
    updateBillData: (state, action) => {
      state.billData = { ...state.billData, ...action.payload };
    },
    
    // Reset state (existing)
    resetBillState: () => initialState,
    
    // Clear error (existing)
    clearError: (state) => {
      state.error = null;
    },
    
    // Set simulation target (existing)
    setSimulationTarget: (state, action) => {
      state.simulation.targetUnits = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // ===== CREATE MANUAL BILL =====
      .addCase(createManualBill.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createManualBill.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.currentBill = action.payload.bill;
        state.billData.unitsConsumed = action.payload.bill.unitsConsumed;
        state.billData.totalBill = action.payload.bill.totalAmount;
        state.billData.breakdown = {
          baseUsage: action.payload.bill.baseAmount,
          taxAmount: action.payload.bill.taxAmount,
          totalExtraCharges: action.payload.bill.extraCharges,
          total: action.payload.bill.totalAmount
        };
        state.isHighUsage = action.payload.bill.isHighUsage;
        state.usageAlert = action.payload.bill.usageAlert;
      })
      .addCase(createManualBill.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // ===== UPLOAD PHOTO BILL =====
      .addCase(uploadBillPhoto.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(uploadBillPhoto.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.currentBill = action.payload.bill;
        state.ocrData = {
          unitsDetected: action.payload.ocrData.unitsDetected,
          confidence: action.payload.ocrData.confidence
        };
        state.billData.unitsConsumed = action.payload.bill.unitsConsumed;
        state.billData.totalBill = action.payload.bill.totalAmount;
        state.isHighUsage = action.payload.bill.isHighUsage;
        state.usageAlert = action.payload.bill.usageAlert;
      })
      .addCase(uploadBillPhoto.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // ===== GENERATE AI EXPLANATION =====
      .addCase(generateAIExplanation.pending, (state) => {
        state.loading = true;
      })
      .addCase(generateAIExplanation.fulfilled, (state, action) => {
        state.loading = false;
        state.aiExplanation = {
          ...state.aiExplanation,
          text: action.payload.explanation,
          tips: action.payload.tips,
          provider: action.payload.provider,
          generatedAt: action.payload.generatedAt
        };
      })
      .addCase(generateAIExplanation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.aiExplanation.text = "Unable to generate AI explanation at the moment. Please try again.";
      })
      
      // ===== GENERATE INTERACTIVE TIPS =====
      .addCase(generateInteractiveTips.fulfilled, (state, action) => {
        state.aiExplanation.tips = action.payload.tips;
      })
      
      // ===== SIMULATE SAVINGS =====
      .addCase(simulateSavings.fulfilled, (state, action) => {
        state.simulation = {
          ...state.simulation,
          ...action.payload
        };
      })
      
      // ===== GET DASHBOARD SUMMARY =====
      .addCase(getDashboardSummary.fulfilled, (state, action) => {
        state.dashboardSummary = action.payload;
        state.bills = action.payload.recentBills;
      })
      
      // ===== GET AI HISTORY =====
      .addCase(getAIExplanationHistory.fulfilled, (state, action) => {
        state.aiExplanation.history = action.payload;
      })
      
      // ===== GET BILL BY ID =====
      .addCase(getBillById.fulfilled, (state, action) => {
        state.currentBill = action.payload.bill;
        state.aiExplanation.history = action.payload.userBill;
      })
      
      // ===== GET ALL BILLS =====
      .addCase(getAllBills.fulfilled, (state, action) => {
        state.bills = action.payload;
      });
  }
});

// ✅ SAB EXPORTS KARO - YEH IMPORTANT HAI
export const { 
  // Purane exports jo ManualEntry use kar raha hai
  setUnitsConsumed,
  setExtraCharges,
  setSimulatedUnits,
  toggleSimulation,
  setOCRData,
  clearBillData,
  
  // Naye exports
  calculateBillManually, 
  updateBillData, 
  resetBillState, 
  clearError,
  setSimulationTarget 
} = billSlice.actions;

export default billSlice.reducer;