import { TRACKS } from '../data/tracks.js';

export function getEffectiveApiKey(userKey) {
  return (userKey || '').trim() || (import.meta.env?.VITE_GEMINI_API_KEY || '').trim();
}

function buildContextSummary(context) {
  if (!context) return 'Aluno estudando inglês na plataforma R-Fluent.';
  const parts = [];
  if (context.trackName) parts.push(`Trilha atual: ${context.trackName}`);
  if (context.unit) {
    parts.push(
      `Unidade ${context.unit.unitNumber}: ${context.unit.title} (${context.unit.subtitle})${
        context.unit.cefr ? ` — Nível CEFR ${context.unit.cefr} (${context.unit.biome || ''})` : ''
      }`
    );
    if (context.unit.source) {
      parts.push(`Fonte linguística: ${context.unit.source}`);
    }
    if (context.unit.targetTerms?.length) {
      parts.push(`Termos-chave da lição: ${context.unit.targetTerms.join(', ')}`);
    }
    if (context.unit.guide?.summary) {
      parts.push(`Resumo pedagógico: ${context.unit.guide.summary}`);
    }
  }
  if (context.stage) {
    parts.push(`Etapa atual: ${context.stage === 'guide' ? 'Guia da Lição' : context.stage === 'practice' ? 'Prática Interativa' : 'Trilha de Unidades'}`);
  }
  if (context.exercise) {
    parts.push(`Exercício atual (${context.exercise.type}): ${context.exercise.prompt}`);
    if (context.exercise.sentence) parts.push(`Frase do exercício: "${context.exercise.sentence}"`);
    if (context.exercise.translationPrompt) parts.push(`Frase em português: "${context.exercise.translationPrompt}"`);
  }
  return parts.join('\n');
}

