'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Progress } from '@/components/ui/progress'
import { Clock, Brain, Share2 } from 'lucide-react'
import { useRouter } from 'next/navigation'

// Perguntas do teste de QI
const questions = [
  {
    question: "Qual número vem a seguir na sequência: 2, 4, 8, 16, ?",
    options: ["24", "32", "30", "28"],
    correct: 1
  },
  {
    question: "Se todos os gatos são animais e alguns animais são selvagens, então:",
    options: ["Todos os gatos são selvagens", "Alguns gatos podem ser selvagens", "Nenhum gato é selvagem", "Todos os animais são gatos"],
    correct: 1
  },
  {
    question: "Qual palavra não pertence ao grupo: Maçã, Banana, Cenoura, Laranja",
    options: ["Maçã", "Banana", "Cenoura", "Laranja"],
    correct: 2
  },
  {
    question: "Complete a analogia: Livro está para Ler assim como Comida está para:",
    options: ["Cozinhar", "Comer", "Comprar", "Guardar"],
    correct: 1
  },
  {
    question: "Qual é o próximo número: 1, 1, 2, 3, 5, 8, ?",
    options: ["11", "13", "15", "10"],
    correct: 1
  },
  {
    question: "Se A = 1, B = 2, C = 3, qual é o valor de CAB?",
    options: ["312", "321", "123", "132"],
    correct: 0
  },
  {
    question: "Quantos triângulos você pode ver em um hexágono regular dividido por suas diagonais?",
    options: ["6", "12", "18", "24"],
    correct: 2
  },
  {
    question: "Qual número está faltando: 3, 7, 15, 31, ?",
    options: ["47", "63", "55", "71"],
    correct: 1
  },
  {
    question: "Se 5 máquinas fazem 5 produtos em 5 minutos, quantas máquinas são necessárias para fazer 100 produtos em 100 minutos?",
    options: ["5", "20", "100", "25"],
    correct: 0
  },
  {
    question: "Complete: Água está para Gelo assim como Vapor está para:",
    options: ["Ar", "Nuvem", "Chuva", "Fogo"],
    correct: 1
  },
  {
    question: "Qual é o próximo na sequência: Z, Y, X, W, ?",
    options: ["V", "U", "T", "S"],
    correct: 0
  },
  {
    question: "Se você reorganizar as letras de LISTEN, você obtém:",
    options: ["SILENT", "ENLIST", "TINSEL", "Todas as anteriores"],
    correct: 3
  },
  {
    question: "Quantos cubos pequenos há em um cubo 3x3x3?",
    options: ["9", "18", "27", "36"],
    correct: 2
  },
  {
    question: "Qual número multiplicado por si mesmo dá 144?",
    options: ["11", "12", "13", "14"],
    correct: 1
  },
  {
    question: "Complete a sequência: 100, 50, 25, 12.5, ?",
    options: ["6.25", "6", "5.5", "7"],
    correct: 0
  },
  {
    question: "Se hoje é terça-feira, que dia será daqui a 100 dias?",
    options: ["Segunda", "Terça", "Quarta", "Quinta"],
    correct: 0
  },
  {
    question: "Qual é o menor número primo maior que 10?",
    options: ["11", "12", "13", "15"],
    correct: 0
  },
  {
    question: "Complete: 2, 6, 12, 20, 30, ?",
    options: ["40", "42", "45", "48"],
    correct: 1
  },
  {
    question: "Se um trem viaja 60 km em 40 minutos, qual é sua velocidade em km/h?",
    options: ["80", "90", "100", "120"],
    correct: 1
  },
  {
    question: "Quantas faces tem um dodecaedro?",
    options: ["10", "12", "14", "20"],
    correct: 1
  },
  {
    question: "Qual é o próximo número: 1, 4, 9, 16, 25, ?",
    options: ["30", "35", "36", "49"],
    correct: 2
  },
  {
    question: "Se A > B e B > C, então:",
    options: ["C > A", "A > C", "A = C", "Não é possível determinar"],
    correct: 1
  },
  {
    question: "Complete: 3, 8, 15, 24, 35, ?",
    options: ["48", "45", "50", "42"],
    correct: 0
  },
  {
    question: "Quantos minutos há em uma semana?",
    options: ["10080", "10800", "9600", "11200"],
    correct: 0
  },
  {
    question: "Se você dobrar uma folha de papel 7 vezes, quantas camadas terá?",
    options: ["64", "128", "256", "14"],
    correct: 1
  },
  {
    question: "Qual é a raiz quadrada de 169?",
    options: ["12", "13", "14", "15"],
    correct: 1
  },
  {
    question: "Complete a sequência: A1, C3, E5, G7, ?",
    options: ["I9", "H8", "I8", "J10"],
    correct: 0
  },
  {
    question: "Se 3x + 5 = 20, qual é o valor de x?",
    options: ["3", "4", "5", "6"],
    correct: 2
  },
  {
    question: "Quantos segundos há em um dia?",
    options: ["86400", "84600", "88400", "82400"],
    correct: 0
  },
  {
    question: "Complete: Sol, Lua, Estrela, ?",
    options: ["Planeta", "Cometa", "Galáxia", "Universo"],
    correct: 0
  }
]

