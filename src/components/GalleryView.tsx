import { useState } from 'react';
import { ArrowLeft, Image, Compass, Trash2, Calendar, Sparkles } from 'lucide-react';
import { BingoBoard } from '../types';
import LucideIcon from './LucideIcon';

interface GalleryViewProps {
  boards: BingoBoard[];
  onNavigate: (view: 'dashboard' | 'board' | 'gallery') => void;
  onClearGallery: () => void; // Let them reset for testing! Extremely helpful.
}

export default function GalleryView({
  boards,
  onNavigate,
  onClearGallery
}: GalleryViewProps) {
  const [filter, setFilter] = useState<string>('all');

  // Gather all completed cells across all boards
  const allCompletedPhotos = boards.flatMap(board => 
    board.cells
      .filter(cell => cell.completed && cell.photoUrl)
      .map(cell => ({
        boardId: board.id,
        boardTitle: board.title,
        cellId: cell.id,
        title: cell.title,
        photoUrl: cell.photoUrl!,
        date: cell.dateCompleted || '2026-07-01',
        xp: cell.xpReward
      }))
  );

  const filteredPhotos = filter === 'all' 
    ? allCompletedPhotos 
    : allCompletedPhotos.filter(p => p.boardId === filter);

  return (
    <div className="w-full max-w-md mx-auto bg-[#f8f9fb] min-h-screen pb-28 text-gray-900 font-sans relative flex flex-col">
      
      {/* TopAppBar */}
      <header className="flex justify-between items-center px-5 h-14 w-full z-40 bg-white/80 backdrop-blur-md sticky top-0 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => onNavigate('dashboard')}
            className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-gray-100 active:scale-95 transition-all"
          >
            <ArrowLeft size={18} />
          </button>
          <span className="text-sm font-semibold text-gray-400">아카이브</span>
        </div>
        <h1 className="text-base font-bold text-gray-800 tracking-tight">여름 아카이브</h1>
        <button 
          onClick={() => {
            if (confirm('모든 갤러리 업로드 내역을 초기화하고 처음부터 다시 테스트해 보시겠습니까?')) {
              onClearGallery();
            }
          }}
          className="w-8 h-8 rounded-full bg-rose-50 text-rose-600 hover:bg-rose-100 flex items-center justify-center transition-all active:scale-95"
          title="갤러리 초기화"
        >
          <Trash2 size={16} />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-5 space-y-6">
        
        {/* Gallery Intro Header */}
        <section className="space-y-1">
          <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">나의 여름 조각들</h2>
          <p className="text-xs text-gray-500 font-medium">빙고 미션 인증을 통해 수집한 추억 폴더</p>
        </section>

        {/* Board filter pills */}
        <section className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          <button 
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              filter === 'all' 
                ? 'bg-blue-600 text-white shadow-sm' 
                : 'bg-white text-gray-600 border border-gray-100'
            }`}
          >
            전체보기 ({allCompletedPhotos.length})
          </button>
          {boards.map(b => {
            const completedCount = b.cells.filter(c => c.completed && c.photoUrl).length;
            return (
              <button 
                key={b.id}
                onClick={() => setFilter(b.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  filter === b.id 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'bg-white text-gray-600 border border-gray-100'
                }`}
              >
                {b.title.split(' ')[0]} ({completedCount})
              </button>
            );
          })}
        </section>

        {/* Photos Grid */}
        <section className="flex-1">
          {filteredPhotos.length === 0 ? (
            <div className="py-16 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-gray-100 text-gray-300 rounded-full flex items-center justify-center">
                <Image size={28} />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-gray-800">아직 수집된 여름 조각이 없어요</p>
                <p className="text-xs text-gray-400 max-w-[200px] mx-auto leading-relaxed">
                  빙고판에서 빈 칸을 탭하고 여름 미션 사진을 인증하여 완성하세요!
                </p>
              </div>
              <button
                onClick={() => onNavigate('dashboard')}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all active:scale-95"
              >
                빙고 하러가기
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {filteredPhotos.map((photo, i) => (
                <div 
                  key={i} 
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100/60 shadow-sm hover:shadow-md transition-all flex flex-col group animate-fade-in"
                >
                  {/* Photo with responsive zoom */}
                  <div className="aspect-square bg-gray-50 overflow-hidden relative">
                    <img 
                      src={photo.photoUrl} 
                      alt={photo.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-2 left-2 bg-black/40 backdrop-blur-md px-2 py-1 rounded-full text-[9px] font-bold text-white flex items-center gap-1">
                      <Sparkles size={8} className="text-amber-300 animate-pulse" />
                      <span>+{photo.xp}P</span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-3 space-y-1 text-left">
                    <span className="text-[9px] font-bold text-blue-600 truncate block">
                      {photo.boardTitle}
                    </span>
                    <h4 className="text-xs font-extrabold text-gray-800 truncate">
                      {photo.title}
                    </h4>
                    <div className="flex items-center gap-1 text-[9px] text-gray-400 font-semibold pt-1 border-t border-gray-50">
                      <Calendar size={10} />
                      <span>{photo.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-40 flex justify-around items-center px-4 py-3 bg-white/95 backdrop-blur-md shadow-[0_-4px_24px_rgba(0,0,0,0.04)] border-t border-gray-100 rounded-t-[20px]">
        <button 
          onClick={() => onNavigate('dashboard')}
          className="flex flex-col items-center justify-center text-gray-400 hover:text-gray-600 px-4 py-1 transition-all active:scale-90"
        >
          <Compass className="mb-0.5" size={20} />
          <span className="text-[10px] font-semibold">미션</span>
        </button>
        <button 
          onClick={() => onNavigate('dashboard')} // Fallback to first board
          className="flex flex-col items-center justify-center text-gray-400 hover:text-gray-600 px-4 py-1 transition-all active:scale-90"
        >
          <div className="grid grid-cols-2 gap-0.5 p-1 bg-gray-100 rounded-md text-gray-400">
            <div className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div>
            <div className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div>
            <div className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div>
            <div className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div>
          </div>
          <span className="text-[10px] font-semibold mt-0.5">빙고판</span>
        </button>
        <button 
          onClick={() => {}}
          className="flex flex-col items-center justify-center text-blue-600 px-5 py-1.5 bg-blue-50/50 rounded-full transition-all active:scale-90"
        >
          <Image className="mb-0.5 text-blue-600" size={20} />
          <span className="text-[10px] font-bold text-blue-600">갤러리</span>
        </button>
      </nav>

    </div>
  );
}
