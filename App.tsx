import React, { useState, useMemo } from "react";
import { 
  spanishArmenianVerbs, 
  grammarCategories, 
  quickReferenceCheatSheet, 
  Verb, 
  VerbConjugation 
} from "./data";
import { 
  Search, 
  BookOpen, 
  BookMarked, 
  RotateCcw, 
  Check, 
  X, 
  ChevronRight, 
  Sparkles, 
  Library, 
  Award,
  ArrowRight,
  Filter,
  Layers,
  HelpCircle,
  Lightbulb,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const PRONOUNS = ["yo", "tú", "él / ella / usted", "nosotros", "vosotros", "ellos / ellas / ustedes"];
const TENSES = [
  { key: "presente", name: "Presente (Ներկա ժամանակ)" },
  { key: "perfecto", name: "Pretérito perfecto (Անցյալ Սահմանական)" },
  { key: "imperfecto", name: "Imperfecto (Անցյալ Անկատար)" },
  { key: "indefinido", name: "Indefinido (Անցյալ Կատարյալ)" },
  { key: "futuro", name: "Futuro (Ապառնի)" },
  { key: "condicional", name: "Condicional (Պայմանական)" },
  { key: "subjuntivoPres", name: "Subjuntivo presente (Ըղձական ներկա)" },
  { key: "subjuntivoImp", name: "Subjuntivo imperfecto (Ըղձական անցյալ)" }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<"dictionary" | "quiz" | "theory">("dictionary");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVerbId, setSelectedVerbId] = useState<number>(1);
  const [filterType, setFilterType] = useState<"all" | "irregular-present" | "irregular-indefinido" | "vowel-shift">("all");

  // Quiz State
  const [quizMode, setQuizMode] = useState<"type" | "cards">("type");
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 });
  const [quizStreak, setQuizStreak] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [isAnswered, setIsAnswered] = useState(false);
  const [answerIsCorrect, setAnswerIsCorrect] = useState(false);
  
  // States to keep track of current question
  const [currentQuizVerb, setCurrentQuizVerb] = useState<Verb>(spanishArmenianVerbs[6]); // default tener
  const [currentQuizTense, setCurrentQuizTense] = useState<{key: string, name: string}>(TENSES[0]); // Presente
  const [currentQuizPronounIdx, setCurrentQuizPronounIdx] = useState<number>(0); // yo
  
  // Flashcard State
  const [cardIndex, setCardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [cardStats, setCardStats] = useState<Record<number, "learned" | "study" | "none">>({});

  // Memoized lists
  const selectedVerb = useMemo(() => {
    return spanishArmenianVerbs.find(v => v.id === selectedVerbId) || spanishArmenianVerbs[0];
  }, [selectedVerbId]);

  const filteredVerbs = useMemo(() => {
    return spanishArmenianVerbs.filter(verb => {
      const matchQuery = 
        verb.spanish.toLowerCase().includes(searchQuery.toLowerCase()) || 
        verb.armenian.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (!matchQuery) return false;

      if (filterType === "all") return true;
      if (filterType === "irregular-present") {
        // has specific first person present form or stem shift (like yo=go, or soy, voy, etc)
        const irrFirst = ["soy", "estoy", "voy", "he", "doy", "sé", "tengo", "vengo", "pongo", "salgo", "hago", "digo", "traigo", "oigo", "caigo", "valgo", "quepo"];
        return irrFirst.some(f => verb.conjugation.presente[0].includes(f)) || verb.spanish === "ser" || verb.spanish === "ir";
      }
      if (filterType === "irregular-indefinido") {
        // strong preterite stems (fui, estuve, hube, quise, supe, tuve...)
        const strongStems = ["fui", "estuv", "tuv", "vin", "pus", "hic", "dij", "traj", "pud", "sup", "quis", "anduv", "conduj"];
        return strongStems.some(s => verb.conjugation.indefinido[0].startsWith(s) || verb.conjugation.indefinido[1].startsWith(s));
      }
      if (filterType === "vowel-shift") {
        // e->ie, o->ue, e->i shifts like querer->quiero, dormir->duermo, pedir->pido
        const presentText = verb.conjugation.presente.join(" ");
        const baseStem = verb.spanish.slice(0, -2);
        return presentText.includes("ie") || presentText.includes("ue") || (verb.spanish.includes("ir") && presentText.includes("i") && !baseStem.includes("i"));
      }

      return true;
    });
  }, [searchQuery, filterType]);

  // Generate a random conjugation question
  const generateNewQuestion = () => {
    // pick random verb
    const randVerb = spanishArmenianVerbs[Math.floor(Math.random() * spanishArmenianVerbs.length)];
    // pick random tense suitable for testing (we exclude haber-only, or tenses that are mostly blank)
    const activeTenses = TENSES.filter(t => t.key !== "imperativoP" && t.key !== "imperativoN");
    const randTense = activeTenses[Math.floor(Math.random() * activeTenses.length)];
    // pick random pronoun index
    const randPronounIdx = Math.floor(Math.random() * 6);

    setCurrentQuizVerb(randVerb);
    setCurrentQuizTense(randTense);
    setCurrentQuizPronounIdx(randPronounIdx);
    setUserAnswer("");
    setIsAnswered(false);
  };

  // Submit Answer for Quiz
  const handleAnswerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAnswered) return;

    const key = currentQuizTense.key as keyof VerbConjugation;
    const correctForms = currentQuizVerb.conjugation[key];
    
    // Normalize user answer (remove accents or keep them, clean spaces)
    const cleanUser = userAnswer.trim().toLowerCase()
      .replace(/[á]/g, "a")
      .replace(/[é]/g, "e")
      .replace(/[í]/g, "i")
      .replace(/[ó]/g, "o")
      .replace(/[ú]/g, "u")
      .replace(/[ñ]/g, "n");

    let correctForm = Array.isArray(correctForms) ? correctForms[currentQuizPronounIdx] : "";
    
    // Some verbs have dual forms or split values (like ha-hay), parse them
    const possibleCorrect = correctForm.split("/").map(s => s.trim().toLowerCase());
    
    // Keep raw evaluation first
    const isCorrectRaw = possibleCorrect.some(p => p === userAnswer.trim().toLowerCase());
    
    // Evaluate normalized representation too to tolerate missing accents
    const isCorrectNormalized = possibleCorrect.some(p => {
      const cleanCorrect = p
        .replace(/[á]/g, "a")
        .replace(/[é]/g, "e")
        .replace(/[í]/g, "i")
        .replace(/[ó]/g, "o")
        .replace(/[ú]/g, "u")
        .replace(/[ñ]/g, "n");
      return cleanCorrect === cleanUser;
    });

    const isCorrect = isCorrectRaw || isCorrectNormalized;

    setAnswerIsCorrect(isCorrect);
    setIsAnswered(true);
    setQuizScore(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1
    }));
    if (isCorrect) {
      setQuizStreak(prev => prev + 1);
    } else {
      setQuizStreak(0);
    }
  };

  // Skip Flashcard
  const handleCardStat = (id: number, status: "learned" | "study") => {
    setCardStats(prev => ({ ...prev, [id]: status }));
    setIsCardFlipped(false);
    if (cardIndex < spanishArmenianVerbs.length - 1) {
      setCardIndex(prev => prev + 1);
    } else {
      setCardIndex(0); // wrap around
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-900">
      {/* Top Navigation Aura Header */}
      <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur sticky top-0 z-50 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400">
              <Library className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-xs font-semibold tracking-wider text-amber-400 uppercase font-mono">Իսպաներենի Անկանոն Բայեր</span>
              <h1 className="text-xl md:text-2xl font-bold font-sans tracking-tight text-white flex items-center gap-2">
                Verbos Irregulares <span className="text-sm px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-mono">46 Principal</span>
              </h1>
            </div>
          </div>

          {/* Tab buttons */}
          <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 w-full sm:w-auto">
            <button
              onClick={() => setActiveTab("dictionary")}
              id="tab-dictionary"
              className={`flex-1 sm:flex-initial py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                activeTab === "dictionary"
                  ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/15 font-semibold"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50"
              }`}
            >
              <Search className="w-4 h-4" />
              <span>Բառարան & Խոնարհիչ</span>
            </button>
            <button
              onClick={() => {
                setActiveTab("quiz");
                generateNewQuestion();
              }}
              id="tab-quiz"
              className={`flex-1 sm:flex-initial py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                activeTab === "quiz"
                  ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/15 font-semibold"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50"
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Մարզիչ & Քարտեր</span>
            </button>
            <button
              onClick={() => setActiveTab("theory")}
              id="tab-theory"
              className={`flex-1 sm:flex-initial py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                activeTab === "theory"
                  ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/15 font-semibold"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Ուղեցույց (Տեսություն)</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Pane */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 overflow-x-hidden">
        
        {/* TAB 1: DICTIONARY & CONJUGATOR */}
        {activeTab === "dictionary" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Sidebar: Filters and Verbs Search List */}
            <div className="lg:col-span-4 bg-slate-950/40 border border-slate-800 rounded-2xl p-4 flex flex-col gap-4">
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="Փնտրել իսպաներեն կամ հայերեն..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-900/90 hover:bg-slate-900 text-slate-100 placeholder-slate-500 rounded-xl border border-slate-800 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 text-sm transition-all"
                />
              </div>

              {/* Filters list */}
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-mono text-slate-500 uppercase tracking-wider px-1">Խմբավորում ըստ տիպի</span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => setFilterType("all")}
                    className={`text-xs py-2 px-3 rounded-lg border text-left transition-all ${
                      filterType === "all"
                        ? "bg-amber-500/10 border-amber-500/40 text-amber-400 font-semibold"
                        : "border-slate-800/65 text-slate-400 bg-slate-900/30 hover:bg-slate-900/70"
                    }`}
                  >
                    Բոլոր 46 բայերը
                  </button>
                  <button
                    onClick={() => setFilterType("irregular-present")}
                    className={`text-xs py-2 px-3 rounded-lg border text-left transition-all ${
                      filterType === "irregular-present"
                        ? "bg-amber-500/10 border-amber-500/40 text-amber-400 font-semibold"
                        : "border-slate-800/65 text-slate-400 bg-slate-900/30 hover:bg-slate-900/70"
                    }`}
                  >
                    Ներկա անկանոն (Yo)
                  </button>
                  <button
                    onClick={() => setFilterType("irregular-indefinido")}
                    className={`text-xs py-2 px-3 rounded-lg border text-left transition-all ${
                      filterType === "irregular-indefinido"
                        ? "bg-amber-500/10 border-amber-500/40 text-amber-400 font-semibold"
                        : "border-slate-800/65 text-slate-400 bg-slate-900/30 hover:bg-slate-900/70"
                    }`}
                  >
                    Անցյալ Indefinido
                  </button>
                  <button
                    onClick={() => setFilterType("vowel-shift")}
                    className={`text-xs py-2 px-3 rounded-lg border text-left transition-all ${
                      filterType === "vowel-shift"
                        ? "bg-amber-500/10 border-amber-500/40 text-amber-400 font-semibold"
                        : "border-slate-800/65 text-slate-400 bg-slate-900/30 hover:bg-slate-900/70"
                    }`}
                  >
                    Հերթագայություններ
                  </button>
                </div>
              </div>

              {/* Action counter line */}
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1 border-t border-slate-800 pt-3">
                <span>Գտնված է: {filteredVerbs.length} բայ</span>
                {filterType !== "all" && (
                  <button 
                    onClick={() => setFilterType("all")}
                    className="text-amber-400 hover:underline flex items-center gap-1 text-[11px]"
                  >
                    Չեղարկել <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Scrollable list constraint */}
              <div className="max-h-[50vh] lg:max-h-[62vh] overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                {filteredVerbs.length > 0 ? (
                  filteredVerbs.map((verb) => (
                    <button
                      key={verb.id}
                      onClick={() => setSelectedVerbId(verb.id)}
                      className={`w-full p-3 rounded-xl text-left border transition-all flex items-center justify-between group ${
                        selectedVerbId === verb.id
                          ? "bg-gradient-to-r from-amber-500/20 to-slate-800/90 border-amber-500/50 text-white shadow-md shadow-amber-500/5"
                          : "bg-slate-900/40 border-slate-800/70 hover:bg-slate-800/50 hover:border-slate-700 text-slate-300"
                      }`}
                    >
                      <div className="min-w-0 pr-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] text-slate-500 group-hover:text-amber-400 font-bold">
                            {String(verb.id).padStart(2, "0")}
                          </span>
                          <span className="font-sans font-bold text-base tracking-wide text-white capitalize">
                            {verb.spanish}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5 truncate italic font-sans pl-6">
                          {verb.armenian}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {/* Tags for Quick View Indicators */}
                        {verb.conjugation.gerundio && (
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-950 text-slate-400 font-mono">
                            irr
                          </span>
                        )}
                        <ChevronRight className={`w-4 h-4 transition-transform ${
                          selectedVerbId === verb.id ? "translate-x-1 text-amber-400" : "text-slate-600 group-hover:text-slate-400"
                        }`} />
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="py-8 px-4 text-center text-slate-500">
                    <AlertCircle className="w-8 h-8 mx-auto mb-2 text-slate-600" />
                    <p className="text-sm">Համապատասխան բայ չի գտնվել</p>
                    <button 
                      onClick={() => { setSearchQuery(""); setFilterType("all"); }} 
                      className="text-xs text-amber-400 mt-2 hover:underline"
                    >
                      Մաքրել որոնումը
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Pane: Complete Verb Conjugation Sheet */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Animated Header Cards of the Selected Verb */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedVerb.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.18 }}
                  className="bg-slate-950 border border-slate-800 rounded-3xl p-6 relative overflow-hidden"
                >
                  {/* Aura absolute behind */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                    <div className="flex items-start gap-4">
                      <span className="h-12 w-12 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold font-mono text-xl">
                        {selectedVerb.id}
                      </span>
                      <div>
                        <div className="flex items-center gap-3">
                          <h2 className="text-3xl font-extrabold text-white tracking-wide uppercase">
                            {selectedVerb.spanish}
                          </h2>
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-slate-800 text-slate-300 font-medium">
                            Անկանոն բայ
                          </span>
                        </div>
                        <p className="text-lg text-amber-300 mt-1 font-medium font-sans">
                          {selectedVerb.armenian}
                        </p>
                      </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-3 flex flex-col items-start gap-1 font-sans">
                      <span className="text-[11px] uppercase tracking-wider text-slate-500 font-mono">Gerundio (Դերբայ)</span>
                      <span className="font-mono font-bold text-base text-amber-200">
                        {selectedVerb.conjugation.gerundio}
                      </span>
                    </div>
                  </div>

                  {/* Conjugation Grid (All requested tenses shown beautifully) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    
                    {/* Tense 1: Presente */}
                    <div className="bg-slate-900/55 border border-slate-800/70 rounded-2xl p-4.5">
                      <h3 className="text-sm font-semibold tracking-wide text-amber-400 font-sans border-b border-slate-800 pb-1.5 mb-3 flex items-center justify-between">
                        <span>Presente (Ներկա ժամանակ)</span>
                        <span className="text-[10px] font-mono font-normal bg-slate-800/50 text-slate-400 px-1 py-0.5 rounded">yo / tú / él...</span>
                      </h3>
                      <ul className="space-y-1.5 font-mono text-sm">
                        {selectedVerb.conjugation.presente.map((form, idx) => (
                          <li key={idx} className="flex justify-between py-0.5 border-b border-slate-900/40">
                            <span className="text-slate-500 text-xs font-sans">{PRONOUNS[idx]}</span>
                            <span className="text-white font-bold tracking-wide">{form}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tense 2: Pretérito perfecto */}
                    <div className="bg-slate-900/55 border border-slate-800/70 rounded-2xl p-4.5">
                      <h3 className="text-sm font-semibold tracking-wide text-amber-400 font-sans border-b border-slate-800 pb-1.5 mb-3 flex items-center justify-between">
                        <span>Pretérito perfecto (Անցյալ)</span>
                        <span className="text-[10px] font-mono font-normal bg-slate-800/50 text-slate-400 px-1 py-0.5 rounded">he / has / ha + p-pio</span>
                      </h3>
                      <ul className="space-y-1.5 font-mono text-sm">
                        {selectedVerb.conjugation.perfecto.map((form, idx) => (
                          <li key={idx} className="flex justify-between py-0.5 border-b border-slate-900/40">
                            <span className="text-slate-500 text-xs font-sans">{PRONOUNS[idx]}</span>
                            <span className="text-white font-bold tracking-wide">{form}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tense 3: Imperfecto */}
                    <div className="bg-slate-900/55 border border-slate-800/70 rounded-2xl p-4.5">
                      <h3 className="text-sm font-semibold tracking-wide text-amber-400 font-sans border-b border-slate-800 pb-1.5 mb-3 flex items-center justify-between">
                        <span>Imperfecto (Անցյալ Անկատար)</span>
                        <span className="text-[10px] font-mono font-normal bg-slate-800/50 text-slate-400 px-1 py-0.5 rounded">նախկինում սովորաբար</span>
                      </h3>
                      <ul className="space-y-1.5 font-mono text-sm">
                        {selectedVerb.conjugation.imperfecto.map((form, idx) => (
                          <li key={idx} className="flex justify-between py-0.5 border-b border-slate-900/40">
                            <span className="text-slate-500 text-xs font-sans">{PRONOUNS[idx]}</span>
                            <span className="text-white font-bold tracking-wide">{form}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tense 4: Indefinido */}
                    <div className="bg-slate-900/55 border border-slate-800/70 rounded-2xl p-4.5">
                      <h3 className="text-sm font-semibold tracking-wide text-amber-400 font-sans border-b border-slate-800 pb-1.5 mb-3 flex items-center justify-between">
                        <span>Indefinido (Անցյալ Կատարյալ)</span>
                        <span className="text-[10px] font-mono font-normal bg-slate-800/50 text-slate-400 px-1 py-0.5 rounded">կոնկրետ անցած ավարտուն</span>
                      </h3>
                      <ul className="space-y-1.5 font-mono text-sm">
                        {selectedVerb.conjugation.indefinido.map((form, idx) => (
                          <li key={idx} className="flex justify-between py-0.5 border-b border-slate-900/40">
                            <span className="text-slate-500 text-xs font-sans">{PRONOUNS[idx]}</span>
                            <span className="text-white font-bold tracking-wide">{form}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tense 5: Futuro */}
                    <div className="bg-slate-900/55 border border-slate-800/70 rounded-2xl p-4.5">
                      <h3 className="text-sm font-semibold tracking-wide text-amber-400 font-sans border-b border-slate-800 pb-1.5 mb-3 flex items-center justify-between">
                        <span>Futuro (Ապառնի ժամանակ)</span>
                        <span className="text-[10px] font-mono font-normal bg-slate-800/50 text-slate-400 px-1 py-0.5 rounded">կանի / կլինի</span>
                      </h3>
                      <ul className="space-y-1.5 font-mono text-sm">
                        {selectedVerb.conjugation.futuro.map((form, idx) => (
                          <li key={idx} className="flex justify-between py-0.5 border-b border-slate-900/40">
                            <span className="text-slate-500 text-xs font-sans">{PRONOUNS[idx]}</span>
                            <span className="text-white font-bold tracking-wide">{form}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tense 6: Condicional */}
                    <div className="bg-slate-900/55 border border-slate-800/70 rounded-2xl p-4.5">
                      <h3 className="text-sm font-semibold tracking-wide text-amber-400 font-sans border-b border-slate-800 pb-1.5 mb-3 flex items-center justify-between">
                        <span>Condicional (Պայմանական)</span>
                        <span className="text-[10px] font-mono font-normal bg-slate-800/50 text-slate-400 px-1 py-0.5 rounded">կաներ եթե լիներ</span>
                      </h3>
                      <ul className="space-y-1.5 font-mono text-sm">
                        {selectedVerb.conjugation.condicional.map((form, idx) => (
                          <li key={idx} className="flex justify-between py-0.5 border-b border-slate-900/40">
                            <span className="text-slate-500 text-xs font-sans">{PRONOUNS[idx]}</span>
                            <span className="text-white font-bold tracking-wide">{form}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tense 7: Subjuntivo Presente */}
                    <div className="bg-slate-900/55 border border-slate-805/70 rounded-2xl p-4.5">
                      <h3 className="text-sm font-semibold tracking-wide text-amber-400 font-sans border-b border-slate-800 pb-1.5 mb-3 flex items-center justify-between">
                        <span>Subjuntivo presente (Ըղձական ներկա)</span>
                        <span className="text-[10px] font-mono font-normal bg-slate-800/50 text-slate-400 px-1 py-0.5 rounded">que + subjuntivo</span>
                      </h3>
                      <ul className="space-y-1.5 font-mono text-sm">
                        {selectedVerb.conjugation.subjuntivoPres.map((form, idx) => (
                          <li key={idx} className="flex justify-between py-0.5 border-b border-slate-900/40">
                            <span className="text-slate-500 text-xs font-sans">{PRONOUNS[idx]}</span>
                            <span className="text-white font-bold tracking-wide">{form}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tense 8: Subjuntivo Imperfecto */}
                    <div className="bg-slate-900/55 border border-slate-805/70 rounded-2xl p-4.5">
                      <h3 className="text-sm font-semibold tracking-wide text-amber-400 font-sans border-b border-slate-800 pb-1.5 mb-3 flex items-center justify-between">
                        <span>Subjuntivo imperfecto (Ըղձական անցյալ)</span>
                        <span className="text-[10px] font-mono font-normal bg-slate-800/50 text-slate-400 px-1 py-0.5 rounded">եթե ես լինեի / անեի</span>
                      </h3>
                      <ul className="space-y-1.5 font-mono text-sm">
                        {selectedVerb.conjugation.subjuntivoImp.map((form, idx) => (
                          <li key={idx} className="flex justify-between py-0.5 border-b border-slate-900/40">
                            <span className="text-slate-500 text-xs font-sans">{PRONOUNS[idx]}</span>
                            <span className="text-white font-bold tracking-wide">{form}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Section 9: Imperativos (Positive & Negative) */}
                    <div className="bg-slate-900/55 border border-slate-800/70 rounded-2xl p-4.5 md:col-span-2">
                      <h3 className="text-sm font-semibold tracking-wide text-amber-400 font-sans border-b border-slate-800 pb-1.5 mb-3 flex items-center justify-between">
                        <span>Imperativo (Հրամայական եղանակ)</span>
                        <span className="text-[10px] font-mono font-normal bg-slate-800/50 text-slate-400 px-1 py-0.5 rounded">tú / usted / nosotros / vosotros / ustedes</span>
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/40">
                          <span className="text-xs font-mono font-semibold text-emerald-400 flex items-center gap-1.5 mb-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Imperativo Afirmativo (+)
                          </span>
                          <ul className="space-y-1 font-mono text-sm">
                            {["tú", "usted", "nosotros", "vosotros", "ustedes"].map((pronoun, idx) => (
                              <li key={idx} className="flex justify-between py-0.5 border-b border-slate-900/45">
                                <span className="text-slate-500 text-xs font-sans">{pronoun}</span>
                                <span className="text-white font-bold">{selectedVerb.conjugation.imperativoP[idx] || "-"}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/40">
                          <span className="text-xs font-mono font-semibold text-rose-400 flex items-center gap-1.5 mb-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" /> Imperativo Negativo (-)
                          </span>
                          <ul className="space-y-1 font-mono text-sm">
                            {["tú", "usted", "nosotros", "vosotros", "ustedes"].map((pronoun, idx) => (
                              <li key={idx} className="flex justify-between py-0.5 border-b border-slate-900/45">
                                <span className="text-slate-500 text-xs font-sans">{pronoun}</span>
                                <span className="text-white font-bold">{selectedVerb.conjugation.imperativoN[idx] || "-"}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                  </div>
                </motion.div>
              </AnimatePresence>

            </div>

          </div>
        )}

        {/* TAB 2: INTERACTIVE TRAINER & FLASHCARDS */}
        {activeTab === "quiz" && (
          <div className="space-y-6">
            
            {/* Mode Picker Sub-header bar */}
            <div className="flex items-center justify-between bg-slate-950/60 p-3.5 border border-slate-800 rounded-2xl">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping" />
                <span className="text-sm font-medium font-sans text-slate-300">Ընտրեք մարզման եղանակը՝</span>
              </div>
              <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
                <button
                  onClick={() => setQuizMode("type")}
                  className={`py-1.5 px-4 rounded-lg text-xs font-medium transition-all ${
                    quizMode === "type"
                      ? "bg-amber-500 text-slate-950 font-bold"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Խոնարհման Թեստ
                </button>
                <button
                  onClick={() => {
                    setQuizMode("cards");
                    setIsCardFlipped(false);
                  }}
                  className={`py-1.5 px-4 rounded-lg text-xs font-medium transition-all ${
                    quizMode === "cards"
                      ? "bg-amber-500 text-slate-950 font-bold"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Բառային Քարտեր (46)
                </button>
              </div>
            </div>

            {/* QUIZ MODE A: INTERACTIVE CONJUGATION TYPING */}
            {quizMode === "type" && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Score panel */}
                <div className="md:col-span-4 bg-slate-950/40 border border-slate-800 rounded-3xl p-5 flex flex-col justify-between gap-6">
                  <div>
                    <h3 className="text-sm font-semibold tracking-wide text-slate-400 uppercase font-mono">Ձեր արդյունքը</h3>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-5xl font-black text-white">{quizScore.correct}</span>
                      <span className="text-slate-500 text-xl font-mono">/ {quizScore.total}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">
                      Ճիշտ պատասխանների տոկոս՝ {quizScore.total > 0 ? fontPercent(quizScore.correct, quizScore.total) : "0"}%
                    </p>
                  </div>

                  <div className="bg-slate-900/75 p-4 rounded-2xl border border-slate-800 text-slate-300">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500">Սուպեր-շարք (Streak)</span>
                    <div className="flex items-center gap-2 mt-1">
                      <Award className="w-5 h-5 text-amber-400" />
                      <span className="text-2xl font-bold font-mono text-amber-300">{quizStreak}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setQuizScore({ correct: 0, total: 0 });
                      setQuizStreak(0);
                      generateNewQuestion();
                    }}
                    className="w-full py-2.5 px-4 border border-slate-800 hover:border-slate-700 bg-slate-900/30 hover:bg-slate-950 text-slate-400 hover:text-white rounded-xl text-xs font-medium flex items-center justify-center gap-2 transition-all"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Զրոյացնել հաշիվը</span>
                  </button>
                </div>

                {/* Primary Quiz interactive box */}
                <div className="md:col-span-8 bg-slate-950 border border-slate-850 rounded-3xl p-6 md:p-8 relative overflow-hidden flex flex-col justify-between min-h-[420px]">
                  
                  {/* Internal grid backdrop decoration */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(245,158,11,0.03),transparent)] pointer-events-none" />

                  {/* Question Prompt */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                      <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-amber-400" /> Անկանոն բայի խոնարհում
                      </span>
                      <span className="text-xs font-mono text-slate-500">հարց {quizScore.total + 1}</span>
                    </div>

                    <div className="py-2.5">
                      <p className="text-sm font-sans tracking-wide text-slate-400">Կատարեք համապատասխան փոփոխությունը`</p>
                      <div className="flex flex-col md:flex-row md:items-baseline gap-2.5 mt-2">
                        <span className="text-3xl font-extrabold text-white capitalize font-sans tracking-wide">
                          {currentQuizVerb.spanish}
                        </span>
                        <span className="text-amber-300 font-medium text-lg font-sans">
                          ({currentQuizVerb.armenian})
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3.5 bg-slate-900/80 p-4.5 rounded-2xl border border-slate-800">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500">Ժամանակաձև</span>
                        <p className="text-sm font-semibold text-white mt-0.5">{currentQuizTense.name}</p>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500">Դերանուն (Pronoun)</span>
                        <p className="text-sm font-bold text-amber-300 mt-0.5 font-mono capitalize">
                          {PRONOUNS[currentQuizPronounIdx]}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Typing input section form */}
                  <div className="mt-8">
                    <form onSubmit={handleAnswerSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-sans text-slate-400 mb-1.5 pl-1">Գրեք իսպաներեն ճիշտ խոնարհված ձևը`</label>
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="Մուտքագրեք ձևը..."
                            value={userAnswer}
                            onChange={(e) => {
                              if (!isAnswered) setUserAnswer(e.target.value);
                            }}
                            disabled={isAnswered}
                            className={`w-full py-3.5 px-4 font-mono text-lg bg-slate-900 border text-white rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500/20 text-center uppercase tracking-widest transition-all ${
                              isAnswered 
                                ? answerIsCorrect 
                                  ? "border-emerald-500/80 bg-emerald-950/20 text-emerald-300"
                                  : "border-rose-500/80 bg-rose-950/20 text-rose-300"
                                : "border-slate-800 hover:border-slate-700 focus:border-amber-500"
                            }`}
                            autoFocus
                            autoComplete="off"
                            autoCapitalize="off"
                          />
                        </div>
                      </div>

                      {/* Incorrect / Correct alerts and answer disclosure */}
                      {isAnswered && (
                        <div className={`p-4 rounded-2xl border flex items-start gap-3.5 ${
                          answerIsCorrect 
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                            : "bg-rose-500/10 border-rose-500/30 text-rose-300"
                        }`}>
                          {answerIsCorrect ? (
                            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
                          ) : (
                            <AlertCircle className="w-5 h-5 shrink-0 text-rose-400" />
                          )}
                          <div className="text-sm">
                            <p className="font-bold leading-normal">
                              {answerIsCorrect ? "Հրաշալի է! Ճիշտ է:" : "Սխալ պատասխան!"}
                            </p>
                            <p className="mt-1 font-sans text-xs text-slate-300 leading-relaxed">
                              Ճիշտ խոնարհումն է՝ <strong className="font-mono text-sm tracking-widest text-amber-300 uppercase px-1">{
                                (currentQuizVerb.conjugation[currentQuizTense.key as keyof VerbConjugation] as string[])[currentQuizPronounIdx]
                              }</strong>
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="flex gap-3 pt-2">
                        {!isAnswered ? (
                          <button
                            type="submit"
                            className="flex-1 py-3 px-5 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 font-bold rounded-xl text-sm transition-all shadow-md shadow-amber-500/10"
                          >
                            Ստուգել պատասխանը
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={generateNewQuestion}
                            className="flex-1 py-3 px-5 bg-slate-800 hover:bg-slate-700 active:bg-slate-900 text-white font-bold rounded-xl text-sm transition-all flex items-center justify-center gap-2"
                          >
                            <span>Հաջորդ հարցը</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </form>
                  </div>

                  {/* Accents quick-typing buttons */}
                  <div className="flex items-center gap-1.5 mt-4 justify-center">
                    <span className="text-xs text-slate-500 mr-2">Օգտակար նիշեր՝</span>
                    {["á", "é", "í", "ó", "ú", "ñ"].map(char => (
                      <button
                        key={char}
                        type="button"
                        onClick={() => {
                          if (!isAnswered) setUserAnswer(prev => prev + char);
                        }}
                        className="py-1 px-3 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-md border border-slate-850 font-mono text-xs transition"
                      >
                        {char}
                      </button>
                    ))}
                  </div>

                </div>

              </div>
            )}

            {/* QUIZ MODE B: INTERACTIVE MEMORY FLASHCARDS */}
            {quizMode === "cards" && (
              <div className="max-w-2xl mx-auto flex flex-col items-center gap-6">
                
                <div className="text-center">
                  <p className="text-sm text-slate-400">Կրկնեք բայերի թարգմանությունները և խոնարհումը քարտերի միջոցով</p>
                  <span className="text-xs font-mono font-bold bg-slate-800 text-amber-300 px-3 py-1 rounded-full mt-2 inline-block">
                    Քարտ {cardIndex + 1} / {spanishArmenianVerbs.length}
                  </span>
                </div>

                {/* Flip Card Container */}
                <div 
                  className="w-full max-w-md h-80 relative cursor-pointer group"
                  onClick={() => setIsCardFlipped(!isCardFlipped)}
                >
                  <div className={`w-full h-full rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between shadow-2xl relative select-none ${
                    isCardFlipped 
                      ? "bg-slate-900 border-amber-500/60" 
                      : "bg-slate-950 border-slate-800 hover:border-slate-700"
                  }`}>
                    
                    {/* Corner prompt */}
                    <span className="absolute top-4 right-4 text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                      {isCardFlipped ? "Պատասխան (Իսպաներեն)" : "Հարց (Հայերեն)"}
                    </span>

                    {/* Left/Right active accent indicators */}
                    <div className="absolute top-4 left-4 flex gap-1 items-center text-xs">
                      <span className="h-2 w-2 rounded-full bg-amber-400" />
                      <span className="text-slate-400 font-mono font-bold">բայ #{spanishArmenianVerbs[cardIndex].id}</span>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                      {!isCardFlipped ? (
                        /* Front content: Armenian verb meaning */
                        <div className="space-y-3">
                          <span className="text-xs uppercase font-mono tracking-wider text-slate-500">Ի՞նչպես կլինի իսպաներեն</span>
                          <h4 className="text-3xl font-extrabold text-amber-300 leading-tight">
                            {spanishArmenianVerbs[cardIndex].armenian}
                          </h4>
                          <span className="inline-block py-1 px-2.5 rounded bg-slate-900 text-[11px] font-mono text-slate-400 border border-slate-800/80 mt-2">
                             սեղմեք քարտը՝ տեսնելու համար
                          </span>
                        </div>
                      ) : (
                        /* Back content: Spanish verb + quick conjugation highlights */
                        <div className="space-y-3">
                          <span className="text-xs uppercase font-mono tracking-wider text-emerald-400">Ճիշտ բայը`</span>
                          <h4 className="text-4xl font-black text-white tracking-widest uppercase">
                            {spanishArmenianVerbs[cardIndex].spanish}
                          </h4>
                          <p className="text-sm font-sans text-amber-200 mt-1 italic pl-1">
                            ({spanishArmenianVerbs[cardIndex].armenian})
                          </p>

                          {/* Quick conjugated snippets */}
                          <div className="mt-4 pt-4 border-t border-slate-800 w-full flex justify-around text-center gap-1">
                            <div>
                              <span className="text-[10px] font-mono text-slate-500 block">Presente (yo)</span>
                              <span className="text-xs font-mono font-bold text-slate-300">
                                {spanishArmenianVerbs[cardIndex].conjugation.presente[0]}
                              </span>
                            </div>
                            <div>
                              <span className="text-[10px] font-mono text-slate-500 block">Indefinido (yo)</span>
                              <span className="text-xs font-mono font-bold text-slate-300">
                                {spanishArmenianVerbs[cardIndex].conjugation.indefinido[0]}
                              </span>
                            </div>
                            <div>
                              <span className="text-[10px] font-mono text-slate-500 block">Gerundio</span>
                              <span className="text-xs font-mono font-bold text-slate-300">
                                {spanishArmenianVerbs[cardIndex].conjugation.gerundio}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="text-center text-xs font-mono text-slate-500">
                      STATUS: {cardStats[spanishArmenianVerbs[cardIndex].id] === "learned" ? "🟢 Սովորած" : cardStats[spanishArmenianVerbs[cardIndex].id] === "study" ? "🟡 Կրկնության կարիք" : "⚪ Նոր բայ"}
                    </div>
                  </div>
                </div>

                {/* Card Action Controls */}
                <div className="flex gap-4 w-full max-w-md">
                  <button
                    onClick={() => handleCardStat(spanishArmenianVerbs[cardIndex].id, "study")}
                    className="flex-1 py-3 px-4 rounded-xl border border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-bold transition flex items-center justify-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    <span>Դեռ դժվարանում եմ</span>
                  </button>
                  <button
                    onClick={() => handleCardStat(spanishArmenianVerbs[cardIndex].id, "learned")}
                    className="flex-1 py-3 px-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 font-bold transition flex items-center justify-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    <span>Լավ գիտեմ</span>
                  </button>
                </div>

                {/* Reset statistics shortcut */}
                <div className="flex gap-4 items-center">
                  <button
                    onClick={() => {
                      setCardStats({});
                      setCardIndex(0);
                      setIsCardFlipped(false);
                    }}
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1 hover:underline"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Մաքրել քարտերի վիճակագրությունը</span>
                  </button>
                </div>

              </div>
            )}

          </div>
        )}

        {/* TAB 3: SPANISH IRREGULAR VERBS COMPREHENSIVE THEORY (ԱՄԲՈՂՋԱԿԱՆ ՏԵՍՈՒԹՅԱՆ ԲԱԺԻՆ) */}
        {activeTab === "theory" && (
          <div className="space-y-6">
            
            {/* Introductory panel */}
            <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
              <h2 className="text-2xl font-bold font-sans text-white border-b border-slate-800 pb-3 flex items-center gap-2.5">
                <BookMarked className="w-6 h-6 text-amber-400" />
                <span>Իսպաներեն Անկանոն Բայերի Քերականական Ուղեցույց (Տեսություն)</span>
              </h2>
              <p className="text-slate-300 mt-4 leading-relaxed font-sans max-w-4xl">
                Իսպաներենում անկանոն բայերը հիմնականում խումբ են կազմում` ըստ իրենց արմատական կամ վերջավորության փոփոխությունների։ Սույն թեստային ուղեցույցում ներկայացված են բոլոր 46 կարևորագույն անկանոն բայերը` ամբողջական խոնարհումներով:
              </p>
            </div>

            {/* Grid layout of verb groups */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Category block 1: Groupings */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-5 space-y-4">
                <h3 className="text-lg font-bold text-amber-400 font-sans border-b border-slate-800 pb-2 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-amber-400" />
                  <span>Ածանցյալ բայերը նույն ձևով են խոնարհվում</span>
                </h3>
                <p className="text-xs text-slate-400 font-sans pl-1">
                  Հիշելով ստորև բերված հանգուցային բայերի խոնարհումը` հեշտությամբ կձևավորեք բոլոր նմանատիպ ածանցյալ բայերը։
                </p>

                <div className="space-y-4 pt-2">
                  {grammarCategories.map((category, idx) => (
                    <div key={idx} className="p-4 bg-slate-900/60 rounded-xl border border-slate-850">
                      <h4 className="text-sm font-bold text-white font-sans flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        <span>{category.title}</span>
                      </h4>
                      <p className="text-xs font-sans text-slate-300 mt-1.5 pl-3 leading-relaxed border-l-2 border-slate-800 bg-slate-950/40 p-2 rounded">
                        {category.pattern}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cheat sheets box (Ամենակարճ ամփոփում հիշելու համար) */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-5 space-y-4">
                <h3 className="text-lg font-bold text-amber-400 font-sans border-b border-slate-800 pb-2 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-amber-400" />
                  <span>Ամենակարճ ամփոփում հիշելու համար</span>
                </h3>
                <p className="text-xs text-slate-400 font-sans pl-1">
                  Արագ հուշաթերթ` իսպաներեն անկանոն բայերի ամենատարածված արմատական փոփոխությունները հիշելու համար:
                </p>

                <div className="space-y-3.5 pt-2 font-sans text-sm">
                  
                  <div className="p-3 bg-slate-900 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-xs font-mono font-semibold text-amber-300 block">Ներկա բացառիկներ (Presente Yo-forms)</span>
                    <p className="font-mono text-xs text-slate-300 leading-relaxed bg-slate-950/30 p-2 border-l border-amber-500 rounded">
                      {quickReferenceCheatSheet.presente}
                    </p>
                  </div>

                  <div className="p-3 bg-slate-900 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-xs font-mono font-semibold text-amber-300 block">Անցյալ Indefinido (Strong Preterite Yo-forms)</span>
                    <p className="font-mono text-xs text-slate-300 leading-relaxed bg-slate-950/30 p-2 border-l border-amber-500 rounded">
                      {quickReferenceCheatSheet.indefinido}
                    </p>
                  </div>

                  <div className="p-3 bg-slate-900 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-xs font-mono font-semibold text-amber-300 block">Ապառնի / Condicional հիմքեր (Future Irreg. stems)</span>
                    <p className="font-mono text-xs text-slate-300 leading-relaxed bg-slate-950/30 p-2 border-l border-amber-500 rounded">
                      {quickReferenceCheatSheet.futuroCondicional}
                    </p>
                  </div>

                  <div className="p-3 bg-slate-900 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-xs font-mono font-semibold text-amber-300 block">Imperativo tú բացառիկներ (Short Imperative tú)</span>
                    <p className="font-mono text-xs text-slate-300 leading-relaxed bg-slate-950/30 p-2 border-l border-amber-500 rounded">
                      {quickReferenceCheatSheet.imperativoTu}
                    </p>
                  </div>

                  <div className="p-3 bg-slate-900 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-xs font-mono font-semibold text-amber-300 block">Gerundio բացառիկներ (Irregular Gerundio)</span>
                    <p className="font-mono text-xs text-slate-300 leading-relaxed bg-slate-950/30 p-2 border-l border-amber-500 rounded">
                      {quickReferenceCheatSheet.gerundio}
                    </p>
                  </div>

                  <div className="p-3 bg-slate-900 border border-slate-850 rounded-xl space-y-1">
                    <span className="text-xs font-mono font-semibold text-amber-300 block">Participio բացառիկներ (Irregular Participles)</span>
                    <p className="font-mono text-xs text-slate-300 leading-relaxed bg-slate-950/30 p-2 border-l border-amber-500 rounded">
                      {quickReferenceCheatSheet.participio}
                    </p>
                  </div>

                </div>
              </div>

            </div>

          </div>
        )}

      </main>

      {/* Aesthetic minimalistic footer */}
      <footer className="mt-auto border-t border-slate-800 bg-slate-950 py-5 text-center text-slate-500 text-xs font-sans">
        <p>© 2026 Spanish & Armenian Conjugation Trainer. Crafted with absolute code coverage of 46 irregular verbs.</p>
      </footer>
    </div>
  );
}

// Simple percentage helper to avoid helper module dependencies
function fontPercent(correct: number, total: number): string {
  if (total === 0) return "0";
  return Math.round((correct / total) * 100).toString();
}
