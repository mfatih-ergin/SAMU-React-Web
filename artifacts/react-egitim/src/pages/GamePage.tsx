import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  ChevronRight,
  ChevronLeft,
  Gamepad2,
  Lightbulb,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  Star,
  BookOpen,
  Layers,
  Code2,
  Zap,
  Navigation,
  Globe,
  ArrowRight,
  Flame,
} from "lucide-react";
import { gameTopics, GameTopic, GameChallenge } from "@/data/gameData";

type GamePhase = "select" | "play" | "result";

interface ChallengeState {
  inputs: string[];
  checked: boolean;
  correct: boolean | null;
  hintUsed: boolean;
}

const topicIcons: Record<number, React.ReactNode> = {
  1: <BookOpen className="h-5 w-5" />,
  2: <Layers className="h-5 w-5" />,
  3: <Code2 className="h-5 w-5" />,
  4: <Zap className="h-5 w-5" />,
  5: <Navigation className="h-5 w-5" />,
  6: <Globe className="h-5 w-5" />,
};

function initStates(challenges: GameChallenge[]): ChallengeState[] {
  return challenges.map((c) => ({
    inputs: c.blanks.map(() => ""),
    checked: false,
    correct: null,
    hintUsed: false,
  }));
}

function normalizeAnswer(s: string): string {
  return s.trim().replace(/\s+/g, " ");
}

function checkAnswers(challenge: GameChallenge, inputs: string[]): boolean {
  return challenge.blanks.every((blank, i) => {
    const userVal = normalizeAnswer(inputs[i] ?? "");
    return blank.answers.some(
      (ans) => normalizeAnswer(ans).toLowerCase() === userVal.toLowerCase()
    );
  });
}

// ── Konu Seçim Ekranı ───────────────────────────────────────────────────────

function TopicSelectScreen({ onSelect }: { onSelect: (topic: GameTopic) => void }) {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
          <Gamepad2 className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl font-black tracking-tight mb-3">Kod Oyunu</h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Boşlukları doğru doldur, puan kazan. İpucu butonunu kullanabilirsin — ama puan düşer!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {gameTopics.map((topic) => (
          <button
            key={topic.id}
            data-testid={`button-game-topic-${topic.id}`}
            onClick={() => onSelect(topic)}
            className="group text-left p-5 rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-200 bg-card hover:bg-primary/5"
          >
            <div className="flex items-start gap-4">
              <div className={`${topic.color} text-white rounded-xl p-3 shrink-0 group-hover:scale-105 transition-transform`}>
                {topicIcons[topic.id]}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="outline" className="text-xs">{topic.id}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {topic.challenges.length} meydan okuma
                  </span>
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

// ── Kod Render (boşluklu) ───────────────────────────────────────────────────

interface CodeWithBlanksProps {
  challenge: GameChallenge;
  state: ChallengeState;
  onInputChange: (blankIndex: number, value: string) => void;
  onEnter: () => void;
}

function CodeWithBlanks({ challenge, state, onInputChange, onEnter }: CodeWithBlanksProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, [challenge.id]);

  const getBlankStyle = (blankIndex: number) => {
    if (!state.checked) return "border-primary/60 bg-primary/5 focus:border-primary";
    const userVal = normalizeAnswer(state.inputs[blankIndex] ?? "");
    const isCorrect = challenge.blanks[blankIndex].answers.some(
      (ans) => normalizeAnswer(ans).toLowerCase() === userVal.toLowerCase()
    );
    return isCorrect
      ? "border-green-500 bg-green-500/10 text-green-600 dark:text-green-400"
      : "border-red-500 bg-red-500/10 text-red-600 dark:text-red-400";
  };

  return (
    <pre className="bg-gray-950 text-green-300 font-mono text-sm rounded-xl p-5 overflow-x-auto leading-loose border border-gray-800 whitespace-pre-wrap">
      {challenge.codeParts.map((part, partIndex) => (
        <span key={partIndex}>
          <code>{part}</code>
          {partIndex < challenge.blanks.length && (
            <span className="inline-flex items-center mx-1">
              <input
                ref={(el) => { inputRefs.current[partIndex] = el; }}
                data-testid={`input-blank-${partIndex}`}
                type="text"
                value={state.inputs[partIndex]}
                onChange={(e) => onInputChange(partIndex, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") onEnter();
                  if (e.key === "Tab") {
                    e.preventDefault();
                    inputRefs.current[partIndex + 1]?.focus();
                  }
                }}
                disabled={state.checked && state.correct === true}
                placeholder={challenge.blanks[partIndex].placeholder}
                className={`
                  inline-block border-2 rounded-lg px-2 py-0.5 font-mono text-sm
                  bg-transparent outline-none transition-all duration-200
                  placeholder:text-gray-600 min-w-[80px] text-center
                  ${getBlankStyle(partIndex)}
                `}
                style={{
                  width: `${Math.max(
                    80,
                    (challenge.blanks[partIndex].placeholder.length + 4) * 9
                  )}px`,
                }}
              />
            </span>
          )}
        </span>
      ))}
    </pre>
  );
}

