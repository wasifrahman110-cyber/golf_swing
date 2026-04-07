import { useState, useRef, useCallback, useEffect } from 'react';

export function useVideoSync(masterVideoRef, playerVideoRef, alignment, masterPoses, playerPoses) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentMasterTime, setCurrentMasterTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(0.5);
  const rafRef = useRef(null);

  const findAlignedPlayerTime = useCallback(
    (masterTime) => {
      if (!alignment || !masterPoses || !playerPoses || alignment.length === 0) {
        return masterTime;
      }

      // Find nearest master frame by time
      let nearestIdx = 0;
      let minDiff = Infinity;
      for (let i = 0; i < masterPoses.length; i++) {
        const diff = Math.abs(masterPoses[i].timestamp - masterTime);
        if (diff < minDiff) {
          minDiff = diff;
          nearestIdx = i;
        }
      }

      // Find aligned player index
      const pair = alignment.find((p) => p.masterIdx === nearestIdx);
      if (pair && playerPoses[pair.playerIdx]) {
        return playerPoses[pair.playerIdx].timestamp;
      }

      // Fallback: closest pair
      let closestPair = alignment[0];
      let closestDiff = Math.abs(closestPair.masterIdx - nearestIdx);
      for (const p of alignment) {
        const diff = Math.abs(p.masterIdx - nearestIdx);
        if (diff < closestDiff) {
          closestDiff = diff;
          closestPair = p;
        }
      }

      return playerPoses[closestPair.playerIdx]?.timestamp || masterTime;
    },
    [alignment, masterPoses, playerPoses]
  );

  const syncLoop = useCallback(() => {
    const masterVideo = masterVideoRef?.current?.video;
    const playerVideo = playerVideoRef?.current?.video;

    if (!masterVideo || !playerVideo) return;

    const masterTime = masterVideo.currentTime;
    setCurrentMasterTime(masterTime);

    const playerTime = findAlignedPlayerTime(masterTime);
    if (Math.abs(playerVideo.currentTime - playerTime) > 0.1) {
      playerVideo.currentTime = playerTime;
    }

    if (isPlaying) {
      rafRef.current = requestAnimationFrame(syncLoop);
    }
  }, [masterVideoRef, playerVideoRef, findAlignedPlayerTime, isPlaying]);

  useEffect(() => {
    if (isPlaying) {
      rafRef.current = requestAnimationFrame(syncLoop);
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, syncLoop]);

  const play = useCallback(() => {
    const masterVideo = masterVideoRef?.current?.video;
    const playerVideo = playerVideoRef?.current?.video;
    if (masterVideo && playerVideo) {
      masterVideo.playbackRate = playbackRate;
      playerVideo.playbackRate = playbackRate;
      masterVideo.play();
      playerVideo.play();
      setIsPlaying(true);
    }
  }, [masterVideoRef, playerVideoRef, playbackRate]);

  const pause = useCallback(() => {
    const masterVideo = masterVideoRef?.current?.video;
    const playerVideo = playerVideoRef?.current?.video;
    masterVideo?.pause();
    playerVideo?.pause();
    setIsPlaying(false);
  }, [masterVideoRef, playerVideoRef]);

  const togglePlayPause = useCallback(() => {
    if (isPlaying) pause();
    else play();
  }, [isPlaying, play, pause]);

  const seekTo = useCallback(
    (time) => {
      const masterVideo = masterVideoRef?.current?.video;
      if (masterVideo) {
        masterVideo.currentTime = time;
        const playerTime = findAlignedPlayerTime(time);
        playerVideoRef?.current?.seekTo(playerTime);
        setCurrentMasterTime(time);
      }
    },
    [masterVideoRef, playerVideoRef, findAlignedPlayerTime]
  );

  const stepFrame = useCallback(
    (direction) => {
      const masterVideo = masterVideoRef?.current?.video;
      if (masterVideo) {
        const frameTime = 1 / 30;
        const newTime = Math.max(0, masterVideo.currentTime + direction * frameTime);
        seekTo(newTime);
      }
    },
    [masterVideoRef, seekTo]
  );

  const changeRate = useCallback(
    (rate) => {
      setPlaybackRate(rate);
      const masterVideo = masterVideoRef?.current?.video;
      const playerVideo = playerVideoRef?.current?.video;
      if (masterVideo) masterVideo.playbackRate = rate;
      if (playerVideo) playerVideo.playbackRate = rate;
    },
    [masterVideoRef, playerVideoRef]
  );

  return {
    isPlaying,
    currentMasterTime,
    playbackRate,
    play,
    pause,
    togglePlayPause,
    seekTo,
    stepFrame,
    changeRate,
  };
}
