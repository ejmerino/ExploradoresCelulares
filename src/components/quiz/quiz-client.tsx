"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, Award, RotateCw, TimerIcon } from "lucide-react";
import { questions as questionBank } from "@/lib/questions";
import { cn } from "@/lib/utils";

type QuizState = "welcome" | "playing" | "finished";
type Question = typeof questionBank[0];

const getShuffledQuestions = (count: number) => {
  return [...questionBank].sort(() => 0.5 - Math.random()).slice(0, count);
};

const QUIZ_LENGTH = 5;
const TIME_PER_QUESTION = 15; // seconds

export function QuizClient() {
  const [quizState, setQuizState] = useState<QuizState>("welcome");
  const [userName, setUserName] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);

  // Audio refs
  const correctSound = useRef<HTMLAudioElement | null>(null);
  const incorrectSound = useRef<HTMLAudioElement | null>(null);
  const tickSound = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // We can only initialize Audio on the client
    correctSound.current = new Audio("/audio/correct.mp3");
    incorrectSound.current = new Audio("/audio/incorrect.mp3");
    tickSound.current = new Audio("/audio/tick.mp3");
    tickSound.current.loop = true;
    setQuestions(getShuffledQuestions(QUIZ_LENGTH));
  }, []);

  useEffect(() => {
    if (quizState !== "playing" || isAnswerChecked) {
      tickSound.current?.pause();
      return;
    };

    if (timeLeft <= 5 && timeLeft > 0) {
      tickSound.current?.play();
    } else {
      tickSound.current?.pause();
      if(tickSound.current) tickSound.current.currentTime = 0;
    }

    if (timeLeft === 0) {
      handleCheckAnswer();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => {
      clearInterval(timer);
    }
  }, [quizState, timeLeft, isAnswerChecked]);


  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim()) {
      setQuizState("playing");
      setTimeLeft(TIME_PER_QUESTION);
    }
  };

  const handleAnswerSelect = (answer: string) => {
    if (!isAnswerChecked) {
      setSelectedAnswer(answer);
    }
  };

  const handleCheckAnswer = () => {
    if (isAnswerChecked) return;
    tickSound.current?.pause();
    if(tickSound.current) tickSound.current.currentTime = 0;
    
    setIsAnswerChecked(true);
    if (selectedAnswer === questions[currentQuestionIndex].correctAnswer) {
      setScore((prev) => prev + 1);
      correctSound.current?.play();
    } else {
      incorrectSound.current?.play();
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerChecked(false);
      setTimeLeft(TIME_PER_QUESTION);
    } else {
      setQuizState("finished");
    }
  };

  const handlePlayAgain = () => {
    setScore(0);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswerChecked(false);
    setUserName("");
    setQuestions(getShuffledQuestions(QUIZ_LENGTH));
    setQuizState("welcome");
  };

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const isCorrect = isAnswerChecked && selectedAnswer === currentQuestion?.correctAnswer;

  const resultMessage = useMemo(() => {
    const percentage = (score / QUIZ_LENGTH) * 100;
    if (percentage === 100) return "¡Un resultado estelar! ¡Eres un genio de la biología!";
    if (percentage >= 60) return "¡Gran trabajo! ¡Conoces bien tus células!";
    if (percentage >= 20) return "¡Buen comienzo! ¡Sigue explorando para aprender más!";
    return "¡No te preocupes! Todo gran científico empieza por algún lado. ¡Inténtalo de nuevo!";
  }, [score]);
  
  const timerColor = timeLeft <= 5 ? 'text-destructive' : 'text-primary';

  if (quizState === "welcome") {
    return (
      <div className="flex h-full flex-col items-center justify-center p-4">
        <Card className="w-full max-w-md animate-in fade-in-50 zoom-in-95">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center font-headline">¡Bienvenido al Desafío Celular!</CardTitle>
            <CardDescription className="text-center pt-2">
              Ingresa tu nombre para comenzar tu exploración.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleStartQuiz}>
            <CardContent className="space-y-4">
              <Label htmlFor="name">Nombre del Explorador</Label>
              <Input
                id="name"
                placeholder="p. ej., Alex"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                required
                className="text-center text-lg"
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" size="lg" className="w-full" disabled={!userName.trim()}>
                Comenzar a Explorar
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    );
  }

  if (quizState === "playing" && currentQuestion) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-4">
        <Card key={currentQuestionIndex} className="w-full max-w-2xl animate-in fade-in-50 slide-in-from-bottom-10">
          <CardHeader>
             <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-sm font-medium text-primary mb-2">
                  Pregunta {currentQuestionIndex + 1} de {questions.length}
                </p>
                <Progress value={progress} className="w-full" />
              </div>
              <div className={cn("flex items-center gap-2 font-bold text-lg", timerColor)}>
                <TimerIcon className="h-6 w-6" />
                <span>{timeLeft}s</span>
              </div>
            </div>
            <CardTitle className="text-2xl font-headline">{currentQuestion.question}</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup onValueChange={handleAnswerSelect} value={selectedAnswer || ""}>
              {currentQuestion.options.map((option) => {
                const isSelected = selectedAnswer === option;
                const isTheCorrectAnswer = option === currentQuestion.correctAnswer;
                return (
                  <div key={option} className="my-2">
                    <Label
                      htmlFor={option}
                      className={cn(
                        "flex items-center space-x-3 rounded-lg border p-4 transition-all text-lg",
                        "cursor-pointer hover:bg-accent/50",
                        !isAnswerChecked && isSelected && "border-primary ring-2 ring-primary",
                        isAnswerChecked && isTheCorrectAnswer && "border-green-500 bg-green-500/10 text-green-700 dark:text-green-400 font-bold animate-in zoom-in-105",
                        isAnswerChecked && isSelected && !isTheCorrectAnswer && "border-red-500 bg-red-500/10 text-red-700 dark:text-red-400"
                      )}
                    >
                      <RadioGroupItem value={option} id={option} className="h-6 w-6" disabled={isAnswerChecked} />
                      <span className="font-medium flex-1">{option}</span>
                      {isAnswerChecked && isTheCorrectAnswer && <CheckCircle2 className="h-6 w-6 text-green-500" />}
                      {isAnswerChecked && isSelected && !isTheCorrectAnswer && <XCircle className="h-6 w-6 text-red-500" />}
                    </Label>
                  </div>
                );
              })}
            </RadioGroup>
          </CardContent>
          <CardFooter className="flex-col items-stretch space-y-4">
            {isAnswerChecked && (
               <div className={cn("rounded-lg p-3 text-base text-center font-bold", isCorrect ? "bg-green-500/10 text-green-700 dark:text-green-400" : "bg-red-500/10 text-red-700 dark:text-red-400")}>
                {isCorrect ? "¡Correcto!" : `La respuesta correcta es: ${currentQuestion.correctAnswer}`}
              </div>
            )}
            {!isAnswerChecked ? (
              <Button onClick={handleCheckAnswer} disabled={!selectedAnswer} className="w-full" size="lg">
                Verificar Respuesta
              </Button>
            ) : (
              <Button onClick={handleNextQuestion} className="w-full" size="lg">
                {currentQuestionIndex < questions.length - 1 ? "Siguiente Pregunta" : "Finalizar Cuestionario"}
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (quizState === "finished") {
    return (
      <div className="flex h-full flex-col items-center justify-center p-4">
        <Card className="w-full max-w-md text-center animate-in fade-in-50 zoom-in-95">
          <CardHeader>
            <Award className="mx-auto h-20 w-20 text-accent animate-in zoom-in-50 [animation-delay:200ms]" />
            <CardTitle className="text-3xl font-bold font-headline mt-4">¡Felicitaciones, {userName}!</CardTitle>
            <CardDescription className="text-lg">{resultMessage}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-6xl font-bold text-primary">
              {score} / {questions.length}
            </p>
            <p className="text-md text-muted-foreground mt-1">Respuestas Correctas</p>
          </CardContent>
          <CardFooter>
            <Button onClick={handlePlayAgain} className="w-full" size="lg">
              <RotateCw className="mr-2 h-4 w-4" />
              Jugar de Nuevo
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return null;
}