// ── Oyun Ekranı ─────────────────────────────────────────────────────────────

function PlayScreen({
  topic,
  onFinish,
  onBack,
}: {
  topic: GameTopic;
  onFinish: (score: number, total: number) => void;
  onBack: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [states, setStates] = useState<ChallengeState[]>(() =>
    initStates(topic.challenges)
  );
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [streak, setStreak] = useState(0);

  const challenge = topic.challenges[currentIndex];
  const state = states[currentIndex];
  const completed = states.filter((s) => s.checked).length;
  const progress = ((currentIndex + 1) / topic.challenges.length) * 100;

  const updateState = (patch: Partial<ChallengeState>) => {
    setStates((prev) =>
      prev.map((s, i) => (i === currentIndex ? { ...s, ...patch } : s))
    );
  };

  const handleInputChange = (blankIndex: number, value: string) => {
    if (state.checked && state.correct) return;
    const newInputs = [...state.inputs];
    newInputs[blankIndex] = value;
    updateState({ inputs: newInputs, checked: false, correct: null });
  };

  const handleCheck = () => {
    if (state.checked && state.correct) return;
    const correct = checkAnswers(challenge, state.inputs);
    updateState({ checked: true, correct });

    if (correct) {
      const earned = state.hintUsed
        ? Math.floor(challenge.points / 2)
        : challenge.points;
      setScore((s) => s + earned);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
    setShowHint(false);
  };

  const handleHint = () => {
    if (!state.hintUsed) {
      updateState({ hintUsed: true });
    }
    setShowHint(true);
  };

  const handleNext = () => {
    if (currentIndex < topic.challenges.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowHint(false);
    } else {
      const totalPossible = topic.challenges.reduce((acc, c) => acc + c.points, 0);
      onFinish(score + (state.checked && state.correct
        ? 0
        : 0), totalPossible);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowHint(false);
    }
  };

  const handleRetry = () => {
    updateState({
      inputs: challenge.blanks.map(() => ""),
      checked: false,
      correct: null,
    });
    setShowHint(false);
  };

  const handleFinishEarly = () => {
    const totalPossible = topic.challenges.reduce((acc, c) => acc + c.points, 0);
    onFinish(score, totalPossible);
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Üst bar */}
      <div className="flex items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className={`${topic.color} text-white rounded-xl p-2`}>
            {topicIcons[topic.id]}
          </div>
          <div>
            <p className="text-sm font-semibold">{topic.title}</p>
            <p className="text-xs text-muted-foreground">
              {completed} / {topic.challenges.length} tamamlandı
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {streak >= 2 && (
            <div className="flex items-center gap-1 text-orange-500 text-sm font-bold">
              <Flame className="h-4 w-4" />
              {streak} seri
            </div>
          )}
          <div className="flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-sm font-bold">
            <Star className="h-4 w-4 fill-primary" />
            {score} puan
          </div>
          <Button variant="outline" size="sm" onClick={onBack} data-testid="button-game-back">
            Konu Seç
          </Button>
        </div>
      </div>

      {/* İlerleme */}
      <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
        <span>Meydan Okuma {currentIndex + 1} / {topic.challenges.length}</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <Progress value={progress} className="mb-6 h-2" />

      {/* Ana kart */}
      <Card className="border-border shadow-sm mb-5">
        <CardContent className="p-6 md:p-8">
          {/* Başlık ve rozet */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="text-xs">
                  #{currentIndex + 1}
                </Badge>
                <Badge className={`${topic.color} text-white border-0 text-xs`}>
                  {challenge.points} puan
                </Badge>
                {state.hintUsed && (
                  <Badge variant="secondary" className="text-xs text-yellow-600">
                    İpucu kullanıldı (½ puan)
                  </Badge>
                )}
              </div>
              <h3 className="text-lg font-bold">{challenge.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {challenge.description}
              </p>
            </div>
          </div>

          {/* Kod */}
          <div className="mb-5">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              Boşlukları doldur
            </p>
            <CodeWithBlanks
              challenge={challenge}
              state={state}
              onInputChange={handleInputChange}
              onEnter={handleCheck}
            />
            <p className="text-xs text-muted-foreground mt-2">
              Enter ile kontrol et · Tab ile sonraki boşluğa geç
            </p>
          </div>

          {/* İpucu */}
          {showHint && (
            <div className="flex items-start gap-2 text-sm bg-yellow-500/10 border border-yellow-500/30 rounded-xl px-4 py-3 mb-4 text-yellow-700 dark:text-yellow-400">
              <Lightbulb className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{challenge.hint}</span>
            </div>
          )}

          {/* Sonuç */}
          {state.checked && (
            <div
              className={`flex items-start gap-2 text-sm rounded-xl px-4 py-3 mb-4 border ${
                state.correct
                  ? "bg-green-500/10 border-green-500/30 text-green-700 dark:text-green-400"
                  : "bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-400"
              }`}
            >
              {state.correct ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-4 w-4 shrink-0 mt-0.5" />
              )}
              <div>
                {state.correct ? (
                  <span className="font-semibold">
                    Doğru!{" "}
                    {state.hintUsed
                      ? `+${Math.floor(challenge.points / 2)} puan (ipucu: yarı puan)`
                      : `+${challenge.points} puan`}
                  </span>
                ) : (
                  <span>
                    <span className="font-semibold">Yanlış.</span>{" "}
                    Doğru cevap:{" "}
                    {challenge.blanks.map((b, i) => (
                      <span key={i}>
                        {i > 0 && " · "}
                        <code className="bg-red-500/20 px-1 rounded font-mono text-xs">
                          {b.answers[0]}
                        </code>
                      </span>
                    ))}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Aksiyon butonları */}
          <div className="flex flex-wrap gap-2">
            {!state.checked ? (
              <>
                <Button
                  data-testid="button-kontrol-et"
                  onClick={handleCheck}
                  className="gap-2"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Kontrol Et
                </Button>
                <Button
                  variant="outline"
                  data-testid="button-ipucu"
                  onClick={handleHint}
                  className="gap-2 text-yellow-600 border-yellow-500/40 hover:bg-yellow-500/10"
                >
                  <Lightbulb className="h-4 w-4" />
                  İpucu {state.hintUsed ? "(kullanıldı)" : ""}
                </Button>
              </>
            ) : state.correct ? (
              <Button
                data-testid="button-devam"
                onClick={handleNext}
                className="gap-2 bg-green-600 hover:bg-green-700 text-white"
              >
                {currentIndex < topic.challenges.length - 1 ? (
                  <>
                    Devam Et
                    <ArrowRight className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    <Trophy className="h-4 w-4" />
                    Sonuçları Gör
                  </>
                )}
              </Button>
            ) : (
              <>
                <Button
                  data-testid="button-tekrar-dene"
                  onClick={handleRetry}
                  variant="outline"
                  className="gap-2"
                >
                  <RotateCcw className="h-4 w-4" />
                  Tekrar Dene
                </Button>
                <Button
                  data-testid="button-devam-yanlis"
                  onClick={handleNext}
                  variant="ghost"
                  className="gap-2 text-muted-foreground"
                >
                  {currentIndex < topic.challenges.length - 1 ? "Atla" : "Bitir"}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Navigasyon */}
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          data-testid="button-game-prev"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="gap-1"
        >
          <ChevronLeft className="h-4 w-4" />
          Önceki
        </Button>

        {/* Nokta navigasyon */}
        <div className="flex gap-1.5 flex-wrap flex-1 justify-center">
          {topic.challenges.map((_, i) => {
            const s = states[i];
            const isCurrent = i === currentIndex;
            const isDone = s.checked;
            const isCorrect = s.correct;

            return (
              <button
                key={i}
                data-testid={`button-game-dot-${i}`}
                onClick={() => { setCurrentIndex(i); setShowHint(false); }}
                className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                  isCurrent
                    ? "bg-primary text-white scale-110 shadow"
                    : isDone && isCorrect
                    ? "bg-green-500 text-white"
                    : isDone && !isCorrect
                    ? "bg-red-400 text-white"
                    : "bg-muted text-muted-foreground hover:bg-muted-foreground/20"
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>

        {currentIndex < topic.challenges.length - 1 ? (
          <Button
            size="sm"
            data-testid="button-game-next"
            onClick={handleNext}
            className="gap-1"
          >
            Sonraki
            <ChevronRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            size="sm"
            data-testid="button-game-finish"
            onClick={handleFinishEarly}
            className="gap-1 bg-green-600 hover:bg-green-700 text-white"
          >
            <Trophy className="h-4 w-4" />
            Bitir
          </Button>
        )}
      </div>
    </div>
  );
}

// ── Sonuç Ekranı ─────────────────────────────────────────────────────────────

function ResultScreen({
  topic,
  score,
  total,
  onRetry,
  onBack,
}: {
  topic: GameTopic;
  score: number;
  total: number;
  onRetry: () => void;
  onBack: () => void;
}) {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  const grade =
    pct >= 80
      ? { label: "Efsane", color: "text-yellow-500", stars: 3 }
      : pct >= 50
      ? { label: "İyi İş", color: "text-blue-500", stars: 2 }
      : { label: "Daha Fazla Pratik", color: "text-red-500", stars: 1 };

  return (
    <div className="max-w-lg mx-auto text-center">
      <Card className="border-border shadow-lg mb-8">
        <CardContent className="p-10">
          <div className="flex justify-center gap-1 mb-6">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`h-10 w-10 transition-all ${
                  s <= grade.stars
                    ? "fill-yellow-400 text-yellow-400 scale-110"
                    : "text-muted stroke-muted-foreground"
                }`}
              />
            ))}
          </div>
          <h2 className="text-3xl font-black mb-1">{grade.label}</h2>
          <p className="text-muted-foreground mb-6">{topic.title} tamamlandı</p>

          <div className={`text-6xl font-black mb-2 ${grade.color}`}>{pct}%</div>
          <p className="text-muted-foreground text-sm mb-8">
            {score} / {total} puan kazanıldı
          </p>

          <div className="flex flex-col gap-3">
            <Button
              data-testid="button-result-game-retry"
              onClick={onRetry}
              className="w-full gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Tekrar Oyna
            </Button>
            <Button
              variant="outline"
              data-testid="button-result-game-back"
              onClick={onBack}
              className="w-full gap-2"
            >
              Konu Seç
            </Button>
            <Link
              href="/quiz"
              className="w-full inline-flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors py-2"
            >
              Quiz'e geç
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ── Ana Sayfa ─────────────────────────────────────────────────────────────────

export default function GamePage() {
  const [phase, setPhase] = useState<GamePhase>("select");
  const [selectedTopic, setSelectedTopic] = useState<GameTopic | null>(null);
  const [finalScore, setFinalScore] = useState(0);
  const [finalTotal, setFinalTotal] = useState(0);

  const startGame = (topic: GameTopic) => {
    setSelectedTopic(topic);
    setPhase("play");
  };

  const finishGame = (score: number, total: number) => {
    setFinalScore(score);
    setFinalTotal(total);
    setPhase("result");
  };

  const retry = () => setPhase("play");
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
            className={
              phase === "select"
                ? "text-foreground font-medium"
                : "hover:text-primary cursor-pointer transition-colors"
            }
            onClick={phase !== "select" ? backToSelect : undefined}
          >
            Oyun
          </span>
          {selectedTopic && phase !== "select" && (
            <>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground font-medium">
                {selectedTopic.title}
              </span>
            </>
          )}
        </div>

        {phase === "select" && <TopicSelectScreen onSelect={startGame} />}

        {phase === "play" && selectedTopic && (
          <PlayScreen
            key={selectedTopic.id}
            topic={selectedTopic}
            onFinish={finishGame}
            onBack={backToSelect}
          />
        )}

        {phase === "result" && selectedTopic && (
          <ResultScreen
            topic={selectedTopic}
            score={finalScore}
            total={finalTotal}
            onRetry={retry}
            onBack={backToSelect}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}
