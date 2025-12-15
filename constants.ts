
import { SlideContent, SlideLayout } from './types';
import { 
  Sparkles, 
  Brain, 
  ChefHat, 
  Compass, 
  Users, 
  Zap, 
  AlertTriangle,
  Lightbulb,
  Anchor,
  Layers,
  Scale,
  Target,
  Clock,
  Unlock,
  Palette,
  Eye,
  RefreshCcw,
  Globe,
  GraduationCap,
  Wand2,
  Camera,
  Film,
  Link,
  ShieldCheck,
  LayoutTemplate,
  MessageSquare,
  Search,
  PenTool,
  Image as ImageIcon,
  MonitorPlay,
  ArrowDownCircle, 
  CheckCircle2, 
  UserCheck,
  Image,
  Dumbbell,
  GitBranch,
  Copy,
  Terminal,
  Cpu,
  HelpCircle,
  Network,
  Bot,
  Database,
  GitGraph,
  Share2,
  SearchCode
} from 'lucide-react';

export const GLOSSARY: Record<string, string> = {
  "IA Generativa": "Un tipo di intelligenza artificiale in grado di generare nuovi contenuti (testo, immagini, audio) apprendendo da dati esistenti.",
  "Catalizzatore": "Metafora che indica l'IA come strumento che accelera ed esalta la creatività umana se guidata con intenzione.",
  "Passività": "Il rischio di delegare completamente il processo creativo alla macchina, perdendo il controllo e l'unicità.",
  "Prompt": "L'input testuale o visivo fornito all'IA per generare un output. È un briefing di design, non una semplice richiesta.",
  "LLM": "Large Language Model. Modelli statistici addestrati su vasti dataset per predire la parola successiva in una sequenza.",
  "Allucinazioni": "Risposte dell'IA che sembrano plausibili e sicure ma sono fattualmente errate o completamente inventate.",
  "Zero-Shot": "Inviare un prompt all'IA senza fornire esempi specifici, affidandosi alla sua conoscenza di base.",
  "One-Shot": "Fornire un singolo esempio nel prompt per guidare l'IA verso lo stile o il formato desiderato.",
  "Few-Shot": "Fornire due o più esempi nel prompt per insegnare all'IA schemi complessi o sfumature stilistiche (In-Context Learning).",
  "Chain of Thought": "Tecnica (CoT) che chiede all'IA di 'ragionare passo dopo passo' prima di rispondere, migliorando la logica nei task complessi.",
  "Prompt Negativo": "Specificare cosa NON si vuole vedere nell'output (es. 'no blur', 'no text', 'no deformities').",
  "Multimodalità": "La capacità di un modello di elaborare diversi tipi di input contemporaneamente (es. caricare un'immagine e chiedere testo).",
  "Prompt Chaining": "Collegare più prompt in sequenza, dove l'output del primo diventa il contesto o l'input del secondo.",
  "System 2 Thinking": "Modalità di pensiero lento, deliberativo e logico. Le nuove tecniche (ToT, GoT) cercano di emulare questo processo negli LLM.",
  "Tree of Thoughts": "Framework (ToT) che permette all'IA di esplorare molteplici percorsi di ragionamento, valutando alternative e tornando indietro (backtracking).",
  "Graph of Thoughts": "Evoluzione del ToT (GoT) che struttura i pensieri come un grafo, permettendo loop e convergenze non lineari.",
  "RAG": "Retrieval-Augmented Generation. Collegare l'LLM a dati esterni (es. documenti aziendali) per risposte più precise e meno allucinazioni.",
  "ReAct": "Reasoning + Acting. Un paradigma in cui l'IA alterna il ragionamento all'uso di strumenti esterni (API, Ricerca Web).",
  "APE": "Automatic Prompt Engineer. Usare un LLM per generare e ottimizzare i prompt per un altro LLM.",
  "Self-Refine": "Tecnica iterativa dove l'IA critica e corregge il proprio output in cicli successivi.",
  "Blending": "Il fenomeno per cui i contenuti creativi (loghi, stili, testi) tendono ad assomigliarsi e standardizzarsi a causa dell'uso massivo di algoritmi simili.",
  "Seed": "Un numero intero che inizializza il generatore di numeri casuali. Usare lo stesso seed con lo stesso prompt genera (quasi) la stessa immagine.",
  "LoRA": "Low-Rank Adaptation. Una tecnica per addestrare 'mini-modelli' leggeri su concetti specifici (es. un volto, uno stile) da applicare al modello principale.",
  "DAG": "Directed Acyclic Graph (Grafo Aciclico Diretto). Una struttura dati dove le informazioni fluiscono in una direzione senza tornare indietro a formare cicli chiusi, ma permettendo ramificazioni e unioni.",
  "Multi-Agent": "Un sistema in cui diverse istanze di IA (Agenti) collaborano o dibattono tra loro, spesso con ruoli diversi (es. Creativo vs Critico) per migliorare l'output."
};

