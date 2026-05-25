"use client"

import { useState, useMemo, useEffect } from "react"
import { Chrome, Wrench, MonitorOff, Search, Info } from "lucide-react"
import { Input } from "@/components/ui/input"
import { ChannelFilter, type Channel } from "./channel-filter"
import { PlatformFilter, type Platform } from "./platform-filter"
import { DownloadCard, type DownloadItem } from "./download-card"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

// Skeleton Card para loading
function SkeletonCard() {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-muted animate-pulse" />
            <div className="space-y-2">
              <div className="h-5 w-24 bg-muted rounded animate-pulse" />
              <div className="h-3 w-40 bg-muted rounded animate-pulse" />
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-4">
          <div className="h-4 w-20 bg-muted rounded animate-pulse" />
          <div className="h-4 w-24 bg-muted rounded animate-pulse" />
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-muted animate-pulse" />
                <div className="space-y-1">
                  <div className="h-4 w-32 bg-muted rounded animate-pulse" />
                  <div className="h-3 w-16 bg-muted rounded animate-pulse" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 bg-muted rounded animate-pulse" />
                <div className="h-8 w-16 bg-muted rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// Dados simulados baseados na estrutura real do Chrome for Testing
const chromeData = {
  stable: {
    version: "136.0.7103.92",
    revision: "1443434",
    binaries: {
      chrome: [
        { platform: "linux64", platformLabel: "Linux 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/136.0.7103.92/linux64/chrome-linux64.zip" },
        { platform: "mac-arm64", platformLabel: "macOS ARM64 (Apple Silicon)", url: "https://storage.googleapis.com/chrome-for-testing-public/136.0.7103.92/mac-arm64/chrome-mac-arm64.zip" },
        { platform: "mac-x64", platformLabel: "macOS Intel (x64)", url: "https://storage.googleapis.com/chrome-for-testing-public/136.0.7103.92/mac-x64/chrome-mac-x64.zip" },
        { platform: "win32", platformLabel: "Windows 32-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/136.0.7103.92/win32/chrome-win32.zip" },
        { platform: "win64", platformLabel: "Windows 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/136.0.7103.92/win64/chrome-win64.zip" },
      ],
      chromedriver: [
        { platform: "linux64", platformLabel: "Linux 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/136.0.7103.92/linux64/chromedriver-linux64.zip" },
        { platform: "mac-arm64", platformLabel: "macOS ARM64 (Apple Silicon)", url: "https://storage.googleapis.com/chrome-for-testing-public/136.0.7103.92/mac-arm64/chromedriver-mac-arm64.zip" },
        { platform: "mac-x64", platformLabel: "macOS Intel (x64)", url: "https://storage.googleapis.com/chrome-for-testing-public/136.0.7103.92/mac-x64/chromedriver-mac-x64.zip" },
        { platform: "win32", platformLabel: "Windows 32-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/136.0.7103.92/win32/chromedriver-win32.zip" },
        { platform: "win64", platformLabel: "Windows 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/136.0.7103.92/win64/chromedriver-win64.zip" },
      ],
      headless: [
        { platform: "linux64", platformLabel: "Linux 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/136.0.7103.92/linux64/chrome-headless-shell-linux64.zip" },
        { platform: "mac-arm64", platformLabel: "macOS ARM64 (Apple Silicon)", url: "https://storage.googleapis.com/chrome-for-testing-public/136.0.7103.92/mac-arm64/chrome-headless-shell-mac-arm64.zip" },
        { platform: "mac-x64", platformLabel: "macOS Intel (x64)", url: "https://storage.googleapis.com/chrome-for-testing-public/136.0.7103.92/mac-x64/chrome-headless-shell-mac-x64.zip" },
        { platform: "win32", platformLabel: "Windows 32-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/136.0.7103.92/win32/chrome-headless-shell-win32.zip" },
        { platform: "win64", platformLabel: "Windows 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/136.0.7103.92/win64/chrome-headless-shell-win64.zip" },
      ],
    },
  },
  beta: {
    version: "137.0.7151.40",
    revision: "1455234",
    binaries: {
      chrome: [
        { platform: "linux64", platformLabel: "Linux 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/137.0.7151.40/linux64/chrome-linux64.zip" },
        { platform: "mac-arm64", platformLabel: "macOS ARM64 (Apple Silicon)", url: "https://storage.googleapis.com/chrome-for-testing-public/137.0.7151.40/mac-arm64/chrome-mac-arm64.zip" },
        { platform: "mac-x64", platformLabel: "macOS Intel (x64)", url: "https://storage.googleapis.com/chrome-for-testing-public/137.0.7151.40/mac-x64/chrome-mac-x64.zip" },
        { platform: "win32", platformLabel: "Windows 32-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/137.0.7151.40/win32/chrome-win32.zip" },
        { platform: "win64", platformLabel: "Windows 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/137.0.7151.40/win64/chrome-win64.zip" },
      ],
      chromedriver: [
        { platform: "linux64", platformLabel: "Linux 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/137.0.7151.40/linux64/chromedriver-linux64.zip" },
        { platform: "mac-arm64", platformLabel: "macOS ARM64 (Apple Silicon)", url: "https://storage.googleapis.com/chrome-for-testing-public/137.0.7151.40/mac-arm64/chromedriver-mac-arm64.zip" },
        { platform: "mac-x64", platformLabel: "macOS Intel (x64)", url: "https://storage.googleapis.com/chrome-for-testing-public/137.0.7151.40/mac-x64/chromedriver-mac-x64.zip" },
        { platform: "win32", platformLabel: "Windows 32-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/137.0.7151.40/win32/chromedriver-win32.zip" },
        { platform: "win64", platformLabel: "Windows 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/137.0.7151.40/win64/chromedriver-win64.zip" },
      ],
      headless: [
        { platform: "linux64", platformLabel: "Linux 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/137.0.7151.40/linux64/chrome-headless-shell-linux64.zip" },
        { platform: "mac-arm64", platformLabel: "macOS ARM64 (Apple Silicon)", url: "https://storage.googleapis.com/chrome-for-testing-public/137.0.7151.40/mac-arm64/chrome-headless-shell-mac-arm64.zip" },
        { platform: "mac-x64", platformLabel: "macOS Intel (x64)", url: "https://storage.googleapis.com/chrome-for-testing-public/137.0.7151.40/mac-x64/chrome-headless-shell-mac-x64.zip" },
        { platform: "win32", platformLabel: "Windows 32-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/137.0.7151.40/win32/chrome-headless-shell-win32.zip" },
        { platform: "win64", platformLabel: "Windows 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/137.0.7151.40/win64/chrome-headless-shell-win64.zip" },
      ],
    },
  },
  dev: {
    version: "138.0.7188.0",
    revision: "1461234",
    binaries: {
      chrome: [
        { platform: "linux64", platformLabel: "Linux 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/138.0.7188.0/linux64/chrome-linux64.zip" },
        { platform: "mac-arm64", platformLabel: "macOS ARM64 (Apple Silicon)", url: "https://storage.googleapis.com/chrome-for-testing-public/138.0.7188.0/mac-arm64/chrome-mac-arm64.zip" },
        { platform: "mac-x64", platformLabel: "macOS Intel (x64)", url: "https://storage.googleapis.com/chrome-for-testing-public/138.0.7188.0/mac-x64/chrome-mac-x64.zip" },
        { platform: "win32", platformLabel: "Windows 32-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/138.0.7188.0/win32/chrome-win32.zip" },
        { platform: "win64", platformLabel: "Windows 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/138.0.7188.0/win64/chrome-win64.zip" },
      ],
      chromedriver: [
        { platform: "linux64", platformLabel: "Linux 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/138.0.7188.0/linux64/chromedriver-linux64.zip" },
        { platform: "mac-arm64", platformLabel: "macOS ARM64 (Apple Silicon)", url: "https://storage.googleapis.com/chrome-for-testing-public/138.0.7188.0/mac-arm64/chromedriver-mac-arm64.zip" },
        { platform: "mac-x64", platformLabel: "macOS Intel (x64)", url: "https://storage.googleapis.com/chrome-for-testing-public/138.0.7188.0/mac-x64/chromedriver-mac-x64.zip" },
        { platform: "win32", platformLabel: "Windows 32-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/138.0.7188.0/win32/chromedriver-win32.zip" },
        { platform: "win64", platformLabel: "Windows 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/138.0.7188.0/win64/chromedriver-win64.zip" },
      ],
      headless: [
        { platform: "linux64", platformLabel: "Linux 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/138.0.7188.0/linux64/chrome-headless-shell-linux64.zip" },
        { platform: "mac-arm64", platformLabel: "macOS ARM64 (Apple Silicon)", url: "https://storage.googleapis.com/chrome-for-testing-public/138.0.7188.0/mac-arm64/chrome-headless-shell-mac-arm64.zip" },
        { platform: "mac-x64", platformLabel: "macOS Intel (x64)", url: "https://storage.googleapis.com/chrome-for-testing-public/138.0.7188.0/mac-x64/chrome-headless-shell-mac-x64.zip" },
        { platform: "win32", platformLabel: "Windows 32-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/138.0.7188.0/win32/chrome-headless-shell-win32.zip" },
        { platform: "win64", platformLabel: "Windows 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/138.0.7188.0/win64/chrome-headless-shell-win64.zip" },
      ],
    },
  },
  canary: {
    version: "139.0.7200.1",
    revision: "1465234",
    binaries: {
      chrome: [
        { platform: "linux64", platformLabel: "Linux 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/139.0.7200.1/linux64/chrome-linux64.zip" },
        { platform: "mac-arm64", platformLabel: "macOS ARM64 (Apple Silicon)", url: "https://storage.googleapis.com/chrome-for-testing-public/139.0.7200.1/mac-arm64/chrome-mac-arm64.zip" },
        { platform: "mac-x64", platformLabel: "macOS Intel (x64)", url: "https://storage.googleapis.com/chrome-for-testing-public/139.0.7200.1/mac-x64/chrome-mac-x64.zip" },
        { platform: "win32", platformLabel: "Windows 32-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/139.0.7200.1/win32/chrome-win32.zip" },
        { platform: "win64", platformLabel: "Windows 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/139.0.7200.1/win64/chrome-win64.zip" },
      ],
      chromedriver: [
        { platform: "linux64", platformLabel: "Linux 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/139.0.7200.1/linux64/chromedriver-linux64.zip" },
        { platform: "mac-arm64", platformLabel: "macOS ARM64 (Apple Silicon)", url: "https://storage.googleapis.com/chrome-for-testing-public/139.0.7200.1/mac-arm64/chromedriver-mac-arm64.zip" },
        { platform: "mac-x64", platformLabel: "macOS Intel (x64)", url: "https://storage.googleapis.com/chrome-for-testing-public/139.0.7200.1/mac-x64/chromedriver-mac-x64.zip" },
        { platform: "win32", platformLabel: "Windows 32-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/139.0.7200.1/win32/chromedriver-win32.zip" },
        { platform: "win64", platformLabel: "Windows 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/139.0.7200.1/win64/chromedriver-win64.zip" },
      ],
      headless: [
        { platform: "linux64", platformLabel: "Linux 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/139.0.7200.1/linux64/chrome-headless-shell-linux64.zip" },
        { platform: "mac-arm64", platformLabel: "macOS ARM64 (Apple Silicon)", url: "https://storage.googleapis.com/chrome-for-testing-public/139.0.7200.1/mac-arm64/chrome-headless-shell-mac-arm64.zip" },
        { platform: "mac-x64", platformLabel: "macOS Intel (x64)", url: "https://storage.googleapis.com/chrome-for-testing-public/139.0.7200.1/mac-x64/chrome-headless-shell-mac-x64.zip" },
        { platform: "win32", platformLabel: "Windows 32-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/139.0.7200.1/win32/chrome-headless-shell-win32.zip" },
        { platform: "win64", platformLabel: "Windows 64-bit", url: "https://storage.googleapis.com/chrome-for-testing-public/139.0.7200.1/win64/chrome-headless-shell-win64.zip" },
      ],
    },
  },
}

export function DownloadsSection() {
  const [selectedChannel, setSelectedChannel] = useState<Channel>("stable")
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const currentData = chromeData[selectedChannel]

  // Efeito para simular loading quando o canal muda
  const handleChannelChange = (channel: Channel) => {
    setIsLoading(true)
    setSelectedChannel(channel)
    setTimeout(() => {
      setIsLoading(false)
    }, 400)
  }

  const filterDownloads = (downloads: DownloadItem[]) => {
    return downloads.filter((item) => {
      // Se nenhuma plataforma selecionada (array vazio), mostra todos
      const matchesPlatform = selectedPlatforms.length === 0 || selectedPlatforms.includes(item.platform as Platform)
      const matchesSearch = searchQuery === "" || 
        item.platformLabel.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesPlatform && matchesSearch
    })
  }

  const filteredChrome = useMemo(() => filterDownloads(currentData.binaries.chrome), [currentData, selectedPlatforms, searchQuery])
  const filteredChromedriver = useMemo(() => filterDownloads(currentData.binaries.chromedriver), [currentData, selectedPlatforms, searchQuery])
  const filteredHeadless = useMemo(() => filterDownloads(currentData.binaries.headless), [currentData, selectedPlatforms, searchQuery])

  return (
    <TooltipProvider>
      <section id="downloads" className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Downloads</h2>
            <p className="text-muted-foreground">
              Selecione o canal e a plataforma para encontrar os binários que você precisa.
            </p>
          </div>

          {/* Filters */}
          <div className="space-y-4 mb-8 p-6 rounded-xl bg-card border border-border">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-medium text-foreground">Canal de Release</span>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="h-4 w-4 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs">
                    <p>Stable é recomendado para produção. Beta e Dev contêm recursos mais recentes. Canary é atualizado diariamente.</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <ChannelFilter selected={selectedChannel} onSelect={handleChannelChange} />
            </div>

            <div className="pt-4 border-t border-border mt-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-medium text-foreground">Plataforma</span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <PlatformFilter selected={selectedPlatforms} onSelect={setSelectedPlatforms} />
                <div className="relative md:ml-auto">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Buscar plataforma..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 w-full md:w-64 border-2 border-border focus:border-primary/50"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Download Cards Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start">
            {isLoading ? (
              <>
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </>
            ) : (
              <>
                <DownloadCard
                  title="Chrome"
                  description="Navegador completo para testes"
                  version={currentData.version}
                  revision={currentData.revision}
                  icon={<Chrome className="h-5 w-5" />}
                  downloads={filteredChrome}
                  highlighted={true}
                />
                <DownloadCard
                  title="ChromeDriver"
                  description="Driver para automação Selenium/WebDriver"
                  version={currentData.version}
                  revision={currentData.revision}
                  icon={<Wrench className="h-5 w-5" />}
                  downloads={filteredChromedriver}
                />
                <DownloadCard
                  title="Chrome Headless Shell"
                  description="Shell otimizado para execução headless"
                  version={currentData.version}
                  revision={currentData.revision}
                  icon={<MonitorOff className="h-5 w-5" />}
                  downloads={filteredHeadless}
                />
              </>
            )}
          </div>

          {(filteredChrome.length === 0 && filteredChromedriver.length === 0 && filteredHeadless.length === 0) && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                Nenhum download encontrado para os filtros selecionados.
              </p>
              <Button
                variant="link"
                onClick={() => {
                  setSelectedPlatforms([])
                  setSearchQuery("")
                }}
              >
                Limpar filtros
              </Button>
            </div>
          )}
        </div>
      </section>
    </TooltipProvider>
  )
}
