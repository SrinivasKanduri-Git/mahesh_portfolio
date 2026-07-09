import { config } from '@/core/content/loader';
import { search } from './searchIndex';

export interface AssistantMessage {
  role: 'user' | 'assistant';
  title?: string;
  body: string;
  /** Optional external link to surface as a button. */
  link?: { label: string; url: string };
  /** Optional scene to travel to. */
  sceneId?: string;
  /** Optional list of suggestion chips. */
  suggestions?: string[];
}

function answerFromFAQ(query: string, fallback: string): AssistantMessage {
  const hits = search(query, 1);
  if (hits.length > 0) {
    return { role: 'assistant', title: hits[0].entry.question, body: hits[0].entry.answer };
  }
  return { role: 'assistant', body: fallback };
}

/** Resolve a `/command` into a response. Returns null if not a known command. */
export function runCommand(input: string): AssistantMessage | null {
  const cmd = input.trim().toLowerCase().split(/\s+/)[0];
  const person = config.person;
  const contact = config.contact;
  const link = (label: string) => contact.links.find((l) => l.label.toLowerCase() === label);

  switch (cmd) {
    case '/help':
      return {
        role: 'assistant',
        title: 'Commands',
        body: config.assistant.commands.map((c) => `${c.cmd} — ${c.desc}`).join('\n'),
        suggestions: ['/projects', '/docucaine', '/stats', '/contact'],
      };

    case '/projects':
      return {
        role: 'assistant',
        title: 'Projects',
        body: 'Docucaine — a solo-built visual workspace for documents.\nLotVue — enterprise platform for home builders (ECI).\nSquarebox — WhatsApp marketing platform (Hyno).\nTS-bPASS — Telangana government platform (Hyno).',
        suggestions: ['/docucaine', '/lotvue', 'Tell me about Squarebox', 'What is TS-bPASS?'],
      };

    case '/docucaine':
      return { ...answerFromFAQ('Tell me about Docucaine', 'Docucaine is the visual workspace for documents.'), sceneId: 'docucaine' };
    case '/lotvue':
      return { ...answerFromFAQ('What is LotVue?', 'LotVue is an enterprise platform for home builders.'), sceneId: 'enterprise' };
    case '/squarebox':
      return answerFromFAQ('What is Squarebox?', 'Squarebox is a WhatsApp marketing platform.');
    case '/tsbpass':
      return answerFromFAQ('What is TS-bPASS?', 'TS-bPASS is a Telangana government platform.');

    case '/experience':
      return { ...answerFromFAQ('What companies has Mahesh worked for?', ''), sceneId: 'journey' };
    case '/skills':
      return { ...answerFromFAQ('What technologies does Mahesh use?', ''), sceneId: 'arsenal' };
    case '/stats':
      return { ...answerFromFAQ('What are Mahesh biggest achievements?', ''), sceneId: 'enterprise' };
    case '/philosophy':
      return { ...answerFromFAQ('What is Mahesh engineering philosophy?', ''), sceneId: 'philosophy' };

    case '/resume':
      return {
        role: 'assistant',
        title: person.name,
        body: `${person.title} · ${person.subtitle}. ${person.experienceYears} years of experience across Singular.dev, Hyno Technologies, and ECI Solutions. Backend architecture, performance, automation, and AI-powered features.`,
        sceneId: 'journey',
      };

    case '/contact':
      return {
        role: 'assistant',
        title: 'Contact',
        body: `Email: ${contact.email}\nPhone: ${contact.phone}\nLocation: ${person.location}`,
        sceneId: 'contact',
        suggestions: ['/github', '/linkedin'],
      };
    case '/github': {
      const l = link('github');
      return { role: 'assistant', title: 'GitHub', body: l?.url ?? '', link: l ? { label: 'Open GitHub', url: l.url } : undefined };
    }
    case '/linkedin': {
      const l = link('linkedin');
      return { role: 'assistant', title: 'LinkedIn', body: l?.url ?? '', link: l ? { label: 'Open LinkedIn', url: l.url } : undefined };
    }

    default:
      return null;
  }
}

/** Natural-language answer path. */
export function answer(input: string): AssistantMessage {
  const hits = search(input, 1);
  if (hits.length > 0) {
    const others = search(input, 4).slice(1, 4).map((h) => h.entry.question);
    return { role: 'assistant', title: hits[0].entry.question, body: hits[0].entry.answer, suggestions: others };
  }
  return {
    role: 'assistant',
    body: "I couldn't find that. Try asking about Docucaine, LotVue, experience, skills, achievements, or contact — or type /help.",
    suggestions: ['/help', 'Tell me about Docucaine', 'What are your biggest achievements?'],
  };
}