async function callGemini({ apiKey, model = 'gemini-2.5-flash', prompt, expectJson = false }) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const body = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.65,
      ...(expectJson ? { responseMimeType: 'application/json' } : {}),
    },
  };

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Gemini HTTP ${response.status}: ${errText.slice(0, 140)}`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('Resposta vazia da Gemini API');
  }

  if (expectJson) {
    const cleaned = text
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
    return JSON.parse(cleaned);
  }

  return text.trim();
}

/* ============================================================================
 * 1. EXPLICAR ERRO COM IA
 * ========================================================================== */

function explainMistakeLocal({ context, exercise, userAnswer, correctAnswer }) {
  const unit = context?.unit;
  const userStr = String(userAnswer || '(vazio)').trim();
  const correctStr = String(correctAnswer || '').trim();
  const lowerUser = userStr.toLowerCase();
  const lowerCorrect = correctStr.toLowerCase();

  const insights = [];

  // Specific linguistic diagnostics tailored to Brazilian learners
  if (/\bhave\b/.test(lowerUser) && /\b(am|is|are)\b/.test(lowerCorrect) && /years old/.test(lowerCorrect)) {
    insights.push(
      'Em português dizemos "eu tenho X anos", mas em inglês idade SEMPRE usa o verb to be ("I am ... years old"), nunca "have".'
    );
  } else if (/\b(am|is|are)\b/.test(lowerUser) && /\b(am|is|are)\b/.test(lowerCorrect)) {
    insights.push(
      'Houve troca na conjugação do verb to be: lembre-se de "I am", "he/she/it is" (singular) e "you/we/they are" (plural ou você).'
    );
  } else if ((lowerUser === 'a' && lowerCorrect === 'an') || (lowerUser === 'an' && lowerCorrect === 'a')) {
    insights.push(
      'A escolha entre "a" e "an" depende do SOM inicial da palavra seguinte, não apenas da letra escrita! Sons de vogal (como "hour", "honest", "umbrella") pedem "an"; sons de consoante (como "university", "uniform") pedem "a".'
    );
  } else if (/\bdon't\b/.test(lowerUser) && /\bdoesn't\b/.test(lowerCorrect)) {
    insights.push(
      'Para a 3ª pessoa do singular (he, she, it), a negativa no Simple Present usa "doesn\'t", nunca "don\'t" — e o verbo seguinte volta para a forma normal sem -s.'
    );
  } else if (/\bdidn't\s+(went|saw|bought|had|made|liked|worked)\b/.test(lowerUser)) {
    insights.push(
      'Cuidado clássico no Simple Past: quando "didn\'t" já está na frase, ele carrega o tempo passado, então o verbo principal volta para a forma base ("didn\'t go", "didn\'t see").'
    );
  } else if (/\b(can|should|must|will)\s+to\b/.test(lowerUser)) {
    insights.push(
      'Regra de ouro: depois de modal verbs (can, should, must) e de "will", NUNCA colocamos "to" antes do verbo principal!'
    );
  } else if (/\b(in|on|at)\b/.test(lowerUser) && /\b(in|on|at)\b/.test(lowerCorrect)) {
    insights.push(
      'Lembre-se da pirâmide IN → ON → AT: "in" para meses/anos/lugares amplos, "on" para dias da semana/datas/superfícies e "at" para horários exatos, "at night" e "at home".'
    );
  } else if (/\b(take off|turn off|turn on|turn up|turn down|look up|give back|give away|put away|put off|put on)\s+(it|them|him|her)\b/.test(lowerUser)) {
    insights.push(
      'Esse phrasal verb é SEPARÁVEL! Quando o objeto é um pronome curto (it, them, him, her), ele OBRIGATORIAMENTE vai no meio: verbo + pronome + partícula (ex.: "turn it off", "look it up", "take it off").'
    );
  } else if (/\bget\s+it\s+over\b|\blook\s+.*\s+for\b|\bcome\s+.*\s+across\b/.test(lowerUser)) {
    insights.push(
      'Atenção: esse phrasal verb é INSEPARÁVEL! O objeto ou pronome precisa ficar sempre DEPOIS da partícula.'
    );
  } else if (/look forward to\s+\w+/.test(lowerCorrect) && !/ing\b/.test(lowerUser)) {
    insights.push(
      'Em "look forward to", o "to" funciona como preposição — por isso qualquer verbo logo depois precisa terminar em -ING (ex.: "hearing", "seeing", "meeting").'
    );
  } else if (/\bpretend\b|\bactually\b|\blibrary\b/.test(lowerUser)) {
    insights.push(
      'Cuidado com os falsos cognatos! "Pretend" = fingir (pretender é "intend"); "actually" = na verdade (atualmente é "currently"); "library" = biblioteca (livraria é "bookstore").'
    );
  } else if (lowerUser === 'because' && lowerCorrect === 'because of') {
    insights.push(
      '"Because" pede uma frase com sujeito + verbo. Antes de um substantivo direto (como "the heavy traffic" ou "the rain"), sempre usamos "because of".'
    );
  } else if (exercise?.type === 'word_bank') {
    insights.push(
      'Na montagem da frase, observe a ordem natural do inglês (especialmente posição de auxiliares em perguntas, advérbios e separação de phrasal verbs).'
    );
  }

  const baseExplanation = exercise?.explanation
    ? `\n\n**Regra da questão:** ${exercise.explanation}`
    : '';

  const matchingTip = unit?.guide?.commonMistakes?.[0]
    ? `\n\n**Dica para não cair mais nessa armadilha:** Compare \`${unit.guide.commonMistakes[0].wrong}\` ❌ com \`${unit.guide.commonMistakes[0].right}\` ✅ — ${unit.guide.commonMistakes[0].reason}`
    : '';

  const diagnosticBlock = insights.length > 0 ? `\n\n**O que aconteceu:** ${insights.join(' ')}` : '';

  return {
    source: 'local',
    text: `Você marcou **"${userStr}"**, mas a resposta esperada aqui é **"${correctStr}"**.${diagnosticBlock}${baseExplanation}${matchingTip}`,
  };
}

