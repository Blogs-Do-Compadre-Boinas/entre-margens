export const LANGS = ['pt', 'en', 'de', 'nl', 'es'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'pt';

export const LANG_META: Record<Lang, { label: string; short: string; htmlLang: string; locale: string }> = {
  pt: { label: 'Português', short: 'PT', htmlLang: 'pt-PT', locale: 'pt-PT' },
  en: { label: 'English', short: 'EN', htmlLang: 'en', locale: 'en-GB' },
  de: { label: 'Deutsch', short: 'DE', htmlLang: 'de', locale: 'de-DE' },
  nl: { label: 'Nederlands', short: 'NL', htmlLang: 'nl', locale: 'nl-NL' },
  es: { label: 'Español', short: 'ES', htmlLang: 'es', locale: 'es-ES' },
};

export interface Strings {
  home: string;
  articles: string;
  about: string;
  tagline: string;
  latest: string;
  allArticles: string;
  readArticle: string;
  explore: string;
  minutes: string;
  published: string;
  sources: string;
  related: string;
  backToArticles: string;
  language: string;
  featured: string;
  archiveKicker: string;
  archiveTitle: string;
  archiveIntro: string;
  noPosts: string;
  translationNote: string;
  aboutKicker: string;
  aboutTitle: string;
  aboutLead: string;
  aboutBody1: string;
  aboutBody2: string;
  valuesTitle: string;
  value1Title: string;
  value1Text: string;
  value2Title: string;
  value2Text: string;
  value3Title: string;
  value3Text: string;
  heroKicker: string;
  heroTitle: string;
  heroLead: string;
  manifestoQuote: string;
  manifestoBy: string;
  contact: string;
  brandNote: string;
  skip: string;
}

export const UI: Record<Lang, Strings> = {
  pt: {
    home: 'Início',
    articles: 'Ensaios',
    about: 'Sobre',
    tagline: 'Livros, ideias e o que fica entre as margens.',
    latest: 'Últimos ensaios',
    allArticles: 'Todos os ensaios',
    readArticle: 'Ler ensaio',
    explore: 'Explorar o arquivo',
    minutes: 'min de leitura',
    published: 'Publicado a',
    sources: 'Fontes e notas',
    related: 'Continue a ler',
    backToArticles: 'Voltar aos ensaios',
    language: 'Idioma',
    featured: 'Em destaque',
    archiveKicker: 'Arquivo',
    archiveTitle: 'Todas as margens',
    archiveIntro: 'Crítica, ensaios e conversas sobre livros, autores e o gesto de ler.',
    noPosts: 'Ainda não há ensaios neste idioma.',
    translationNote: 'Este ensaio também existe em',
    aboutKicker: 'Quem somos',
    aboutTitle: 'Ler é uma forma de discutir o mundo.',
    aboutLead:
      'A Entre Margens é uma revista de livros para quem quer contexto, argumento e prazer de ler — sem rankings vazios.',
    aboutBody1:
      'Publicamos crítica literária, ensaios sobre autores e notas sobre tradução, edição e hábitos de leitura. Interessa-nos o que um livro faz, não apenas o que diz.',
    aboutBody2:
      'Cada texto é preparado com tempo e escrito em português de Portugal. Quando não sabemos, dizemos que não sabemos.',
    valuesTitle: 'Como trabalhamos',
    value1Title: 'Com contexto',
    value1Text: 'Uma opinião sem argumento é apenas ruído.',
    value2Title: 'Sem pressa',
    value2Text: 'Lemos até ao fim antes de escrever.',
    value3Title: 'Sem elogios pagos',
    value3Text: 'Nenhum livro recebe estrelas por cortesia.',
    heroKicker: 'Revista de livros',
    heroTitle: 'O que fica entre as margens.',
    heroLead: 'Crítica, ensaios e conversas sobre livros, autores e o gesto de ler.',
    manifestoQuote:
      'Um livro não se fecha quando chegamos à última página. Fica a trabalhar em nós.',
    manifestoBy: 'Caderno de leitura, Entre Margens',
    contact: 'Contacto',
    brandNote: 'Um portal editorial da Compadre Boinas.',
    skip: 'Saltar para o conteúdo',
  },
  en: {
    home: 'Home',
    articles: 'Essays',
    about: 'About',
    tagline: 'Books, ideas and what remains between the margins.',
    latest: 'Latest essays',
    allArticles: 'All essays',
    readArticle: 'Read essay',
    explore: 'Browse the archive',
    minutes: 'min read',
    published: 'Published',
    sources: 'Sources and notes',
    related: 'Keep reading',
    backToArticles: 'Back to essays',
    language: 'Language',
    featured: 'Featured',
    archiveKicker: 'Archive',
    archiveTitle: 'All margins',
    archiveIntro: 'Criticism, essays and conversations about books, authors and the act of reading.',
    noPosts: 'No essays in this language yet.',
    translationNote: 'This essay is also available in',
    aboutKicker: 'About us',
    aboutTitle: 'Reading is a way of arguing with the world.',
    aboutLead:
      'Entre Margens is a books magazine for readers who want context, argument and pleasure — without empty rankings.',
    aboutBody1:
      'We publish literary criticism, essays on authors and notes on translation, publishing and reading habits. We care about what a book does, not only what it says.',
    aboutBody2:
      'Every piece is prepared slowly and written with care. When we do not know something, we say so.',
    valuesTitle: 'How we work',
    value1Title: 'With context',
    value1Text: 'An opinion without an argument is just noise.',
    value2Title: 'Without haste',
    value2Text: 'We read to the end before we write.',
    value3Title: 'No paid praise',
    value3Text: 'No book gets stars out of courtesy.',
    heroKicker: 'Books magazine',
    heroTitle: 'What remains between the margins.',
    heroLead: 'Criticism, essays and conversations about books, authors and the act of reading.',
    manifestoQuote:
      'A book does not close when we reach the last page. It keeps working inside us.',
    manifestoBy: 'Reading notebook, Entre Margens',
    contact: 'Contact',
    brandNote: 'An editorial portal by Compadre Boinas.',
    skip: 'Skip to content',
  },
  de: {
    home: 'Start',
    articles: 'Essays',
    about: 'Über uns',
    tagline: 'Bücher, Ideen und das, was zwischen den Rändern bleibt.',
    latest: 'Neueste Essays',
    allArticles: 'Alle Essays',
    readArticle: 'Essay lesen',
    explore: 'Zum Archiv',
    minutes: 'Min. Lesezeit',
    published: 'Veröffentlicht am',
    sources: 'Quellen und Notizen',
    related: 'Weiterlesen',
    backToArticles: 'Zurück zu den Essays',
    language: 'Sprache',
    featured: 'Empfohlen',
    archiveKicker: 'Archiv',
    archiveTitle: 'Alle Ränder',
    archiveIntro:
      'Kritik, Essays und Gespräche über Bücher, Autorinnen und Autoren und das Lesen.',
    noPosts: 'Noch keine Essays in dieser Sprache.',
    translationNote: 'Dieser Essay ist auch verfügbar in',
    aboutKicker: 'Über uns',
    aboutTitle: 'Lesen ist eine Form, mit der Welt zu streiten.',
    aboutLead:
      'Entre Margens ist ein Büchermagazin für Leserinnen und Leser, die Kontext, Argument und Lesevergnügen suchen — ohne leere Ranglisten.',
    aboutBody1:
      'Wir veröffentlichen Literaturkritik, Essays über Autorinnen und Autoren sowie Notizen zu Übersetzung, Verlagswesen und Lesgewohnheiten. Uns interessiert, was ein Buch tut, nicht nur, was es sagt.',
    aboutBody2:
      'Jeder Text wird mit Zeit vorbereitet und sorgfältig geschrieben. Wenn wir etwas nicht wissen, sagen wir es.',
    valuesTitle: 'Wie wir arbeiten',
    value1Title: 'Mit Kontext',
    value1Text: 'Eine Meinung ohne Argument ist nur Lärm.',
    value2Title: 'Ohne Eile',
    value2Text: 'Wir lesen bis zum Ende, bevor wir schreiben.',
    value3Title: 'Kein bezahltes Lob',
    value3Text: 'Kein Buch bekommt Sterne aus Höflichkeit.',
    heroKicker: 'Büchermagazin',
    heroTitle: 'Was zwischen den Rändern bleibt.',
    heroLead:
      'Kritik, Essays und Gespräche über Bücher, Autorinnen und Autoren und das Lesen.',
    manifestoQuote:
      'Ein Buch endet nicht auf der letzten Seite. Es arbeitet in uns weiter.',
    manifestoBy: 'Lesenotizen, Entre Margens',
    contact: 'Kontakt',
    brandNote: 'Ein redaktionelles Portal von Compadre Boinas.',
    skip: 'Zum Inhalt springen',
  },
  nl: {
    home: 'Start',
    articles: 'Essays',
    about: 'Over ons',
    tagline: 'Boeken, ideeën en wat tussen de randen blijft.',
    latest: 'Nieuwste essays',
    allArticles: 'Alle essays',
    readArticle: 'Lees essay',
    explore: 'Naar het archief',
    minutes: 'min leestijd',
    published: 'Gepubliceerd op',
    sources: 'Bronnen en notities',
    related: 'Verder lezen',
    backToArticles: 'Terug naar essays',
    language: 'Taal',
    featured: 'Uitgelicht',
    archiveKicker: 'Archief',
    archiveTitle: 'Alle randen',
    archiveIntro: 'Kritiek, essays en gesprekken over boeken, auteurs en het lezen zelf.',
    noPosts: 'Nog geen essays in deze taal.',
    translationNote: 'Dit essay is ook beschikbaar in',
    aboutKicker: 'Over ons',
    aboutTitle: 'Lezen is een manier om met de wereld te discussiëren.',
    aboutLead:
      'Entre Margens is een boektijdschrift voor lezers die context, argument en leesplezier willen — zonder lege ranglijsten.',
    aboutBody1:
      'We publiceren literaire kritiek, essays over auteurs en notities over vertaling, uitgeven en leesgewoonten. Wat een boek doet, interesseert ons evenveel als wat het zegt.',
    aboutBody2:
      'Elke tekst wordt met tijd voorbereid en zorgvuldig geschreven. Als we iets niet weten, zeggen we dat.',
    valuesTitle: 'Hoe we werken',
    value1Title: 'Met context',
    value1Text: 'Een mening zonder argument is alleen ruis.',
    value2Title: 'Zonder haast',
    value2Text: 'We lezen tot het einde voor we schrijven.',
    value3Title: 'Geen betaald lof',
    value3Text: 'Geen boek krijgt sterren uit beleefdheid.',
    heroKicker: 'Boektijdschrift',
    heroTitle: 'Wat tussen de randen blijft.',
    heroLead: 'Kritiek, essays en gesprekken over boeken, auteurs en het lezen zelf.',
    manifestoQuote:
      'Een boek sluit niet als we de laatste pagina bereiken. Het werkt in ons door.',
    manifestoBy: 'Leesnotities, Entre Margens',
    contact: 'Contact',
    brandNote: 'Een redactioneel portaal van Compadre Boinas.',
    skip: 'Naar de inhoud',
  },
  es: {
    home: 'Inicio',
    articles: 'Ensayos',
    about: 'Sobre nosotros',
    tagline: 'Libros, ideas y lo que queda entre los márgenes.',
    latest: 'Últimos ensayos',
    allArticles: 'Todos los ensayos',
    readArticle: 'Leer ensayo',
    explore: 'Explorar el archivo',
    minutes: 'min de lectura',
    published: 'Publicado el',
    sources: 'Fuentes y notas',
    related: 'Seguir leyendo',
    backToArticles: 'Volver a los ensayos',
    language: 'Idioma',
    featured: 'Destacado',
    archiveKicker: 'Archivo',
    archiveTitle: 'Todos los márgenes',
    archiveIntro: 'Crítica, ensayos y conversaciones sobre libros, autores y el acto de leer.',
    noPosts: 'Todavía no hay ensayos en este idioma.',
    translationNote: 'Este ensayo también está disponible en',
    aboutKicker: 'Quiénes somos',
    aboutTitle: 'Leer es una forma de discutir con el mundo.',
    aboutLead:
      'Entre Margens es una revista de libros para quien busca contexto, argumento y placer de leer — sin rankings vacíos.',
    aboutBody1:
      'Publicamos crítica literaria, ensayos sobre autores y notas sobre traducción, edición y hábitos de lectura. Nos interesa lo que un libro hace, no solo lo que dice.',
    aboutBody2:
      'Cada texto se prepara con tiempo y se escribe con cuidado. Cuando no sabemos algo, lo decimos.',
    valuesTitle: 'Cómo trabajamos',
    value1Title: 'Con contexto',
    value1Text: 'Una opinión sin argumento es solo ruido.',
    value2Title: 'Sin prisa',
    value2Text: 'Leemos hasta el final antes de escribir.',
    value3Title: 'Sin elogios pagados',
    value3Text: 'Ningún libro recibe estrellas por cortesía.',
    heroKicker: 'Revista de libros',
    heroTitle: 'Lo que queda entre los márgenes.',
    heroLead: 'Crítica, ensayos y conversaciones sobre libros, autores y el acto de leer.',
    manifestoQuote:
      'Un libro no se cierra al llegar a la última página. Sigue trabajando en nosotros.',
    manifestoBy: 'Cuaderno de lectura, Entre Margens',
    contact: 'Contacto',
    brandNote: 'Un portal editorial de Compadre Boinas.',
    skip: 'Saltar al contenido',
  },
};

export function t(lang: Lang): Strings {
  return UI[lang] || UI.pt;
}

export function homePath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/' : `/${lang}/`;
}

export function articlesPath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/artigos/' : `/${lang}/artigos/`;
}

export function aboutPath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/sobre/' : `/${lang}/sobre/`;
}

export function articlePath(lang: Lang, slug: string): string {
  return lang === DEFAULT_LANG ? `/artigos/${slug}/` : `/${lang}/artigos/${slug}/`;
}