export default function Home() {
  const [gameState, setGameState] = useState<'home' | 'playing' | 'payment'>('home')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [startTime, setStartTime] = useState<number>(0)
  const [elapsedTime, setElapsedTime] = useState<number>(0)
  const [showAdminDialog, setShowAdminDialog] = useState(false)
  const [adminPassword, setAdminPassword] = useState('')
  const router = useRouter()

  // Timer
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (gameState === 'playing') {
      interval = setInterval(() => {
        setElapsedTime(Date.now() - startTime)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [gameState, startTime])

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000)
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const startTest = () => {
    setGameState('playing')
    setCurrentQuestion(0)
    setAnswers([])
    setStartTime(Date.now())
    setElapsedTime(0)
  }

  const selectAnswer = (answerIndex: number) => {
    const newAnswers = [...answers, answerIndex]
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Salvar resultados no localStorage
      const correctAnswers = newAnswers.reduce((count, answer, index) => {
        return count + (answer === questions[index].correct ? 1 : 0)
      }, 0)
      
      const finalTime = Date.now() - startTime
      const score = Math.round((correctAnswers / questions.length) * 200) // Escala de 0-200 para QI
      
      localStorage.setItem('testResults', JSON.stringify({
        score,
        correctAnswers,
        totalQuestions: questions.length,
        timeElapsed: finalTime,
        percentage: Math.round((correctAnswers / questions.length) * 100)
      }))
      
      setGameState('payment')
    }
  }

  const handleAdminAccess = () => {
    if (adminPassword === '87654321ad') {
      router.push('/resposta')
    } else {
      alert('Senha incorreta')
    }
    setAdminPassword('')
    setShowAdminDialog(false)
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  if (gameState === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col items-center justify-center p-4 relative">
        {/* Botão Admin Invisível */}
        <button
          onClick={() => setShowAdminDialog(true)}
          className="absolute top-2 right-2 w-8 h-8 opacity-5 hover:opacity-20 transition-opacity"
          aria-label="Admin"
        />
        
        <div className="text-center space-y-8 max-w-md w-full">
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="p-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full">
                <Brain className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Teste de QI
            </h1>
            <p className="text-gray-600 text-lg">
              Descubra seu nível de inteligência com 30 perguntas cuidadosamente selecionadas
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-white rounded-lg shadow-sm border">
                <div className="text-2xl font-bold text-indigo-600">30</div>
                <div className="text-sm text-gray-500">Perguntas</div>
              </div>
              <div className="p-3 bg-white rounded-lg shadow-sm border">
                <div className="text-2xl font-bold text-purple-600">~15</div>
                <div className="text-sm text-gray-500">Minutos</div>
              </div>
              <div className="p-3 bg-white rounded-lg shadow-sm border">
                <div className="text-2xl font-bold text-pink-600">QI</div>
                <div className="text-sm text-gray-500">Resultado</div>
              </div>
            </div>
            
            <Button 
              onClick={startTest}
              className="w-full h-16 text-xl font-semibold bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 animate-pulse hover:animate-none"
            >
              🧠 Iniciar Teste
            </Button>
          </div>
        </div>

        {/* Dialog Admin */}
        <Dialog open={showAdminDialog} onOpenChange={setShowAdminDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Acesso Administrativo</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                type="password"
                placeholder="Digite a senha"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAdminAccess()}
              />
              <Button onClick={handleAdminAccess} className="w-full">
                Acessar
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    )
  }

  if (gameState === 'playing') {
    const question = questions[currentQuestion]
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col p-4">
        {/* Header com progresso e timer em caixa */}
        <div className="w-full max-w-2xl mx-auto mb-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg border">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3 text-lg font-medium text-gray-700">
                <Clock className="w-5 h-5 text-indigo-600" />
                <span className="text-indigo-600">{formatTime(elapsedTime)}</span>
              </div>
              <div className="text-lg font-medium text-gray-700">
                <span className="text-purple-600">{currentQuestion + 1}</span> de <span className="text-purple-600">{questions.length}</span>
              </div>
            </div>
            <Progress value={progress} className="h-3" />
          </div>
        </div>

        {/* Pergunta */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-2xl space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg border">
              <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-6 leading-relaxed">
                {question.question}
              </h2>
              
              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <Button
                    key={index}
                    onClick={() => selectAnswer(index)}
                    variant="outline"
                    className="w-full p-4 h-auto text-left justify-start hover:bg-indigo-50 hover:border-indigo-300 transition-all duration-200"
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-sm font-medium">
                        {String.fromCharCode(65 + index)}
                      </span>
                      {option}
                    </span>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (gameState === 'payment') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col items-center justify-center p-4">
        <div className="text-center space-y-8 max-w-md w-full">
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="p-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full">
                <Brain className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
              Teste Concluído!
            </h1>
            <p className="text-gray-600 text-lg">
              Parabéns por completar o teste de QI! Para ver seu resultado detalhado, clique no botão abaixo.
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-white rounded-lg shadow-sm border">
              <div className="text-sm text-gray-500 mb-2">Tempo total</div>
              <div className="text-2xl font-bold text-indigo-600">
                {formatTime(elapsedTime)}
              </div>
            </div>
            
            <Button 
              onClick={() => window.open('https://pay.kirvano.com/75f8f528-fcb7-4a89-9c6f-6fbb514a0503', '_blank')}
              className="w-full h-14 text-lg bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Ver Resultado
            </Button>
            
            <p className="text-xs text-gray-500">
              Você será redirecionado para uma página segura de pagamento
            </p>
          </div>
        </div>
      </div>
    )
  }

  return null
}