"use client"

import { Info } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export type Channel = "stable" | "beta" | "dev" | "canary"

interface ChannelFilterProps {
  selected: Channel
  onSelect: (channel: Channel) => void
}

const channels: { id: Channel; label: string; description: string; color: string }[] = [
  {
    id: "stable",
    label: "Stable",
    description: "Versão estável e recomendada para produção",
    color: "bg-accent text-accent-foreground",
  },
  {
    id: "beta",
    label: "Beta",
    description: "Próxima versão estável, em fase de testes",
    color: "bg-chart-3 text-background",
  },
  {
    id: "dev",
    label: "Dev",
    description: "Versão de desenvolvimento com recursos experimentais",
    color: "bg-primary text-primary-foreground",
  },
  {
    id: "canary",
    label: "Canary",
    description: "Versão mais recente, atualizada diariamente",
    color: "bg-chart-4 text-foreground",
  },
]

export function ChannelFilter({ selected, onSelect }: ChannelFilterProps) {
  return (
    <TooltipProvider>
      <div className="flex flex-wrap items-center gap-2">
        {channels.map((channel) => (
          <Tooltip key={channel.id}>
            <TooltipTrigger asChild>
              <button
                onClick={() => onSelect(channel.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  "border-2 hover:scale-105 active:scale-95",
                  selected === channel.id
                    ? `${channel.color} border-transparent shadow-lg`
                    : "bg-secondary text-secondary-foreground border-transparent hover:border-primary/30"
                )}
              >
                {channel.label}
                {selected === channel.id && (
                  <span className="flex h-2 w-2 rounded-full bg-current animate-pulse" />
                )}
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="flex items-center gap-2">
              <Info className="h-3 w-3" />
              <span>{channel.description}</span>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}