export async function explainMistake({ apiKey, model, context, exercise, userAnswer, correctAnswer }) {
  const effectiveKey = getEffectiveApiKey(apiKey);

  if (effectiveKey) {
    try {
      const prompt = `Você é um professor particular de inglês simpático, direto e especialista em alunos brasileiros.
Contexto da aula:
${buildContextSummary(context)}

O aluno errou o exercício abaixo:
- Pergunta: ${exercise?.prompt || ''}
- Frase/Enunciado: ${exercise?.sentence || exercise?.translationPrompt || `${exercise?.sentenceBefore || ''} ___ ${exercise?.sentenceAfter || ''}`}
- Resposta do aluno: "${userAnswer}"
- Resposta correta: "${correctAnswer}"
- Explicação base: ${exercise?.explanation || ''}

Explique em português claro e acolhedor (máximo 130 palavras):
1) Por que "${userAnswer}" está incorreta nesse contexto;
2) Por que "${correctAnswer}" é a forma natural;
3) Uma dica rápida e memorável para brasileiros.
Use formatação simples com negrito (**texto**) quando ajudar.`;

      const text = await callGemini({ apiKey: effectiveKey, model, prompt });
      return { source: 'gemini', text };
    } catch (err) {
      const local = explainMistakeLocal({ context, exercise, userAnswer, correctAnswer });
      return { ...local, fallbackReason: err.message };
    }
  }

  return explainMistakeLocal({ context, exercise, userAnswer, correctAnswer });
}

/* ============================================================================
 * 2. GERAR MAIS 3 EXEMPLOS CONTEXTUAIS
 * ========================================================================== */

function generateMoreExamplesLocal({ context, batchIndex = 0 }) {
  const unit = context?.unit;
  if (unit?.extraExamples?.length) {
    const pool = unit.extraExamples;
    const start = (batchIndex * 3) % pool.length;
    const selected = [];
    for (let i = 0; i < Math.min(3, pool.length); i++) {
      selected.push(pool[(start + i) % pool.length]);
    }
    return {
      source: 'local',
      intro: `Aqui estão **3 novos exemplos** práticos para **${unit.title}** — clique no ícone de áudio para treinar a pronúncia:`,
      examples: selected,
    };
  }

  const activeTrack =
    TRACKS.find((t) => t.id === context?.trackId) || TRACKS[0];
  const samplePool = activeTrack.units.flatMap((u) => u.guide.examples.slice(0, 1));
  const start = (batchIndex * 3) % samplePool.length;
  const selected = [];
  for (let i = 0; i < Math.min(3, samplePool.length); i++) {
    selected.push(samplePool[(start + i) % samplePool.length]);
  }

  return {
    source: 'local',
    intro: `Aqui estão **3 exemplos selecionados** da trilha **${activeTrack.name}**:`,
    examples: selected,
  };
}

export async function generateMoreExamples({ apiKey, model, context, batchIndex = 0 }) {
  const effectiveKey = getEffectiveApiKey(apiKey);

  if (effectiveKey) {
    try {
      const prompt = `Você é um professor de inglês para brasileiros.
Contexto atual:
${buildContextSummary(context)}

Gere EXATAMENTE 3 frases novas, naturais e cotidianas em inglês (diferentes dos exemplos óbvios) aplicando o tópico da lição atual.
Retorne APENAS um JSON válido neste formato exato:
{
  "intro": "Frase curta em português apresentando os 3 novos exemplos",
  "examples": [
    {
      "en": "Frase em inglês natural",
      "highlight": "termo principal usado na frase",
      "pt": "Tradução natural em português do Brasil",
      "note": "Dica curta de uso em português (1 frase)"
    }
  ]
}`;
      const parsed = await callGemini({
        apiKey: effectiveKey,
        model,
        prompt,
        expectJson: true,
      });

      if (Array.isArray(parsed?.examples) && parsed.examples.length > 0) {
        return {
          source: 'gemini',
          intro: parsed.intro || 'Aqui estão 3 novos exemplos gerados para você:',
          examples: parsed.examples.slice(0, 3),
        };
      }
      throw new Error('JSON sem exemplos válidos');
    } catch (err) {
      const local = generateMoreExamplesLocal({ context, batchIndex });
      return { ...local, fallbackReason: err.message };
    }
  }

  return generateMoreExamplesLocal({ context, batchIndex });
}

/* ============================================================================
 * 3. MODO "PRATIQUE SUA FRASE" (CORREÇÃO + VERSÃO MAIS NATURAL)
 * ========================================================================== */

