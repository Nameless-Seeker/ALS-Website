import React, { useState, useRef, useEffect } from "react"
import { Link } from "react-router-dom"
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Download,
  Sparkles,
  AudioWaveform,
  Loader2,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface SampleAudioCardProps {
  onSelectSample?: (file: File) => void
  disabled?: boolean
  className?: string
  showTryLink?: boolean
}

const SAMPLE_AUDIO_SRC = "/audio.aac"
const SAMPLE_AUDIO_FILENAME = "sample-als-audio.aac"

export function SampleAudioCard({
  onSelectSample,
  disabled = false,
  className = "",
  showTryLink = false,
}: SampleAudioCardProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [isLoadingFile, setIsLoadingFile] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0)
    }

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
    }

    const handleEnded = () => {
      setIsPlaying(false)
      setCurrentTime(0)
    }

    audio.addEventListener("loadedmetadata", handleLoadedMetadata)
    audio.addEventListener("timeupdate", handleTimeUpdate)
    audio.addEventListener("ended", handleEnded)

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata)
      audio.removeEventListener("timeupdate", handleTimeUpdate)
      audio.removeEventListener("ended", handleEnded)
    }
  }, [])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play().then(() => {
        setIsPlaying(true)
      }).catch((err) => {
        console.warn("Audio playback failed:", err)
      })
    }
  }

  const handleRestart = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = 0
    setCurrentTime(0)
    if (!isPlaying) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {})
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    if (!audio) return
    const targetTime = parseFloat(e.target.value)
    audio.currentTime = targetTime
    setCurrentTime(targetTime)
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return
    const newMuted = !isMuted
    audio.muted = newMuted
    setIsMuted(newMuted)
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    if (!audio) return
    const newVol = parseFloat(e.target.value)
    audio.volume = newVol
    setVolume(newVol)
    if (newVol > 0 && isMuted) {
      audio.muted = false
      setIsMuted(false)
    }
  }

  const handleUseSample = async () => {
    if (!onSelectSample || disabled || isLoadingFile) return

    setIsLoadingFile(true)
    try {
      if (audioRef.current && isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      }

      const res = await fetch(SAMPLE_AUDIO_SRC)
      if (!res.ok) throw new Error(`Failed to load sample audio: ${res.statusText}`)
      const blob = await res.blob()
      const file = new File([blob], SAMPLE_AUDIO_FILENAME, { type: "audio/aac" })
      onSelectSample(file)
    } catch (err) {
      console.error("Failed to load sample audio file:", err)
    } finally {
      setIsLoadingFile(false)
    }
  }

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds) || seconds <= 0) return "0:00"
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div
      className={`rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/5 via-card to-background p-4 sm:p-5 shadow-sm transition-all ${className}`}
    >
      <audio ref={audioRef} src={SAMPLE_AUDIO_SRC} preload="metadata" />

      <div className="space-y-4">
        {/* Header / Info */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <AudioWaveform className={`w-5 h-5 ${isPlaying ? "animate-pulse text-primary" : ""}`} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm sm:text-base font-semibold text-foreground">
                  Sample Dysarthric Speech
                </h4>
                <Badge variant="secondary" className="text-[10px] py-0 px-1.5 font-medium">
                  Try Demo
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                Authentic ALS speech recording • Listen or upload to test the model
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 self-start sm:self-auto">
            <a
              href={SAMPLE_AUDIO_SRC}
              download={SAMPLE_AUDIO_FILENAME}
              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground px-2.5 py-1 rounded-md hover:bg-secondary/60 border border-border/40 transition-colors"
              title="Download sample audio file"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download sample</span>
            </a>
          </div>
        </div>

        {/* Audio Player Controls */}
        <div className="p-3 rounded-xl bg-background/80 border border-border/60 space-y-2.5">
          <div className="flex items-center gap-2.5">
            {/* Play / Pause button */}
            <Button
              type="button"
              variant="default"
              size="icon"
              onClick={togglePlay}
              className="h-9 w-9 rounded-full shrink-0 shadow-sm"
              title={isPlaying ? "Pause sample" : "Play sample"}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
            </Button>

            {/* Restart button */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleRestart}
              className="h-8 w-8 text-muted-foreground hover:text-foreground shrink-0"
              title="Restart from beginning"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </Button>

            {/* Timeline / Progress bar */}
            <div className="flex-1 flex items-center gap-2">
              <span className="text-[11px] font-mono text-muted-foreground w-8 text-right">
                {formatTime(currentTime)}
              </span>

              <div className="relative flex-1 flex items-center">
                <input
                  type="range"
                  min="0"
                  max={duration || 100}
                  step="0.1"
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full h-1.5 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                  aria-label="Seek sample audio position"
                />
              </div>

              <span className="text-[11px] font-mono text-muted-foreground w-8">
                {formatTime(duration)}
              </span>
            </div>

            {/* Volume toggle */}
            <div className="hidden sm:flex items-center gap-1.5 shrink-0 pl-1 border-l border-border/50">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={toggleMute}
                className="h-8 w-8 text-muted-foreground hover:text-foreground"
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </Button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-14 h-1 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                aria-label="Sample audio volume"
              />
            </div>
          </div>
        </div>

        {/* Action Button: Load into uploader */}
        {onSelectSample && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-1">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>Ready to test directly with this sample file</span>
            </div>

            <Button
              type="button"
              variant="default"
              size="sm"
              onClick={handleUseSample}
              disabled={disabled || isLoadingFile}
              className="gap-2 shadow-sm font-semibold"
            >
              {isLoadingFile ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Loading sample...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-primary-foreground" />
                  <span>Use Sample to Test</span>
                </>
              )}
            </Button>
          </div>
        )}

        {/* If showTryLink is enabled (e.g. on About page) */}
        {!onSelectSample && showTryLink && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-1">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>Experience dysarthric speech recognition with this sample</span>
            </div>

            <Link to="/">
              <Button
                type="button"
                variant="default"
                size="sm"
                className="gap-1.5 shadow-sm font-semibold w-full sm:w-auto"
              >
                <Sparkles className="w-3.5 h-3.5 text-primary-foreground" />
                <span>Test on Transcribe Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
