import { Link, useLocation } from "react-router-dom"
import { Activity, Sun, Moon, AudioWaveform, Info, Mic } from "lucide-react"
import { useTheme } from "@/context/ThemeContext"
import { ServerStatus } from "@/components/ServerStatus"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 sm:h-16 items-center justify-between gap-2 sm:gap-4 px-3 sm:px-8">
        {/* Brand */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 sm:gap-2.5 font-bold text-base sm:text-lg tracking-tight">
            <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-sm shrink-0">
              <AudioWaveform className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="flex flex-col">
              <span className="leading-tight font-extrabold text-foreground text-sm sm:text-base">ALS Speech Assist</span>
              <span className="text-[9px] sm:text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">
                Torgo Whisper ASR
              </span>
            </div>
          </Link>

          {/* Navigation Links (Desktop) */}
          <nav className="hidden sm:flex items-center gap-1 text-sm font-medium">
            <Link
              to="/"
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                location.pathname === "/"
                  ? "bg-secondary text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
              }`}
            >
              <Activity className="w-4 h-4" />
              Transcribe
            </Link>
            <Link
              to="/live-talk"
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                location.pathname === "/live-talk"
                  ? "bg-secondary text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
              }`}
            >
              <Mic className="w-4 h-4" />
              Live Talk
              <span className="ml-0.5 px-1.5 py-0.2 text-[10px] font-bold rounded bg-primary/15 text-primary">
                MIC
              </span>
            </Link>
            <Link
              to="/about"
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                location.pathname === "/about"
                  ? "bg-secondary text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
              }`}
            >
              <Info className="w-4 h-4" />
              About & Model
            </Link>
          </nav>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          <ServerStatus />

          {/* Theme Toggle */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="h-8 w-8 sm:h-9 sm:w-9 text-muted-foreground hover:text-foreground shrink-0"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Bar */}
      <nav className="sm:hidden border-t border-border/40 bg-background/95 px-3 py-1.5 flex items-center justify-around gap-1.5">
        <Link
          to="/"
          className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
            location.pathname === "/"
              ? "bg-secondary text-foreground font-semibold"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          <span>Transcribe</span>
        </Link>
        <Link
          to="/live-talk"
          className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
            location.pathname === "/live-talk"
              ? "bg-secondary text-foreground font-semibold"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
          }`}
        >
          <Mic className="w-3.5 h-3.5" />
          <span>Live Talk</span>
          <span className="px-1 py-0.2 text-[9px] font-bold rounded bg-primary/15 text-primary">
            MIC
          </span>
        </Link>
        <Link
          to="/about"
          className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
            location.pathname === "/about"
              ? "bg-secondary text-foreground font-semibold"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
          }`}
        >
          <Info className="w-3.5 h-3.5" />
          <span>About</span>
        </Link>
      </nav>
    </header>
  )
}
