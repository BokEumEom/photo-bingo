import React, { useState, useRef } from 'react';
import { X, Upload, Camera, Sparkles } from 'lucide-react';
import { PRESET_IMAGES } from '../data';

interface UploadModalProps {
  cellTitle: string;
  cellIcon: string;
  cellId: number;
  boardId: string;
  onClose: () => void;
  onUploadSuccess: (photoUrl: string) => void;
}

export default function UploadModal({
  cellTitle,
  cellIcon,
  cellId,
  boardId,
  onClose,
  onUploadSuccess
}: UploadModalProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationProgress, setVerificationProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Determine preset key based on title/icon
  let presetUrl = PRESET_IMAGES.summerSky; // Default
  if (cellTitle.includes('빙수')) presetUrl = PRESET_IMAGES.bingsu;
  else if (cellTitle.includes('바다')) presetUrl = PRESET_IMAGES.sea;
  else if (cellTitle.includes('노을')) presetUrl = PRESET_IMAGES.sunset;
  else if (cellTitle.includes('선크림')) presetUrl = PRESET_IMAGES.sunscreen;
  else if (cellTitle.includes('하늘')) presetUrl = PRESET_IMAGES.summerSky;
  else if (cellTitle.includes('아아') || cellTitle.includes('커피')) presetUrl = PRESET_IMAGES.americano;
  else if (cellTitle.includes('수박')) presetUrl = PRESET_IMAGES.watermelon;
  else if (cellTitle.includes('선풍기')) presetUrl = PRESET_IMAGES.fan;
  else if (cellTitle.includes('밤산책') || cellTitle.includes('야간')) presetUrl = PRESET_IMAGES.nightWalk;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        startVerification(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleSelectPreset = () => {
    setSelectedPreset(presetUrl);
  };

  const startVerification = (imageUrl: string) => {
    setIsVerifying(true);
    setVerificationProgress(0);
    
    const interval = setInterval(() => {
      setVerificationProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onUploadSuccess(imageUrl);
          }, 300);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-md rounded-[28px] overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Camera size={18} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">{cellTitle} 인증</h3>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 overflow-y-auto space-y-6">
          
          {isVerifying ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="relative flex items-center justify-center w-20 h-20">
                <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-60"></div>
                <div className="relative bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg">
                  <Sparkles size={28} className="animate-pulse" />
                </div>
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-gray-900">AI 사진 검증 중...</h4>
                <p className="text-xs text-gray-500">인증 가이드라인에 맞는지 분석하고 있어요</p>
              </div>
              <div className="w-48 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-600 transition-all duration-150 ease-out"
                  style={{ width: `${verificationProgress}%` }}
                ></div>
              </div>
              <span className="text-xs font-bold text-blue-600 font-mono">{verificationProgress}%</span>
            </div>
          ) : (
            <>
              {/* Drag and Drop Box */}
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={triggerFileInput}
                className={`border-2 border-dashed rounded-[20px] p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 min-h-[180px] ${
                  dragActive 
                    ? 'border-blue-500 bg-blue-50/50 scale-[1.01]' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50/50'
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />
                <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 mb-3 shadow-sm">
                  <Upload size={22} />
                </div>
                <p className="text-sm font-semibold text-gray-800">기기에서 사진 업로드</p>
                <p className="text-xs text-gray-400 mt-1">파일을 마우스로 끌어다 놓거나 클릭하세요</p>
              </div>

              {/* Preset Selection (Highly recommended fallback) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">추천 고화질 프리셋으로 진행</span>
                  <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-bold">인기</span>
                </div>
                
                <div 
                  onClick={handleSelectPreset}
                  className={`relative aspect-[16/10] rounded-[20px] overflow-hidden border-2 cursor-pointer transition-all ${
                    selectedPreset === presetUrl 
                      ? 'border-blue-500 ring-4 ring-blue-50' 
                      : 'border-transparent hover:scale-[1.01] shadow-sm'
                  }`}
                >
                  <img 
                    src={presetUrl} 
                    alt="Preset suggestion" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-4">
                    <p className="text-white text-xs font-semibold">제주도 여름 추억 테마 고화질 이미지</p>
                  </div>
                </div>
              </div>

              {/* Confirm / Action Button */}
              <div className="pt-2">
                <button
                  disabled={!selectedPreset}
                  onClick={() => selectedPreset && startVerification(selectedPreset)}
                  className={`w-full h-12 rounded-xl text-sm font-bold shadow-md transition-all active:scale-[0.98] ${
                    selectedPreset 
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200' 
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                  }`}
                >
                  선택한 사진으로 인증하기
                </button>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
