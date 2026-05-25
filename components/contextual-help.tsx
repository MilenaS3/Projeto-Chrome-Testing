"use client"

import { useState } from "react"
import { HelpCircle, X, Lightbulb, BookOpen, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const helpItems = [
  {
    icon: Lightbulb,
    title: "O que é Chrome for Testing?",
    content:
      "É uma versão especial do Chrome criada para automação de testes. Diferente do Chrome regular, estas versões não se atualizam automaticamente, garantindo que seus testes sejam reproduzíveis.",
  },
  {
    icon: BookOpen,
    title: "Qual versão devo usar?",
    content:
      "Para produção e CI/CD, use a versão Stable. Se você precisa testar recursos mais novos, use Beta ou Dev. Canary é atualizado diariamente e pode ser instável.",
  },
  {
    icon: MessageCircle,
    title: "Chrome vs ChromeDriver",
    content:
      "Chrome é o navegador em si. ChromeDriver é o driver necessário para que ferramentas como Selenium e Puppeteer controlem o navegador. As versões devem ser compatíveis.",
  },
]

export function ContextualHelp() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Floating Help Button */}
      <Button
        variant="default"
        size="icon"
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-40 hover:scale-105 transition-transform"
        onClick={() => setIsOpen(true)}
      >
        <HelpCircle className="h-6 w-6" />
      </Button>

      {/* Help Panel */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-end p-4 md:p-6">
          <div
            className="absolute inset-0 bg-background/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <Card className="relative w-full max-w-md animate-in slide-in-from-bottom-4 duration-300 shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-primary" />
                Central de Ajuda
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4 max-h-[60vh] overflow-y-auto">
              {helpItems.map((item, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <item.icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.content}</p>
                    </div>
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground mb-3">
                  Precisa de mais ajuda?
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" asChild>
                    <a
                      href="https://developer.chrome.com/docs/chromium"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Documentação
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1" asChild>
                    <a
                      href="https://github.com/AntGPT/chromeforshorte"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
