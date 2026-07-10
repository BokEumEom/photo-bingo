export interface BingoCell {
  id: number;
  title: string;
  icon: string; // Lucide icon name
  completed: boolean;
  photoUrl?: string;
  dateCompleted?: string;
  xpReward: number;
}

export interface Member {
  name: string;
  avatarUrl: string;
}

export interface BingoBoard {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  members: Member[];
  cells: BingoCell[];
  reward: string;
  timeLeft: string;
  participantCount: number;
}

export type ViewState = 'dashboard' | 'board' | 'gallery' | 'complete' | 'achievement';
