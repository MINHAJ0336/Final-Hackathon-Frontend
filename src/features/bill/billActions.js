import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// API Base URL - environment ke according change hoga
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// ============== BILL CALCULATIONS ==============
export const calculateBill = (state) => {
  const { unitsConsumed, baseRate = 10, taxes = 5, extraCharges = 0 } = state.billData;
  
  const baseUsage = unitsConsumed * baseRate;
  const taxAmount = baseUsage * (taxes / 100);
  const totalExtraCharges = extraCharges || 0;
  const totalBill = baseUsage + taxAmount + totalExtraCharges;
  
  state.billData.totalBill = totalBill;
  state.billData.breakdown = {
    baseUsage,
    taxAmount,
    totalExtraCharges,
    total: totalBill
  };
  
  state.isHighUsage = unitsConsumed > 30;
  state.usageAlert = unitsConsumed > 30 
    ? `⚠️ High usage detected: ${unitsConsumed} units (above 30 units threshold)`
    : '';
};

// ============== MANUAL BILL ENTRY ==============
export const createManualBill = createAsyncThunk(
  'bill/createManualBill',
  async (billData, { rejectWithValue, dispatch }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/bills/manual`, {
        unitsConsumed: billData.unitsConsumed,
        extraCharges: billData.extraCharges || 0
      });

      if (response.data.success) {
        // Bill generate hone ke baad AI explanation bhi generate karo
        dispatch(generateAIExplanation(response.data.data.bill._id));
        return response.data.data;
      }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create bill');
    }
  }
);

// ============== PHOTO UPLOAD WITH OCR ==============
export const uploadBillPhoto = createAsyncThunk(
  'bill/uploadBillPhoto',
  async (imageFile, { rejectWithValue, dispatch }) => {
    try {
      const formData = new FormData();
      formData.append('billImage', imageFile);

      const response = await axios.post(`${API_BASE_URL}/bills/photo`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        // OCR se units detect hui hain, ab AI explanation bhi generate karo
        dispatch(generateAIExplanation(response.data.data.bill._id));
        return response.data.data;
      }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to process image');
    }
  }
);

// ============== AI EXPLANATION - FIXED ENDPOINT ==============
export const generateAIExplanation = createAsyncThunk(
  'bill/generateAIExplanation',
  async (billId, { rejectWithValue, getState }) => {
    try {
      // ✅ FIXED: Correct endpoint with billId
      const response = await axios.get(`${API_BASE_URL}/ai/explain/${billId}`);
      
      if (response.data.success) {
        return {
          explanation: response.data.data.explanation,
          tips: response.data.data.tips,
          provider: response.data.data.provider,
          generatedAt: response.data.data.generatedAt
        };
      }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to generate explanation');
    }
  }
);

// ============== GET AI EXPLANATION HISTORY ==============
export const getAIExplanationHistory = createAsyncThunk(
  'bill/getAIExplanationHistory',
  async (billId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/ai/history/${billId}`);
      
      if (response.data.success) {
        return response.data.data;
      }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch explanation history');
    }
  }
);

// ============== GENERATE INTERACTIVE TIPS ==============
export const generateInteractiveTips = createAsyncThunk(
  'bill/generateInteractiveTips',
  async (usageData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/ai/tips`, {
        unitsConsumed: usageData.unitsConsumed,
        isHighUsage: usageData.isHighUsage
      });
      
      if (response.data.success) {
        return response.data.data;
      }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to generate tips');
    }
  }
);

// ============== SIMULATE SAVINGS ==============
export const simulateSavings = createAsyncThunk(
  'bill/simulateSavings',
  async ({ billId, targetUnits }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/bills/simulate`, {
        billId,
        targetUnits
      });
      
      if (response.data.success) {
        return response.data.data;
      }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to simulate savings');
    }
  }
);

// ============== GET DASHBOARD SUMMARY ==============
export const getDashboardSummary = createAsyncThunk(
  'bill/getDashboardSummary',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/bills/dashboard/summary`);
      
      if (response.data.success) {
        return response.data.data;
      }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch dashboard');
    }
  }
);

// ============== GET SINGLE BILL ==============
export const getBillById = createAsyncThunk(
  'bill/getBillById',
  async (billId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/bills/${billId}`);
      
      if (response.data.success) {
        return response.data.data;
      }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch bill');
    }
  }
);

// ============== GET ALL BILLS ==============
export const getAllBills = createAsyncThunk(
  'bill/getAllBills',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/bills`);
      
      if (response.data.success) {
        return response.data.data;
      }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch bills');
    }
  }
);