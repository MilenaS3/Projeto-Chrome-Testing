"use client"

import { Monitor, Apple, Laptop } from "lucide-react"
import { cn } from "@/lib/utils"

export type Platform = "win32" | "win64" | "mac-arm64" | "mac-x64" | "linux64"

interface PlatformFilterProps {
  selected: Platform[]
  onSelect: (platforms: Platform[]) => void
}

const platforms: { id: Platform; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { id: "win64", label: "Windows 64-bit", shortLabel: "Win64", icon: <Monitor className="h-4 w-4" /> },
  { id: "win32", label: "Windows 32-bit", shortLabel: "Win32", icon: <Monitor className="h-4 w-4" /> },
  { id: "mac-arm64", label: "macOS ARM64", shortLabel: "Mac ARM", icon: <Apple className="h-4 w-4" /> },
  { id: "mac-x64", label: "macOS Intel", shortLabel: "Mac Intel", icon: <Apple className="h-4 w-4" /> },
  { id: "linux64", label: "Linux 64-bit", shortLabel: "Linux", icon: <Laptop className="h-4 w-4" /> },
]

const allPlatformIds = platforms.map(p => p.id)

export function PlatformFilter({ selected, onSelect }: PlatformFilterProps) {
  const allSelected = selected.length === platforms.length || selected.length === 0

  const handleToggleAll = () => {
    if (allSelected) {
      // Se todos estao selecionados, mantem todos (comportamento padrao)
      onSelect([])
    } else {
      // Seleciona todos
      onSelect([])
    }
  }

  const handleTogglePlatform = (platformId: Platform) => {
    if (allSelected) {
      // Se "Todos" esta ativo, seleciona apenas esta plataforma
      onSelect([platformId])
    } else if (selected.includes(platformId)) {
      // Remove a plataforma
      const newSelected = selected.filter(p => p !== platformId)
      // Se nenhuma ficar selecionada, volta para "Todos"
      onSelect(newSelected.length === 0 ? [] : newSelected)
    } else {
      // Adiciona a plataforma
      const newSelected = [...selected, platformId]
      // Se todas ficarem selecionadas, muda para "Todos"
      if (newSelected.length === platforms.length) {
        onSelect([])
      } else {
        onSelect(newSelected)
      }
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {/* Botao Todos */}
      <button
        onClick={handleToggleAll}
        className={cn(
          "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
          "border-2",
          allSelected
            ? "bg-primary text-primary-foreground border-primary"
            : "bg-transparent border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
        )}
      >
        Todos
      </button>

      {/* Separador visual */}
      <div className="w-px bg-border self-stretch mx-1" />

      {/* Botoes de plataforma individual */}
      {platforms.map((platform) => {
        const isSelected = !allSelected && selected.includes(platform.id)
        return (
          <button
            key={platform.id}
            onClick={() => handleTogglePlatform(platform.id)}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-200",
              "border-2",
              isSelected
                ? "bg-primary/10 text-primary border-primary"
                : "bg-transparent border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
            )}
          >
            {platform.icon}
            <span className="hidden sm:inline">{platform.label}</span>
            <span className="sm:hidden">{platform.shortLabel}</span>
          </button>
        )
      })}
    </div>
  )
}