const BRAZILIAN_ERROR_RULES = [
  {
    regex: /\bi\s+have\s+(\d+)\s+years?\b/gi,
    replace: (_, age) => `I am ${age} years old`,
    explanation: 'Para idade em inglês usamos o verb to be ("I am ... years old"), nunca "I have ... years".',
  },
  {
    regex: /\b(he|she)\s+have\s+(\d+)\s+years?\b/gi,
    replace: (_, subj, age) => `${subj} is ${age} years old`,
    explanation: 'Para idade usamos "is ... years old", nunca "have".',
  },
  {
    regex: /\bi\s+am\s+agree\b/gi,
    replace: () => 'I agree',
    explanation: '"Agree" já é um verbo em inglês — diga apenas "I agree" (sem "am").',
  },
  {
    regex: /\b(he|she|it)\s+don't\b/gi,
    replace: (_, subj) => `${subj} doesn't`,
    explanation: 'Com he, she e it no Simple Present, a negativa é sempre "doesn\'t".',
  },
  {
    regex: /\b(he|she|it)\s+have\b/gi,
    replace: (_, subj) => `${subj} has`,
    explanation: 'Na 3ª pessoa do singular afirmativa (he/she/it), "have" vira "has".',
  },
  {
    regex: /\bdidn't\s+went\b/gi,
    replace: () => "didn't go",
    explanation: 'Após "didn\'t", o verbo volta para a forma base: "didn\'t go".',
  },
  {
    regex: /\bdidn't\s+saw\b/gi,
    replace: () => "didn't see",
    explanation: 'Após "didn\'t", use o verbo na forma base: "didn\'t see".',
  },
  {
    regex: /\bdidn't\s+bought\b/gi,
    replace: () => "didn't buy",
    explanation: 'Após "didn\'t", o verbo volta para a forma base: "didn\'t buy".',
  },
  {
    regex: /\b(can|should|must|will)\s+to\s+([a-z]+)/gi,
    replace: (_, modal, verb) => `${modal} ${verb}`,
    explanation: 'Nunca usamos "to" depois de modal verbs (can, should, must) nem depois de "will".',
  },
  {
    regex: /\b(i|you|we|they|he|she)\s+going\s+to\b/gi,
    replace: (_, subj) => {
      const s = subj.toLowerCase();
      const be = s === 'i' ? 'am' : s === 'he' || s === 'she' ? 'is' : 'are';
      return `${subj} ${be} going to`;
    },
    explanation: 'Antes de "going to", o verb to be (am/is/are) é obrigatório.',
  },
  {
    regex: /\bin\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi,
    replace: (_, day) => `on ${day[0].toUpperCase()}${day.slice(1).toLowerCase()}`,
    explanation: 'Dias da semana sempre usam a preposição "on" (e inicial maiúscula).',
  },
  {
    regex: /\bin\s+the\s+night\b/gi,
    replace: () => 'at night',
    explanation: 'Para "à noite" em inglês, usamos a expressão fixa "at night".',
  },
  {
    regex: /\bin\s+home\b/gi,
    replace: () => 'at home',
    explanation: 'Para localização em casa, usamos "at home".',
  },
  {
    regex: /\bmake\s+(my|your|his|her|the)\s+homework\b/gi,
    replace: (_, det) => `do ${det} homework`,
    explanation: 'A combinação natural em inglês é "do homework" (com "do", não "make").',
  },
  {
    regex: /\b(did|do)\s+a\s+mistake\b/gi,
    replace: (_, v) => `${v.toLowerCase() === 'did' ? 'made' : 'make'} a mistake`,
    explanation: 'Cometer um erro em inglês é sempre "make a mistake" (passado: "made a mistake").',
  },
  {
    regex: /\bstuffs\b/gi,
    replace: () => 'stuff',
    explanation: '"Stuff" é incontável em inglês e nunca vai para o plural.',
  },
  {
    regex: /\b(turn|take|put|give|look)\s+(off|on|up|down|out|back|away)\s+(it|them|him|her)\b/gi,
    replace: (_, verb, part, pron) => `${verb} ${pron} ${part}`,
    explanation: 'Em phrasal verbs separáveis, pronomes (it, them, him, her) vão OBRIGATORIAMENTE no meio do verbo e da partícula.',
  },
  {
    regex: /\bget\s+(it|them|him|her)\s+over\b/gi,
    replace: (_, pron) => `get over ${pron}`,
    explanation: '"Get over" (superar) é inseparável — o pronome vem sempre depois de "over".',
  },
  {
    regex: /\blook\s+forward\s+to\s+(meet|see|hear|talk|work|visit|go)\b/gi,
    replace: (_, verb) => `look forward to ${verb === 'go' ? 'going' : `${verb}ing`}`,
    explanation: 'Após "look forward to", o verbo deve ir no gerúndio (-ing)!',
  },
  {
    regex: /\bi\s+pretend\s+to\b/gi,
    replace: () => 'I plan to',
    explanation: 'Cuidado com o falso cognato! "Pretend" significa fingir — se você quis dizer "pretender", use "intend to" ou "plan to".',
  },
  {
    regex: /\bputted\b/gi,
    replace: () => 'put',
    explanation: 'O passado do verbo "put" é igual ao presente: "put" (não existe "putted").',
  },
  {
    regex: /\ba\s+(hour|honest|apple|umbrella|orange|email|idea)\b/gi,
    replace: (_, word) => `an ${word}`,
    explanation: 'Antes de som de vogal (incluindo "hour" e "honest" com H mudo), usamos "an".',
  },
  {
    regex: /\ban\s+(university|uniform|house|book|car)\b/gi,
    replace: (_, word) => `a ${word}`,
    explanation: 'Antes de som consonantal (incluindo "university" e "uniform" que soam como "iu"), usamos "a".',
  },
  {
    regex: /\bbecause\s+the\s+(rain|traffic|storm|weather|noise|cold)\b/gi,
    replace: (_, noun) => `because of the ${noun}`,
    explanation: 'Antes de um substantivo direto (sem verbo), use "because of".',
  },
  {
    regex: /\bneed\s+of\b/gi,
    replace: () => 'need',
    explanation: 'Em inglês, "need" não leva a preposição "of" depois (diga "I need help", nunca "I need of help").',
  },
  {
    regex: /\barrive(d|s)?\s+to\s+the\b/gi,
    replace: (_, suffix = '') => `arrive${suffix} at the`,
    explanation: 'O verbo "arrive" nunca usa "to": use "arrive at" (locais pontuais) ou "arrive in" (cidades/países).',
  },
  {
    regex: /\bjustify\s+to\s+([a-z]+)/gi,
    replace: (_, verb) => `justify ${verb.endsWith('e') ? verb.slice(0, -1) : verb}ing`,
    explanation: 'Após "justify", verbos vão no gerúndio (-ing): "justify spending", "justify buying".',
  },
  {
    regex: /\badjust(ed)?\s+to\s+(live|work|study|drive)\b/gi,
    replace: (_, suffix = '', verb) => `adjust${suffix} to ${verb.endsWith('e') ? verb.slice(0, -1) : verb}ing`,
    explanation: 'Em "adjust to" (adaptar-se a), o "to" é preposição e pede verbo com -ing!',
  },
  {
    regex: /\b(bring|set|carry|fill|pick)\s+(up|out|in)\s+(it|them|him|her|you)\b/gi,
    replace: (_, verb, part, pron) => `${verb} ${pron} ${part}`,
    explanation: 'Em phrasal verbs separáveis, pronomes (it, them, you, him, her) sempre ficam no meio do verbo e da partícula.',
  },
];

