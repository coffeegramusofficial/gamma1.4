import "@fontsource/inter";
import { useEffect } from "react";
import { useStrategyGame } from "./lib/stores/useStrategyGame";
import { useAudio } from "./lib/stores/useAudio";
import { MainMenu } from "./components/MainMenu";
import { GameUI } from "./components/GameUI";
import { Button } from "./components/ui/button";
import { Volume2, VolumeX } from "lucide-react";

function App() {
  const { phase } = useStrategyGame();
  const { isMuted, toggleMute, setBackgroundMusic, backgroundMusic } = useAudio();

  useEffect(() => {
    const music = new Audio("/sounds/background.mp3");
    music.loop = true;
    music.volume = 0.3;
    setBackgroundMusic(music);
  }, [setBackgroundMusic]);

  useEffect(() => {
    if (backgroundMusic) {
      if (isMuted) {
        backgroundMusic.pause();
      } else {
        backgroundMusic.play().catch(() => {
          console.log("Background music play prevented");
        });
      }
    }
  }, [isMuted, backgroundMusic]);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {phase === "menu" && <MainMenu />}
      {(phase === "playing" || phase === "combat") && <GameUI />}
      
      <Button
        onClick={toggleMute}
        className="fixed bottom-4 right-4 z-50 rounded-full w-12 h-12 p-0 bg-purple-600 hover:bg-purple-700 shadow-lg"
        title={isMuted ? "Unmute music" : "Mute music"}
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </Button>
    </div>
  );
}

export default App;
