import { useState } from 'react';
import { ArrowLeft, Share2, Award, Timer, Users, Gift, Camera, Check } from 'lucide-react';
import { BingoBoard, BingoCell } from '../types';
import LucideIcon from './LucideIcon';
import UploadModal from './UploadModal';

interface BoardDetailViewProps {
  board: BingoBoard;
  onBack: () => void;
  onCompleteCell: (boardId: string, cellId: number, photoUrl: string) => void;
  onNavigate: (view: 'dashboard' | 'gallery' | 'achievement') => void;
}

export default function BoardDetailView({
  board,
  onBack,
  onCompleteCell,
  onNavigate
}: BoardDetailViewProps) {
  const [activeUploadCell, setActiveUploadCell] = useState<BingoCell | null>(null);

  const completedCount = board.cells.filter(c => c.completed).length;
  const totalCount = board.cells.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  // Helper to check if any bingos are completed (rows, columns, or diagonals)
  const checkBingoAchievement = () => {
    const grid = [
      [board.cells[0]?.completed, board.cells[1]?.completed, board.cells[2]?.completed],
      [board.cells[3]?.completed, board.cells[4]?.completed, board.cells[5]?.completed],
      [board.cells[6]?.completed, board.cells[7]?.completed, board.cells[8]?.completed]
    ];

    // Check rows
    for (let r = 0; r < 3; r++) {
      if (grid[r][0] && grid[r][1] && grid[r][2]) return true;
    }
    // Check columns
    for (let c = 0; c < 3; c++) {
      if (grid[0][c] && grid[1][c] && grid[2][c]) return true;
    }
    // Check diagonals
    if (grid[0][0] && grid[1][1] && grid[2][2]) return true;
    if (grid[0][2] && grid[1][1] && grid[2][0]) return true;

    return false;
  };

  const isBingoAchieved = checkBingoAchievement();

  const handleCellClick = (cell: BingoCell) => {
    if (cell.completed) {
      alert(`'${cell.title}'은(는) 이미 인증 완료되었습니다! (${cell.dateCompleted})`);
    } else {
      setActiveUploadCell(cell);
    }
  };

  const handleUploadSuccess = (photoUrl: string) => {
    if (activeUploadCell) {
      onCompleteCell(board.id, activeUploadCell.id, photoUrl);
      setActiveUploadCell(null);
    }
  };

  const handleFabClick = () => {
    // Find first incomplete cell
    const firstIncomplete = board.cells.find(c => !c.completed);
    if (firstIncomplete) {
      setActiveUploadCell(firstIncomplete);
    } else {
      alert('축하합니다! 모든 미션을 완료하셨습니다. 우측 하단의 빙고 완료 화면을 확인해 보세요!');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-[#f8f9fb] min-h-screen pb-28 text-gray-900 font-sans relative">
      
      {/* TopAppBar */}
      <header className="flex justify-between items-center px-5 h-14 w-full z-40 bg-white/80 backdrop-blur-md sticky top-0 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <button 
            onClick={onBack}
            className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-gray-100 active:scale-95 transition-all"
          >
            <ArrowLeft size={18} />
          </button>
          <span className="text-sm font-semibold text-gray-400">보드 상세</span>
        </div>
        <h1 className="text-base font-bold text-gray-800 tracking-tight">Photo Bingo</h1>
        <button 
          onClick={() => onNavigate('achievement')}
          className="text-sm font-bold text-blue-600 px-3 py-1 bg-blue-50 hover:bg-blue-100 rounded-full transition-all active:scale-95"
        >
          {isBingoAchieved ? '🎁 빙고 완료!' : '인증 현황'}
        </button>
      </header>

      {/* Main Container */}
      <main className="px-5 pt-5 space-y-6">
        
        {/* Dashboard Header */}
        <section className="space-y-3">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-1">
                {board.id === 'jeju-summer' ? '여름 휴가 챌린지' : 
                 board.id === 'cold-noodles' ? '미식가 에디션' : '라이프스타일 챌린지'}
              </p>
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">나의 빙고 보드</h2>
            </div>
            <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
              {completedCount} / {totalCount} 완료
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-600 transition-all duration-1000 ease-out rounded-full"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </section>

        {/* 3x3 Bingo Grid */}
        <section className="grid grid-cols-3 gap-3">
          {board.cells.map((cell) => (
            <div 
              key={cell.id}
              onClick={() => handleCellClick(cell)}
              className="aspect-square rounded-2xl overflow-hidden relative active:scale-[0.96] transition-all cursor-pointer bg-white group border border-gray-100"
            >
              {cell.completed && cell.photoUrl ? (
                <>
                  {/* Completed Cell */}
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url('${cell.photoUrl}')` }}
                  ></div>
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <div className="bg-white/95 text-blue-600 rounded-full p-1.5 shadow-md flex items-center justify-center animate-pulse">
                      <Check size={14} strokeWidth={3} />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent">
                    <p className="text-white text-[10px] font-bold leading-tight truncate">{cell.title}</p>
                  </div>
                </>
              ) : (
                <>
                  {/* Empty Cell */}
                  <div className="w-full h-full bg-gray-50/50 border-2 border-dashed border-gray-200/80 rounded-2xl p-2 flex flex-col items-center justify-center text-center hover:bg-gray-100/50 transition-colors">
                    <div className="text-gray-400 group-hover:text-blue-500 transition-colors mb-1.5">
                      <LucideIcon name={cell.icon} size={20} />
                    </div>
                    <p className="text-[10px] font-bold text-gray-500 group-hover:text-gray-700 leading-tight">{cell.title}</p>
                  </div>
                </>
              )}
            </div>
          ))}
        </section>

        {/* Reward Info Card */}
        <section className="grid grid-cols-2 gap-3">
          <div className="col-span-2 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center flex-shrink-0 animate-bounce" style={{ animationDuration: '3s' }}>
              <Gift size={20} />
            </div>
            <div>
              <h3 className="text-xs font-bold text-gray-900">빙고 완성 보상</h3>
              <p className="text-[11px] text-gray-500 mt-0.5 leading-tight">{board.reward}</p>
            </div>
          </div>

          <div className="bg-rose-50/70 border border-rose-100/40 p-4 rounded-2xl flex flex-col justify-between h-28">
            <Timer className="text-rose-500" size={20} />
            <div>
              <p className="text-[10px] font-bold text-rose-500">남은 시간</p>
              <p className="text-sm font-bold text-gray-800 mt-0.5">{board.timeLeft}</p>
            </div>
          </div>

          <div className="bg-blue-50/70 border border-blue-100/40 p-4 rounded-2xl flex flex-col justify-between h-28">
            <Users className="text-blue-500" size={20} />
            <div>
              <p className="text-[10px] font-bold text-blue-500">참여 중인 친구</p>
              <p className="text-sm font-bold text-gray-800 mt-0.5">{board.participantCount}명</p>
            </div>
          </div>
        </section>

        {/* Instructions */}
        <section className="bg-gray-100/60 border border-gray-200/20 p-4 rounded-2xl">
          <h4 className="text-xs font-bold text-gray-800 mb-2.5">어떻게 하나요?</h4>
          <ul className="space-y-2">
            <li className="flex items-start gap-2.5 text-[11px] text-gray-600">
              <span className="w-4 h-4 bg-gray-200/80 rounded-full flex items-center justify-center flex-shrink-0 text-[9px] font-bold text-gray-700">1</span>
              <span>미션에 맞는 여름 사진을 촬영하거나 갤러리에서 준비하세요.</span>
            </li>
            <li className="flex items-start gap-2.5 text-[11px] text-gray-600">
              <span className="w-4 h-4 bg-gray-200/80 rounded-full flex items-center justify-center flex-shrink-0 text-[9px] font-bold text-gray-700">2</span>
              <span>원하는 빈 칸을 눌러 사진을 업로드하고 인증을 완료하세요.</span>
            </li>
            <li className="flex items-start gap-2.5 text-[11px] text-gray-600">
              <span className="w-4 h-4 bg-gray-200/80 rounded-full flex items-center justify-center flex-shrink-0 text-[9px] font-bold text-gray-700">3</span>
              <span>가로, 세로, 혹은 대각선으로 한 줄을 모두 채우면 빙고가 달성됩니다!</span>
            </li>
          </ul>
        </section>

      </main>

      {/* Floating Action Button */}
      <button 
        onClick={handleFabClick}
        className="fixed bottom-24 right-5 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl shadow-lg shadow-blue-200 flex items-center justify-center active:scale-95 transition-transform z-30"
        title="빠른 인증하기"
      >
        <Camera size={26} />
      </button>

      {/* Upload Modal Overlay */}
      {activeUploadCell && (
        <UploadModal 
          cellTitle={activeUploadCell.title}
          cellIcon={activeUploadCell.icon}
          cellId={activeUploadCell.id}
          boardId={board.id}
          onClose={() => setActiveUploadCell(null)}
          onUploadSuccess={handleUploadSuccess}
        />
      )}

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-40 flex justify-around items-center px-4 py-3 bg-white/95 backdrop-blur-md shadow-[0_-4px_24px_rgba(0,0,0,0.04)] border-t border-gray-100 rounded-t-[20px]">
        <button 
          onClick={() => onNavigate('dashboard')}
          className="flex flex-col items-center justify-center text-gray-400 hover:text-gray-600 px-4 py-1 transition-all active:scale-90"
        >
          <LucideIcon name="Compass" className="mb-0.5" size={20} />
          <span className="text-[10px] font-semibold">미션</span>
        </button>
        <button 
          onClick={() => {}}
          className="flex flex-col items-center justify-center text-blue-600 px-5 py-1.5 bg-blue-50/50 rounded-full transition-all active:scale-90"
        >
          <div className="grid grid-cols-2 gap-0.5 p-1 bg-blue-100 rounded-md text-blue-600">
            <div className="w-1.5 h-1.5 bg-blue-600 rounded-sm"></div>
            <div className="w-1.5 h-1.5 bg-blue-600 rounded-sm"></div>
            <div className="w-1.5 h-1.5 bg-blue-600 rounded-sm"></div>
            <div className="w-1.5 h-1.5 bg-blue-600 rounded-sm"></div>
          </div>
          <span className="text-[10px] font-bold mt-0.5 text-blue-600">빙고판</span>
        </button>
        <button 
          onClick={() => onNavigate('gallery')}
          className="flex flex-col items-center justify-center text-gray-400 hover:text-gray-600 px-4 py-1 transition-all active:scale-90"
        >
          <LucideIcon name="Image" className="mb-0.5" size={20} />
          <span className="text-[10px] font-semibold">갤러리</span>
        </button>
      </nav>

    </div>
  );
}
