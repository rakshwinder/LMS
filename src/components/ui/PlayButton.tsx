"use client";

import { Play, Pause } from 'lucide-react';
import React from 'react';
import { useAppCopy } from '@/content/useAppCopy';

interface PlayButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isPlaying?: boolean;
}

export function PlayButton({ isPlaying = false, className = '', ...props }: PlayButtonProps) {
  const { common } = useAppCopy();

  return (
    <button
      {...props}
      className={`
        w-20 h-20 bg-primary rounded-full flex items-center justify-center flex-shrink-0
        shadow-[0_6px_20px_rgba(220,38,38,0.45)] border-[6px] border-white
        hover:scale-110 hover:bg-primary transition-all duration-300 z-20 cursor-pointer
        ${className}
      `.trim()}
      aria-label={isPlaying ? common.pause : common.play}
    >
      {isPlaying ? (
        <Pause className="w-8 h-8 text-white" />
      ) : (
        <Play className="w-8 h-8 text-white fill-white ml-1" />
      )}
    </button>
  );
}
