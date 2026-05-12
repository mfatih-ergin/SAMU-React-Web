import { useState } from "react";
import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Layers,
  Code2,
  Zap,
  Navigation,
  Globe,
  Trophy,
  RotateCcw,
  CheckCircle2,
  XCircle,
  MinusCircle,
  AlertCircle,
} from "lucide-react";
import { quizTopics, QuizTopic, QuizQuestion } from "@/data/quizData";

type QuizPhase = "select" | "quiz" | "result";

interface Answer {
  questionId: number;
  selected: number | null;
}

const topicIcons: Record<number, React.ReactNode> = {
  1: <BookOpen className="h-5 w-5" />,
  2: <Layers className="h-5 w-5" />,
  3: <Code2 className="h-5 w-5" />,
  4: <Zap className="h-5 w-5" />,
  5: <Navigation className="h-5 w-5" />,
  6: <Globe className="h-5 w-5" />,
};

function TopicSelectScreen({ onSelect }: { onSelect: (topic: QuizTopic) => void }) {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
          <Trophy className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl font-black tracking-tight mb-3">React Quiz</h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Her konu için 10 soru — kodun çıktısını tahmin et, kavramları pekiştir. Başlamak istediğin konuyu seç.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quizTopics.map((topic) => (
          <button
            key={topic.id}
            data-testid={`button-topic-select-${topic.id}`}
            onClick={() => onSelect(topic)}
            className="group text-left p-5 rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-200 bg-card hover:bg-primary/5"
          >
            <div className="flex items-start gap-4">
              <div className={`${topic.color} text-white rounded-xl p-3 shrink-0 group-hover:scale-105 transition-transform`}>
                {topicIcons[topic.id]}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="outline" className="text-xs">{topic.id}</Badge>
                  <span className="text-xs text-muted-foreground">{topic.questions.length} soru</span>
                </div>
                <h3 className="font-bold text-foreground">{topic.title}</h3>
                <p className="text-sm text-muted-foreground mt-0.5">{topic.subtitle}</p>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground shrink-0 mt-1 group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function QuizScreen({
  topic,
  onFinish,
  onBack,
}: {
  topic: QuizTopic;
  onFinish: (answers: Answer[]) => void;
  onBack: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>(
    topic.questions.map((q) => ({ questionId: q.id, selected: null }))
  );

  const question: QuizQuestion = topic.questions[currentIndex];
  const currentAnswer = answers[currentIndex];
  const answered = answers.filter((a) => a.selected !== null).length;
  const progress = ((currentIndex + 1) / topic.questions.length) * 100;

  const selectOption = (optionIndex: number) => {
    setAnswers((prev) =>
      prev.map((a, i) =>
        i === currentIndex ? { ...a, selected: optionIndex } : a
      )
    );
  };

  const goTo = (index: number) => {
    if (index >= 0 && index < topic.questions.length) {
      setCurrentIndex(index);
    }
  };

  const canFinish = true;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Üst bilgi */}
      <div className="flex items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className={`${topic.color} text-white rounded-xl p-2`}>
            {topicIcons[topic.id]}
          </div>
          <div>
            <p className="text-sm font-semibold">{topic.title}</p>
            <p className="text-xs text-muted-foreground">
              {answered} / {topic.questions.length} yanıtlandı
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          data-testid="button-quiz-back"
          onClick={onBack}
        >
          Konu Seç
        </Button>
      </div>

      {/* İlerleme çubuğu */}
      <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
        <span>Soru {currentIndex + 1} / {topic.questions.length}</span>
        <span>%{Math.round(progress)}</span>
      </div>
      <Progress value={progress} className="mb-6 h-2" />

      {/* Soru kartı */}
      <Card className="border-border shadow-sm mb-6">
        <CardContent className="p-6 md:p-8">
          <div className="flex items-center gap-2 mb-5">
            <Badge
              variant={question.type === "code" ? "default" : "secondary"}
              className="text-xs"
            >
              {question.type === "code" ? "Kod Sorusu" : "Kavram Sorusu"}
            </Badge>
            <span className="text-xs text-muted-foreground ml-auto">
              #{currentIndex + 1}
            </span>
          </div>

          <p className="text-base md:text-lg font-semibold leading-relaxed mb-5">
            {question.question}
          </p>

          {question.code && (
            <pre className="bg-gray-950 text-green-300 font-mono text-sm rounded-xl p-5 overflow-x-auto leading-relaxed border border-gray-800 mb-6">
              <code>{question.code}</code>
            </pre>
          )}

          <div className="space-y-3">
            {question.options.map((option, i) => {
              const isSelected = currentAnswer.selected === i;
              return (
                <button
                  key={i}
                  data-testid={`button-option-${i}`}
                  onClick={() => selectOption(i)}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-150 ${
                    isSelected
                      ? "border-primary bg-primary/10 text-primary shadow-sm"
                      : "border-border hover:border-primary/40 hover:bg-muted/50 text-foreground"
                  }`}
                >
                  <span className={`inline-flex items-center justify-center w-6 h-6 rounded-lg text-xs font-bold mr-3 shrink-0 ${
                    isSelected ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                  }`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  {option}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Navigasyon */}
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          data-testid="button-quiz-prev"
          onClick={() => goTo(currentIndex - 1)}
          disabled={currentIndex === 0}
          className="gap-1"
        >
          <ChevronLeft className="h-4 w-4" />
          Önceki
        </Button>

        {/* Soru noktaları */}
        <div className="flex gap-1.5 flex-wrap flex-1 justify-center">
          {topic.questions.map((_, i) => {
            const ans = answers[i];
            const isCurrent = i === currentIndex;
            const isAnswered = ans.selected !== null;
            return (
              <button
                key={i}
                data-testid={`button-question-dot-${i}`}
                onClick={() => goTo(i)}
                className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                  isCurrent
                    ? "bg-primary text-white scale-110 shadow"
                    : isAnswered
                    ? "bg-primary/20 text-primary border border-primary/40"
                    : "bg-muted text-muted-foreground hover:bg-muted-foreground/20"
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>

        {currentIndex < topic.questions.length - 1 ? (
          <Button
            size="sm"
            data-testid="button-quiz-next"
            onClick={() => goTo(currentIndex + 1)}
            className="gap-1"
          >
            Sonraki
            <ChevronRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            size="sm"
            data-testid="button-quiz-finish"
            onClick={() => canFinish && onFinish(answers)}
            className="gap-1 bg-green-600 hover:bg-green-700 text-white"
          >
            <Trophy className="h-4 w-4" />
            Testi Bitir
          </Button>
        )}
      </div>

      {/* Boş bırakılan soru uyarısı */}
      {answered < topic.questions.length && (
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 rounded-lg px-3 py-2">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {topic.questions.length - answered} soru boş bırakıldı. İstersen geri dönüp yanıtlayabilirsin veya testi bitirebilirsin.
        </div>
      )}

      {/* Son sorudaysa bitir butonu her yerden erişilebilsin */}
      {currentIndex !== topic.questions.length - 1 && (
        <div className="mt-4 text-center">
          <Button
            variant="ghost"
            size="sm"
            data-testid="button-quiz-finish-early"
            onClick={() => onFinish(answers)}
            className="text-muted-foreground hover:text-foreground text-xs gap-1"
          >
            <Trophy className="h-3.5 w-3.5" />
            Testi Şimdi Bitir
          </Button>
        </div>
      )}
    </div>
  );
}

function ResultScreen({
  topic,
  answers,
  onRetry,
  onBack,
}: {
  topic: QuizTopic;
  answers: Answer[];
  onRetry: () => void;
  onBack: () => void;
}) {
  const [showDetail, setShowDetail] = useState(false);

  const correct = answers.filter(
    (a, i) => a.selected === topic.questions[i].answer
  ).length;
  const skipped = answers.filter((a) => a.selected === null).length;
  const wrong = answers.length - correct - skipped;
  const score = Math.round((correct / topic.questions.length) * 100);

  const grade =
    score >= 90
      ? { label: "Mükemmel", color: "text-green-500", bg: "bg-green-500/10 border-green-500/30" }
      : score >= 70
      ? { label: "İyi", color: "text-blue-500", bg: "bg-blue-500/10 border-blue-500/30" }
      : score >= 50
      ? { label: "Orta", color: "text-yellow-500", bg: "bg-yellow-500/10 border-yellow-500/30" }
      : { label: "Tekrar Çalış", color: "text-red-500", bg: "bg-red-500/10 border-red-500/30" };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Skor kartı */}
      <Card className={`border ${grade.bg} mb-8`}>
        <CardContent className="p-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 mb-4">
            <Trophy className={`h-10 w-10 ${grade.color}`} />
          </div>
          <h2 className="text-3xl font-black mb-1">{topic.title}</h2>
          <p className="text-muted-foreground mb-6">{topic.subtitle}</p>

          <div className={`text-6xl font-black mb-2 ${grade.color}`}>{score}%</div>
          <Badge className={`${grade.color} border text-sm font-semibold px-4 py-1 mb-6`} variant="outline">
            {grade.label}
          </Badge>

          <div className="grid grid-cols-3 gap-4 mt-2">
            <div className="text-center p-3 rounded-xl bg-green-500/10 border border-green-500/20">
              <CheckCircle2 className="h-5 w-5 text-green-500 mx-auto mb-1" />
              <div className="text-2xl font-black text-green-500">{correct}</div>
              <div className="text-xs text-muted-foreground">Doğru</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-red-500/10 border border-red-500/20">
              <XCircle className="h-5 w-5 text-red-500 mx-auto mb-1" />
              <div className="text-2xl font-black text-red-500">{wrong}</div>
              <div className="text-xs text-muted-foreground">Yanlış</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-muted border border-border">
              <MinusCircle className="h-5 w-5 text-muted-foreground mx-auto mb-1" />
              <div className="text-2xl font-black text-muted-foreground">{skipped}</div>
              <div className="text-xs text-muted-foreground">Boş</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Aksiyonlar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <Button
          data-testid="button-result-retry"
          onClick={onRetry}
          className="flex-1 gap-2"
        >
          <RotateCcw className="h-4 w-4" />
          Tekrar Dene
        </Button>
        <Button
          variant="outline"
          data-testid="button-result-back"
          onClick={onBack}
          className="flex-1 gap-2"
        >
          Konu Seç
        </Button>
        <Button
          variant="ghost"
          data-testid="button-result-detail"
          onClick={() => setShowDetail(!showDetail)}
          className="flex-1 gap-2"
        >
          {showDetail ? "Gizle" : "Cevapları Gör"}
        </Button>
      </div>

      {/* Detaylı cevaplar */}
      {showDetail && (
        <div className="space-y-4">
          <Separator />
          <h3 className="font-bold text-lg mt-4">Soru Detayları</h3>
          {topic.questions.map((q, i) => {
            const ans = answers[i];
            const isCorrect = ans.selected === q.answer;
            const isSkipped = ans.selected === null;

            return (
              <Card
                key={q.id}
                className={`border ${
                  isSkipped
                    ? "border-border"
                    : isCorrect
                    ? "border-green-500/40 bg-green-500/5"
                    : "border-red-500/40 bg-red-500/5"
                }`}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-3 mb-3">
                    {isSkipped ? (
                      <MinusCircle className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                    ) : isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-xs">
                          {i + 1}
                        </Badge>
                        <Badge
                          variant={q.type === "code" ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {q.type === "code" ? "Kod" : "Kavram"}
                        </Badge>
                      </div>
                      <p className="text-sm font-semibold">{q.question}</p>
                    </div>
                  </div>

                  {q.code && (
                    <pre className="bg-gray-950 text-green-300 font-mono text-xs rounded-lg p-3 overflow-x-auto border border-gray-800 mb-3">
                      <code>{q.code}</code>
                    </pre>
                  )}

                  <div className="space-y-1.5 mb-3">
                    {q.options.map((opt, oi) => {
                      const isRight = oi === q.answer;
                      const isPicked = oi === ans.selected;
                      return (
                        <div
                          key={oi}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                            isRight
                              ? "bg-green-500/20 text-green-700 dark:text-green-400 font-medium"
                              : isPicked && !isRight
                              ? "bg-red-500/20 text-red-700 dark:text-red-400"
                              : "text-muted-foreground"
                          }`}
                        >
                          <span className={`inline-flex items-center justify-center w-5 h-5 rounded text-xs font-bold shrink-0 ${
                            isRight ? "bg-green-500 text-white" : isPicked ? "bg-red-500 text-white" : "bg-muted"
                          }`}>
                            {String.fromCharCode(65 + oi)}
                          </span>
                          {opt}
                          {isRight && <CheckCircle2 className="h-3.5 w-3.5 ml-auto shrink-0" />}
                          {isPicked && !isRight && <XCircle className="h-3.5 w-3.5 ml-auto shrink-0" />}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-start gap-2 text-xs text-muted-foreground bg-muted/60 rounded-lg px-3 py-2">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                    <span>{q.explanation}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function QuizPage() {
  const [phase, setPhase] = useState<QuizPhase>("select");
  const [selectedTopic, setSelectedTopic] = useState<QuizTopic | null>(null);
  const [finalAnswers, setFinalAnswers] = useState<Answer[]>([]);

  const startQuiz = (topic: QuizTopic) => {
    setSelectedTopic(topic);
    setPhase("quiz");
  };

  const finishQuiz = (answers: Answer[]) => {
    setFinalAnswers(answers);
    setPhase("result");
  };

  const retry = () => {
    setPhase("quiz");
  };

  const backToSelect = () => {
    setSelectedTopic(null);
    setPhase("select");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-primary transition-colors">
            Ana Sayfa
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span
            className={phase === "select" ? "text-foreground font-medium" : "hover:text-primary cursor-pointer transition-colors"}
            onClick={phase !== "select" ? backToSelect : undefined}
          >
            Quiz
          </span>
          {selectedTopic && phase !== "select" && (
            <>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground font-medium">{selectedTopic.title}</span>
            </>
          )}
        </div>

        {phase === "select" && <TopicSelectScreen onSelect={startQuiz} />}

        {phase === "quiz" && selectedTopic && (
          <QuizScreen
            topic={selectedTopic}
            onFinish={finishQuiz}
            onBack={backToSelect}
          />
        )}

        {phase === "result" && selectedTopic && (
          <ResultScreen
            topic={selectedTopic}
            answers={finalAnswers}
            onRetry={retry}
            onBack={backToSelect}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}
