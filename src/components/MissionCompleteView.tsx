import { useEffect, useRef } from 'react';
import { ArrowLeft, Check, Cloud, Sparkles } from 'lucide-react';

interface MissionCompleteViewProps {
  cellTitle: string;
  photoUrl: string;
  xpReward: number;
  onConfirm: () => void;
}

export default function MissionCompleteView({
  cellTitle,
  photoUrl,
  xpReward,
  onConfirm
}: MissionCompleteViewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      color: string;
      rotation: number;
      rotationSpeed: number;
    }> = [];

    const colors = ['#3b82f6', '#f59e0b', '#ef4444', '#10b981'];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    // Create particles
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 200,
        size: Math.random() * 8 + 6,
        speedY: Math.random() * 3 + 2,
        speedX: Math.random() * 3 - 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 6 - 3,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;

        if (p.y > canvas.height) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="w-full max-w-md mx-auto bg-[#f8f9fb] min-h-screen pb-28 text-gray-900 font-sans relative overflow-hidden flex flex-col justify-between">
      
      {/* Confetti Canvas overlay */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10" />

      {/* TopAppBar */}
      <header className="flex justify-between items-center px-5 h-14 w-full z-40 bg-white/80 backdrop-blur-md sticky top-0 border-b border-gray-100">
        <button 
          onClick={onConfirm}
          className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-gray-100 active:scale-95 transition-all"
        >
          <ArrowLeft size={18} />
        </button>
        <h1 className="text-base font-bold text-gray-800 tracking-tight">Photo Bingo</h1>
        <button 
          onClick={() => alert('인증 결과를 공유할 수 있습니다!')}
          className="text-sm font-semibold text-blue-600 px-3 py-1 bg-blue-50 hover:bg-blue-100 rounded-full transition-all active:scale-95"
        >
          공유
        </button>
      </header>

      {/* Celebration Main Body */}
      <main className="flex-1 px-5 py-6 flex flex-col items-center justify-center space-y-6 animate-fade-in relative z-20">
        
        {/* Success Icon with Radial Circles */}
        <div className="relative flex items-center justify-center w-28 h-28">
          <div className="absolute inset-0 bg-blue-100/50 rounded-full animate-ping duration-[3000ms]"></div>
          <div className="absolute inset-2 bg-blue-100/80 rounded-full"></div>
          <div className="relative bg-blue-600 text-white w-20 h-20 rounded-full flex items-center justify-center shadow-lg shadow-blue-100">
            <Check size={40} strokeWidth={3} />
          </div>
        </div>

        {/* Title */}
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">미션 완료!</h2>
          <p className="text-sm text-gray-500 font-medium">훌륭해요! 보너스 포인트를 획득했습니다.</p>
        </div>

        {/* Uploaded Photo Card */}
        <div className="w-full bg-white rounded-3xl p-4 shadow-xl shadow-gray-100/60 border border-gray-100">
          <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-gray-50 relative group">
            <img 
              src={photoUrl} 
              alt="Uploaded proof" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute bottom-3 left-3 flex items-center bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-white gap-1.5">
              <Cloud size={14} className="text-blue-100" />
              <span className="text-[10px] font-bold">Summer Spot</span>
            </div>
          </div>
          
          <div className="mt-4 flex items-center justify-between text-left">
            <div className="space-y-0.5">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Mission Name</span>
              <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1">
                <span>{cellTitle} 촬영하기</span>
                <Sparkles size={14} className="text-blue-500 animate-pulse" />
              </h3>
            </div>
            <div className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
              +{xpReward}P
            </div>
          </div>
        </div>

      </main>

      {/* Confirm Button sticky container */}
      <div className="px-5 pb-8 pt-4 bg-gradient-to-t from-[#f8f9fb] via-[#f8f9fb] to-transparent sticky bottom-0 z-20">
        <button 
          onClick={onConfirm}
          className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-base shadow-lg shadow-blue-200 active:scale-95 transition-transform hover:opacity-95"
        >
          확인
        </button>
      </div>

    </div>
  );
}
