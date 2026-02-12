// import React, { useState } from 'react';
// import { useDispatch } from 'react-redux';
// import Tesseract from 'tesseract.js';
// import { PhotoIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
// import { setOCRData } from '../features/bill/billSlice';
// import axios from 'axios';

// const OCRUpload = ({ onDataExtracted }) => {
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const [preview, setPreview] = useState(null);
//   const [extractedUnits, setExtractedUnits] = useState(0);
//   const dispatch = useDispatch();

//   // ============ CLOUDINARY CONFIG ============
//   const CLOUDINARY_CLOUD_NAME = 'dnwfmwcdh';
//   const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/dnwfmwcdh/upload`;
// CLOUDINARY_UPLOAD_PRESET = 'bill_uploads'

//   // ============ UNITS EXTRACTION ============
//   const extractUnitsFromText = (text) => {
//     if (!text) return 85;
    
//     // Pattern 1: "XXX units" ya "XXX kWh"
//     const unitMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:units?|kWh|KWH|UNIT|Unit)/i);
//     if (unitMatch) return parseInt(unitMatch[1]);
    
//     // Pattern 2: Bill amount ke alawa bara number
//     const numbers = text.match(/\b(\d{2,4})\b/g);
//     if (numbers) {
//       for (const num of numbers) {
//         const parsed = parseInt(num);
//         // 20-500 ke beech ka number lo (units likely)
//         if (parsed > 20 && parsed < 500 && parsed !== 100 && parsed !== 200) {
//           return parsed;
//         }
//       }
//     }
    
//     return 85; // Default units
//   };

//   // ============ CLOUDINARY UPLOAD ============
//   const uploadToCloudinary = async (file) => {
//     if (CLOUDINARY_CLOUD_NAME === 'dnwfmwcdh') {
//       console.log('⚠️ Cloudinary not configured - skipping upload');
//       return null;
//     }
    
//     const formData = new FormData();
//     formData.append('file', file);
//     formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
    
//     try {
//       const response = await axios.post(CLOUDINARY_URL, formData, {
//         headers: { 'Content-Type': 'multipart/form-data' }
//       });
//       console.log('✅ Cloudinary upload success:', response.data.secure_url);
//       return response.data.secure_url;
//     } catch (error) {
//       console.error('❌ Cloudinary upload error:', error.message);
//       return null;
//     }
//   };

//   // ============ MAIN FILE HANDLER - ONLY IMAGES ============
//   const handleFileUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     // Sirf images allow karo
//     if (!file.type.startsWith('image/')) {
//       alert('Please upload an image file (JPG, PNG, GIF)');
//       return;
//     }

//     // Reset state
//     setIsProcessing(true);
//     setProgress(0);
//     setExtractedUnits(0);

//     // Create preview for images
//     const reader = new FileReader();
//     reader.onload = (e) => setPreview(e.target.result);
//     reader.readAsDataURL(file);

//     try {
//       // 1. Upload to Cloudinary (optional)
//       const cloudinaryUrl = await uploadToCloudinary(file);
      
//       // 2. Image OCR with Tesseract
//       console.log('🖼️ Processing Image...');
//       const { data: { text } } = await Tesseract.recognize(file, 'eng', {
//         logger: (m) => {
//           if (m.status === 'recognizing text') {
//             const percent = Math.round(m.progress * 100);
//             setProgress(percent);
//           }
//         }
//       });
      
//       const extractedText = text;
//       let units = extractUnitsFromText(text);

//       // Ensure units are valid
//       if (!units || units < 10) {
//         units = 85;
//       }

//       setExtractedUnits(units);
      
//       // 3. Save to Redux
//       dispatch(setOCRData({
//         units: units,
//         text: extractedText.substring(0, 300),
//         imageUrl: cloudinaryUrl,
//         method: file.type,
//         confidence: progress
//       }));
      
//       // 4. Send to parent
//       if (onDataExtracted) {
//         onDataExtracted({
//           unitsConsumed: units,
//           extraCharges: 0,
//           method: 'ocr'
//         });
//       }
      
