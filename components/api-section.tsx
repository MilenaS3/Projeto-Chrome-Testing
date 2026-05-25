"use client"

import { useState } from "react"
import { Code, Copy, Check, ExternalLink, Terminal } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const apiEndpoints = [
  {
    id: "last-known-good",
    name: "Last Known Good Versions",
    description: "Retorna a última versão estável conhecida para cada canal",
    url: "https://googlechromelabs.github.io/chrome-for-testing/last-known-good-versions.json",
  },
  {
    id: "last-known-good-with-downloads",
    name: "Last Known Good Versions with Downloads",
    description: "Inclui URLs de download para cada versão",
    url: "https://googlechromelabs.github.io/chrome-for-testing/last-known-good-versions-with-downloads.json",
  },
  {
    id: "known-good-versions",
    name: "Known Good Versions",
    description: "Lista completa de todas as versões disponíveis",
    url: "https://googlechromelabs.github.io/chrome-for-testing/known-good-versions.json",
  },
  {
    id: "known-good-versions-with-downloads",
    name: "Known Good Versions with Downloads",
    description: "Lista completa com URLs de download",
    url: "https://googlechromelabs.github.io/chrome-for-testing/known-good-versions-with-downloads.json",
  },
]

const codeExamples = {
  curl: `# Obter última versão estável
curl -s https://googlechromelabs.github.io/chrome-for-testing/last-known-good-versions.json | jq '.channels.Stable'

# Download do Chrome para Linux
VERSION=$(curl -s https://googlechromelabs.github.io/chrome-for-testing/last-known-good-versions.json | jq -r '.channels.Stable.version')
curl -O "https://storage.googleapis.com/chrome-for-testing-public/\${VERSION}/linux64/chrome-linux64.zip"`,
  javascript: `// Usando fetch para obter versões disponíveis
const response = await fetch(
  'https://googlechromelabs.github.io/chrome-for-testing/last-known-good-versions-with-downloads.json'
);
const data = await response.json();

// Obter URL de download do Chrome Stable para Linux
const chromeDownload = data.channels.Stable.downloads.chrome
  .find(d => d.platform === 'linux64');

console.log('Versão:', data.channels.Stable.version);
console.log('Download:', chromeDownload.url);`,
  python: `import requests

# Obter dados da API
url = "https://googlechromelabs.github.io/chrome-for-testing/last-known-good-versions-with-downloads.json"
response = requests.get(url)
data = response.json()

# Versão estável
stable = data["channels"]["Stable"]
print(f"Chrome Stable: {stable['version']}")

# URL de download para Linux
chrome_linux = next(
    d for d in stable["downloads"]["chrome"]
    if d["platform"] == "linux64"
)
print(f"Download: {chrome_linux['url']}")`,
}

export function ApiSection() {
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null)
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const handleCopyUrl = async (url: string) => {
    await navigator.clipboard.writeText(url)
    setCopiedUrl(url)
    setTimeout(() => setCopiedUrl(null), 2000)
  }

  const handleCopyCode = async (code: string, id: string) => {
    await navigator.clipboard.writeText(code)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  return (
    <section id="api" className="py-16 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Code className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground">API JSON</h2>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            Acesse programaticamente as informações de versão e URLs de download.
            Ideal para integração em pipelines de CI/CD.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          {/* Endpoints */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Terminal className="h-5 w-5 text-primary" />
                Endpoints Disponíveis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {apiEndpoints.map((endpoint) => (
                <div
                  key={endpoint.id}
                  className="group p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-medium text-foreground text-sm mb-1">
                        {endpoint.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-2">
                        {endpoint.description}
                      </p>
                      <code className="text-xs text-primary/80 break-all">
                        {endpoint.url}
                      </code>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleCopyUrl(endpoint.url)}
                      >
                        {copiedUrl === endpoint.url ? (
                          <Check className="h-4 w-4 text-accent" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        asChild
                      >
                        <a href={endpoint.url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Code Examples */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Code className="h-5 w-5 text-primary" />
                Exemplos de Código
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="curl" className="w-full">
                <TabsList className="w-full grid grid-cols-3 mb-4">
                  <TabsTrigger value="curl" className="text-xs">
                    cURL / Bash
                  </TabsTrigger>
                  <TabsTrigger value="javascript" className="text-xs">
                    JavaScript
                  </TabsTrigger>
                  <TabsTrigger value="python" className="text-xs">
                    Python
                  </TabsTrigger>
                </TabsList>
                {Object.entries(codeExamples).map(([lang, code]) => (
                  <TabsContent key={lang} value={lang} className="mt-0">
                    <div className="relative">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-2 top-2 h-8 w-8 bg-background/50 hover:bg-background"
                        onClick={() => handleCopyCode(code, lang)}
                      >
                        {copiedCode === lang ? (
                          <Check className="h-4 w-4 text-accent" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                      <pre className="p-4 rounded-lg bg-secondary overflow-x-auto text-xs">
                        <code className="text-foreground/90">{code}</code>
                      </pre>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Quick Tips */}
        <Card className="border-primary/20">
          <CardContent className="py-4">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                Dica
              </Badge>
              <span className="text-muted-foreground">
                Use <code className="text-primary px-1 py-0.5 rounded bg-secondary">jq</code> para
                processar JSON no terminal, ou ferramentas como <code className="text-primary px-1 py-0.5 rounded bg-secondary">Puppeteer</code> e{" "}
                <code className="text-primary px-1 py-0.5 rounded bg-secondary">Playwright</code> que
                fazem download automático do Chrome for Testing.
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
