import { useState } from 'react';
import { ArrowLeft, Share2, Download, CheckCircle2, Award, Sparkles } from 'lucide-react';
import { BingoBoard } from '../types';
import { APP_LOGO, PRESET_IMAGES, AVATARS } from '../data';

interface BingoAchievementViewProps {
  board: BingoBoard;
  onBack: () => void;
  onClose: () => void;
}

export default function BingoAchievementView({
  board,
  onBack,
  onClose
}: BingoAchievementViewProps) {
  const [isShareSuccess, setIsShareSuccess] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [usePerfectGrid, setUsePerfectGrid] = useState(true); // Toggle to show fully filled template or current actual grid

  const completedCount = board.cells.filter(c => c.completed).length;
  const totalCount = board.cells.length;

  const handleShare = () => {
    setIsShareSuccess(true);
    setTimeout(() => {
      alert('친구들에게 빙고 결과가 공유되었습니다! 🥳');
      setIsShareSuccess(false);
    }, 1500);
  };

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      alert('빙고 인증 카드가 기기 갤러리에 저장되었습니다! 💾');
      setIsDownloading(false);
    }, 1500);
  };

  // Predefined beautiful perfect summer grid images to display in the BINGO card (like Screen 4)
  const perfectGridPhotos = [
    PRESET_IMAGES.matcha,       // Matcha latte (Cell 1)
    PRESET_IMAGES.watermelon,   // Watermelon slice (Cell 2)
    PRESET_IMAGES.pool,         // Swimming pool (Cell 3)
    PRESET_IMAGES.sneakers,     // White sneakers on lawn (Cell 4)
    APP_LOGO,                   // Center Logo (Cell 5)
    PRESET_IMAGES.sunset2,      // Beautiful sunset (Cell 6)
    PRESET_IMAGES.flowers,       // Tropical flowers (Cell 7)
    PRESET_IMAGES.camera,       // Vintage camera (Cell 8)
    PRESET_IMAGES.palmShadow    // Palm shadow (Cell 9)
  ];

  return (
    <div className="w-full max-w-md mx-auto bg-[#f8f9fb] min-h-screen pb-28 text-gray-900 font-sans relative flex flex-col justify-between">
      
      {/* TopAppBar */}
      <header className="flex justify-between items-center px-5 h-14 w-full z-40 bg-white/80 backdrop-blur-md sticky top-0 border-b border-gray-100">
        <button 
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-gray-100 active:scale-95 transition-all"
        >
          <ArrowLeft size={18} />
        </button>
        <h1 className="text-base font-bold text-gray-800 tracking-tight">빙고 달성!</h1>
        <button 
          onClick={onClose}
          className="text-sm font-semibold text-blue-600 px-3 py-1 bg-blue-50 hover:bg-blue-100 rounded-full transition-all active:scale-95"
        >
          닫기
        </button>
      </header>

      {/* Main Content Scroll container */}
      <main className="flex-1 px-5 py-5 flex flex-col items-center justify-center animate-fade-in space-y-6">
        
        {/* Toggle Grid mode */}
        <div className="flex bg-gray-100 p-1 rounded-xl w-full max-w-[280px]">
          <button 
            onClick={() => setUsePerfectGrid(true)}
            className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
              usePerfectGrid ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'
            }`}
          >
            기념 템플릿 보기
          </button>
          <button 
            onClick={() => setUsePerfectGrid(false)}
            className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
              !usePerfectGrid ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'
            }`}
          >
            내 실제 빙고판
          </button>
        </div>

        {/* Souvenir Achievement Card */}
        <div className="w-full bg-white rounded-[32px] overflow-hidden shadow-xl border border-gray-100/60 p-6 flex flex-col relative">
          
          {/* Sparkles effect */}
          <div className="absolute top-4 right-4 text-amber-400 animate-pulse">
            <Sparkles size={20} />
          </div>

          {/* Header section inside card */}
          <div className="flex flex-col items-center mb-5 text-center">
            <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-[10px] font-bold mb-2 shadow-sm">
              여름 미션 완료
            </div>
            <h2 className="text-3xl font-extrabold text-blue-600 tracking-tighter">BINGO!</h2>
            <p className="text-xs text-gray-400 mt-1">나의 여름 조각들</p>
          </div>

          {/* 3x3 Bingo Grid inside Card */}
          <div className="grid grid-cols-3 gap-2 aspect-square w-full mb-5">
            {perfectGridPhotos.map((photo, i) => {
              // If it's the center cell (index 4), show App Logo Watermark
              if (i === 4) {
                return (
                  <div key={i} className="relative rounded-[16px] overflow-hidden flex items-center justify-center bg-blue-50/50 border border-blue-100/40 animate-pulse">
                    <img 
                      src={APP_LOGO} 
                      alt="Bingo Watermark" 
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                );
              }

              // In 'My Real Progress' mode, check if this cell is actually completed
              const actualCell = board.cells[i];
              const isCellCompleted = !usePerfectGrid ? actualCell?.completed : true;
              const displayPhoto = !usePerfectGrid ? actualCell?.photoUrl : photo;

              return (
                <div key={i} className="relative rounded-[16px] overflow-hidden bg-gray-50 border border-gray-100">
                  {isCellCompleted && displayPhoto ? (
                    <img 
                      src={displayPhoto} 
                      alt={`Summer piece ${i+1}`} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50 text-gray-200">
                      <div className="w-1.5 h-1.5 bg-gray-200 rounded-full"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Card Footer */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-100 overflow-hidden border border-gray-200">
                <img 
                  className="w-full h-full object-cover" 
                  src={AVATARS.girl3} 
                  alt="User Profile" 
                />
              </div>
              <span className="text-xs font-bold text-gray-800">@summer_walker</span>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-gray-400">2026.07.01</p>
              <p className="text-[11px] font-extrabold text-blue-600">Photo Bingo</p>
            </div>
          </div>

        </div>

        {/* Congratulations Text */}
        <p className="text-xs font-medium text-gray-500 text-center leading-relaxed px-4">
          축하합니다! 모든 여름 미션을 완료하셨네요.<br />
          소중하게 담은 순간들을 친구들에게 인증해 보세요!
        </p>

      </main>

      {/* Action Buttons at bottom */}
      <div className="px-5 pb-8 space-y-3 sticky bottom-0 z-20">
        <button 
          onClick={handleShare}
          disabled={isShareSuccess}
          className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-sm shadow-md shadow-blue-100 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          {isShareSuccess ? (
            <span className="animate-spin text-white">⏳</span>
          ) : (
            <Share2 size={16} strokeWidth={2.5} />
          )}
          <span>친구에게 공유하기</span>
        </button>
        
        <button 
          onClick={handleDownload}
          disabled={isDownloading}
          className="w-full h-12 bg-white hover:bg-gray-50 border border-gray-200/80 text-blue-600 rounded-2xl font-bold text-sm active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <Download size={15} />
          <span>이미지로 저장하기</span>
        </button>
      </div>

    </div>
  );
}
