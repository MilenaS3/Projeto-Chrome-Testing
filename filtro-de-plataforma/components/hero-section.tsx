"use client"

import { Chrome, ArrowDown, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function HeroSection() {
  return (
    <TooltipProvider>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Chrome className="h-4 w-4" />
              Google Chrome Labs
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              Chrome for Testing
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-4 max-w-2xl mx-auto text-pretty">
              Versões específicas do Chrome e ChromeDriver para automação de testes.
              Binários estáveis, versionados e sem atualizações automáticas.
            </p>

            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-8">
              <span>Ideal para CI/CD, Selenium, Puppeteer e Playwright</span>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="h-4 w-4 text-primary cursor-help" />
                </TooltipTrigger>
                <TooltipContent className="max-w-xs">
                  <p>
                    Diferente do Chrome regular, estas versões não se atualizam automaticamente,
                    garantindo reprodutibilidade nos seus testes.
                  </p>
                </TooltipContent>
              </Tooltip>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="gap-2" asChild>
                <a href="#downloads">
                  <ArrowDown className="h-4 w-4" />
                  Ver Downloads
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#api">
                  Acessar API JSON
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </TooltipProvider>
  )
}
