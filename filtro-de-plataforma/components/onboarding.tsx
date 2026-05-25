"use client"

import { useState, useEffect } from "react"
import { X, Download, Code, Zap, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function Onboarding() {
  const [isVisible, setIsVisible] = useState(false)
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(true)

  useEffect(() => {
    const seen = localStorage.getItem("chrome-testing-onboarding-seen")
    if (!seen) {
      setHasSeenOnboarding(false)
      setIsVisible(true)
    }
  }, [])

  const handleDismiss = () => {
    setIsVisible(false)
    localStorage.setItem("chrome-testing-onboarding-seen", "true")
  }

  if (hasSeenOnboarding || !isVisible) return null

  const steps = [
    {
      icon: Download,
      title: "1. Escolha o canal",
      description: "Selecione entre Stable, Beta, Dev ou Canary",
    },
    {
      icon: Code,
      title: "2. Selecione o binário",
      description: "Chrome, ChromeDriver, ou Chrome Headless Shell",
    },
    {
      icon: Zap,
      title: "3. Baixe para sua plataforma",
      description: "Windows, macOS ou Linux - pronto para usar",
    },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <Card className="relative w-full max-w-2xl border-border bg-card animate-in fade-in-0 zoom-in-95 duration-300">
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-4"
          onClick={handleDismiss}
        >
          <X className="h-4 w-4" />
        </Button>
        <CardContent className="pt-8 pb-6">
          <div className="text-center mb-8">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
              <CheckCircle2 className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Bem-vindo ao Chrome for Testing
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Baixe versões específicas do Chrome para automação de testes.
              Versões estáveis e reproduzíveis, sem atualizações automáticas.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3 mb-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-4 rounded-lg bg-secondary/50 transition-colors hover:bg-secondary"
              >
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <step.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <Button onClick={handleDismiss} className="px-8">
              Começar a usar
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