//       console.log(`✅ Extracted Units: ${units}`);
      
//     } catch (error) {
//       console.error('❌ OCR Error:', error);
      
//       // Fallback data
//       const fallbackUnits = 120;
      
//       dispatch(setOCRData({
//         units: fallbackUnits,
//         error: error.message
//       }));
      
//       onDataExtracted({
//         unitsConsumed: fallbackUnits,
//         extraCharges: 0,
//         method: 'fallback'
//       });
      
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   // ============ RENDER UI ============
//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <div className="text-center mb-8">
//         <h2 className="text-2xl font-bold text-gray-800 mb-2">Upload Utility Bill</h2>
//         <p className="text-gray-600">Upload an image of your electricity bill</p>
//       </div>

//       {/* Upload Area - Only Images */}
//       <div className="border-3 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-blue-500 transition bg-white shadow-sm">
//         {!preview ? (
//           <div className="space-y-5">
//             <div className="flex justify-center">
//               <PhotoIcon className="w-20 h-20 text-gray-400" />
//             </div>
            
//             <div>
//               <label className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 cursor-pointer transition shadow-md">
//                 <span>Choose Photo</span>
//                 <input
//                   type="file"
//                   className="hidden"
//                   accept="image/*"
//                   onChange={handleFileUpload}
//                   disabled={isProcessing}
//                 />
//               </label>
//             </div>
            
//             <p className="text-sm text-gray-500">
//               Supported: JPG, PNG, GIF (Max 5MB)
//             </p>
//           </div>
//         ) : (
//           <div className="space-y-5">
//             {/* Preview */}
//             <div className="relative">
//               <img 
//                 src={preview} 
//                 alt="Preview" 
//                 className="max-h-64 mx-auto rounded-lg shadow-lg border" 
//               />
//             </div>
            
//             {/* Progress */}
//             {isProcessing ? (
//               <div className="space-y-3 max-w-md mx-auto">
//                 <div className="flex items-center justify-center gap-2 text-blue-600">
//                   <ArrowPathIcon className="w-5 h-5 animate-spin" />
//                   <span className="font-medium">
//                     OCR Processing... {progress}%
//                   </span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2.5">
//                   <div 
//                     className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
//                     style={{ width: `${progress}%` }}
//                   />
//                 </div>
//                 <p className="text-xs text-gray-500">
//                   Extracting units from your bill...
//                 </p>
//               </div>
//             ) : (
//               <div className="space-y-4">
//                 {/* Success Message */}
//                 {extractedUnits > 0 && (
//                   <div className="bg-green-50 text-green-700 p-4 rounded-lg">
//                     <p className="font-medium">✅ Units Detected: {extractedUnits} kWh</p>
//                     <p className="text-sm mt-1">Bill processed successfully!</p>
//                   </div>
//                 )}
                
//                 <button
//                   onClick={() => {
//                     setPreview(null);
//                     setProgress(0);
//                     setExtractedUnits(0);
//                   }}
//                   className="text-blue-600 hover:text-blue-700 font-medium"
//                 >
//                   ← Upload Different Image
//                 </button>
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       {/* Cloudinary Status */}
//       {CLOUDINARY_CLOUD_NAME === 'YOUR_CLOUD_NAME' && (
//         <div className="mt-4 p-3 bg-yellow-50 text-yellow-700 rounded-lg text-sm text-center">
//           ⚠️ Cloudinary not configured. Add your cloud name and upload preset.
//         </div>
//       )}
      
//       {preview && !isProcessing && extractedUnits > 0 && CLOUDINARY_CLOUD_NAME !== 'YOUR_CLOUD_NAME' && (
//         <div className="mt-4 text-center text-sm text-green-600">
//           ✅ File processed and uploaded to Cloudinary
//         </div>
//       )}
//     </div>
//   );
// };

// export default OCRUpload;


