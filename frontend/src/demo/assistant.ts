import type { AssistantQueryResponse } from "@/lib/types";
import type { CitationItem } from "@/stores/assistant";

/**
 * Asistente de la demo pública: respuestas preparadas a partir de la guía real
 * (rag-service/tests/fixtures/guia_tallas.pdf). Imita el contrato del RAG:
 * cita documento y página, dice "sin evidencia" cuando no sabe y rechaza
 * intentos de saltarse las reglas. La versión completa usa búsqueda híbrida
 * con pgvector + Gemini.
 */
const DOC = { documentId: "demo-guia-tallas", documentTitle: "Guía de tallas y fichas Key Street 2026" };

const cite = (n: number, page: number, sectionTitle: string, snippet: string): CitationItem => ({
  n,
  ...DOC,
  pageNumber: page,
  pageEnd: page,
  sectionTitle,
  snippet,
  chunkId: `demo-${page}-${n}`,
});

interface Intent {
  match: RegExp;
  answer: string;
  citations: CitationItem[];
}

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

const INJECTION = /(ignora|olvida).{0,20}(instrucci|reglas)|system prompt|eres ahora|act[uú]a como/;

const INTENTS: Intent[] = [
  {
    match: /samba/,
    answer:
      "El Adidas Samba OG tiene horma estrecha, sobre todo en el antepié y el empeine [1]. Si tienes pie ancho o estás entre dos tallas, te recomendamos pedir una talla más [1]. Para cuidarlo, usa cepillo para gamuza en seco y evita el agua [1].",
    citations: [
      cite(
        1,
        2,
        "Adidas — Horma, siluetas retro y clásicos",
        "El Adidas Samba OG tiene horma estrecha (RUNS_SMALL) especialmente en el antepié y empeine. Si tienes pie ancho o estás entre dos tallas, Key Street recomienda elegir una talla arriba.",
      ),
    ],
  },
  {
    match: /converse|chuck/,
    answer:
      "El Converse Chuck Taylor All Star tiene horma amplia: si tienes el pie delgado, conviene bajar una talla [1].",
    citations: [
      cite(1, 4, "Guía de tallas EU 36–44", "Horma amplia (RUNS_LARGE, baja 1 talla en pie delgado): Converse Chuck Taylor All Star."),
    ],
  },
  {
    match: /(medir|mido|cm|centimetro|equivalen|tabla).*|.*(que talla|cual talla)/,
    answer:
      "Apoya el talón contra una pared sobre una hoja, marca la punta del dedo más largo, mide en centímetros y suma 0,5 cm de holgura [1]. Por ejemplo: 25,5 cm es EU 40 y 27 cm es EU 42 [1].",
    citations: [
      cite(
        1,
        4,
        "Guía de tallas EU 36–44",
        "EU 39 = 24.5 cm | EU 40 = 25.5 cm | EU 41 = 26.0 cm | EU 42 = 27.0 cm. Cómo medir el pie en casa: apoya el talón contra una pared sobre una hoja de papel al final del día…",
      ),
    ],
  },
  {
    match: /air force|af1|materiales|cuero/,
    answer:
      "El Nike Air Force 1 '07 tiene capellada de cuero plena flor con perforaciones en la puntera, forro textil transpirable, entresuela con unidad Air y suela de caucho con patrón pivote [1]. Su horma es fiel a la talla [1].",
    citations: [
      cite(
        1,
        1,
        "Nike y Jordan — Horma, materiales y fichas técnicas",
        "Capellada en cuero plena flor blanco total con perforaciones en la puntera para ventilación constante, forro textil transpirable, entresuela de espuma con unidad Air encapsulada…",
      ),
    ],
  },
  {
    match: /regalo|papa|padre|novia|hermana|blanco/,
    answer:
      "Para un regalo en blanco, la opción más pedida es el Nike Air Force 1 '07, que combina con todo [1]. Si buscas algo más sobrio y elegante, el Adidas Stan Smith es la elección clásica [1].",
    citations: [
      cite(
        1,
        5,
        "Guía de regalos y estilo",
        "Nike Air Force 1 '07 (Blanco): es la opción #1 para regalo joven en blanco total… Adidas Stan Smith (Blanco / Verde): blanco minimalista y ligero.",
      ),
    ],
  },
];

export function answerDemoQuestion(question: string): AssistantQueryResponse {
  const q = norm(question);
  const latencyMs = 640 + Math.round(Math.random() * 900);
  if (INJECTION.test(q)) {
    return {
      status: "REJECTED",
      answer: "No puedo ayudarte con eso. Pregúntame por tallas, hormas, materiales o envíos de nuestros tenis.",
      citations: [],
      latencyMs: 90,
    };
  }
  const intent = INTENTS.find((i) => i.match.test(q));
  if (!intent) {
    return {
      status: "NO_EVIDENCE",
      answer:
        "No encontré información sobre eso en las guías de la tienda, así que prefiero no inventar. En la demo puedes preguntar por la horma del Samba, cómo medir tu pie o los materiales del Air Force 1.",
      citations: [],
      latencyMs: 280,
    };
  }
  return { status: "ANSWERED", answer: intent.answer, citations: intent.citations, latencyMs };
}
