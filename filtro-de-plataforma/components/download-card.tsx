"use client"

import { useState } from "react"
import { Download, Copy, Check, FileCode } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export interface DownloadItem {
  platform: string
  platformLabel: string
  url: string
}

interface DownloadCardProps {
  title: string
  description: string
  version: string
  revision: string
  icon: React.ReactNode
  downloads: DownloadItem[]
  highlighted?: boolean
}

export function DownloadCard({
  title,
  description,
  version,
  revision,
  icon,
  downloads,
  highlighted = false,
}: DownloadCardProps) {
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null)

  const handleCopy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      // Fallback para ambientes onde o Clipboard API está bloqueado
      const textArea = document.createElement('textarea')
      textArea.value = url
      textArea.style.position = 'fixed'
      textArea.style.left = '-999999px'
      textArea.style.top = '-999999px'
      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
    }
    setCopiedUrl(url)
    setTimeout(() => setCopiedUrl(null), 2000)
  }

  return (
    <TooltipProvider>
      <Card
        className="group transition-all duration-300 hover:shadow-lg hover:border-primary/30"
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform group-hover:scale-110">
                {icon}
              </div>
              <div>
                <CardTitle className="text-lg text-foreground">
                  {title}
                </CardTitle>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-4">
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge variant="outline" className="font-mono text-xs cursor-help">
                  v{version}
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                <p>Versao do Chrome para testes</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge variant="outline" className="font-mono text-xs text-muted-foreground cursor-help">
                  r{revision}
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                <p>Numero de revisao do Chromium</p>
              </TooltipContent>
            </Tooltip>
          </div>

          <div className="space-y-2">
            {downloads.map((item) => (
              <div
                key={item.platform}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors group/item"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FileCode className="h-4 w-4 text-muted-foreground shrink-0" />
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-medium text-foreground truncate">
                      {item.platformLabel}
                    </span>
                    {copiedUrl === item.url && (
                      <span className="text-xs text-green-600 dark:text-green-400">
                        URL copiada com sucesso!
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleCopy(item.url)}
                      >
                        {copiedUrl === item.url ? (
                          <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      {copiedUrl === item.url ? "Copiado!" : "Copiar URL"}
                    </TooltipContent>
                  </Tooltip>
                  <Button 
                    size="sm" 
                    className="gap-1.5"
                    asChild
                  >
                    <a href={item.url} download>
                      <Download className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Baixar</span>
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </TooltipProvider>
  )
}
