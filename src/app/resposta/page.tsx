'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Brain, Share2, Clock, Target, TrendingUp, Home } from 'lucide-react'
import Link from 'next/link'

interface TestResults {
  score: number
  correctAnswers: number
  totalQuestions: number
  timeElapsed: number
  percentage: number
}

export default function ResultsPage() {
  const [results, setResults] = useState<TestResults | null>(null)
  const [shareText, setShareText] = useState('')

  useEffect(() => {
    // Carregar resultados do localStorage
    const savedResults = localStorage.getItem('testResults')
    if (savedResults) {
      const parsedResults = JSON.parse(savedResults)
      setResults(parsedResults)
      
      // Preparar texto de compartilhamento
      const timeFormatted = formatTime(parsedResults.timeElapsed)
      const classification = getClassification(parsedResults.score)
      
      const shareMessage = `🧠 Acabei de fazer um teste de QI e meu resultado foi ${parsedResults.score} pontos (${classification})! em ${timeFormatted}
Acertei ${parsedResults.correctAnswers} de ${parsedResults.totalQuestions} questões (${parsedResults.percentage}%).

Que tal você também testar sua inteligência? Faça o teste aqui: ${window.location.origin}`
      
      setShareText(shareMessage)
    }
  }, [])

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000)
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const getClassification = (score: number) => {
    if (score >= 140) return 'Genial'
    if (score >= 130) return 'Muito Superior'
    if (score >= 120) return 'Superior'
    if (score >= 110) return 'Acima da Média'
    if (score >= 90) return 'Média'
    if (score >= 80) return 'Abaixo da Média'
    if (score >= 70) return 'Limítrofe'
    return 'Muito Baixo'
  }

  const getScoreColor = (score: number) => {
    if (score >= 130) return 'text-purple-600'
    if (score >= 120) return 'text-blue-600'
    if (score >= 110) return 'text-green-600'
    if (score >= 90) return 'text-yellow-600'
    return 'text-orange-600'
  }

  const shareOnWhatsApp = () => {
    const encodedText = encodeURIComponent(shareText)
    window.open(`https://wa.me/?text=${encodedText}`, '_blank')
  }

  const shareOnTwitter = () => {
    const encodedText = encodeURIComponent(shareText)
    window.open(`https://twitter.com/intent/tweet?text=${encodedText}`, '_blank')
  }

  const shareOnFacebook = () => {
    const encodedUrl = encodeURIComponent(window.location.origin)
    const encodedText = encodeURIComponent(shareText)
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`, '_blank')
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareText)
    alert('Texto copiado para a área de transferência!')
  }

  if (!results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col items-center justify-center p-4">
        <div className="text-center space-y-6">
          <div className="p-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-full">
            <Brain className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Nenhum resultado encontrado
          </h1>
          <p className="text-gray-600">
            Você precisa completar o teste primeiro para ver os resultados.
          </p>
          <Link href="/">
            <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700">
              <Home className="w-4 h-4 mr-2" />
              Voltar ao Início
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 pt-8">
          <div className="flex justify-center">
            <div className="p-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full">
              <Brain className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Seus Resultados
          </h1>
          <p className="text-gray-600 text-lg">
            Parabéns por completar o teste de QI!
          </p>
        </div>

        {/* Resultado Principal */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-2xl font-bold text-gray-800">Seu QI</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className={`text-6xl md:text-7xl font-bold ${getScoreColor(results.score)}`}>
                {results.score}
              </div>
              <div className="text-xl font-semibold text-gray-700">
                {getClassification(results.score)}
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-1000"
                  style={{ width: `${Math.min((results.score / 200) * 100, 100)}%` }}
                />
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="bg-white shadow-lg border-0">
              <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                <Target className="w-5 h-5 text-green-600 mr-2" />
                <CardTitle className="text-lg">Precisão</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">
                  {results.percentage}%
                </div>
                <p className="text-sm text-gray-600">
                  {results.correctAnswers} de {results.totalQuestions} questões corretas
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg border-0">
              <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                <Clock className="w-5 h-5 text-blue-600 mr-2" />
                <CardTitle className="text-lg">Tempo Total</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600">
                  {formatTime(results.timeElapsed)}
                </div>
                <p className="text-sm text-gray-600">
                  Tempo médio por questão: {formatTime(results.timeElapsed / results.totalQuestions)}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Análise Detalhada */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-indigo-600" />
              Análise do Resultado
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Interpretação do QI</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Genial (140+)</span>
                    <span className="text-purple-600">2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Muito Superior (130-139)</span>
                    <span className="text-blue-600">2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Superior (120-129)</span>
                    <span className="text-green-600">7%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Acima da Média (110-119)</span>
                    <span className="text-yellow-600">16%</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span>Média (90-109)</span>
                    <span className="text-orange-600">50%</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Seu Desempenho</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {results.score >= 130 && "Excelente! Você demonstrou capacidades cognitivas excepcionais, colocando-se entre os 2% melhores da população."}
                  {results.score >= 120 && results.score < 130 && "Muito bom! Seu desempenho foi superior à média, demonstrando habilidades cognitivas acima do normal."}
                  {results.score >= 110 && results.score < 120 && "Bom resultado! Você está acima da média populacional, mostrando boas habilidades de raciocínio."}
                  {results.score >= 90 && results.score < 110 && "Resultado dentro da média! Você demonstrou habilidades cognitivas típicas da população geral."}
                  {results.score < 90 && "Continue praticando! Existem muitas formas de desenvolver suas habilidades cognitivas através de exercícios mentais."}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Compartilhamento */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Share2 className="w-5 h-5 mr-2 text-indigo-600" />
              Compartilhar Resultado
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700 whitespace-pre-line">
                {shareText}
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Button onClick={shareOnWhatsApp} variant="outline" className="w-full">
                WhatsApp
              </Button>
              <Button onClick={shareOnTwitter} variant="outline" className="w-full">
                Twitter
              </Button>
              <Button onClick={shareOnFacebook} variant="outline" className="w-full">
                Facebook
              </Button>
              <Button onClick={copyToClipboard} variant="outline" className="w-full">
                Copiar
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Botão Voltar */}
        <div className="text-center pb-8">
          <Link href="/">
            <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-lg">
              <Home className="w-4 h-4 mr-2" />
              Fazer Novo Teste
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}