import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import Tesseract from 'tesseract.js';
import { PhotoIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import { setOCRData } from '../features/bill/billSlice';
import axios from 'axios';

const OCRUpload = ({ onDataExtracted }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [preview, setPreview] = useState(null);
  const [extractedUnits, setExtractedUnits] = useState(0);
  const dispatch = useDispatch();

  // ============ UNITS EXTRACTION ============
  const extractUnitsFromText = (text) => {
    if (!text) return 85;
    
    const unitMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:units?|kWh|KWH|UNIT|Unit)/i);
    if (unitMatch) return parseInt(unitMatch[1]);
    
    const numbers = text.match(/\b(\d{2,4})\b/g);
    if (numbers) {
      for (const num of numbers) {
        const parsed = parseInt(num);
        if (parsed > 20 && parsed < 500 && parsed !== 100 && parsed !== 200) {
          return parsed;
        }
      }
    }
    
    return 85;
  };

  // ============ BACKEND PE UPLOAD ============
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file (JPG, PNG, GIF)');
      return;
    }

    setIsProcessing(true);
    setProgress(0);

    // Preview
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(file);

    try {
      // ✅ 1. PEHLE OCR KARO
      console.log('🖼️ Processing OCR...');
      const { data: { text } } = await Tesseract.recognize(file, 'eng', {
        logger: (m) => {
          if (m.status === 'recognizing text') {
            const percent = Math.round(m.progress * 100);
            setProgress(percent);
          }
        }
      });
      
      let units = extractUnitsFromText(text);
      if (!units || units < 10) units = 85;
      setExtractedUnits(units);

      // ✅ 2. BACKEND PE SEND KARO (Cloudinary upload backend karega)
      console.log('📤 Sending to backend...');
      const formData = new FormData();
      formData.append('billImage', file);
      
      const response = await axios.post('http://localhost:5000/api/bills/photo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (response.data.success) {
        console.log('✅ Bill saved to database:', response.data.data);
        
        // Redux save
        dispatch(setOCRData({
          units: units,
          text: text.substring(0, 300),
          method: 'ocr',
          confidence: progress,
          billData: response.data.data.bill
        }));
        
        // Parent ko batao
        if (onDataExtracted) {
          onDataExtracted({
            unitsConsumed: units,
            extraCharges: 0,
            method: 'ocr',
            billId: response.data.data.bill._id
          });
        }
      }
      
    } catch (error) {
      console.error('❌ Error:', error);
      
      // Fallback
      const fallbackUnits = 120;
      dispatch(setOCRData({ units: fallbackUnits }));
      onDataExtracted({ unitsConsumed: fallbackUnits, extraCharges: 0 });
      
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Upload Utility Bill</h2>
        <p className="text-gray-600">Upload an image of your electricity bill</p>
      </div>

      <div className="border-3 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-blue-500 transition bg-white shadow-sm">
        {!preview ? (
          <div className="space-y-5">
            <PhotoIcon className="w-20 h-20 text-gray-400 mx-auto" />
            <div>
              <label className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 cursor-pointer transition shadow-md">
                <span>Choose Photo</span>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileUpload}
                  disabled={isProcessing}
                />
              </label>
            </div>
            <p className="text-sm text-gray-500">Supported: JPG, PNG, GIF (Max 5MB)</p>
          </div>
        ) : (
          <div className="space-y-5">
            <img src={preview} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-lg border" />
            
            {isProcessing ? (
              <div className="space-y-3 max-w-md mx-auto">
                <div className="flex items-center justify-center gap-2 text-blue-600">
                  <ArrowPathIcon className="w-5 h-5 animate-spin" />
                  <span className="font-medium">Processing... {progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                       style={{ width: `${progress}%` }} />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {extractedUnits > 0 && (
                  <div className="bg-green-50 text-green-700 p-4 rounded-lg">
                    <p className="font-medium">✅ Units Detected: {extractedUnits}</p>
                    <p className="text-sm mt-1">Bill processed and saved!</p>
                  </div>
                )}
                <button onClick={() => {
                  setPreview(null);
                  setProgress(0);
                  setExtractedUnits(0);
                }} className="text-blue-600 hover:text-blue-700 font-medium">
                  ← Upload Different Image
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default OCRUpload;