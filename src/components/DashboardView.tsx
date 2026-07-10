import { Share2, Plus, Users, ChevronRight, Compass } from 'lucide-react';
import { BingoBoard } from '../types';
import { APP_LOGO, SUGGESTED_MISSIONS } from '../data';
import LucideIcon from './LucideIcon';

interface DashboardViewProps {
  boards: BingoBoard[];
  onSelectBoard: (boardId: string) => void;
  onCreateNewBoard: () => void;
  onNavigate: (view: 'dashboard' | 'gallery') => void;
}

export default function DashboardView({
  boards,
  onSelectBoard,
  onCreateNewBoard,
  onNavigate
}: DashboardViewProps) {
  return (
    <div className="w-full max-w-md mx-auto bg-[#f8f9fb] min-h-screen pb-28 text-gray-900 font-sans">
      
      {/* TopAppBar */}
      <header className="flex justify-between items-center px-5 h-14 w-full z-40 bg-white/80 backdrop-blur-md sticky top-0 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <img 
            alt="App Icon" 
            className="w-8 h-8 rounded-xl shadow-sm object-contain" 
            src={APP_LOGO}
          />
          <h1 className="text-xl font-bold text-blue-600 tracking-tight">Photo Bingo</h1>
        </div>
        <button 
          onClick={() => alert('공유 링크가 클립보드에 복사되었습니다! 친구들과 함께 빙고를 채워보세요.')}
          className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-gray-100 active:scale-95 transition-all"
        >
          <Share2 size={18} />
        </button>
      </header>

      {/* Main Body */}
      <main className="px-5 pt-4 space-y-6">
        
        {/* Hero: Create New Bingo */}
        <section>
          <button 
            onClick={onCreateNewBoard}
            className="relative w-full aspect-[16/9.5] rounded-[32px] overflow-hidden group active:scale-[0.98] transition-all duration-200 shadow-sm border border-yellow-100/50"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-300 to-amber-400 flex flex-col justify-end p-6 text-left">
              <div className="absolute top-5 right-5">
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-white/95 backdrop-blur-sm group-hover:scale-105 transition-transform">
                  <Plus size={32} strokeWidth={2.5} />
                </div>
              </div>
              <p className="text-xs font-semibold text-amber-950/70 mb-1">새로운 여름 추억 만들기</p>
              <h2 className="text-2xl font-bold text-amber-950 leading-tight">새 빙고 보드<br />시작하기</h2>
            </div>
            
            {/* Soft decorative background circles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-2xl animate-pulse"></div>
            </div>
          </button>
        </section>

        {/* Active Boards Section */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-1.5">
              <span>진행 중인 빙고</span>
              <span className="text-xs bg-blue-50 text-blue-600 font-bold px-2 py-0.5 rounded-full">{boards.length}</span>
            </h3>
            <button className="text-xs font-semibold text-blue-600 flex items-center">
              전체보기 <ChevronRight size={14} />
            </button>
          </div>

          <div className="space-y-3">
            {boards.map((board) => {
              const completedCount = board.cells.filter(c => c.completed).length;
              const totalCount = board.cells.length;
              const percent = Math.round((completedCount / totalCount) * 100);

              return (
                <div 
                  key={board.id}
                  onClick={() => onSelectBoard(board.id)}
                  className="bg-white p-5 rounded-[24px] border border-gray-100/80 shadow-sm flex items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer active:scale-[0.99] transition-transform"
                >
                  {/* Grid Icon */}
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                    board.id === 'jeju-summer' ? 'bg-blue-50 text-blue-600' :
                    board.id === 'cold-noodles' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                  }`}>
                    {board.id === 'jeju-summer' ? (
                      <div className="grid grid-cols-2 gap-1 p-3">
                        <div className="w-2.5 h-2.5 bg-blue-600 rounded-sm opacity-30"></div>
                        <div className="w-2.5 h-2.5 bg-blue-600 rounded-sm"></div>
                        <div className="w-2.5 h-2.5 bg-blue-600 rounded-sm"></div>
                        <div className="w-2.5 h-2.5 bg-blue-600 rounded-sm opacity-30"></div>
                      </div>
                    ) : (
                      <span className="text-2xl">{board.emoji}</span>
                    )}
                  </div>

                  {/* Title & Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-gray-900 truncate">{board.title}</h4>
                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1.5">
                      <span>{board.subtitle}</span>
                      <span>•</span>
                      <span className="font-semibold text-blue-600">{completedCount}/{totalCount}개 완성</span>
                    </p>
                  </div>

                  {/* Percentage & Avatars */}
                  <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                    <div className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      percent === 100 ? 'bg-green-100 text-green-800' :
                      board.id === 'jeju-summer' ? 'bg-blue-100 text-blue-800' :
                      board.id === 'cold-noodles' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {percent}%
                    </div>
                    {board.members.length > 0 && (
                      <div className="flex -space-x-1.5">
                        {board.members.slice(0, 3).map((member, i) => (
                          <div 
                            key={i} 
                            className="w-5 h-5 rounded-full border border-white overflow-hidden bg-gray-100"
                            title={member.name}
                          >
                            <img className="w-full h-full object-cover" src={member.avatarUrl} alt={member.name} />
                          </div>
                        ))}
                        {board.participantCount > 3 && (
                          <div className="w-5 h-5 rounded-full border border-white bg-gray-200 flex items-center justify-center text-[8px] font-bold text-gray-600">
                            +{board.participantCount - 3}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Suggestion Section */}
        <section className="space-y-3 pb-4">
          <div className="flex items-center gap-1.5">
            <Compass size={18} className="text-blue-600 animate-spin" style={{ animationDuration: '8s' }} />
            <h3 className="text-base font-bold text-gray-900">추천 미션</h3>
          </div>
          <div className="flex overflow-x-auto pb-2 -mx-5 px-5 gap-3 no-scrollbar">
            {SUGGESTED_MISSIONS.map((mission) => (
              <div 
                key={mission.id}
                onClick={() => alert(`'${mission.title}' 미션을 활성화된 빙고 보드에서 추가하거나 인증해 보세요!`)}
                className="flex-shrink-0 w-36 bg-white border border-gray-100 p-4 rounded-[20px] active:scale-95 transition-all cursor-pointer shadow-sm flex flex-col justify-between min-h-[110px]"
              >
                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center mb-2">
                  <LucideIcon 
                    name={mission.icon} 
                    className={
                      mission.category === 'beach' ? 'text-blue-500' :
                      mission.category === 'icecream' ? 'text-rose-500' : 'text-amber-500'
                    } 
                    size={18} 
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-800 line-clamp-1">{mission.title}</p>
                  <p className="text-[10px] font-semibold text-blue-600 mt-1">{mission.xp}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-40 flex justify-around items-center px-4 py-3 bg-white/95 backdrop-blur-md shadow-[0_-4px_24px_rgba(0,0,0,0.04)] border-t border-gray-100 rounded-t-[20px]">
        <button 
          onClick={() => onNavigate('dashboard')}
          className="flex flex-col items-center justify-center text-blue-600 px-4 py-1 transition-all active:scale-90"
        >
          <Compass className="mb-0.5" size={20} />
          <span className="text-[10px] font-semibold">미션</span>
        </button>
        <button 
          onClick={() => onSelectBoard(boards[0].id)}
          className="flex flex-col items-center justify-center text-gray-400 hover:text-gray-600 px-4 py-1 transition-all active:scale-90"
        >
          <div className="grid grid-cols-2 gap-0.5 p-1 bg-gray-100 rounded-md text-gray-400 group-hover:bg-gray-200">
            <div className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div>
            <div className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div>
            <div className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div>
            <div className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div>
          </div>
          <span className="text-[10px] font-semibold mt-0.5">빙고판</span>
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
