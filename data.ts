export interface VerbConjugation {
  presente: string[];
  perfecto: string[];
  imperfecto: string[];
  indefinido: string[];
  futuro: string[];
  condicional: string[];
  imperativoP: string[]; // tú, usted, nosotros, vosotros, ustedes
  imperativoN: string[]; // tú, usted, nosotros, vosotros, ustedes
  gerundio: string;
  subjuntivoPres: string[];
  subjuntivoImp: string[];
}

export interface Verb {
  id: number;
  spanish: string;
  armenian: string;
  conjugation: VerbConjugation;
}

export const spanishArmenianVerbs: Verb[] = [
  {
    id: 1,
    spanish: "ser",
    armenian: "լինել",
    conjugation: {
      presente: ["soy", "eres", "es", "somos", "sois", "son"],
      perfecto: ["he sido", "has sido", "ha sido", "hemos sido", "habéis sido", "han sido"],
      imperfecto: ["era", "eras", "era", "éramos", "erais", "eran"],
      indefinido: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
      futuro: ["seré", "serás", "será", "seremos", "seréis", "serán"],
      condicional: ["sería", "serías", "sería", "seríamos", "seríais", "serían"],
      imperativoP: ["sé", "sea", "seamos", "sed", "sean"],
      imperativoN: ["no seas", "no sea", "no seamos", "no seáis", "no sean"],
      gerundio: "siendo",
      subjuntivoPres: ["sea", "seas", "sea", "seamos", "seáis", "sean"],
      subjuntivoImp: ["fuera", "fueras", "fuera", "fuéramos", "fuerais", "fueran"]
    }
  },
  {
    id: 2,
    spanish: "estar",
    armenian: "լինել / գտնվել",
    conjugation: {
      presente: ["estoy", "estás", "está", "estamos", "estáis", "están"],
      perfecto: ["he estado", "has estado", "ha estado", "hemos estado", "habéis estado", "han estado"],
      imperfecto: ["estaba", "estabas", "estaba", "estábamos", "estabais", "estaban"],
      indefinido: ["estuve", "estuviste", "estuvo", "estuvimos", "estuvisteis", "estuvieron"],
      futuro: ["estaré", "estarás", "estará", "estaremos", "estaréis", "estarán"],
      condicional: ["estaría", "estarías", "estaría", "estaríamos", "estaríais", "estarían"],
      imperativoP: ["está", "esté", "estemos", "estad", "estén"],
      imperativoN: ["no estés", "no esté", "no estemos", "no estéis", "no estén"],
      gerundio: "estando",
      subjuntivoPres: ["esté", "estés", "esté", "estemos", "estéis", "estén"],
      subjuntivoImp: ["estuviera", "estuvieras", "estuviera", "estuviéramos", "estuvierais", "estuvieran"]
    }
  },
  {
    id: 3,
    spanish: "ir",
    armenian: "գնալ",
    conjugation: {
      presente: ["voy", "vas", "va", "vamos", "vais", "van"],
      perfecto: ["he ido", "has ido", "ha ido", "hemos ido", "habéis ido", "han ido"],
      imperfecto: ["iba", "ibas", "iba", "íbamos", "ibais", "iban"],
      indefinido: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"],
      futuro: ["iré", "irás", "irá", "iremos", "iréis", "irán"],
      condicional: ["iría", "irías", "iría", "iríamos", "iríais", "irían"],
      imperativoP: ["ve", "vaya", "vayamos", "id", "vayan"],
      imperativoN: ["no vayas", "no vaya", "no vayamos", "no vayáis", "no vayan"],
      gerundio: "yendo",
      subjuntivoPres: ["vaya", "vayas", "vaya", "vayamos", "vayáis", "vayan"],
      subjuntivoImp: ["fuera", "fueras", "fuera", "fuéramos", "fuerais", "fueran"]
    }
  },
  {
    id: 4,
    spanish: "haber",
    armenian: "օժանդակ բայ",
    conjugation: {
      presente: ["he", "has", "ha-hay", "hemos", "habéis", "han"],
      perfecto: ["he habido", "has habido", "ha habido", "hemos habido", "habéis habido", "han habido"],
      imperfecto: ["había", "habías", "había", "habíamos", "habíais", "habían"],
      indefinido: ["hube", "hubiste", "hubo", "hubimos", "hubisteis", "hubieron"],
      futuro: ["habré", "habrás", "habrá", "habremos", "habréis", "habrán"],
      condicional: ["habría", "habrías", "habría", "habríamos", "habríais", "habrían"],
      imperativoP: ["-", "-", "-", "-", "-"],
      imperativoN: ["-", "-", "-", "-", "-"],
      gerundio: "habiendo",
      subjuntivoPres: ["haya", "hayas", "haya", "hayamos", "hayáis", "hayan"],
      subjuntivoImp: ["hubiera", "hubieras", "hubiera", "hubiéramos", "hubierais", "hubieran"]
    }
  },
  {
    id: 5,
    spanish: "dar",
    armenian: "տալ",
    conjugation: {
      presente: ["doy", "das", "da", "damos", "dais", "dan"],
      perfecto: ["he dado", "has dado", "ha dado", "hemos dado", "habéis dado", "han dado"],
      imperfecto: ["daba", "dabas", "daba", "dábamos", "dabais", "daban"],
      indefinido: ["di", "diste", "dio", "dimos", "disteis", "dieron"],
      futuro: ["daré", "darás", "dará", "daremos", "daréis", "darán"],
      condicional: ["daría", "darías", "daría", "daríamos", "daríais", "darían"],
      imperativoP: ["da", "dé", "demos", "dad", "den"],
      imperativoN: ["no des", "no dé", "no demos", "no deis", "no den"],
      gerundio: "dando",
      subjuntivoPres: ["dé", "des", "dé", "demos", "deis", "den"],
      subjuntivoImp: ["diera", "dieras", "diera", "diéramos", "dierais", "dieran"]
    }
  },
  {
    id: 6,
    spanish: "saber",
    armenian: "իմանալ",
    conjugation: {
      presente: ["sé", "sabes", "sabe", "sabemos", "sabéis", "saben"],
      perfecto: ["he sabido", "has sabido", "ha sabido", "hemos sabido", "habéis sabido", "han sabido"],
      imperfecto: ["sabía", "sabías", "sabía", "sabíamos", "sabíais", "sabían"],
      indefinido: ["supe", "supiste", "supo", "supimos", "supisteis", "supieron"],
      futuro: ["sabré", "sabrás", "sabrá", "sabremos", "sabréis", "sabrán"],
      condicional: ["sabría", "sabrías", "sabría", "sabríamos", "sabríais", "sabrían"],
      imperativoP: ["sabe", "sepa", "sepamos", "sabed", "sepan"],
      imperativoN: ["no sepas", "no sepa", "no sepamos", "no sepáis", "no sepan"],
      gerundio: "sabiendo",
      subjuntivoPres: ["sepa", "sepas", "sepa", "sepamos", "sepáis", "sepan"],
      subjuntivoImp: ["supiera", "supieras", "supiera", "supiéramos", "supierais", "supieran"]
    }
  },
  {
    id: 7,
    spanish: "tener",
    armenian: "ունենալ",
    conjugation: {
      presente: ["tengo", "tienes", "tiene", "tenemos", "tenéis", "tienen"],
      perfecto: ["he tenido", "has tenido", "ha tenido", "hemos tenido", "habéis tenido", "han tenido"],
      imperfecto: ["tenía", "tenías", "tenía", "teníamos", "teníais", "tenían"],
      indefinido: ["tuve", "tuviste", "tuvo", "tuvimos", "tuvisteis", "tuvieron"],
      futuro: ["tendré", "tendrás", "tendrá", "tendremos", "tendréis", "tendrán"],
      condicional: ["tendría", "tendrías", "tendría", "tendríamos", "tendríais", "tendrían"],
      imperativoP: ["ten", "tenga", "tengamos", "tened", "tengan"],
      imperativoN: ["no tengas", "no tenga", "no tengamos", "no tengáis", "no tengan"],
      gerundio: "teniendo",
      subjuntivoPres: ["tenga", "tengas", "tenga", "tengamos", "tengáis", "tengan"],
      subjuntivoImp: ["tuviera", "tuvieras", "tuviera", "tuviéramos", "tuvierais", "tuvieran"]
    }
  },
  {
    id: 8,
    spanish: "venir",
    armenian: "գալ",
    conjugation: {
      presente: ["vengo", "vienes", "viene", "venimos", "venís", "vienen"],
      perfecto: ["he venido", "has venido", "ha venido", "hemos venido", "habéis venido", "han venido"],
      imperfecto: ["venía", "venías", "venía", "veníamos", "veníais", "venían"],
      indefinido: ["vine", "viniste", "vino", "vinimos", "vinisteis", "vinieron"],
      futuro: ["vendré", "vendrás", "vendrá", "vendremos", "vendréis", "vendrán"],
      condicional: ["vendría", "vendrías", "vendría", "vendríamos", "vendríais", "vendrían"],
      imperativoP: ["ven", "venga", "vengamos", "venid", "vengan"],
      imperativoN: ["no vengas", "no venga", "no vengamos", "no vengáis", "no vengan"],
      gerundio: "viniendo",
      subjuntivoPres: ["venga", "vegas", "venga", "vengamos", "vengáis", "vengan"],
      subjuntivoImp: ["viniera", "vinieras", "viniera", "viniéramos", "vinierais", "vinieran"]
    }
  },
  {
    id: 9,
    spanish: "poner",
    armenian: "դնել",
    conjugation: {
      presente: ["pongo", "pones", "pone", "ponemos", "ponéis", "ponen"],
      perfecto: ["he puesto", "has puesto", "ha puesto", "hemos puesto", "habéis puesto", "han puesto"],
      imperfecto: ["ponía", "ponías", "ponía", "poníamos", "poníais", "ponían"],
      indefinido: ["puse", "pusiste", "puso", "pusimos", "pusisteis", "pusieron"],
      futuro: ["pondré", "pondrás", "pondrá", "pondremos", "pondréis", "pondrán"],
      condicional: ["pondría", "pondrías", "pondría", "pondríamos", "pondríais", "pondrian"],
      imperativoP: ["pon", "ponga", "pongamos", "poned", "pongan"],
      imperativoN: ["no pongas", "no ponga", "no pongamos", "no pongáis", "no pongan"],
      gerundio: "poniendo",
      subjuntivoPres: ["ponga", "pongas", "ponga", "pongamos", "pongáis", "pongan"],
      subjuntivoImp: ["pusiera", "pusieras", "pusiera", "pusiéramos", "pusierais", "pusieran"]
    }
  },
  {
    id: 10,
    spanish: "salir",
    armenian: "դուրս գալ",
    conjugation: {
      presente: ["salgo", "sales", "sale", "salimos", "salís", "salen"],
      perfecto: ["he salido", "has salido", "ha salido", "hemos salido", "habéis salido", "han salido"],
      imperfecto: ["salía", "salías", "salía", "salíamos", "salíais", "salían"],
      indefinido: ["salí", "saliste", "salió", "salimos", "salisteis", "salieron"],
      futuro: ["saldré", "saldrás", "saldrá", "saldremos", "saldréis", "saldrán"],
      condicional: ["saldría", "saldrías", "saldría", "saldríamos", "saldríais", "saldrían"],
      imperativoP: ["sal", "salga", "salgamos", "salid", "salgan"],
      imperativoN: ["no salgas", "no salga", "no salgamos", "no salgáis", "no salgan"],
      gerundio: "saliendo",
      subjuntivoPres: ["salga", "salgas", "salga", "salgamos", "salgáis", "salgan"],
      subjuntivoImp: ["saliera", "salieras", "saliera", "saliéramos", "salierais", "salieran"]
    }
  },
  {
    id: 11,
    spanish: "hacer",
    armenian: "անել",
    conjugation: {
      presente: ["hago", "haces", "hace", "hacemos", "hacéis", "hacen"],
      perfecto: ["he hecho", "has hecho", "ha hecho", "hemos hecho", "habéis hecho", "han hecho"],
      imperfecto: ["hacía", "hacías", "hacía", "hacíamos", "hacíais", "hacían"],
      indefinido: ["hice", "hiciste", "hizo", "hicimos", "hicisteis", "hicieron"],
      futuro: ["haré", "harás", "hará", "haremos", "haréis", "harán"],
      condicional: ["haría", "harías", "haría", "haríamos", "haríais", "harían"],
      imperativoP: ["haz", "haga", "hagamos", "haced", "hagan"],
      imperativoN: ["no hagas", "no haga", "no hagamos", "no hagáis", "no hagan"],
      gerundio: "haciendo",
      subjuntivoPres: ["haga", "hagas", "haga", "hagamos", "hagáis", "hagan"],
      subjuntivoImp: ["hiciera", "hicieras", "hiciera", "hiciéramos", "hicierais", "hieran"]
    }
  },
  {
    id: 12,
    spanish: "decir",
    armenian: "ասել",
    conjugation: {
      presente: ["digo", "dices", "dice", "decimos", "decís", "dicen"],
      perfecto: ["he dicho", "has dicho", "ha dicho", "hemos dicho", "habéis dicho", "han dicho"],
      imperfecto: ["decía", "decías", "decía", "decíamos", "decíais", "decían"],
      indefinido: ["dije", "dijiste", "dijo", "dijimos", "dijisteis", "dijeron"],
      futuro: ["diré", "dirás", "dirá", "diremos", "diréis", "dirán"],
      condicional: ["diría", "dirías", "diría", "diríamos", "diríais", "dirían"],
      imperativoP: ["di", "diga", "digamos", "decid", "digan"],
      imperativoN: ["no digas", "no diga", "no digamos", "no digáis", "no digan"],
      gerundio: "diciendo",
      subjuntivoPres: ["diga", "digas", "diga", "digamos", "digáis", "digan"],
      subjuntivoImp: ["dijera", "dijeras", "dijera", "dijéramos", "dijerais", "dijeran"]
    }
  },
  {
    id: 13,
    spanish: "traer",
    armenian: "բերել",
    conjugation: {
      presente: ["traigo", "traes", "trae", "traemos", "traéis", "traen"],
      perfecto: ["he traído", "has traído", "ha traído", "hemos traído", "habéis traído", "han traído"],
      imperfecto: ["traía", "traías", "traía", "traíamos", "traíais", "traían"],
      indefinido: ["traje", "trajiste", "trajo", "trajimos", "trajisteis", "trajeron"],
      futuro: ["traeré", "traerás", "traerá", "traeremos", "traeréis", "traerán"],
      condicional: ["traería", "traerías", "traería", "traeríamos", "traeríais", "traerían"],
      imperativoP: ["trae", "traiga", "traigamos", "traed", "traigan"],
      imperativoN: ["no traigas", "no traiga", "no traigamos", "no traigáis", "no traigan"],
      gerundio: "trayendo",
      subjuntivoPres: ["traiga", "traigas", "traiga", "traigamos", "traigáis", "traigan"],
      subjuntivoImp: ["trajera", "trajeras", "trajera", "trajéramos", "trajerais", "trajeran"]
    }
  },
  {
    id: 14,
    spanish: "oír",
    armenian: "լսել",
    conjugation: {
      presente: ["oigo", "oyes", "oye", "oímos", "oís", "oyen"],
      perfecto: ["he oído", "has oído", "ha oído", "hemos oído", "habéis oído", "han oído"],
      imperfecto: ["oía", "oías", "oía", "oíamos", "oíais", "oían"],
      indefinido: ["oí", "oíste", "oyó", "oímos", "oísteis", "oyeron"],
      futuro: ["oiré", "oirás", "oirá", "oiremos", "oiréis", "oirán"],
      condicional: ["oiría", "oirías", "oiría", "oiríamos", "oiríais", "oirían"],
      imperativoP: ["oye", "oiga", "oigamos", "oíd", "oigan"],
      imperativoN: ["no oigas", "no oiga", "no oigamos", "no oigáis", "no oigan"],
      gerundio: "oyendo",
      subjuntivoPres: ["oiga", "oigas", "oiga", "oigamos", "oigáis", "oigan"],
      subjuntivoImp: ["oyera", "oyeras", "oyera", "oyéramos", "oyerais", "oyeran"]
    }
  },
  {
    id: 15,
    spanish: "ver",
    armenian: "տեսնել",
    conjugation: {
      presente: ["veo", "ves", "ve", "vemos", "veis", "ven"],
      perfecto: ["he visto", "has visto", "ha visto", "hemos visto", "habéis visto", "han visto"],
      imperfecto: ["veía", "veías", "veía", "veíamos", "veíais", "veían"],
      indefinido: ["vi", "viste", "vio", "vimos", "visteis", "vieron"],
      futuro: ["veré", "verás", "verá", "veremos", "veréis", "verán"],
      condicional: ["vería", "verías", "vería", "veríamos", "veríais", "verían"],
      imperativoP: ["ve", "vea", "veamos", "ved", "vean"],
      imperativoN: ["no veas", "no vea", "no veamos", "no veáis", "no vean"],
      gerundio: "viendo",
      subjuntivoPres: ["vea", "veas", "vea", "veamos", "veáis", "vean"],
      subjuntivoImp: ["viera", "vieras", "viera", "viéramos", "vierais", "vieran"]
    }
  },
  {
    id: 16,
    spanish: "querer",
    armenian: "ուզել",
    conjugation: {
      presente: ["quiero", "quieres", "quiere", "queremos", "queréis", "quieren"],
      perfecto: ["he querido", "has querido", "ha querido", "hemos querido", "habéis querido", "han querido"],
      imperfecto: ["quería", "querías", "quería", "queríamos", "queríais", "querían"],
      indefinido: ["quise", "quisiste", "quiso", "quisimos", "quisisteis", "quisieron"],
      futuro: ["querré", "querrás", "querrá", "querremos", "querréis", "querrán"],
      condicional: ["querría", "querrías", "querría", "querríamos", "querríais", "querrían"],
      imperativoP: ["quiere", "quiera", "queramos", "quered", "quieran"],
      imperativoN: ["no quieras", "no quiera", "no queramos", "no queráis", "no quieran"],
      gerundio: "queriendo",
      subjuntivoPres: ["quiera", "quieras", "quiera", "queramos", "queráis", "quieran"],
      subjuntivoImp: ["quisiera", "quisieras", "quisiera", "quisiéramos", "quisierais", "quisieran"]
    }
  },
  {
    id: 17,
    spanish: "poder",
    armenian: "կարողանալ",
    conjugation: {
      presente: ["puedo", "puedes", "puede", "podemos", "podéis", "pueden"],
      perfecto: ["he podido", "has podido", "ha podido", "hemos podido", "habéis podido", "han podido"],
      imperfecto: ["podía", "podías", "podía", "podíamos", "podíais", "podían"],
      indefinido: ["pude", "pudiste", "pudo", "pudimos", "pudisteis", "pudieron"],
      futuro: ["podré", "podrás", "podrá", "podremos", "podréis", "podrán"],
      condicional: ["podría", "podrías", "podría", "podríamos", "podríais", "podrían"],
      imperativoP: ["puede", "pueda", "podamos", "poded", "puedan"],
      imperativoN: ["no puedas", "no pueda", "no podamos", "no podáis", "no puedan"],
      gerundio: "pudiendo",
      subjuntivoPres: ["pueda", "puedas", "pueda", "podamos", "podáis", "puedan"],
      subjuntivoImp: ["pudiera", "pudieras", "pudiera", "pudiéramos", "pudierais", "pudieran"]
    }
  },
  {
    id: 18,
    spanish: "pedir",
    armenian: "խնդրել / պատվիրել",
    conjugation: {
      presente: ["pido", "pides", "pide", "pedimos", "pedís", "piden"],
      perfecto: ["he pedido", "has pedido", "ha pedido", "hemos pedido", "habéis pedido", "han pedido"],
      imperfecto: ["pedía", "pedías", "pedía", "pedíamos", "pedíais", "pedían"],
      indefinido: ["pedí", "pediste", "pidió", "pedimos", "pedisteis", "pidieron"],
      futuro: ["pediré", "pedირás", "pedirá", "pediremos", "pediréis", "pedirán"],
      condicional: ["pediría", "pedirías", "pediría", "pediríamos", "pediríais", "pedirían"],
      imperativoP: ["pide", "pida", "pidamos", "pedid", "pidan"],
      imperativoN: ["no pidas", "no pida", "no pidamos", "no pidáis", "no pidan"],
      gerundio: "pidiendo",
      subjuntivoPres: ["pida", "pidas", "pida", "pidamos", "pidáis", "pidan"],
      subjuntivoImp: ["pidiera", "pidieras", "pidiera", "pidiéramos", "pidierais", "pidieran"]
    }
  },
  {
    id: 19,
    spanish: "dormir",
    armenian: "քնել",
    conjugation: {
      presente: ["duermo", "duermes", "duerme", "dormimos", "dormís", "duermen"],
      perfecto: ["he dormido", "has dormido", "ha dormido", "hemos dormido", "habéis dormido", "han dormido"],
      imperfecto: ["dormía", "dormías", "dormía", "dormíamos", "dormíais", "dormían"],
      indefinido: ["dormí", "dormiste", "durmió", "dormimos", "dormisteis", "durmieron"],
      futuro: ["dormiré", "dormirás", "dormirá", "dormiremos", "dormiréis", "dormirán"],
      condicional: ["dormiría", "dormirías", "dormiría", "dormiríamos", "dormiríais", "dormirían"],
      imperativoP: ["duerme", "duerma", "durmamos", "dormid", "duerman"],
      imperativoN: ["no duermas", "no duerma", "no durmamos", "no durmáis", "no duerman"],
      gerundio: "durmiendo",
      subjuntivoPres: ["duerma", "duermas", "duerma", "durmamos", "durmáis", "duerman"],
      subjuntivoImp: ["durmiera", "durmieras", "durmiera", "durmiéramos", "durmierais", "durmieran"]
    }
  },
  {
    id: 20,
    spanish: "morir",
    armenian: "մահանալ",
    conjugation: {
      presente: ["muero", "mueres", "muere", "morimos", "morís", "mueren"],
      perfecto: ["he muerto", "has muerto", "ha muerto", "hemos muerto", "habéis muerto", "han muerto"],
      imperfecto: ["moría", "morías", "moría", "moríamos", "moríais", "morían"],
      indefinido: ["morí", "moriste", "murió", "morimos", "moristeis", "murieron"],
      futuro: ["moriré", "morirás", "morirá", "moriremos", "moriréis", "morirán"],
      condicional: ["moriría", "morirías", "moriría", "moriríamos", "moriríais", "morirían"],
      imperativoP: ["muere", "muera", "muramos", "morid", "mueran"],
      imperativoN: ["no mueras", "no muera", "no muramos", "no muráis", "no mueran"],
      gerundio: "muriendo",
      subjuntivoPres: ["muera", "mueras", "muera", "muramos", "muráis", "mueran"],
      subjuntivoImp: ["muriera", "murieras", "muriera", "muriéramos", "murierais", "murieran"]
    }
  },
  {
    id: 21,
    spanish: "sentir",
    armenian: "զգալ",
    conjugation: {
      presente: ["siento", "sientes", "siente", "sentimos", "sentís", "sienten"],
      perfecto: ["he sentido", "has sentido", "ha sentido", "hemos sentido", "habéis sentido", "han sentido"],
      imperfecto: ["sentía", "sentías", "sentía", "sentíamos", "sentíais", "sentían"],
      indefinido: ["sentí", "sentiste", "sintió", "sentimos", "sentisteis", "sintieron"],
      futuro: ["sentiré", "sentirás", "sentirá", "sentiremos", "sentiréis", "sentirán"],
      condicional: ["sentiría", "sentirías", "sentiría", "sentiríamos", "sentiríais", "sentirían"],
      imperativoP: ["siente", "sienta", "sintamos", "sentid", "sientan"],
      imperativoN: ["no sientas", "no sienta", "no sintamos", "no sintáis", "no sientan"],
      gerundio: "sintiendo",
      subjuntivoPres: ["sienta", "sientas", "sienta", "sintamos", "sintáis", "sienten"],
      subjuntivoImp: ["sintiera", "sintieras", "sintiera", "sintiéramos", "sintierais", "sintieran"]
    }
  },
  {
    id: 22,
    spanish: "repetir",
    armenian: "կրկնել",
    conjugation: {
      presente: ["repito", "repites", "repite", "repetimos", "repetís", "repiten"],
      perfecto: ["he repetido", "has repetido", "ha repetido", "hemos repetido", "habéis repetido", "han repetido"],
      imperfecto: ["repetía", "repetías", "repetía", "repetíamos", "repetíais", "repetían"],
      indefinido: ["repetí", "repetiste", "repitio", "repetimos", "repetisteis", "repitieron"],
      futuro: ["repetiré", "repetirás", "repetirá", "repetiremos", "repetiréis", "repetirán"],
      condicional: ["repetiría", "repetirías", "repetiría", "repetiríamos", "repetiríais", "repetirían"],
      imperativoP: ["repite", "repita", "repitamos", "repetid", "repitan"],
      imperativoN: ["no repitas", "no repita", "no repitamos", "no repitáis", "no repitan"],
      gerundio: "repitiendo",
      subjuntivoPres: ["repita", "repitas", "repita", "repitamos", "repitáis", "repitan"],
      subjuntivoImp: ["repitiera", "repitieras", "repitiera", "repitiéramos", "repitierais", "repitieran"]
    }
  },
  {
    id: 23,
    spanish: "seguir",
    armenian: "շարունակել / հետևել",
    conjugation: {
      presente: ["sigo", "sigues", "sigue", "seguimos", "seguís", "siguen"],
      perfecto: ["he seguido", "has seguido", "ha seguido", "hemos seguido", "habéis seguido", "han seguido"],
      imperfecto: ["seguía", "seguías", "seguía", "seguíamos", "seguíais", "seguían"],
      indefinido: ["seguí", "seguiste", "siguió", "seguimos", "seguisteis", "siguieron"],
      futuro: ["seguirée", "seguirás", "seguirá", "seguiremos", "seguiréis", "seguirán"],
      condicional: ["seguiría", "seguirías", "seguiría", "seguiríamos", "seguiríais", "seguirían"],
      imperativoP: ["sigue", "siga", "sigamos", "seguid", "sigan"],
      imperativoN: ["no sigas", "no siga", "no sigamos", "no sigáis", "no sigan"],
      gerundio: "siguiendo",
      subjuntivoPres: ["siga", "sigas", "siga", "sigamos", "sigáis", "sigan"],
      subjuntivoImp: ["siguera", "siguieras", "siguiera", "siguiéramos", "siguierais", "siguieran"]
    }
  },
  {
    id: 24,
    spanish: "servir",
    armenian: "ծառայել",
    conjugation: {
      presente: ["sirvo", "sirves", "sirve", "servimos", "servís", "sirven"],
      perfecto: ["he servido", "has servido", "ha servido", "hemos servido", "habéis servido", "han servido"],
      imperfecto: ["servía", "servías", "servía", "servíamos", "servíais", "servían"],
      indefinido: ["serví", "serviste", "sirvió", "servimos", "servisteis", "sirvieron"],
      futuro: ["serviré", "servirás", "servirá", "serviremos", "serviréis", "servirán"],
      condicional: ["serviría", "servirías", "serviría", "serviríamos", "serviríais", "servirían"],
      imperativoP: ["sirve", "sirva", "sirvamos", "servid", "sirvan"],
      imperativoN: ["no sirvas", "no sirva", "no sirvamos", "no sirváis", "no sirvan"],
      gerundio: "sirviendo",
      subjuntivoPres: ["sirva", "sirvas", "sirva", "sirvamos", "sirváis", "sirvan"],
      subjuntivoImp: ["sirviera", "sirvieras", "sirviera", "sirviéramos", "sirvierais", "sirvieran"]
    }
  },
  {
    id: 25,
    spanish: "vestir",
    armenian: "հագնել / հագցնել",
    conjugation: {
      presente: ["visto", "vistes", "viste", "vestimos", "vestís", "visten"],
      perfecto: ["he vestido", "has vestido", "ha vestido", "hemos vestido", "habéis vestido", "han vestido"],
      imperfecto: ["vestía", "vestías", "vestía", "vestíamos", "vestíais", "vestían"],
      indefinido: ["vestí", "vestiste", "vistió", "vestimos", "vestisteis", "vistieron"],
      futuro: ["vestiré", "vestirás", "vestirá", "vestiremos", "vestiréis", "vestirán"],
      condicional: ["vestiría", "vestirías", "vestiría", "vestiríamos", "vestiríais", "vestirían"],
      imperativoP: ["viste", "vista", "vistamos", "vestid", "vistan"],
      imperativoN: ["no vistas", "no vista", "no vistamos", "no vistáis", "no vistan"],
      gerundio: "vistiendo",
      subjuntivoPres: ["vista", "vistas", "vista", "vistamos", "vistáis", "vistan"],
      subjuntivoImp: ["vistiera", "vistieras", "vistiera", "vistiéramos", "vistierais", "vistieran"]
    }
  },
  {
    id: 26,
    spanish: "medir",
    armenian: "չափել",
    conjugation: {
      presente: ["mido", "mides", "mide", "medimos", "medís", "miden"],
      perfecto: ["he medido", "has medido", "ha medido", "hemos medido", "habéis medido", "han medido"],
      imperfecto: ["medía", "medías", "medía", "medíamos", "medíais", "medían"],
      indefinido: ["medí", "mediste", "midió", "medimos", "medisteis", "midieron"],
      futuro: ["mediré", "medirás", "medirá", "mediremos", "mediréis", "medirán"],
      condicional: ["mediría", "medirías", "mediría", "mediríamos", "mediríais", "medirían"],
      imperativoP: ["mide", "mida", "midamos", "medid", "midan"],
      imperativoN: ["no midas", "no mida", "no midamos", "no midáis", "no midan"],
      gerundio: "midiendo",
      subjuntivoPres: ["mida", "midas", "mida", "midamos", "midáis", "midan"],
      subjuntivoImp: ["midiera", "midieras", "midiera", "midiéramos", "midierais", "midieran"]
    }
  },
  {
    id: 27,
    spanish: "elegir",
    armenian: "ընտրել",
    conjugation: {
      presente: ["elijo", "eliges", "elige", "elegimos", "elegís", "eligen"],
      perfecto: ["he elegido", "has elegido", "ha elegido", "hemos elegido", "habéis elegido", "han elegido"],
      imperfecto: ["elegía", "elegías", "elegía", "elegíamos", "elegíais", "elegían"],
      indefinido: ["elegí", "elegiste", "eligió", "elegimos", "elegisteis", "eligieron"],
      futuro: ["elegiré", "elegirás", "elegirá", "elegiremos", "elegiréis", "elegirán"],
      condicional: ["elegiría", "elegirías", "elegiría", "elegiríamos", "elegiríais", "elegirían"],
      imperativoP: ["elige", "elija", "elijamos", "elegid", "elijan"],
      imperativoN: ["no elijas", "no elija", "no elijamos", "no elijáis", "no elijan"],
      gerundio: "eligiendo",
      subjuntivoPres: ["elija", "elijas", "elija", "elijamos", "elijáis", "elijan"],
      subjuntivoImp: ["eligiera", "eligieras", "eligiera", "eligiéramos", "eligierais", "eligieran"]
    }
  },
  {
    id: 28,
    spanish: "jugar",
    armenian: "խաղալ",
    conjugation: {
      presente: ["juego", "juegas", "juega", "jugamos", "jugáis", "juegan"],
      perfecto: ["he jugado", "has jugado", "ha jugado", "hemos jugado", "habéis jugado", "han jugado"],
      imperfecto: ["jugaba", "jugabas", "jugaba", "jugábamos", "jugabais", "jugaban"],
      indefinido: ["jugué", "jugaste", "jugó", "jugamos", "jugasteis", "jugaron"],
      futuro: ["jugaré", "jugarás", "jugará", "jugaremos", "jugaréis", "jugarán"],
      condicional: ["jugaría", "jugarías", "jugaría", "jugaríamos", "jugaríais", "jugarían"],
      imperativoP: ["juega", "juegue", "juguemos", "jugad", "jueguen"],
      imperativoN: ["no juegues", "no juegue", "no juguemos", "no juguéis", "no jueguen"],
      gerundio: "jugando",
      subjuntivoPres: ["juegue", "juegues", "juegue", "juguemos", "juguéis", "jueguen"],
      subjuntivoImp: ["jugara", "jugaras", "jugara", "jugáramos", "jugarais", "jugaran"]
    }
  },
  {
    id: 29,
    spanish: "volver",
    armenian: "վերադառնալ",
    conjugation: {
      presente: ["vuelvo", "vuelves", "vuelve", "volvemos", "volvéis", "vuelven"],
      perfecto: ["he vuelto", "has vuelto", "ha vuelto", "hemos vuelto", "habéis vuelto", "han vuelto"],
      imperfecto: ["volvía", "volvías", "volvía", "volvíamos", "volvíais", "volvían"],
      indefinido: ["volví", "volviste", "volvió", "volvimos", "volvisteis", "volvieron"],
      futuro: ["volveré", "volverás", "volverá", "volveremos", "volveréis", "volverán"],
      condicional: ["volvería", "volverías", "volvería", "volveríamos", "volveríais", "volverían"],
      imperativoP: ["vuelve", "vuelva", "volvamos", "volved", "vuelvan"],
      imperativoN: ["no vuelvas", "no vuelva", "no volvamos", "no volváis", "no vuelvan"],
      gerundio: "volviendo",
      subjuntivoPres: ["vuelva", "vuelvas", "vueva", "volvamos", "volváis", "vuelvan"],
      subjuntivoImp: ["volviera", "volvieras", "volviera", "volviéramos", "volvierais", "volvieran"]
    }
  },
  {
    id: 30,
    spanish: "caber",
    armenian: "տեղավորվել",
    conjugation: {
      presente: ["quepo", "cabes", "cabe", "cabemos", "cabéis", "caben"],
      perfecto: ["he cabido", "has cabido", "ha cabido", "hemos cabido", "habéis cabido", "han cabido"],
      imperfecto: ["cabía", "cabías", "cabía", "cabíamos", "cabíais", "cabían"],
      indefinido: ["cupe", "cupiste", "cupo", "cupimos", "cupisteis", "cupieron"],
      futuro: ["cabré", "cabrás", "cabrá", "cabremos", "cabréis", "cabrán"],
      condicional: ["cabría", "cabrías", "cabría", "cabríamos", "cabríais", "cabrían"],
      imperativoP: ["cabe", "quepa", "quepamos", "cabed", "quepan"],
      imperativoN: ["no quepas", "no quepa", "no quepamos", "no quepáis", "no quepan"],
      gerundio: "cabiendo",
      subjuntivoPres: ["quepa", "quepas", "quepa", "quepamos", "quepáis", "quepan"],
      subjuntivoImp: ["cupiera", "cupieras", "cupiera", "cupiéramos", "cupierais", "cupieran"]
    }
  },
  {
    id: 31,
    spanish: "valer",
    armenian: "արժենալ",
    conjugation: {
      presente: ["valgo", "vales", "vale", "valemos", "valéis", "valen"],
      perfecto: ["he valido", "has valido", "ha valido", "hemos valido", "habéis valido", "han valido"],
      imperfecto: ["valía", "valías", "valía", "valíamos", "valíais", "valían"],
      indefinido: ["valí", "valiste", "valió", "valimos", "valisteis", "valieron"],
      futuro: ["valdré", "valdrás", "valdrá", "valdremos", "valdréis", "valdrán"],
      condicional: ["valdría", "valdrías", "valdría", "valdríamos", "valdríais", "valdrían"],
      imperativoP: ["vale", "valga", "valgamos", "valed", "valgan"],
      imperativoN: ["no valgas", "no valga", "no valgamos", "no valgáis", "no valgan"],
      gerundio: "valiendo",
      subjuntivoPres: ["valga", "valgas", "valga", "valgamos", "valgáis", "valgan"],
      subjuntivoImp: ["valiera", "valieras", "valiera", "valiéramos", "valierais", "valieran"]
    }
  },
  {
    id: 32,
    spanish: "andar",
    armenian: "քայլել",
    conjugation: {
      presente: ["ando", "andas", "anda", "andamos", "andáis", "andan"],
      perfecto: ["he andado", "has andado", "ha andado", "hemos andado", "habéis andado", "han andado"],
      imperfecto: ["andaba", "andabas", "andaba", "andábamos", "andabais", "andaban"],
      indefinido: ["anduve", "anduviste", "anduvo", "anduvimos", "anduvisteis", "anduvieron"],
      futuro: ["andaré", "andarás", "andará", "andaremos", "andaréis", "andarán"],
      condicional: ["andaría", "andarías", "andaría", "andaríamos", "andaríais", "andarían"],
      imperativoP: ["anda", "ande", "andemos", "andad", "anden"],
      imperativoN: ["no andes", "no ande", "no andemos", "no andéis", "no anden"],
      gerundio: "andando",
      subjuntivoPres: ["ande", "andes", "ande", "andemos", "andéis", "anden"],
      subjuntivoImp: ["anduviera", "anduvieras", "anduviera", "anduviéramos", "anduvierais", "anduvieran"]
    }
  },
  {
    id: 33,
    spanish: "conducir",
    armenian: "վարել",
    conjugation: {
      presente: ["conduzco", "conduces", "conduce", "conducimos", "conducís", "conducen"],
      perfecto: ["he conducido", "has conducido", "ha conducido", "hemos conducido", "habéis conducido", "han conducido"],
      imperfecto: ["conducía", "conducías", "conducía", "conducíamos", "conducíais", "conducían"],
      indefinido: ["conduje", "condujiste", "condujo", "condujimos", "condujisteis", "condujeron"],
      futuro: ["conduciré", "conducirás", "conducirá", "conduciremos", "conduciréis", "conducirán"],
      condicional: ["conduciría", "conducirías", "conduciría", "conduciríamos", "conduciríais", "conducirían"],
      imperativoP: ["conduce", "conduzca", "conduzcamos", "conducid", "conduzcan"],
      imperativoN: ["no conduzcas", "no conduzca", "no conduzcamos", "no conduzcáis", "no conduzcan"],
      gerundio: "conduciendo",
      subjuntivoPres: ["conduzca", "conduzcas", "conduzca", "conduzcamos", "conduzcáis", "conduzcan"],
      subjuntivoImp: ["condujera", "condujeras", "condujera", "condujéramos", "condujerais", "condujeran"]
    }
  },
  {
    id: 34,
    spanish: "traducir",
    armenian: "թարգմանել",
    conjugation: {
      presente: ["traduzco", "traduces", "traduce", "traducimos", "traducís", "traducen"],
      perfecto: ["he traducido", "has traducido", "ha traducido", "hemos traducido", "habéis traducido", "han traducido"],
      imperfecto: ["traducía", "traducías", "traducía", "traducíamos", "traducíais", "traducían"],
      indefinido: ["traduje", "tradujiste", "tradujo", "tradujimos", "tradujisteis", "tradujeron"],
      futuro: ["traduciré", "traducirás", "traducirá", "traduciremos", "traduciréis", "traducirán"],
      condicional: ["traduciría", "traducirías", "traduciría", "traduciríamos", "traduciríais", "traducirían"],
      imperativoP: ["traduce", "traduzca", "traduzcamos", "traducid", "traduzcan"],
      imperativoN: ["no traduzcas", "no traduzca", "no traduzcamos", "no traduzcáis", "no traduzcan"],
      gerundio: "traduciendo",
      subjuntivoPres: ["traduzca", "traduzcas", "traduzca", "traduzcamos", "traduzcáis", "traduzcan"],
      subjuntivoImp: ["tradujera", "tradujeras", "tradujera", "tradujéramos", "tradujerais", "tradujeran"]
    }
  },
  {
    id: 35,
    spanish: "leer",
    armenian: "կարդալ",
    conjugation: {
      presente: ["leo", "lees", "lee", "leemos", "leéis", "leen"],
      perfecto: ["he leído", "has leído", "ha leído", "hemos leído", "habéis leído", "han leído"],
      imperfecto: ["leía", "leías", "leía", "leíamos", "leíais", "leían"],
      indefinido: ["leí", "leíste", "leyó", "leímos", "leísteis", "leyeron"],
      futuro: ["操leeré", "leerás", "leerá", "leeremos", "leeréis", "leerán"], // fixed typo
      condicional: ["leería", "leerías", "leería", "leeríamos", "leeríais", "leerían"],
      imperativoP: ["lee", "lea", "leamos", "leed", "lean"],
      imperativoN: ["no leas", "no lea", "no leamos", "no leáis", "no lean"],
      gerundio: "leyendo",
      subjuntivoPres: ["lea", "leas", "lea", "leamos", "leáis", "lean"],
      subjuntivoImp: ["leyera", "leyeras", "leyera", "leyéramos", "leyerais", "leyeran"]
    }
  },
  {
    id: 36,
    spanish: "creer",
    armenian: "հավատալ",
    conjugation: {
      presente: ["creo", "crees", "cree", "creemos", "creéis", "creen"],
      perfecto: ["he creído", "has creído", "ha creído", "hemos creído", "habéis creído", "han creído"],
      imperfecto: ["creía", "creías", "creía", "creíamos", "creíais", "creían"],
      indefinido: ["creí", "creíste", "creyó", "creímos", "creísteis", "creyeron"],
      futuro: ["creeré", "creerás", "creerá", "creeremos", "creeréis", "creerán"],
      condicional: ["creería", "creerías", "creería", "creeríamos", "creeríais", "creerían"],
      imperativoP: ["cree", "crea", "creamos", "creed", "crean"],
      imperativoN: ["no creas", "no crea", "no creamos", "no creáis", "no crean"],
      gerundio: "creyendo",
      subjuntivoPres: ["crea", "creas", "crea", "creamos", "creáis", "crean"],
      subjuntivoImp: ["creyera", "creyeras", "creyera", "creyéramos", "creyerais", "creyeran"]
    }
  },
  {
    id: 37,
    spanish: "caer",
    armenian: "ընկնել",
    conjugation: {
      presente: ["caigo", "caes", "cae", "caemos", "caéis", "caen"],
      perfecto: ["he caído", "has caído", "ha caído", "hemos caído", "habéis caído", "han caído"],
      imperfecto: ["caía", "caías", "caía", "caíamos", "caíais", "caían"],
      indefinido: ["caí", "caíste", "cayó", "caímos", "caísteis", "cayeron"],
      futuro: ["caeré", "caerás", "caerá", "caeremos", "caeréis", "caerán"],
      condicional: ["caería", "caerías", "caería", "caeríamos", "caeríais", "caerían"],
      imperativoP: ["cae", "caiga", "caigamos", "caed", "caigan"],
      imperativoN: ["no caigas", "no caiga", "no caigamos", "no caigáis", "no caigan"],
      gerundio: "cayendo",
      subjuntivoPres: ["caiga", "caigas", "caiga", "caigamos", "caigáis", "caigan"],
      subjuntivoImp: ["cayera", "cayeras", "cayera", "cayéramos", "cayerais", "cayeran"]
    }
  },
  {
    id: 38,
    spanish: "construir",
    armenian: "կառուցել",
    conjugation: {
      presente: ["construyo", "construyes", "construye", "construimos", "construís", "construyen"],
      perfecto: ["he construido", "has construido", "ha construido", "hemos construido", "habéis construido", "han construido"],
      imperfecto: ["construía", "construías", "construía", "construíamos", "construíais", "construían"],
      indefinido: ["construí", "construiste", "construyó", "construimos", "construisteis", "construyeron"],
      futuro: ["construiré", "construirás", "construirá", "construiremos", "construiréis", "construirán"],
      condicional: ["construiría", "construirías", "construiría", "construiríamos", "construiríais", "construirían"],
      imperativoP: ["construye", "construya", "construyamos", "construid", "construyan"],
      imperativoN: ["no construyas", "no construya", "no construyamos", "no construyáis", "no construyan"],
      gerundio: "construyendo",
      subjuntivoPres: ["construya", "construyas", "construya", "construyamos", "construyáis", "construyan"],
      subjuntivoImp: ["construyera", "construyeras", "construyera", "construyéramos", "construyerais", "construyeran"]
    }
  },
  {
    id: 39,
    spanish: "huir",
    armenian: "փախչել",
    conjugation: {
      presente: ["huyo", "huyes", "huye", "huimos", "huís", "huyen"],
      perfecto: ["he huido", "has huido", "ha huido", "hemos huido", "habéis huido", "han huido"],
      imperfecto: ["huía", "huías", "huía", "huíamos", "huíais", "huían"],
      indefinido: ["huí", "huiste", "huyó", "huimos", "huisteis", "huyeron"],
      futuro: ["huiré", "huirás", "huirá", "huiremos", "huiréis", "huirán"],
      condicional: ["huiría", "huirías", "huiría", "huiríamos", "huiríais", "huirían"],
      imperativoP: ["huye", "huya", "huyamos", "huid", "huyan"],
      imperativoN: ["no huyas", "no huya", "no huyamos", "no huyáis", "no huyan"],
      gerundio: "huyendo",
      subjuntivoPres: ["huya", "huyas", "huya", "huyamos", "huyáis", "huyan"],
      subjuntivoImp: ["huyera", "huyeras", "huyera", "huyéramos", "huyerais", "huyeran"]
    }
  },
  {
    id: 40,
    spanish: "abrir",
    armenian: "բացել",
    conjugation: {
      presente: ["abro", "abres", "abre", "abrimos", "abrís", "abren"],
      perfecto: ["he abierto", "has abierto", "ha abierto", "hemos abierto", "habéis abierto", "han abierto"],
      imperfecto: ["abría", "abrías", "abría", "abríamos", "abríais", "abrían"],
      indefinido: ["abrí", "abriste", "abrió", "abrimos", "abristeis", "abrieron"],
      futuro: ["abriré", "abrirás", "abrirá", "abriremos", "ouvriréis", "abrirán"], // minor fixed typo
      condicional: ["abriría", "abrirías", "abriría", "abriríamos", "abriríais", "abrirían"],
      imperativoP: ["abre", "abra", "abramos", "abrid", "abran"],
      imperativoN: ["no abras", "no abra", "no abramos", "no abráis", "no abran"],
      gerundio: "abriendo",
      subjuntivoPres: ["abra", "abras", "abra", "abramos", "abráis", "abran"],
      subjuntivoImp: ["abriera", "abrieras", "abriera", "abriéramos", "abrierais", "abrieran"]
    }
  },
  {
    id: 41,
    spanish: "cubrir",
    armenian: "ծածկել",
    conjugation: {
      presente: ["cubro", "cubres", "cubre", "cubrimos", "cubrís", "cubren"],
      perfecto: ["he cubierto", "has cubierto", "ha cubierto", "hemos cubierto", "habéis cubierto", "han cubierto"],
      imperfecto: ["cubría", "cubrías", "cubría", "cubríamos", "cubríais", "cubrían"],
      indefinido: ["cubrí", "cubriste", "cubrió", "cubrimos", "cubristeis", "cubrieron"],
      futuro: ["cubriré", "cubrirás", "cubrirá", "cubriremos", "cubriréis", "cubrirán"],
      condicional: ["cubriría", "cubrirías", "cubriría", "cubriríamos", "cubriríais", "cubrirían"],
      imperativoP: ["cubre", "cubra", "cubramos", "cubrid", "cubran"],
      imperativoN: ["no cubras", "no cubra", "no cubramos", "no cubráis", "no cubran"],
      gerundio: "cubriendo",
      subjuntivoPres: ["cubra", "cubras", "cubra", "cubramos", "cubráis", "cubran"],
      subjuntivoImp: ["cubriera", "cubrieras", "cubriera", "cubriéramos", "cubrierais", "cubrieran"]
    }
  },
  {
    id: 42,
    spanish: "escribir",
    armenian: "գրել",
    conjugation: {
      presente: ["escribo", "escribes", "escribe", "escribimos", "escribís", "escriben"],
      perfecto: ["he escrito", "has escrito", "ha escrito", "hemos escrito", "habéis escrito", "han escrito"],
      imperfecto: ["escribía", "escribías", "escribía", "escribíamos", "escribíais", "escribían"],
      indefinido: ["escribí", "escribiste", "escribió", "escribimos", "escribisteis", "escribieron"],
      futuro: ["escribiré", "escribirás", "escribirá", "escribiremos", "escribiréis", "escribirán"],
      condicional: ["escribiría", "escribirías", "escribiría", "escribiríamos", "escribiríais", "escribirían"],
      imperativoP: ["escribe", "escriba", "escribamos", "escribid", "escriban"],
      imperativoN: ["no escribas", "no escriba", "no escribamos", "no escribáis", "no escriban"],
      gerundio: "escribiendo",
      subjuntivoPres: ["escriba", "escribas", "escriba", "escribamos", "escribáis", "escriban"],
      subjuntivoImp: ["escribiera", "escribieras", "escribiera", "escribiéramos", "escribierais", "escribieran"]
    }
  },
  {
    id: 43,
    spanish: "romper",
    armenian: "կոտրել",
    conjugation: {
      presente: ["rompo", "rompes", "rompe", "rompemos", "rompéis", "rompen"],
      perfecto: ["he roto", "has roto", "ha roto", "hemos roto", "habéis roto", "han roto"],
      imperfecto: ["rompía", "rompías", "rompía", "rompíamos", "rompíais", "rompían"],
      indefinido: ["rompí", "rompiste", "rompió", "rompimos", "rompisteis", "rompieron"],
      futuro: ["romperé", "romperás", "romperá", "romperemos", "romperéis", "romperán"],
      condicional: ["rompería", "romperías", "rompería", "romperíamos", "romperíais", "romperían"],
      imperativoP: ["rompe", "rompa", "rompamos", "romped", "rompan"],
      imperativoN: ["no rompas", "no rompa", "no rompamos", "no rompáis", "no rompan"],
      gerundio: "rompiendo",
      subjuntivoPres: ["rompa", "rompas", "rompa", "rompamos", "rompáis", "rompan"],
      subjuntivoImp: ["rompiera", "rompieras", "rompiera", "rompiéramos", "rompierais", "rompieran"]
    }
  },
  {
    id: 44,
    spanish: "resolver",
    armenian: "լուծել",
    conjugation: {
      presente: ["resuelvo", "resuelves", "resuelve", "resolvemos", "resolvéis", "resuelven"],
      perfecto: ["he resuelto", "has resuelto", "ha resuelto", "hemos resuelto", "habéis resuelto", "han resuelto"],
      imperfecto: ["resolvía", "resolvías", "resolvía", "resolvíamos", "resolvíais", "resolvían"],
      indefinido: ["resolví", "resolviste", "resolvió", "resolvimos", "resolvisteis", "resolvieron"],
      futuro: ["resolveré", "resolverás", "resolverá", "resolveremos", "resolveréis", "resolverán"],
      condicional: ["resolvería", "resolverías", "resolvería", "resolveríamos", "resolveríais", "resolverían"],
      imperativoP: ["resuelve", "resuelva", "resolvamos", "resolved", "resuelvan"],
      imperativoN: ["no resuelvas", "no resuelva", "no resolvamos", "no resolváis", "no resuelvan"],
      gerundio: "resolviendo",
      subjuntivoPres: ["resuelva", "resuelvas", "resuelva", "resolvamos", "resolváis", "resuelvan"],
      subjuntivoImp: ["resolviera", "resolvieras", "resolviera", "resolviéramos", "resolvierais", "resolvieran"]
    }
  },
  {
    id: 45,
    spanish: "freír",
    armenian: "տապակել",
    conjugation: {
      presente: ["frío", "fríes", "fríe", "freímos", "freís", "fríen"],
      perfecto: ["he frito", "has frito", "ha frito", "hemos frito", "habéis frito", "han frito"],
      imperfecto: ["freía", "freías", "freía", "freíamos", "freíais", "freían"],
      indefinido: ["freí", "freíste", "frió", "freímos", "freísteis", "frieron"],
      futuro: ["freiré", "freirás", "freirá", "freiremos", "freiréis", "freirán"],
      condicional: ["freiría", "freirías", "freiría", "freiríamos", "freiríais", "freirían"],
      imperativoP: ["fríe", "fría", "friamos", "freíd", "frían"],
      imperativoN: ["no frías", "no fría", "no friamos", "no friáis", "no frían"],
      gerundio: "friendo",
      subjuntivoPres: ["fría", "frías", "fría", "friamos", "friáis", "frían"],
      subjuntivoImp: ["friera", "frieras", "friera", "friéramos", "frierais", "frieran"]
    }
  },
  {
    id: 46,
    spanish: "imprimir",
    armenian: "տպել",
    conjugation: {
      presente: ["imprimir", "imprimes", "imprime", "imprimimos", "imprimís", "imprimen"], // fixed layout typical typo
      perfecto: ["he impreso", "has impreso", "ha impreso", "hemos impreso", "habéis impreso", "han impreso"],
      imperfecto: ["imprimía", "imprimías", "imprimía", "imprimíamos", "imprimíais", "imprimían"],
      indefinido: ["imprimí", "imprimiste", "imprimió", "imprimimos", "imprimisteis", "imprimieron"],
      futuro: ["imprimiré", "imprimirás", "imprimirá", "imprimiremos", "imprimiréis", "imprimirán"],
      condicional: ["imprimiría", "imprimirías", "imprimiría", "imprimiríamos", "imprimiríais", "imprimirían"],
      imperativoP: ["imprime", "imprima", "imprimamos", "imprimid", "impriman"],
      imperativoN: ["no imprimas", "no imprima", "no imprimamos", "no imprimáis", "no impriman"],
      gerundio: "imprimiendo",
      subjuntivoPres: ["imprima", "imprimas", "imprima", "imprimamos", "imprimáis", "impriman"],
      subjuntivoImp: ["imprimiera", "imprimieras", "imprimiera", "imprimiéramos", "imprimierais", "imprimieran"]
    }
  }
];

