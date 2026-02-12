// export const calculateTariff = (unitsConsumed, baseRate = 10, taxRate = 5, extraCharges = 0) => {
//   const baseUsage = unitsConsumed * baseRate;
//   const taxAmount = baseUsage * (taxRate / 100);
//   const totalExtraCharges = extraCharges;
//   const totalBill = baseUsage + taxAmount + totalExtraCharges;
  
//   return {
//     baseUsage,
//     taxAmount,
//     totalExtraCharges,
//     totalBill,
//     unitsConsumed,
//     isHighUsage: unitsConsumed > 30,
//   };
// };

// export const formatCurrency = (amount) => {
//   return `PKR ${amount.toFixed(2)}`;
// };

// export const calculateSavings = (currentUnits, simulatedUnits, baseRate, taxRate, extraCharges) => {
//   const currentBill = calculateTariff(currentUnits, baseRate, taxRate, extraCharges).totalBill;
//   const simulatedBill = calculateTariff(simulatedUnits, baseRate, taxRate, extraCharges).totalBill;
  
//   return {
//     savings: currentBill - simulatedBill,
//     savingsPercent: ((currentBill - simulatedBill) / currentBill * 100).toFixed(1),
//     currentBill,
//     simulatedBill,
//   };
// };

export const calculateTariff = (unitsConsumed, baseRate = 10, taxRate = 5, extraCharges = 0) => {
  // Handle invalid inputs
  const units = Number(unitsConsumed) || 0;
  const base = Number(baseRate) || 10;
  const tax = Number(taxRate) || 5;
  const extra = Number(extraCharges) || 0;
  
  const baseUsage = units * base;
  const taxAmount = baseUsage * (tax / 100);
  const totalBill = baseUsage + taxAmount + extra;
  
  return {
    baseUsage: Number(baseUsage.toFixed(2)),
    taxAmount: Number(taxAmount.toFixed(2)),
    totalExtraCharges: Number(extra.toFixed(2)),
    totalBill: Number(totalBill.toFixed(2)),
    unitsConsumed: units,
    isHighUsage: units > 30,
  };
};

export const formatCurrency = (amount) => {
  // Handle undefined, null, or invalid values
  const value = Number(amount) || 0;
  return `PKR ${value.toFixed(2)}`;
};

export const calculateSavings = (currentUnits, simulatedUnits, baseRate = 10, taxRate = 5, extraCharges = 0) => {
  const current = calculateTariff(currentUnits, baseRate, taxRate, extraCharges);
  const simulated = calculateTariff(simulatedUnits, baseRate, taxRate, extraCharges);
  
  const savings = current.totalBill - simulated.totalBill;
  const savingsPercent = current.totalBill > 0 
    ? ((savings / current.totalBill) * 100).toFixed(1)
    : '0.0';
  
  return {
    savings: Number(savings.toFixed(2)),
    savingsPercent: Number(savingsPercent),
    currentBill: current.totalBill,
    simulatedBill: simulated.totalBill,
    reduction: currentUnits - simulatedUnits,
  };
};

// Dummy data for testing
export const getDummyBillData = () => {
  return {
    unitsConsumed: 120,
    baseRate: 10,
    taxRate: 5,
    extraCharges: 50,
    ...calculateTariff(120, 10, 5, 50)
  };
};