export const SLIDES: SlideContent[] = [
  //PART 1: AI & CREATIVITY SUMMARY (10 Slides)
  {
    id: 'intro',
    title: "Intelligenza Artificiale e Creatività",
    subtitle: "Creative Director of Photography 1st edition - Prompting (Generative AI)",
    body: "Prof. Mirko Compagno\nm.compagno@itsrossellini.it",
    layout: SlideLayout.HERO,
    imageSeed: 10,
    icon: Sparkles
  },
  {
    id: 'dual-nature',
    title: "Catalizzatore o Sostituto?",
    subtitle: "Il Bivio Fondamentale",
    body: "L'IA ha una doppia natura. Può essere un Catalizzatore per le tue idee o un Sostituto che porta alla Passività. La differenza è nel tuo approccio.",
    layout: SlideLayout.CENTERED_TEXT,
    imageSeed: 11,
    icon: Scale
  },
  {
    id: 'pilot-vs-passenger',
    title: "Regista vs Spettatore",
    subtitle: "Chi comanda la macchina?",
    body: "Lo Spettatore si lascia trasportare passivamente dagli algoritmi (Netflix, feed social). Il Regista prende i comandi, ha una meta e usa la tecnologia per raggiungerla.",
    bullets: [
      "Spettatore: Subisce le scelte dell'IA.",
      "Regista: Impone la propria visione.",
      "Obiettivo: Diventare comandanti consapevoli."
    ],
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    imageSeed: 12,
    icon: Compass
  },
  {
    id: 'human-engine',
    title: "Il Motore è Umano",
    subtitle: "Prima il Cervello, poi la Macchina",
    body: "L'IA è un esecutore formidabile, ma non ha intenzionalità. Il valore, il 'perché' e l'idea originale devono nascere nella mente umana.",
    layout: SlideLayout.HERO,
    imageSeed: 13,
    icon: Brain
  },
  {
    id: 'benefits',
    title: "I Superpoteri",
    subtitle: "Perché usare l'IA?",
    body: "Se guidata bene, l'IA offre vantaggi competitivi immediati. Clicca per scoprire i benefici.",
    cards: [
      {
        title: "Abbattimento Barriere",
        description: "Democratizzazione tecnica.",
        detailedText: "Non serve più saper disegnare per creare immagini o saper programmare per creare app. Il 'Gusto' diventa la competenza tecnica suprema."
      },
      {
        title: "Fail Quick",
        description: "Fallire velocemente.",
        detailedText: "Puoi testare 100 varianti in 10 minuti a costo zero. L'errore non è più un rischio costoso, ma un passaggio rapido verso la soluzione."
      },
      {
        title: "Espansione",
        description: "Non lineare.",
        detailedText: "Puoi prendere un'idea vecchia e trasformarla, adattarla o stravolgerla in secondi. Il processo creativo diventa fluido ed espansivo."
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 14,
    icon: Zap
  },
  {
    id: 'chef-metaphor',
    title: "Il Creativo come Chef",
    subtitle: "Coltivatore di Ingredienti",
    body: "Non chiedere all'IA il 'piatto pronto' (il design finito). Usala per generare 'ingredienti' unici (texture, palette, bozze) che tu, come Chef, assemblerai.",
    bullets: [
      "Evita l'effetto 'Copia-Incolla'.",
      "Mantieni il controllo sulla ricetta finale.",
      "L'IA diventa il tuo sous-chef instancabile."
    ],
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    imageSeed: 15,
    icon: ChefHat
  },
  {
    id: 'risks',
    title: "Il Rischio: Blending",
    subtitle: "L'Omologazione Creativa",
    body: "Cercare la soluzione 'One Click' porta al fenomeno del Blending: un appiattimento stilistico globale.",
    cards: [
      {
        title: "Cos'è il Blending",
        description: "Uniformità.",
        detailedText: "È la tendenza per cui tutti i contenuti (loghi, siti, immagini) finiscono per assomigliarsi. Gli algoritmi, addestrati sulla 'media' di internet, tendono naturalmente a produrre risultati mediocri e sicuri."
      },
      {
        title: "La Causa",
        description: "Pigrizia.",
        detailedText: "Nasce dall'accettare passivamente il primo output dell'IA. Senza una direzione artistica forte, l'IA converge verso lo standard statistico."
      },
      {
        title: "L'Antidoto",
        description: "Visione Umana.",
        detailedText: "Per evitare il Blending serve inserire 'rumore umano': imperfezioni intenzionali, stili rari, ibridazioni inaspettate che l'IA non sceglierebbe da sola."
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 16,
    icon: AlertTriangle
  },
  {
    id: 'columbus',
    title: "Approccio Colombo",
    subtitle: "Navigare nell'Incertezza",
    body: "L'IA è probabilistica, non deterministica. Richiede un mindset da esploratore.",
    cards: [
      {
        title: "Meta Chiara",
        description: "Parti per le Indie.",
        detailedText: "Devi sapere dove vuoi andare. Senza una visione iniziale, ti perderai nel mare delle possibilità infinite."
      },
      {
        title: "Apertura",
        description: "Scopri l'America.",
        detailedText: "L'IA potrebbe darti un risultato inaspettato. Non scartarlo subito: potrebbe essere un'idea migliore della tua originale."
      },
      {
        title: "Opportunità",
        description: "Sfrutta l'errore.",
        detailedText: "Le allucinazioni o gli errori visivi possono diventare spunti creativi unici se guardati con occhio critico."
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 17,
    icon: Globe
  },
  {
    id: 'patience',
    title: "L'Elogio della Pazienza",
    subtitle: "Rallentare per Accelerare",
    body: "L'idea migliore raramente è la prima. La vera maestria nel prompting sta nell'iterazione, nella rifinitura e nella pazienza di cercare l'output perfetto.",
    layout: SlideLayout.CENTERED_TEXT,
    imageSeed: 18,
    icon: Clock
  },
  {
    id: 'divide',
    title: "La Grande Divisione",
    subtitle: "Il Futuro del Lavoro",
    body: "Il mondo si dividerà in due: chi dirà alle macchine cosa fare, e chi si farà dire dalle macchine cosa fare. Scegli da che parte stare.",
    layout: SlideLayout.CONCLUSION,
    imageSeed: 19,
    icon: Users
  },

  // PART 2: MASTERCLASS - LESSON 1 (10 Slides + 2 Exercises)
  {
    id: 'l1-intro',
    title: "Lezione 1: I Fondamenti",
    subtitle: "Prompt Design & Engineering",
    body: "Benvenuti. In questa prima lezione impareremo a parlare la lingua delle macchine per ottenere esattamente ciò che vogliamo.",
    layout: SlideLayout.HERO,
    imageSeed: 101,
    icon: GraduationCap
  },
  {
    id: 'l1-role',
    title: "Il Ruolo del Prompt Engineer",
    subtitle: "Regista, non Tecnico",
    body: "Il Prompt Engineer non scrive codice. Scrive una visione. Il suo compito è definire i vincoli creativi entro cui l'IA deve operare.",
    bullets: [
      "Competenza chiave: Chiarezza Linguistica.",
      "Strumento: Linguaggio Naturale.",
      "Obiettivo: Controllo dell'Output."
    ],
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    imageSeed: 102,
    icon: PenTool
  },
  {
    id: 'l1-llm',
    title: "Come Pensa l'IA?",
    subtitle: "Predizione Statistica",
    body: "L'IA non 'sa' nulla. Predice semplicemente la parola successiva più probabile basandosi su miliardi di testi letti. Il prompt serve a restringere queste probabilità verso il risultato utile.",
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    imageSeed: 103,
    icon: Brain
  },
  {
    id: 'l1-pillars-intro',
    title: "I 5 Pilastri del Prompt",
    subtitle: "Anatomia di un Comando Perfetto",
    body: "Un prompt non è una richiesta ('Scrivimi una storia'). È un briefing strutturato composto da 5 elementi essenziali.",
    layout: SlideLayout.CENTERED_TEXT,
    imageSeed: 104,
    icon: LayoutTemplate
  },
  {
    id: 'l1-pillar-1-2',
    title: "1. Ruolo & 2. Contesto",
    subtitle: "Chi e Dove",
    body: "I primi due pilastri settano la scena e l'identità.",
    cards: [
      {
        title: "Ruolo (Persona)",
        description: "Identità dell'IA.",
        detailedText: "Assegna una maschera: 'Agisci come un Copywriter Senior', 'Sei un Nutrizionista esperto'. Questo attiva il vocabolario e il tono specifici di quella professione."
      },
      {
        title: "Contesto",
        description: "Background info.",
        detailedText: "Fornisci i dati: 'Il prodotto è uno shampoo bio per Gen Z'. Senza contesto, l'IA genererà contenuti generici e inutilizzabili."
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 105,
    icon: Users
  },
  {
    id: 'l1-pillar-3',
    title: "3. Task (Obiettivo)",
    subtitle: "L'Azione",
    body: "È il cuore del prompt. Deve essere un verbo d'azione imperativo e inequivocabile.",
    bullets: [
      "Esempi Forti: 'Analizza', 'Riassumi', 'Genera', 'Estrai'.",
      "Esempi Deboli: 'Dimmi qualcosa su...', 'Pensaci su'.",
      "Regola: Più specifico è il verbo, migliore è l'esecuzione."
    ],
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    imageSeed: 106,
    icon: Target
  },
  {
    id: 'l1-pillar-4-5',
    title: "4. Tono & 5. Output",
    subtitle: "Come e In che Formato",
    body: "Definiscono lo stile della comunicazione e la struttura della consegna.",
    cards: [
      {
        title: "Tono di Voce",
        description: "Lo stile emotivo.",
        detailedText: "'Usa un tono sarcastico', 'Sii professionale e distaccato', 'Spiega come se avessi 5 anni'. Il tono cambia radicalmente la percezione del contenuto."
      },
      {
        title: "Formato Output",
        description: "La struttura visiva.",
        detailedText: "Non lasciare che l'IA decida come impaginare. Chiedi: 'Tabella', 'Elenco puntato', 'JSON', 'Codice HTML', 'Massimo 100 parole'."
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 107,
    icon: Palette
  },
  
  // NEW DEEP DIVE SECTION ON TECHNIQUES
  {
    id: 'l1-tech-intro',
    title: "Tecniche di Guida",
    subtitle: "Conditioning del Modello",
    body: "Oltre ai 5 pilastri, esistono tecniche strutturali per 'condizionare' le risposte dell'IA. Si basano su quanto aiuto (esempi) forniamo nel prompt.",
    layout: SlideLayout.CENTERED_TEXT,
    imageSeed: 115,
    icon: Cpu
  },
  {
    id: 'l1-tech-zeroshot',
    title: "Zero-Shot Prompting",
    subtitle: "La Richiesta Diretta",
    body: "È l'approccio più comune: chiedi e basta, senza fornire esempi. Si affida interamente alla conoscenza pregressa del modello.",
    cards: [
      {
        title: "Quando usarlo",
        description: "Task generali.",
        detailedText: "Ottimo per domande di cultura generale, task creativi aperti ('Scrivi una poesia') o quando ci si fida del 'buon senso' del modello."
      },
      {
        title: "Esempio",
        description: "Input semplice.",
        detailedText: "Prompt: 'Classifica il sentiment di questo testo: Il film era orribile.'\nRisposta IA: 'Negativo'.\n(Il modello sa già cos'è il sentiment analysis)."
      },
      {
        title: "Limiti",
        description: "Meno controllo.",
        detailedText: "Senza esempi, il modello potrebbe usare un formato non desiderato o fraintendere sfumature specifiche del tuo dominio."
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 116,
    icon: Zap
  },
  {
    id: 'l1-tech-oneshot',
    title: "One-Shot Prompting",
    subtitle: "Stabilire lo Standard",
    body: "Fornire un SINGOLO esempio serve a calibrare il formato di output o lo stile desiderato. È come mostrare un template da compilare.",
    bullets: [
      "Fissa la struttura (es. JSON, XML, Lista).",
      "Indica la lunghezza desiderata.",
      "Mostra il tono di voce corretto."
    ],
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    imageSeed: 117,
    icon: Target
  },
  {
    id: 'l1-tech-fewshot',
    title: "Few-Shot Prompting",
    subtitle: "In-Context Learning",
    body: "La tecnica regina. Fornendo 3-5 esempi, l'IA apprende 'al volo' schemi logici o regole proprietarie senza bisogno di ri-addestramento.",
    cards: [
      {
        title: "Pattern Matching",
        description: "L'IA completa la serie.",
        detailedText: "Esempio:\n'Input: Ciao -> Output: Salve.'\n'Input: Bella -> Output: Egregio.'\n'Input: Ehi -> Output: ...?'\nL'IA capirà che deve trasformare slang in formale, anche se non glielo hai chiesto esplicitamente."
      },
      {
        title: "Robustezza",
        description: "Meno allucinazioni.",
        detailedText: "Costringendo l'IA a seguire binari tracciati dagli esempi, si riduce drasticamente la probabilità che inventi formati o stili errati."
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 118,
    icon: Copy
  },
  {
    id: 'l1-tech-cot',
    title: "Chain of Thought (CoT)",
    subtitle: "Pensiero Passo-Passo",
    body: "Per problemi complessi (logica, matematica, strategia), chiedere all'IA di 'pensare ad alta voce' prima di rispondere aumenta drasticamente l'accuratezza.",
    bullets: [
      "Prompt Standard: 'Quante mele ho?' -> Risposta: '5' (Spesso errata su problemi a trabocchetto).",
      "Prompt CoT: 'Ragioniamo passo dopo passo.' -> Risposta: 'Prima avevi 10 mele, ne hai mangiate 2, quindi 8. Poi ne hai comprate 3... Risposta: 11'.",
      "Utilizzo: Pianificazione strategica, coding, analisi dati."
    ],
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    imageSeed: 119,
    icon: GitBranch
  },

  // EXERCISE 1
  {
    id: 'l1-ex-1',
    title: "Esercizio: Trasforma il Prompt",
    subtitle: "Pratica sui 5 Pilastri",
    body: "L'utente chiede: 'Voglio una dieta'. Trasformalo in un prompt perfetto usando tutti i 5 pilastri.",
    solution: "1. Ruolo: Sei un nutrizionista sportivo.\n2. Contesto: Ho 30 anni, corro 2 volte a settimana e voglio perdere 3kg.\n3. Task: Crea un piano alimentare settimanale.\n4. Tono: Motivante ma scientifico.\n5. Output: Tabella markdown con macronutrienti.",
    layout: SlideLayout.EXERCISE,
    imageSeed: 150,
    icon: Dumbbell
  },
  {
    id: 'l1-practice',
    title: "Prompt Debole vs Forte",
    subtitle: "Esempio Pratico",
    body: "Confrontiamo due approcci allo stesso problema.",
    cards: [
      {
        title: "Prompt Debole",
        description: "Vago e generico.",
        detailedText: "'Scrivimi una mail per vendere scarpe'. Risultato: Una mail standard, noiosa, che suona come spam e non convince nessuno."
      },
      {
        title: "Prompt Forte",
        description: "Strutturato (5 Pilastri).",
        detailedText: "'Agisci come un esperto di marketing (Ruolo). Devo vendere scarpe da corsa a maratoneti amatori (Contesto). Scrivi una mail di vendita (Task) con tono motivazionale ed energico (Tono). Usa una struttura AIDA e formatta in brevi paragrafi (Output)'."
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 109,
    icon: CheckCircle2
  },
  // EXERCISE 2
  {
    id: 'l1-ex-2',
    title: "Esercizio: Role Play",
    subtitle: "Cambio di Prospettiva",
    body: "Scrivi un prompt per spiegare 'La gravità' agendo come un Poeta Romantico dell'800. Poi riscrivilo agendo come un Rapper del Bronx.",
    solution: "Prompt A: 'Agisci come Giacomo Leopardi. Spiega la forza di gravità come un'attrazione fatale e malinconica tra i corpi celesti.'\n\nPrompt B: 'Agisci come un Rapper old school. Spiega la gravità usando slang, rime baciate e metafore urbane.'",
    layout: SlideLayout.EXERCISE,
    imageSeed: 151,
    icon: MessageSquare
  },
  {
    id: 'l1-recap',
    title: "Fine Lezione 1",
    subtitle: "Takeaways",
    body: "Ora sai che un prompt è un artefatto progettuale. La qualità della domanda determina la qualità della risposta. Prossimo step: le immagini.",
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    imageSeed: 110,
    icon: ArrowDownCircle
  },

  // PART 2: MASTERCLASS - LESSON 2 (10 Slides + 2 Exercises)
  {
    id: 'l2-intro',
    title: "Lezione 2: Text-to-Image",
    subtitle: "Disegnare con le Parole",
    body: "Passiamo dal testo al visivo. Qui il Prompt Engineer diventa un Direttore della Fotografia. Bisogna imparare il lessico tecnico dell'immagine.",
    layout: SlideLayout.HERO,
    imageSeed: 201,
    icon: ImageIcon
  },
  {
    id: 'l2-concept',
    title: "La Traduzione Visiva",
    subtitle: "Parole in Pixel",
    body: "I modelli T2I (Text-to-Image) come Midjourney o DALL-E associano parole a concetti visivi. Più sei specifico nei termini tecnici, più l'immagine sarà fedele.",
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    imageSeed: 202,
    icon: Eye
  },
  {
    id: 'l2-elements-core',
    title: "Elementi Visivi: La Base",
    subtitle: "Cosa stiamo guardando?",
    body: "I primi 3 elementi definiscono la sostanza dell'immagine.",
    cards: [
      {
        title: "Soggetto",
        description: "Il protagonista.",
        detailedText: "Chi o cosa? 'Una donna anziana', 'Un gatto cyberpunk'. Sii descrittivo sui dettagli fisici (vestiti, espressione, posa)."
      },
      {
        title: "Azione",
        description: "Cosa accade.",
        detailedText: "Le immagini statiche devono suggerire movimento. 'Mentre corre', 'Che beve caffè', 'In posa eroica'."
      },
      {
        title: "Ambiente",
        description: "Il setting.",
        detailedText: "Dove siamo? 'In una foresta nebbiosa', 'In un ufficio minimalista'. Lo sfondo dà contesto alla storia."
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 203,
    icon: Target
  },
  {
    id: 'l2-elements-tech',
    title: "Elementi Visivi: Tecnica",
    subtitle: "Come lo stiamo guardando?",
    body: "Questi elementi definiscono l'estetica e la qualità.",
    cards: [
      {
        title: "Illuminazione",
        description: "Il mood.",
        detailedText: "'Golden hour' (calda), 'Cinematic lighting' (drammatica), 'Neon lights' (fredda/artificiale), 'Volumetric lighting' (raggi di luce)."
      },
      {
        title: "Inquadratura",
        description: "Camera Angle.",
        detailedText: "'Wide shot' (panoramica), 'Close-up' (primo piano), 'Low angle' (dal basso, potere), 'Drone view' (dall'alto)."
      },
      {
        title: "Stile Artistico",
        description: "Il medium.",
        detailedText: "'Fotografia realistica', 'Olio su tela', 'Illustrazione vettoriale', 'Render 3D', 'Sketch a matita'."
      },
      {
        title: "Dettagli Tecnici",
        description: "Qualità.",
        detailedText: "'4k', '8k', 'High resolution', 'Unreal Engine 5', 'Sharp focus'. Aiutano a ridurre gli artefatti e la sfocatura."
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 204,
    icon: Camera
  },
  // EXERCISE 3
  {
    id: 'l2-ex-1',
    title: "Esercizio: Reverse Engineering",
    subtitle: "Dal Visivo al Testo",
    body: "Immagina una foto di un astronauta che suona il piano su Marte al tramonto. Scrivi le keyword tecniche per ottenere questo risultato.",
    solution: "Soggetto: Astronaut playing grand piano.\nSetting: Mars surface, red dust, craters.\nLighting: Golden hour, sunset, warm orange glow, long shadows.\nStyle: Cinematic photography, hyperrealistic, 8k, wide shot.",
    layout: SlideLayout.EXERCISE,
    imageSeed: 250,
    icon: Camera
  },
  {
    id: 'l2-negative',
    title: "Prompt Negativo",
    subtitle: "Cosa escludere",
    body: "A volte è più facile dire cosa NON vuoi. Il Negative Prompt rimuove elementi indesiderati dall'equazione probabilistica.",
    bullets: [
      "Rimuovere difetti: 'Blurry, bad anatomy, extra fingers'.",
      "Pulire lo stile: 'Cartoon, drawing, sketch' (se vuoi realismo).",
      "Semplificare: 'Text, watermark, signature'."
    ],
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    imageSeed: 205,
    icon: Search
  },
  // EXERCISE 4
  {
    id: 'l2-ex-2',
    title: "Esercizio: Caccia all'Errore",
    subtitle: "Negative Prompting",
    body: "Hai generato un ritratto ma appare come un disegno a matita con una firma in basso a destra. Quale negative prompt usi per correggerlo?",
    solution: "Negative Prompt: 'drawing, sketch, pencil, illustration, monochrome, signature, watermark, text, writing'.",
    layout: SlideLayout.EXERCISE,
    imageSeed: 251,
    icon: Search
  },
  {
    id: 'l2-cot',
    title: "Chain of Thought Visivo",
    subtitle: "Ragionamento per l'Immagine",
    body: "Anche per le immagini serve logica. Prima di generare, chiedi all'IA di descrivere la scena. 'Descrivi dettagliatamente una scena di...' e poi usa quella descrizione come prompt.",
    layout: SlideLayout.CENTERED_TEXT,
    imageSeed: 206,
    icon: Link
  },
  // EXERCISE 4B (UPDATED)
  {
    id: 'l2-ex-cot',
    title: "Esercizio: Scomposizione Visiva (CoT)",
    subtitle: "Dal Concetto al Prompt",
    body: "Sfida: Devi generare 'Una metropoli solarpunk costruita dentro una cascata gigante'.\nNon scrivere subito il prompt. Usa il Chain of Thought per definire: 1. Geometria/Scala, 2. Materiali/Architettura, 3. Illuminazione. Poi unisci tutto.",
    solution: "Step 1 (Geometria): Cascata alta chilometri, acqua che cade su più livelli, struttura verticale.\nStep 2 (Architettura): Edifici a cupola idrodinamici, vetro rinforzato, turbine integrate, giardini pensili.\nStep 3 (Luce): Rifrazione dell'acqua, arcobaleni, luce solare diretta brillante.\n\nPrompt Finale: 'Massive vertical metropolis inside a giant waterfall, hydrodynamic glass domes, integrated turbines, hanging gardens, water refraction, rainbows, bright sunlight, hyperrealistic, wide angle.'",
    layout: SlideLayout.EXERCISE,
    imageSeed: 252,
    icon: Link
  },
  {
    id: 'l2-style-ref',
    title: "Riferimenti di Stile",
    subtitle: "Non solo testo",
    body: "Molti modelli permettono di caricare un'immagine di riferimento (Image Prompt) per guidare lo stile o la composizione, non solo le parole.",
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    imageSeed: 207,
    icon: Image
  },
  {
    id: 'l2-troubleshooting',
    title: "Troubleshooting",
    subtitle: "Risolvere Problemi Comuni",
    body: "L'IA sbaglia spesso. Ecco come correggere gli errori più frequenti.",
    cards: [
      {
        title: "Mani e Arti",
        description: "Il tallone d'Achille.",
        detailedText: "L'IA fatica a contare le dita. Soluzione: nascondi le mani ('hands in pockets'), usa inpainting per rigenerarle, o usa un Negative Prompt specifico."
      },
      {
        title: "Testo nell'immagine",
        description: "Incomprensibile.",
        detailedText: "I modelli T2I non sanno scrivere (spesso). Soluzione: non chiedere testo nel prompt visivo. Aggiungilo dopo con Photoshop o Canva."
      },
      {
        title: "Coerenza Visiva",
        description: "Seed e LoRA.",
        detailedText: "**Seed**: Il DNA numerico dell'immagine. Se mantieni fisso il seed (es. 429), l'IA genererà sempre la stessa base di rumore, garantendo composizioni identiche tra generazioni diverse.\n\n**LoRA** (Low-Rank Adaptation): Un 'mini-cervello' aggiuntivo. È un file leggero (<100MB) addestrato specificamente su un volto, uno stile o un oggetto. Attivarlo nel prompt garantisce che il protagonista sia identico in ogni inquadratura."
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 208,
    icon: AlertTriangle
  },
  {
    id: 'l2-iterative',
    title: "Ciclo Iterativo",
    subtitle: "Generate -> Critique -> Refine",
    body: "La prima immagine non è mai quella giusta. Il lavoro vero inizia dopo il primo 'Generate'. Analizza l'errore, modifica il prompt (o il peso delle parole) e rigenera.",
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    imageSeed: 209,
    icon: RefreshCcw
  },
  {
    id: 'l2-recap',
    title: "Fine Lezione 2",
    subtitle: "Il Potere della Visione",
    body: "Hai imparato a dirigere la luce e la composizione. Ora hai gli strumenti per creare asset visivi di alta qualità. Prossimo step: il workflow completo.",
    layout: SlideLayout.CONCLUSION,
    imageSeed: 210,
    icon: CheckCircle2
  },

  // PART 2: MASTERCLASS - LESSON 3 (10 Slides + 2 Exercises)
  {
    id: 'l3-intro',
    title: "Lezione 3: Workflow Avanzato",
    subtitle: "Integrazione e Progetto",
    body: "I singoli prompt non bastano. Per progetti complessi serve un flusso di lavoro che colleghi testo, immagini e revisione.",
    layout: SlideLayout.HERO,
    imageSeed: 301,
    icon: Layers
  },
  {
    id: 'l3-chaining',
    title: "Prompt Chaining",
    subtitle: "La Catena del Valore",
    body: "La tecnica suprema: l'output del Prompt A diventa l'input del Prompt B. Crei una catena di montaggio creativa.",
    bullets: [
      "Step 1: Genera Sinossi (Testo).",
      "Step 2: Estrai descrizioni fisiche dei personaggi (Testo).",
      "Step 3: Genera ritratti basati sulle descrizioni (Immagine)."
    ],
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    imageSeed: 302,
    icon: Link
  },
  // EXERCISE 5
  {
    id: 'l3-ex-1',
    title: "Esercizio: Catena Logica",
    subtitle: "Pianificazione Workflow",
    body: "Devi lanciare un nuovo Energy Drink. Definisci una catena di 3 prompt per arrivare dal concept al post Instagram.",
    solution: "1. Prompt A: 'Genera 5 nomi e slogan per un energy drink cyberpunk.'\n2. Prompt B: 'Descrivi visivamente la lattina basandoti sullo slogan scelto.'\n3. Prompt C: 'Genera un'immagine della lattina (dalla descrizione B) su un tavolo da gaming con luci neon.'",
    layout: SlideLayout.EXERCISE,
    imageSeed: 350,
    icon: Link
  },
  {
    id: 'l3-workflow-steps',
    title: "Le Fasi del Progetto",
    subtitle: "Dall'Idea alla Consegna",
    body: "Un progetto AI segue fasi precise, simili a un progetto tradizionale ma accelerate.",
    cards: [
      {
        title: "1. Ideazione",
        description: "Brainstorming con l'IA.",
        detailedText: "Usa l'IA come partner di sparring. Chiedi 50 idee, non 1. Seleziona le migliori e mixale. (Tool: ChatGPT, Claude)."
      },
      {
        title: "2. Bozza (Draft)",
        description: "Struttura grezza.",
        detailedText: "Crea lo scheletro. Che sia un articolo o uno storyboard, ottieni una prima versione completa ma imperfetta."
      },
      {
        title: "3. Produzione",
        description: "Generazione Asset.",
        detailedText: "Qui usi i prompt visivi ottimizzati. Genera immagini, icone, testi finali. Cura la coerenza stilistica."
      },
      {
        title: "4. Revisione",
        description: "Il tocco umano.",
        detailedText: "Fact-checking, correzione tonale, editing delle immagini. È qui che aggiungi il valore differenziante."
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 303,
    icon: Compass
  },
  {
    id: 'l3-multimodal',
    title: "Multimodalità",
    subtitle: "Input Misti",
    body: "Non limitarti al testo. Carica un'immagine di un prodotto e chiedi all'IA di scriverne la descrizione di vendita. O carica uno schizzo a mano e chiedi di renderizzarlo in 3D.",
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    imageSeed: 304,
    icon: Layers
  },
  // EXERCISE 6
  {
    id: 'l3-ex-2',
    title: "Esercizio: Multimodalità",
    subtitle: "Dallo Schizzo al 3D",
    body: "Hai disegnato uno scarabocchio di una sedia su un tovagliolo. Vuoi un render 3D fotorealistico. Come strutturi il prompt + immagine?",
    solution: "Input: Carica foto scarabocchio.\nPrompt: 'Trasforma questo schizzo in un render 3D di design. Materiale: Velluto blu e legno di noce. Sfondo: Studio fotografico bianco. Mantieni la forma originale dello schizzo ma rendila ergonomica e realistica.'",
    layout: SlideLayout.EXERCISE,
    imageSeed: 351,
    icon: Layers
  },
  {
    id: 'l3-video',
    title: "Image to Video (I2V)",
    subtitle: "Dare Vita alle Immagini",
    body: "L'ultima frontiera. Prendi l'immagine statica perfetta creata nella Lezione 2 e usala come primo frame per generare una clip video di 4 secondi.",
    bullets: [
      "Mantiene la coerenza del soggetto.",
      "Aggiunge movimento di camera (Pan, Zoom).",
      "Ideale per social media e presentazioni."
    ],
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    imageSeed: 305,
    icon: MonitorPlay
  },
  {
    id: 'l3-consistency',
    title: "La Sfida della Coerenza",
    subtitle: "Storytelling Visivo",
    body: "Per raccontare una storia, il protagonista deve sembrare lo stesso in tutte le slide. Usa seed fissi, nomi propri unici nel prompt e Reference Images.",
    layout: SlideLayout.CENTERED_TEXT,
    imageSeed: 306,
    icon: Anchor
  },
  {
    id: 'l3-ethics',
    title: "Etica e Controllo",
    subtitle: "Responsabilità",
    body: "L'IA è potente ma rischiosa. Il controllo qualità è mandatorio.",
    cards: [
      {
        title: "Allucinazioni",
        description: "Falsi sicuri.",
        detailedText: "L'IA inventa fatti con sicurezza totale. Verifica sempre date, nomi e dati tecnici. Non fidarti mai ciecamente."
      },
      {
        title: "Bias",
        description: "Pregiudizi.",
        detailedText: "I modelli riflettono i bias di internet (stereotipi di genere, razza). Sii specifico nel prompt per garantire diversità e inclusione."
      },
      {
        title: "Copyright",
        description: "Proprietà.",
        detailedText: "Le leggi sono in evoluzione. Evita di chiedere 'nello stile dell'artista X vivente'. Sviluppa uno stile unico o usa stili storici liberi da diritti."
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 307,
    icon: ShieldCheck
  },
  // QUIZ SLIDE
  {
    id: 'l3-quiz',
    title: "Quiz Etico",
    subtitle: "Mettiti alla prova",
    body: "Sei pronto a fare le scelte giuste? Risolvi questi dilemmi etici comuni per un Prompt Engineer.",
    layout: SlideLayout.QUIZ,
    imageSeed: 352,
    icon: HelpCircle,
    quiz: [
      {
        scenario: "Devi generare immagini di 'medici' per il sito di un ospedale. L'IA produce solo uomini bianchi di mezza età. Cosa fai?",
        options: [
          "Usi le immagini così come sono, riflettono la statistica.",
          "Modifichi il prompt specificando diversità di genere ed etnia.",
          "Scrivi un disclaimer sul sito dicendo che le immagini sono finte."
        ],
        correctIndex: 1,
        explanation: "Corretto. I modelli hanno bias intrinseci. È responsabilità etica del creatore forzare la diversità per una rappresentazione equa."
      },
      {
        scenario: "Vuoi creare un poster in uno stile specifico. Ti piace molto lo stile di un artista contemporaneo vivente.",
        options: [
          "Prompt: 'in stile di [Nome Artista]'.",
          "Prompt: descrivi la tecnica, i colori e il mood senza usare il nome.",
          "Prendi un'opera dell'artista e la modifichi con Photoshop."
        ],
        correctIndex: 1,
        explanation: "Esatto. Anche se non è sempre illegale, è eticamente preferibile descrivere lo stile (es. 'olio su tela, pennellate visibili, toni cupi') piuttosto che sfruttare il nome di un artista vivente senza consenso."
      },
      {
        scenario: "L'IA ha scritto una biografia perfetta per il CEO, citando un premio vinto nel 2022. Sembra plausibile.",
        options: [
          "Pubblichi subito, l'IA ha accesso a internet.",
          "Verifichi su Google se quel premio esiste davvero.",
          "Chiedi all'IA: 'Sei sicura?' e se dice sì, pubblichi."
        ],
        correctIndex: 1,
        explanation: "Fondamentale. Le 'Allucinazioni' sono frequenti. L'IA non è un database di verità. Verifica sempre i fatti (Fact-Checking)."
      }
    ]
  },
  {
    id: 'l3-human-role',
    title: "Il Ruolo Umano",
    subtitle: "L'Ultimo Miglio",
    body: "L'IA genera abbondanza. L'umano genera valore attraverso la selezione. La tua capacità di scartare il 99% mediocre e salvare l'1% geniale è il tuo vero lavoro.",
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    imageSeed: 308,
    icon: UserCheck
  },
  {
    id: 'l3-future',
    title: "Il Futuro della Professione",
    subtitle: "Da Operatore a Direttore",
    body: "Le skill tecniche (usare il software) diventeranno obsolete. Le skill umanistiche (gusto, visione, storytelling, etica) diventeranno il vero asset di mercato.",
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    imageSeed: 309,
    icon: Globe
  },
  
  // PART 2: MASTERCLASS - LESSON 4 (New Content Nov 2025)
  {
    id: 'l4-intro',
    title: "Lezione 4: Architetture Avanzate",
    subtitle: "Prompt Engineering 2.0 (Nov 2025)",
    body: "Il campo si è evoluto dall'intuizione all'ingegneria. Non si tratta più solo di scrivere prompt, ma di progettare sistemi di ragionamento decisionale (System 2 Thinking).",
    layout: SlideLayout.HERO,
    imageSeed: 401,
    icon: Network
  },
  {
    id: 'l4-evolution',
    title: "Oltre la Chain of Thought",
    subtitle: "I Limiti del Ragionamento Lineare",
    body: "La CoT classica è lineare: se l'IA sbaglia un passo, l'errore si propaga. Le nuove tecniche permettono all'IA di 'pensare, ripensare e correggersi'.",
    bullets: [
      "CoT: Pensiero lineare (A -> B -> C). Vulnerabile agli errori a catena.",
      "Deliberazione: Pensiero ramificato. L'IA esplora alternative prima di scegliere.",
      "Autocorrezione: L'IA valuta la propria output e la raffina."
    ],
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    imageSeed: 402,
    icon: GitBranch
  },
  {
    id: 'l4-tot',
    title: "Tree of Thoughts (ToT)",
    subtitle: "Esplorazione Ramificata",
    body: "ToT modella il pensiero come un albero. L'IA genera molteplici opzioni per ogni step, le valuta e sceglie il ramo migliore, potendo anche tornare indietro (backtracking).",
    cards: [
      {
        title: "1. Decomposizione",
        description: "Piccoli passi.",
        detailedText: "Il problema viene rotto in unità di pensiero gestibili (es. singole righe di codice o paragrafi di una storia)."
      },
      {
        title: "2. Generazione",
        description: "Alternative.",
        detailedText: "Per ogni passo, l'IA propone k alternative diverse invece di una sola."
      },
      {
        title: "3. Valutazione",
        description: "Critica.",
        detailedText: "L'IA (o un modulo esterno) assegna un punteggio a ogni opzione. I rami deboli vengono tagliati."
      },
      {
        title: "4. Ricerca",
        description: "BFS / DFS.",
        detailedText: "Algoritmi di ricerca esplorano l'albero per trovare la soluzione ottimale globale."
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 403,
    icon: Network
  },
  {
    id: 'l4-got',
    title: "Graph of Thoughts (GoT)",
    subtitle: "Pensiero Non Lineare",
    body: "Un'evoluzione del ToT. I pensieri sono strutturati in un DAG (Directed Acyclic Graph), un grafo dove le informazioni scorrono in una sola direzione senza cicli infiniti, ma permettendo ramificazioni e unioni complesse.",
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    imageSeed: 404,
    icon: GitGraph
  },
  {
    id: 'l4-step-back',
    title: "Step-Back Prompting",
    subtitle: "Astrazione Concettuale",
    body: "Prima di risolvere un problema specifico, l'IA viene istruita a fare un passo indietro e identificare i principi generali (fisici, logici, legali) che governano il problema.",
    bullets: [
      "Step 1: Astrazione ('Quali sono i principi di aerodinamica?').",
      "Step 2: Grounding (Usa quei principi come contesto).",
      "Step 3: Risoluzione (Applica i principi al problema specifico).",
      "Risultato: Meno errori logici in compiti STEM."
    ],
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    imageSeed: 405,
    icon: ArrowDownCircle
  },
  {
    id: 'l4-ssr',
    title: "Socratic Self-Refine (SSR)",
    subtitle: "Verifica Chirurgica",
    body: "Un metodo di autocorrezione dove l'IA scompone la sua risposta in coppie Domanda-Risposta e stima la propria confidenza su ogni singolo passaggio.",
    cards: [
      {
        title: "Stima Confidenza",
        description: "Quanto sei sicuro?",
        detailedText: "L'IA assegna una % di certezza a ogni affermazione. Se <70%, scatta la revisione."
      },
      {
        title: "Raffinamento Mirato",
        description: "Correggi solo l'errore.",
        detailedText: "Invece di rigenerare tutto, l'IA corregge solo la frase o il passaggio logico debole."
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 406,
    icon: CheckCircle2
  },
  {
    id: 'l4-rag',
    title: "Advanced RAG",
    subtitle: "Memoria Esterna",
    body: "L'IA non lavora più da sola. Il RAG (Retrieval Augmented Generation) recupera dati aziendali o news recenti. Nel 2025 usiamo tecniche avanzate come il GraphRAG.",
    cards: [
      {
        title: "Query Rewriting",
        description: "Ottimizzazione domanda.",
        detailedText: "L'IA riscrive la domanda dell'utente per renderla più comprensibile al motore di ricerca."
      },
      {
        title: "Routing",
        description: "Direzionamento.",
        detailedText: "L'IA decide quale database consultare (es. 'Archivio Legale' vs 'Manuale Tecnico') in base alla domanda."
      },
      {
        title: "GraphRAG",
        description: "Connessioni.",
        detailedText: "Usa Knowledge Graphs per capire le relazioni tra concetti, non solo la similarità delle parole."
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 407,
    icon: Database
  },
  {
    id: 'l4-react',
    title: "ReAct: Reasoning + Acting",
    subtitle: "L'IA che Agisce",
    body: "Il paradigma che trasforma l'IA in Agente. Non si limita a parlare, ma usa strumenti (Tool Use) in un loop continuo.",
    bullets: [
      "Thought: L'IA pianifica ('Devo cercare il meteo').",
      "Action: L'IA esegue un comando ('API.getWeather').",
      "Observation: L'IA legge il risultato ('Piove').",
      "Response: L'IA risponde all'utente ('Prendi l'ombrello')."
    ],
    layout: SlideLayout.SPLIT_IMAGE_LEFT,
    imageSeed: 408,
    icon: Bot
  },
  {
    id: 'l4-ape',
    title: "APE: Automatic Prompt Engineer",
    subtitle: "Meta-Prompting",
    body: "Chi scrive i prompt migliori? Un'altra IA. APE usa un LLM 'generatore' per creare varianti di prompt e un LLM 'valutatore' per testarle e scegliere la migliore.",
    layout: SlideLayout.CENTERED_TEXT,
    imageSeed: 409,
    icon: Cpu
  },
  {
    id: 'l4-dop-case',
    title: "Case Study: Cinematography",
    subtitle: "Applicazione Pratica sul Set",
    body: "Come un Direttore della Fotografia (DoP) usa queste tecniche avanzate nel 2025.",
    cards: [
      {
        title: "ToT: Blocking",
        description: "Pianificazione Scena.",
        detailedText: "Usa Tree of Thoughts per esplorare 3 diverse coreografie di movimento della camera, valutando pro e contro di ognuna prima di girare."
      },
      {
        title: "Step-Back: Estetica",
        description: "Principi Visivi.",
        detailedText: "Chiede all'IA i 'principi psicologici dell'illuminazione Noir' (astrazione) prima di chiedere dove piazzare le luci (dettaglio)."
      },
      {
        title: "ReAct: Luci DMX",
        description: "Controllo Live.",
        detailedText: "L'IA controlla le luci del set in tempo reale. 'Thought: La scena è troppo scura. Action: Increase Dimmer Channel 4 by 20%.'"
      }
    ],
    layout: SlideLayout.GRID_CARDS,
    imageSeed: 410,
    icon: Film
  },
  
  // NEW THEORY SLIDE BEFORE EXERCISE 7
  {
    id: 'l4-multi-agent-theory',
    title: "Ragionamento Collettivo",
    subtitle: "Multi-Agent Debate",
    body: "Più LLM possono lavorare insieme come una 'società di menti'. Assegnando ruoli diversi (es. un Creativo e un Critico) e facendoli dibattere, la soluzione finale è spesso superiore a quella di un singolo modello isolato.",
    layout: SlideLayout.SPLIT_IMAGE_RIGHT,
    imageSeed: 411,
    icon: Users
  },

  // EXERCISE 7 - ADVANCED
  {
    id: 'l4-ex-1',
    title: "Esercizio: Multi-Agent Debate",
    subtitle: "Progettazione di Sistema",
    body: "Devi creare una campagna controversa. Progetta un sistema con 3 Agenti IA che dibattono per raffinare l'idea basandosi sulla teoria del ragionamento collettivo.",
    solution: "Agente A (Il Creativo): Propone idee estreme e rischiose.\nAgente B (Il Legale): Boccia tutto ciò che rischia cause o ban.\nAgente C (Il Moderatore): Sintetizza le posizioni trovando il compromesso tra audacia e sicurezza.\nLoop: A propone -> B critica -> C sintetizza -> A migliora.",
    layout: SlideLayout.EXERCISE,
    imageSeed: 450,
    icon: Users
  },

  {
    id: 'final-conclusion',
    title: "Conclusione",
    subtitle: "Il Rinascimento Creativo",
    body: "Non stiamo sostituendo l'uomo. Lo stiamo liberando dalla fatica dell'esecuzione per permettergli di concentrarsi sulla pura ideazione. Buon volo, Piloti.",
    layout: SlideLayout.CONCLUSION,
    imageSeed: 310,
    icon: Sparkles
  }
];
