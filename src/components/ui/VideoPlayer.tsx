"use client";

import React, { useRef, useState } from "react";
import { PlayButton } from "./PlayButton";

interface VideoPlayerProps
  extends Omit<
    React.VideoHTMLAttributes<HTMLVideoElement>,
    "children" | "className"
  > {
  src: string;
  wrapperClassName?: string;
  videoClassName?: string;
  playButtonClassName?: string;
  showPlayButton?: boolean;
  overlayContent?: React.ReactNode;
  onPlayingChange?: (isPlaying: boolean) => void;
}

export function VideoPlayer({
  src,
  wrapperClassName = "",
  videoClassName = "",
  playButtonClassName = "",
  showPlayButton = true,
  overlayContent,
  onPlayingChange,
  onLoadStart,
  onPlay,
  onPause,
  onEnded,
  preload = "metadata",
  playsInline = true,
  ...props
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  function updatePlaybackState(nextPlaying: boolean) {
    setIsPlaying(nextPlaying);
    onPlayingChange?.(nextPlaying);
  }

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => updatePlaybackState(false));
      return;
    }

    video.pause();
  }

  return (
    <div
      className={`relative overflow-hidden bg-black group ${wrapperClassName}`.trim()}
    >
      <video
        ref={videoRef}
        src={src}
        preload={preload}
        playsInline={playsInline}
        className={`w-full aspect-video object-cover cursor-pointer ${videoClassName}`.trim()}
        onClick={togglePlayback}
        onLoadStart={(event) => {
          updatePlaybackState(false);
          onLoadStart?.(event);
        }}
        onPlay={(event) => {
          updatePlaybackState(true);
          onPlay?.(event);
        }}
        onPause={(event) => {
          updatePlaybackState(false);
          onPause?.(event);
        }}
        onEnded={(event) => {
          updatePlaybackState(false);
          onEnded?.(event);
        }}
        {...props}
      />

      {showPlayButton && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <PlayButton
            isPlaying={isPlaying}
            onClick={(event) => {
              event.stopPropagation();
              togglePlayback();
            }}
            className={`pointer-events-auto transition-opacity duration-300 ${
              isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
            } ${playButtonClassName}`.trim()}
          />
        </div>
      )}

      {overlayContent}
    </div>
  );
}