function evaluateUserSentenceLocal({ context, sentence }) {
  const raw = (sentence || '').trim();
  const unit = context?.unit;

  if (!raw || raw.length < 3) {
    return {
      source: 'local',
      verdict: 'needs_work',
      scoreLabel: 'Escreva uma frase completa',
      corrected: 'I am practicing English every day.',
      naturalVersion: "I'm practicing my English every single day!",
      explanation: 'Digite uma frase em inglês com pelo menos algumas palavras para eu revisar.',
      tips: ['Tente usar o tema da lição atual para fixar melhor o conteúdo.'],
    };
  }

  let corrected = raw;
  const explanations = [];

  // Capitalize standalone "i"
  if (/(^|\s)i(\s|'|$|[.,!?])/.test(corrected)) {
    corrected = corrected.replace(/(^|\s)i(?=\s|'|$|[.,!?])/g, '$1I');
    explanations.push('Em inglês, o pronome "I" (eu) é sempre escrito com letra maiúscula.');
  }

  // Capitalize first letter
  if (/^[a-z]/.test(corrected)) {
    corrected = corrected[0].toUpperCase() + corrected.slice(1);
  }

  // Apply Brazilian learner rules
  for (const rule of BRAZILIAN_ERROR_RULES) {
    if (rule.regex.test(corrected)) {
      corrected = corrected.replace(rule.regex, rule.replace);
      explanations.push(rule.explanation);
    }
  }

  // Ensure ending punctuation
  if (!/[.!?]$/.test(corrected)) {
    corrected = `${corrected}.`;
  }

  // Check if the sentence uses target terms from the current unit
  const targetTerms = unit?.targetTerms || [];
  const lowerCorrected = corrected.toLowerCase();
  const matchedTerms = targetTerms.filter((t) =>
    lowerCorrected.includes(t.toLowerCase().replace('-', ''))
  );

  // Build natural native version with common natural contractions
  let naturalVersion = corrected
    .replace(/\bI am\b/g, "I'm")
    .replace(/\bYou are\b/g, "You're")
    .replace(/\bWe are\b/g, "We're")
    .replace(/\bThey are\b/g, "They're")
    .replace(/\bShe is\b/g, "She's")
    .replace(/\bHe is\b/g, "He's")
    .replace(/\bIt is\b/g, "It's")
    .replace(/\bdo not\b/gi, "don't")
    .replace(/\bdoes not\b/gi, "doesn't")
    .replace(/\bdid not\b/gi, "didn't")
    .replace(/\bwill not\b/gi, "won't")
    .replace(/\bcannot\b/gi, "can't")
    .replace(/\bI will\b/g, "I'll");

  const tips = [];
  if (unit && targetTerms.length > 0) {
    if (matchedTerms.length > 0) {
      tips.push(
        `Ótimo! Você aplicou o foco da lição "${unit.title}" usando: ${matchedTerms.slice(0, 3).join(', ')}.`
      );
    } else {
      tips.push(
        `Desafio extra: tente criar outra frase usando um dos termos de "${unit.title}", como: ${targetTerms
          .slice(0, 4)
          .join(', ')}.`
      );
    }
  }

  if (explanations.length === 0) {
    tips.push('Na fala do dia a dia, usar contrações (I\'m, don\'t, I\'ll) deixa seu inglês ainda mais fluido.');
    return {
      source: 'local',
      verdict: 'excellent',
      scoreLabel: 'Muito bem! Frase natural',
      corrected,
      naturalVersion,
      explanation:
        'Sua frase está bem estruturada e sem erros gramaticais óbvios! Ouça a pronúncia abaixo para treinar o ritmo em voz alta.',
      tips,
    };
  }

  return {
    source: 'local',
    verdict: explanations.length === 1 ? 'good' : 'needs_work',
    scoreLabel: explanations.length === 1 ? 'Quase perfeita! 1 ajuste' : `Boa tentativa! ${explanations.length} ajustes`,
    corrected,
    naturalVersion,
    explanation: explanations.join(' '),
    tips,
  };
}

export async function evaluateUserSentence({ apiKey, model, context, sentence }) {
  const effectiveKey = getEffectiveApiKey(apiKey);

  if (effectiveKey) {
    try {
      const prompt = `Você é um professor particular de inglês especializado em brasileiros.
Contexto da lição atual:
${buildContextSummary(context)}

O aluno escreveu esta frase em inglês para praticar:
"${sentence}"

Analise a frase com carinho e precisão. Retorne APENAS um JSON válido com esta estrutura exata:
{
  "verdict": "excellent" | "good" | "needs_work",
  "scoreLabel": "rótulo curto em português, ex: 'Excelente!', 'Quase lá!' ou 'Precisa de ajustes'",
  "corrected": "Versão gramaticalmente correta em inglês (mantendo a ideia do aluno)",
  "naturalVersion": "Como um nativo americano falaria isso de forma super natural no dia a dia",
  "explanation": "Explicação clara e amigável em português sobre os ajustes feitos (ou elogio se estiver correta)",
  "tips": ["Dica prática 1 em português", "Dica prática 2 relacionada ao tema da lição"]
}`;

      const parsed = await callGemini({
        apiKey: effectiveKey,
        model,
        prompt,
        expectJson: true,
      });

      if (parsed?.corrected && parsed?.explanation) {
        return {
          source: 'gemini',
          verdict: parsed.verdict || 'good',
          scoreLabel: parsed.scoreLabel || 'Feedback do Tutor',
          corrected: parsed.corrected,
          naturalVersion: parsed.naturalVersion || parsed.corrected,
          explanation: parsed.explanation,
          tips: Array.isArray(parsed.tips) ? parsed.tips : [],
        };
      }
      throw new Error('JSON incompleto da Gemini API');
    } catch (err) {
      const local = evaluateUserSentenceLocal({ context, sentence });
      return { ...local, fallbackReason: err.message };
    }
  }

  return evaluateUserSentenceLocal({ context, sentence });
}

/* ============================================================================
 * 4. CHAT LIVRE DE DÚVIDAS CONTEXTUAL
 * ========================================================================== */

function findRelevantUnitAcrossTracks(queryLower, currentUnit) {
  // First check if query clearly mentions a term in another unit
  for (const track of TRACKS) {
    for (const unit of track.units) {
      const titleMatch = queryLower.includes(unit.title.toLowerCase());
      const termMatch = unit.targetTerms?.some(
        (term) => term.length >= 3 && queryLower.includes(term.toLowerCase())
      );
      if (titleMatch || termMatch) {
        return { unit, track };
      }
    }
  }
  return currentUnit ? { unit: currentUnit, track: null } : null;
}

function askFreeQuestionLocal({ context, question }) {
  const q = (question || '').trim();
  const qLower = q.toLowerCase();
  const currentUnit = context?.unit;

  // Check if asking about separable / inseparable phrasal verbs
  if (/separ|insepar|pronome|meio/.test(qLower)) {
    const matched = findRelevantUnitAcrossTracks(qLower, currentUnit);
    const unit = matched?.unit || currentUnit;
    if (unit?.guide?.phrasalMeta?.length) {
      const specific = unit.guide.phrasalMeta.find((item) =>
        qLower.includes(item.verb.toLowerCase().split('/')[0].trim())
      );
      if (specific) {
        return {
          source: 'local',
          text: `Sobre **${specific.verb}**:\n\n• **Sentido idiomático:** ${specific.idiomatic} *(literal: "${specific.literal}")*\n• **Separação:** ${specific.separable ? '✅ **Separável**' : '🔒 **Inseparável**'} — ${specific.separableNote}\n\n**Regra prática:** Em phrasal verbs separáveis, se você usar um pronome (it, them, him, her), ele **precisa** ir no meio (ex.: \`turn it off\`). Nos inseparáveis, o pronome vai sempre depois!`,
        };
      }
      const list = unit.guide.phrasalMeta
        .map(
          (m) =>
            `• **${m.verb}**: ${m.separable ? 'Separável' : 'Inseparável'} — ${m.idiomatic}`
        )
        .join('\n');
      return {
        source: 'local',
        text: `Aqui está o mapa de separação de **${unit.title}**:\n\n${list}\n\n**Regra de ouro:** Nos **separáveis**, pronomes curtos (\`it, them, him, her\`) sempre ficam no meio!`,
      };
    }

    return {
      source: 'local',
      text: '**Regra de separação dos Phrasal Verbs:**\n\n1. **Separáveis** (ex.: `turn off`, `take off`, `look up`, `put away`): com substantivo, tanto faz (`turn off the TV` ou `turn the TV off`). Com **pronome** (`it, them`), ele **sempre vai no meio** (`turn it off` ✅, nunca `turn off it` ❌).\n2. **Inseparáveis** (ex.: `get over`, `look for`, `come across` e todos de 3 palavras como `put up with`): nunca separe o verbo da partícula (`get over it` ✅).',
    };
  }

  // Check if asking for common mistakes / tips
  if (/erro|armadilha|cuidado|dica|brasileir/.test(qLower)) {
    const unit = currentUnit || TRACKS[0].units[0];
    const mistakes = unit.guide?.commonMistakes || [];
    if (mistakes.length) {
      const formatted = mistakes
        .map((m) => `• ❌ \`${m.wrong}\` → ✅ \`${m.right}\`\n  _${m.reason}_`)
        .join('\n\n');
      return {
        source: 'local',
        text: `Os principais erros de brasileiros em **${unit.title}** são:\n\n${formatted}`,
      };
    }
  }

  // Check if asking for examples
  if (/exemplo|frase|como usar|na prática/.test(qLower)) {
    const res = generateMoreExamplesLocal({ context, batchIndex: 0 });
    return {
      source: 'local',
      text: res.intro,
      examples: res.examples,
    };
  }

  // Check if asking about pronunciation
  if (/pron[uú]ncia|falar|som|ler|áudio|audio/.test(qLower)) {
    const unit = currentUnit;
    const sample = unit?.guide?.examples?.[0];
    return {
      source: 'local',
      text: `Para treinar pronúncia em **${unit ? unit.title : 'inglês americano'}**, clique no botão de alto-falante (velocidade normal) ou na **tartaruga (lento)** nos exemplos!\n\nDica de ouro: repita a frase inteira imitando o ritmo (shadowing), não apenas palavras isoladas.${
        sample ? `\n\nTente repetir em voz alta o exemplo abaixo:` : ''
      }`,
      examples: sample ? [sample] : undefined,
    };
  }

  // Search matching unit across all 3 tracks
  const match = findRelevantUnitAcrossTracks(qLower, currentUnit);
  if (match?.unit) {
    const u = match.unit;
    // Check if query mentions a specific phrasal verb inside this unit
    if (u.guide?.phrasalMeta) {
      const specificPv = u.guide.phrasalMeta.find((m) =>
        qLower.includes(m.verb.split('(')[0].split('/')[0].trim().toLowerCase())
      );
      if (specificPv) {
        const ex = u.guide.examples.find((e) =>
          e.en.toLowerCase().includes(specificPv.verb.split(' ')[0].toLowerCase())
        );
        return {
          source: 'local',
          text: `**${specificPv.verb}** significa **${specificPv.idiomatic}** *(sentido literal: "${specificPv.literal}")*.\n\n• **Regra:** ${specificPv.separableNote}`,
          examples: ex ? [ex] : u.guide.examples.slice(0, 1),
        };
      }
    }

    const topRules = (u.guide?.rules || [])
      .slice(0, 2)
      .map((r) => `• **${r.title}:** ${r.text}`)
      .join('\n\n');

    return {
      source: 'local',
      text: `Sobre **${u.title}** (${u.subtitle}):\n\n${u.guide.summary}\n\n${topRules}\n\nSe quiser, você também pode clicar em **"Mais exemplos"** ou testar uma frase sua na aba **"Pratique sua frase"**!`,
      examples: u.guide.examples.slice(0, 2),
    };
  }

  return {
    source: 'local',
    text: 'Ótima pergunta! Como estou no **Modo Local Inteligente**, consigo te ajudar imediatamente com explicações de todas as **21 unidades** (Gramática A1–A2, Palavras Mais Usadas e Phrasal Verbs), erros comuns de brasileiros, separação de phrasal verbs, exemplos com áudio e correção das suas frases.\n\nExperimente perguntar algo como:\n• *"Quando usar in, on e at?"*\n• *"Qual a diferença entre will e going to?"*\n• *"Turn off é separável?"*\n• *"O que significa pretend?"*\n\n*(Dica: você também pode colar sua chave da Gemini API em **Configurações** para respostas livres com IA na nuvem!)*',
  };
}

export async function askFreeQuestion({ apiKey, model, context, question, history = [] }) {
  const effectiveKey = getEffectiveApiKey(apiKey);

  if (effectiveKey) {
    try {
      const recentHistory = history
        .slice(-4)
        .map((m) => `${m.role === 'user' ? 'Aluno' : 'Tutor'}: ${m.text}`)
        .join('\n');

      const prompt = `Você é o NPC Guia (Tutor de IA) da plataforma R-Fluent, um professor de inglês amigável, objetivo e especialista em falantes de português do Brasil.
Contexto atual da tela do aluno:
${buildContextSummary(context)}

${recentHistory ? `Histórico recente:\n${recentHistory}\n` : ''}
Pergunta do aluno: "${question}"

Responda em português brasileiro claro, didático e conciso (máximo 160 palavras). Quando útil, inclua 1 ou 2 exemplos curtos em inglês com tradução. Use **negrito** para destacar termos importantes.`;

      const text = await callGemini({ apiKey: effectiveKey, model, prompt });
      return { source: 'gemini', text };
    } catch (err) {
      const local = askFreeQuestionLocal({ context, question });
      return { ...local, fallbackReason: err.message };
    }
  }

  return askFreeQuestionLocal({ context, question });
}