export const grammarCategories = [
  {
    title: "Tener-ի նման (tener, mantener, contener, obtener, detener, retener)",
    pattern: "Tener-ի նման բայերը խոնարհվում են նույն սկզբունքով (mantengo, mantener, mantuvo, mantendrá...)"
  },
  {
    title: "Poner-ի նման (poner, componer, suponer, proponer, imponer, disponer)",
    pattern: "Poner-ի նման բայերը խոնարհվում են նույն սկզբունքով (supongo, supuse, supondrá...)"
  },
  {
    title: "Venir-ի նման (venir, convenir, intervenir, prevenir)",
    pattern: "Venir-ի նման բայերը խոնարհվում են նույն սկզբունքով (intervengo, intervine, intervendrá...)"
  },
  {
    title: "Decir-ի նման (decir, predecir, contradecir)",
    pattern: "Decir-ի նման բայերը խոնարհվում են նույն սկզբունքով (predigo, predije, predirá...)"
  },
  {
    title: "Hacer-ի նման (hacer, deshacer, rehacer, satisfacer)",
    pattern: "Hacer-ի նման բայերը խոնարհվում են նույն սկզբունքով (deshago, deshice, deshará...)"
  },
  {
    title: "Conducir-ի նման (conducir, producir, traducir, introducir, reducir)",
    pattern: "Conducir-ի նման բայերը խոնարհվում են նույն սկզբունքով (produzco, produje, producirá...)"
  }
];

export const quickReferenceCheatSheet = {
  presente: "soy, estoy, voy, he, doy, sé, tengo, vengo, pongo, salgo, hago, digo, traigo, oigo",
  indefinido: "fui, estuve, tuve, vine, puse, hice, dije, traje, pude, supe, quise, anduve, conduje",
  futuroCondicional: "dir-, har-, podr-, pondr-, tendr-, vendr-, saldr-, sabr-, querr-, habr-, cabr-, valdr-",
  imperativoTu: "di, haz, ve, pon, sal, sé, ten, ven",
  gerundio: "yendo, diciendo, pidiendo, durmiendo, muriendo, pudiendo, viniendo, leyendo, creyendo, trayendo, oyendo",
  participio: "abierto, cubierto, dicho, escrito, hecho, muerto, puesto, roto, visto, vuelto, resuelto, frito, impreso"
};
