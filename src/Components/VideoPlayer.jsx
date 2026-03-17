import { useState, useRef, useEffect } from 'react';

function VideoPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (isPlaying) {
      ref.current.play();
    } else {
      ref.current.pause();
    }
  });

  return (
    <>
      <button onClick={() => setIsPlaying(!isPlaying)}>
        {isPlaying ? 'Pause' : 'Play'}
      </button>
      <video ref={ref} src={"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"} loop playsInline />
    </>
  )
}

export default VideoPlayer;