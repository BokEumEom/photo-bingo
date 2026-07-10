import { useState, useEffect } from 'react';
import { ViewState, BingoBoard, BingoCell } from './types';
import { INITIAL_BOARDS, PRESET_IMAGES } from './data';
import DashboardView from './components/DashboardView';
import BoardDetailView from './components/BoardDetailView';
import MissionCompleteView from './components/MissionCompleteView';
import BingoAchievementView from './components/BingoAchievementView';
import GalleryView from './components/GalleryView';

const STORAGE_KEY = 'photo_bingo_boards_v1';

export default function App() {
  const [boards, setBoards] = useState<BingoBoard[]>([]);
  const [activeBoardId, setActiveBoardId] = useState<string>('jeju-summer');
  const [viewState, setViewState] = useState<ViewState>('dashboard');
  const [completedCell, setCompletedCell] = useState<{
    cellTitle: string;
    photoUrl: string;
    xpReward: number;
  } | null>(null);

  // Load from localStorage or initial mock data
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setBoards(JSON.parse(saved));
      } catch (e) {
        setBoards(INITIAL_BOARDS);
      }
    } else {
      setBoards(INITIAL_BOARDS);
    }
  }, []);

  // Save to localStorage whenever boards update
  const saveBoards = (updatedBoards: BingoBoard[]) => {
    setBoards(updatedBoards);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBoards));
  };

  const handleSelectBoard = (boardId: string) => {
    setActiveBoardId(boardId);
    setViewState('board');
  };

  const handleCompleteCell = (boardId: string, cellId: number, photoUrl: string) => {
    let completedCellRef: BingoCell | null = null;

    const updated = boards.map((board) => {
      if (board.id !== boardId) return board;

      const updatedCells = board.cells.map((cell) => {
        if (cell.id !== cellId) return cell;
        
        completedCellRef = {
          ...cell,
          completed: true,
          photoUrl: photoUrl,
          dateCompleted: new Date().toISOString().split('T')[0]
        };
        return completedCellRef;
      });

      return {
        ...board,
        cells: updatedCells
      };
    });

    saveBoards(updated);

    if (completedCellRef) {
      setCompletedCell({
        cellTitle: (completedCellRef as BingoCell).title,
        photoUrl: photoUrl,
        xpReward: (completedCellRef as BingoCell).xpReward
      });
      setViewState('complete');
    }
  };

  const handleConfirmCompletion = () => {
    setCompletedCell(null);
    setViewState('board');
  };

  const handleCreateNewBoard = () => {
    const name = prompt('새 빙고 보드의 이름을 입력하세요 (예: 부산 해운대 여행 🏖️):');
    if (!name || name.trim() === '') return;

    const newBoard: BingoBoard = {
      id: `custom-${Date.now()}`,
      title: name,
      subtitle: '새로운 챌린지 • 혼자 진행 중',
      emoji: '🏖️',
      timeLeft: '30일 00:00',
      participantCount: 1,
      reward: '모든 미션 완성 시 2,500 보너스 XP 증정',
      members: [],
      cells: [
        { id: 1, title: '시원한 바다', icon: 'Waves', completed: false, xpReward: 500 },
        { id: 2, title: '노을 풍경', icon: 'Sunset', completed: false, xpReward: 500 },
        { id: 3, title: '맛있는 음식', icon: 'IceCream', completed: false, xpReward: 400 },
        { id: 4, title: '여름 밤산책', icon: 'Moon', completed: false, xpReward: 300 },
        { id: 5, title: '푸른 하늘', icon: 'CloudSun', completed: false, xpReward: 500 },
        { id: 6, title: '시원한 바람', icon: 'Wind', completed: false, xpReward: 300 },
        { id: 7, title: '선크림 바르기', icon: 'Sun', completed: false, xpReward: 300 },
        { id: 8, title: '시원한 음료', icon: 'Coffee', completed: false, xpReward: 300 },
        { id: 9, title: '시그니처 포즈', icon: 'Heart', completed: false, xpReward: 600 }
      ]
    };

    const updated = [newBoard, ...boards];
    saveBoards(updated);
    setActiveBoardId(newBoard.id);
    setViewState('board');
  };

  const handleClearGallery = () => {
    // Reset back to initial mockup data
    saveBoards(INITIAL_BOARDS);
    setViewState('dashboard');
  };

  const activeBoard = boards.find(b => b.id === activeBoardId) || boards[0];

  const renderActiveView = () => {
    if (!activeBoard && boards.length > 0) return null;

    switch (viewState) {
      case 'dashboard':
        return (
          <DashboardView 
            boards={boards}
            onSelectBoard={handleSelectBoard}
            onCreateNewBoard={handleCreateNewBoard}
            onNavigate={(view) => setViewState(view)}
          />
        );
      case 'board':
        return (
          <BoardDetailView 
            board={activeBoard}
            onBack={() => setViewState('dashboard')}
            onCompleteCell={handleCompleteCell}
            onNavigate={(view) => setViewState(view)}
          />
        );
      case 'complete':
        return completedCell ? (
          <MissionCompleteView 
            cellTitle={completedCell.cellTitle}
            photoUrl={completedCell.photoUrl}
            xpReward={completedCell.xpReward}
            onConfirm={handleConfirmCompletion}
          />
        ) : (
          <DashboardView 
            boards={boards}
            onSelectBoard={handleSelectBoard}
            onCreateNewBoard={handleCreateNewBoard}
            onNavigate={(view) => setViewState(view)}
          />
        );
      case 'achievement':
        return (
          <BingoAchievementView 
            board={activeBoard}
            onBack={() => setViewState('board')}
            onClose={() => setViewState('board')}
          />
        );
      case 'gallery':
        return (
          <GalleryView 
            boards={boards}
            onNavigate={(view) => setViewState(view)}
            onClearGallery={handleClearGallery}
          />
        );
      default:
        return (
          <DashboardView 
            boards={boards}
            onSelectBoard={handleSelectBoard}
            onCreateNewBoard={handleCreateNewBoard}
            onNavigate={(view) => setViewState(view)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-0 sm:py-6">
      <div className="w-full max-w-md bg-[#f8f9fb] min-h-screen sm:min-h-[85vh] sm:rounded-[36px] sm:shadow-2xl overflow-hidden relative border-0 sm:border-8 sm:border-white">
        {boards.length > 0 ? renderActiveView() : (
          <div className="min-h-screen flex items-center justify-center bg-white p-6">
            <div className="animate-spin text-blue-600 font-bold">로딩 중...</div>
          </div>
        )}
      </div>
    </div>
  );
}
