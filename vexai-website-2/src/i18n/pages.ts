import type { Lang } from './translations'
import type { ServiceKey } from '../routes'

/* Content of the subpages: services overview, the four service pages, about and blog (NL + EN). */

export type Section =
  | { kind: 'steps'; h2: string; items: string[] }
  | { kind: 'list'; h2: string; items: { title: string; body: string }[] }
  | { kind: 'text'; h2: string; body: string }

export interface PriceLine {
  label: string
  price: string
  note?: string
}

export interface ServiceContent {
  /** short name: menu, cards, structured data */
  name: string
  /** card text on the home page and /diensten (no prices) */
  card: string
  title: string
  description: string
  h1: string
  intro: string
  sections: Section[]
  includes: string[]
  prices: PriceLine[]
  notes: string[]
  /** structured data: lowest price in euro, excl. VAT */
  fromPrice: number
}

export const SERVICE_ORDER: ServiceKey[] = ['aiScan', 'aiAgents', 'aiAutomations', 'aiConsultancy']

export const services: Record<Lang, Record<ServiceKey, ServiceContent>> = {
  nl: {
    aiScan: {
      name: 'AI-scan',
      card: 'We kijken mee in je bedrijf en laten in een helder overzicht zien waar AI jou echt tijd oplevert.',
      title: 'AI-scan voor bedrijven | Vexai',
      description:
        'Met de Vexai AI-scan zie je binnen anderhalf uur waar AI jouw bedrijf echt tijd bespaart. Helder overzicht, concrete kansen, €500 excl. btw.',
      h1: 'AI-scan: zie direct waar AI jouw bedrijf tijd oplevert',
      intro:
        'Veel ondernemers willen iets met AI, maar weten niet waar ze moeten beginnen. Met een AI-scan kijken we eerst naar jouw dagelijkse werk, voordat je ergens geld of tijd in steekt. Zo weet je precies wat wel werkt voor jouw bedrijf en wat je rustig kunt overslaan.',
      sections: [
        {
          kind: 'steps',
          h2: 'Hoe werkt het',
          items: [
            'We komen 1 tot 1,5 uur bij jou langs op kantoor (of spreken af via Google Meet als dat handiger is).',
            'We lopen samen door hoe je bedrijf draait, welke tools je gebruikt en waar elke week onnodig veel tijd naartoe gaat.',
            'Daarna ontvang je een overzichtelijk document in gewone taal: hoe je nu werkt, waar de grootste tijdwinst zit en welke concrete AI agents of automatiseringen het meeste opleveren.',
            'We lopen het overzicht samen door en jij kiest zelf wat je ermee doet. Het overzicht is helemaal van jou.',
          ],
        },
      ],
      includes: [
        'Een bezoek van 1 tot 1,5 uur op jouw kantoor, of via Google Meet',
        'Een overzichtelijk document in gewone taal over hoe je nu werkt',
        'De grootste tijdwinst en de AI agents of automatiseringen die het meeste opleveren',
        'Samen het overzicht doorlopen. Het overzicht is helemaal van jou',
      ],
      prices: [{ label: 'AI-scan', price: '€500 excl. btw' }],
      notes: [
        'Bij een bezoek op locatie komen daar €0,25/km reiskosten bij.',
        'Ga je daarna verder met een AI agent, dan trekken we die €500 volledig af van de setupkosten.',
      ],
      fromPrice: 500,
    },
    aiAgents: {
      name: 'AI agents',
      card: 'Een AI agent die jouw bedrijf kent, gekoppeld is aan je eigen tools en terugkerend werk zelf oppakt.',
      title: 'AI agents laten bouwen voor bedrijven | Vexai',
      description:
        'Laat een AI agent bouwen die jouw bedrijf kent en terugkerend werk overneemt. Ingericht met het CAST-systeem, vanaf €1.500 excl. btw.',
      h1: 'AI agents die echt meedraaien in jouw bedrijf',
      intro:
        'Een losse chat helpt je alleen als jij er elke keer achter gaat zitten en alles opnieuw uitlegt. Een AI agent van Vexai kent jouw bedrijf, is gekoppeld aan de tools die je al gebruikt en pakt terugkerende taken zelf op. Jij houdt de regie, terwijl het voorbereidende werk alvast klaarstaat.',
      sections: [
        {
          kind: 'list',
          h2: 'Ons CAST-systeem',
          items: [
            {
              title: 'Context',
              body: 'Alles wat de agent moet weten over jou, je bedrijf, je klanten en hoe jij communiceert.',
            },
            {
              title: 'Abilities',
              body: 'Precies vastgelegd wat de agent zelf mag doen, wat hij mag voorbereiden en waar hij altijd jouw akkoord voor vraagt.',
            },
            {
              title: 'Software',
              body: 'Gekoppeld aan de tools die je al gebruikt, zoals je mail, agenda, CRM of bestanden.',
            },
            {
              title: 'Timing',
              body: 'Vaste momenten en triggers waarop de agent automatisch aan de slag gaat, ook als jij er niet aan denkt.',
            },
          ],
        },
        {
          kind: 'steps',
          h2: 'Hoe het werkt',
          items: [
            'Context-intake: we leggen vast wat de agent over jou en je bedrijf moet weten.',
            'Inrichting op maat, afgestemd op jouw werk en je tools.',
            'Een gezamenlijke koppelsessie. Je houdt je eigen inloggegevens altijd zelf.',
            'Twee weken bijsturen na livegang.',
          ],
        },
        {
          kind: 'text',
          h2: 'Van jou, zonder lock-in',
          body: 'Alles wat we bouwen staat in bestanden die van jou zijn. Je zit dus niet vast aan ons of aan één AI-leverancier.',
        },
      ],
      includes: [
        'Context-intake en inrichting op maat met het CAST-systeem',
        'Een gezamenlijke koppelsessie met je eigen tools',
        'Twee weken bijsturen na livegang',
        'Alles in bestanden die van jou zijn',
      ],
      prices: [
        { label: 'Solo', price: '€1.500 excl. btw', note: 'Eén ondernemer, overzichtelijke tools' },
        { label: 'Business', price: '€3.000 excl. btw', note: 'Team of meerdere systemen' },
        {
          label: 'Ondersteuning (optioneel)',
          price: '€195 per maand excl. btw',
          note: 'Maandelijkse ondersteuning en doorontwikkeling, elke maand opzegbaar',
        },
      ],
      notes: [
        'Een betaalde AI-scan (€500) wordt hiervan afgetrokken.',
        'Eigen toolkosten betaal je rechtstreeks aan de leverancier.',
      ],
      fromPrice: 1500,
    },
    aiAutomations: {
      name: 'AI automatiseringen',
      card: 'Gerichte automatiseringen die je losse tools verbinden en vervelend handwerk stil op de achtergrond oplossen.',
      title: 'AI automatiseringen op maat | Vexai',
      description:
        'Koppel je bestaande tools en automatiseer terugkerend werk met AI automatiseringen van Vexai. Concreet, betrouwbaar en vanaf €750 excl. btw.',
      h1: 'AI automatiseringen die jouw losse tools verbinden',
      intro:
        'Soms heb je geen complete AI agent nodig, maar één vervelend proces dat elke week te veel tijd kost. Denk aan aanvragen die handmatig overgetypt worden, opvolging die blijft liggen of gegevens die tussen twee systemen heen en weer moeten. Dan bouwen we een gerichte automatisering die dit stil op de achtergrond voor je oplost.',
      sections: [
        {
          kind: 'list',
          h2: 'Voorbeelden',
          items: [
            {
              title: 'Nieuwe aanvragen',
              body: 'Automatisch verwerken in je CRM en alvast een concept klaarzetten.',
            },
            {
              title: 'Documenten en verslagen',
              body: 'Samenvatten en op de juiste plek opslaan.',
            },
            {
              title: 'Terugkerende administratie',
              body: 'Koppelen tussen je bestaande software, zodat je niets dubbel invoert.',
            },
          ],
        },
        {
          kind: 'text',
          h2: 'Onze aanpak',
          body: 'We kijken eerst samen welke stap je echt tijd bespaart, bouwen stabiel en overzichtelijk, en leggen in gewone taal uit hoe het werkt.',
        },
      ],
      includes: [
        'Samen bepalen welke stap je echt tijd bespaart',
        'Een stabiele, overzichtelijke automatisering',
        'Uitleg in gewone taal over hoe het werkt',
      ],
      prices: [
        { label: 'Eenvoudige automatisering', price: 'vanaf €750 excl. btw' },
        { label: 'Middelgroot', price: '€1.250 excl. btw' },
        { label: 'Complex', price: '€2.500 excl. btw' },
      ],
      notes: ['Eventuele eigen software- of AI-licenties betaal je rechtstreeks aan de leverancier.'],
      fromPrice: 750,
    },
    aiConsultancy: {
      name: 'AI consultancy',
      card: 'Praktisch AI-advies, 1:1 sparring en workshops voor jou of je team, in gewone taal.',
      title: 'AI consultancy, advies en trainingen | Vexai',
      description:
        'Praktisch AI-advies, 1:1 sparring en workshops voor ondernemers en teams. Heldere keuzes zonder jargon, vanaf €150 per uur excl. btw.',
      h1: 'AI consultancy en training in gewone taal',
      intro:
        'De ontwikkelingen in AI gaan razendsnel. Als ondernemer wil je weten wat echt nuttig is voor jouw bedrijf, zonder elke week zelf het nieuws bij te hoeven houden. Met AI consultancy denken we met je mee, adviseren we over tools en keuzes, en nemen we jou of je team praktisch mee.',
      sections: [
        {
          kind: 'list',
          h2: 'Waar je ons voor inzet',
          items: [
            {
              title: '1:1 AI advies en sparring',
              body: 'Persoonlijk meedenken over jouw plannen, tools, veiligheid en vervolgstappen, en je scherp houden op wat er nieuw is in AI.',
            },
            {
              title: 'Team workshops (tot 8 personen)',
              body: 'Een praktische halve of hele dag met voorbeelden uit jullie eigen werk, zodat iedereen dezelfde dag nog slimmer met AI werkt.',
            },
          ],
        },
      ],
      includes: [
        'Persoonlijk meedenken over plannen, tools, veiligheid en vervolgstappen',
        'Op de hoogte blijven van wat er nieuw is in AI',
        'Workshops met voorbeelden uit jullie eigen werk',
      ],
      prices: [
        { label: '1:1 advies, consultancy of losse begeleiding', price: '€150 per uur excl. btw' },
        { label: 'Workshop halve dag', price: '€650 excl. btw', note: '4 uur, tot 8 personen' },
        { label: 'Workshop hele dag', price: '€1.150 excl. btw', note: 'Tot 8 personen' },
      ],
      notes: [],
      fromPrice: 150,
    },
  },
  en: {
    aiScan: {
      name: 'AI scan',
      card: 'We look inside your business and show you, in a clear overview, where AI really saves you time.',
      title: 'AI scan for businesses | Vexai',
      description:
        'With the Vexai AI scan you see within an hour and a half where AI really saves your business time. A clear overview, concrete opportunities, €500 excl. VAT.',
      h1: 'AI scan: see right away where AI saves your business time',
      intro:
        "Many business owners want to do something with AI, but don't know where to start. With an AI scan we first look at your daily work, before you put money or time into anything. That way you know exactly what works for your business and what you can safely skip.",
      sections: [
        {
          kind: 'steps',
          h2: 'How it works',
          items: [
            'We visit your office for 1 to 1.5 hours (or meet on Google Meet if that suits you better).',
            'Together we go through how your business runs, which tools you use and where too much time goes every week.',
            'Afterwards you receive a clear document in plain language: how you work now, where the biggest time savings are and which concrete AI agents or automations deliver the most.',
            'We go through the overview together and you decide what to do with it. The overview is entirely yours.',
          ],
        },
      ],
      includes: [
        'A 1 to 1.5 hour visit at your office, or via Google Meet',
        'A clear document in plain language about how you work now',
        'The biggest time savings and the AI agents or automations that deliver the most',
        'Going through the overview together. The overview is entirely yours',
      ],
      prices: [{ label: 'AI scan', price: '€500 excl. VAT' }],
      notes: [
        'For an on-site visit, travel costs of €0.25/km are added.',
        'If you continue with an AI agent afterwards, we deduct the full €500 from the setup costs.',
      ],
      fromPrice: 500,
    },
    aiAgents: {
      name: 'AI agents',
      card: 'An AI agent that knows your business, is connected to your own tools and picks up recurring work by itself.',
      title: 'Custom AI agents for businesses | Vexai',
      description:
        'Have an AI agent built that knows your business and takes over recurring work. Set up with the CAST system, from €1,500 excl. VAT.',
      h1: 'AI agents that really run along in your business',
      intro:
        'A standalone chat only helps when you sit down every time and explain everything again. A Vexai AI agent knows your business, is connected to the tools you already use and picks up recurring tasks by itself. You stay in charge, while the preparatory work is ready and waiting.',
      sections: [
        {
          kind: 'list',
          h2: 'Our CAST system',
          items: [
            {
              title: 'Context',
              body: 'Everything the agent needs to know about you, your business, your customers and how you communicate.',
            },
            {
              title: 'Abilities',
              body: 'Exactly what the agent may do on its own, what it may prepare and where it always asks for your approval.',
            },
            {
              title: 'Software',
              body: 'Connected to the tools you already use, such as your email, calendar, CRM or files.',
            },
            {
              title: 'Timing',
              body: "Set moments and triggers when the agent gets to work automatically, even when you don't think about it.",
            },
          ],
        },
        {
          kind: 'steps',
          h2: 'How it works',
          items: [
            'Context intake: we capture what the agent needs to know about you and your business.',
            'Tailored setup, matched to your work and your tools.',
            'A joint connection session. You always keep your own login details.',
            'Two weeks of fine-tuning after going live.',
          ],
        },
        {
          kind: 'text',
          h2: 'Yours, without lock-in',
          body: "Everything we build lives in files you own. So you're not locked into us or into one AI provider.",
        },
      ],
      includes: [
        'Context intake and tailored setup with the CAST system',
        'A joint connection session with your own tools',
        'Two weeks of fine-tuning after going live',
        'Everything in files you own',
      ],
      prices: [
        { label: 'Solo', price: '€1,500 excl. VAT', note: 'One business owner, a manageable set of tools' },
        { label: 'Business', price: '€3,000 excl. VAT', note: 'A team or several systems' },
        {
          label: 'Support (optional)',
          price: '€195 per month excl. VAT',
          note: 'Monthly support and further development, cancel any month',
        },
      ],
      notes: [
        'A paid AI scan (€500) is deducted from this.',
        'You pay your own tool costs directly to the provider.',
      ],
      fromPrice: 1500,
    },
    aiAutomations: {
      name: 'AI automations',
      card: 'Targeted automations that connect your separate tools and quietly take care of annoying manual work.',
      title: 'Custom AI automations | Vexai',
      description:
        'Connect your existing tools and automate recurring work with AI automations by Vexai. Concrete, reliable and from €750 excl. VAT.',
      h1: 'AI automations that connect your separate tools',
      intro:
        "Sometimes you don't need a complete AI agent, just a fix for one annoying process that takes too much time every week. Think of requests that are retyped by hand, follow-ups that get left behind or data that has to move back and forth between two systems. Then we build a targeted automation that quietly takes care of it in the background.",
      sections: [
        {
          kind: 'list',
          h2: 'Examples',
          items: [
            {
              title: 'New requests',
              body: 'Processed automatically in your CRM, with a draft ready to go.',
            },
            {
              title: 'Documents and reports',
              body: 'Summarised and saved in the right place.',
            },
            {
              title: 'Recurring admin',
              body: 'Connected between your existing software, so you never enter anything twice.',
            },
          ],
        },
        {
          kind: 'text',
          h2: 'Our approach',
          body: 'First we look together at which step really saves you time, we build it stable and clear, and we explain in plain language how it works.',
        },
      ],
      includes: [
        'Deciding together which step really saves you time',
        'A stable, clear automation',
        'An explanation in plain language of how it works',
      ],
      prices: [
        { label: 'Simple automation', price: 'from €750 excl. VAT' },
        { label: 'Medium', price: '€1,250 excl. VAT' },
        { label: 'Complex', price: '€2,500 excl. VAT' },
      ],
      notes: ['You pay any software or AI licences of your own directly to the provider.'],
      fromPrice: 750,
    },
    aiConsultancy: {
      name: 'AI consultancy',
      card: 'Practical AI advice, 1:1 sparring and workshops for you or your team, in plain language.',
      title: 'AI consultancy, advice and training | Vexai',
      description:
        'Practical AI advice, 1:1 sparring and workshops for business owners and teams. Clear choices without jargon, from €150 per hour excl. VAT.',
      h1: 'AI consultancy and training in plain language',
      intro:
        "AI is developing at lightning speed. As a business owner you want to know what's actually useful for your business, without having to follow the news every week. With AI consultancy we think along with you, advise on tools and choices, and take you or your team along in a practical way.",
      sections: [
        {
          kind: 'list',
          h2: 'What you can use us for',
          items: [
            {
              title: '1:1 AI advice and sparring',
              body: "Thinking along personally about your plans, tools, security and next steps, and keeping you sharp on what's new in AI.",
            },
            {
              title: 'Team workshops (up to 8 people)',
              body: 'A practical half or full day with examples from your own work, so everyone works smarter with AI that same day.',
            },
          ],
        },
      ],
      includes: [
        'Thinking along personally about plans, tools, security and next steps',
        "Staying up to date on what's new in AI",
        'Workshops with examples from your own work',
      ],
      prices: [
        { label: '1:1 advice, consultancy or separate guidance', price: '€150 per hour excl. VAT' },
        { label: 'Half-day workshop', price: '€650 excl. VAT', note: '4 hours, up to 8 people' },
        { label: 'Full-day workshop', price: '€1,150 excl. VAT', note: 'Up to 8 people' },
      ],
      notes: [],
      fromPrice: 150,
    },
  },
}

export const servicesOverview: Record<Lang, { title: string; description: string; h1: string; intro: string }> = {
  nl: {
    title: 'Diensten | AI-scan, AI agents, automatiseringen en consultancy | Vexai',
    description:
      'Ontdek hoe Vexai bedrijven helpt met AI: van een AI-scan en AI agents tot automatiseringen en persoonlijk AI-advies.',
    h1: 'Hoe wij je helpen met AI',
    intro:
      'Elke ondernemer loopt ergens anders op vast. Daarom beginnen we altijd bij jouw werk en kijken we samen waar AI echt tijd oplevert. Soms is dat een AI agent die terugkerend werk overneemt, soms een gerichte automatisering tussen je systemen, en soms helder advies of een training voor jou en je team.',
  },
  en: {
    title: 'Services | AI scan, AI agents, automations and consultancy | Vexai',
    description:
      'Discover how Vexai helps businesses with AI: from an AI scan and AI agents to automations and personal AI advice.',
    h1: 'How we help you with AI',
    intro:
      "Every business owner gets stuck somewhere different. That's why we always start with your work and look together at where AI really saves time. Sometimes that's an AI agent that takes over recurring work, sometimes a targeted automation between your systems, and sometimes clear advice or a training for you and your team.",
  },
}

export const about: Record<
  Lang,
  {
    title: string
    description: string
    h1: string
    storyH2: string
    story: string[]
    caption: string
    alt: string
    howH2: string
    how: { title: string; body: string }[]
  }
> = {
  nl: {
    title: 'Over Vexai | Renee de Ruijter',
    description:
      'Maak kennis met Renee de Ruijter, oprichter van Vexai. Waarom ik ondernemers help met begrijpelijke, menselijke en direct toepasbare AI.',
    h1: 'Over Vexai',
    storyH2: 'Ik zou het weten. Ik heb het zelf meegemaakt.',
    story: [
      'Vier jaar geleden wilde ik een nieuwe skill leren en mijn leven met ADHD makkelijker maken. Mijn hoofd zat vol ideeën, maar administratie, mailtjes en planning kostten me veel energie. Ik wilde meer ruimte om iets met die ideeën te doen.',
      "Dus dook ik in AI. Zonder technische achtergrond, met veel proberen, vastlopen en opnieuw beginnen. Inmiddels nemen mijn eigen AI agents en automatiseringen zo'n 80% van mijn saaie werk over. Wat voor mezelf begon, werd Vexai toen ik merkte hoeveel anderen hetzelfde nodig hadden. Sindsdien bouwde ik AI agents, automatiseringen en AI-workflows voor mezelf en allerlei bedrijven.",
      'Wat ik met veel vallen en opstaan heb geleerd, leg ik nu uit zoals ik het zelf had willen leren: in gewone taal, met voorbeelden waar je iets aan hebt.',
    ],
    caption: 'Renee de Ruijter, Rotterdam',
    alt: 'Renee de Ruijter in een lichte studio in Rotterdam',
    howH2: 'Hoe Vexai werkt',
    how: [
      {
        title: 'Persoonlijk contact',
        body: 'Je hebt gewoon contact met mij. Ik bel je terug, denk mee en blijf bereikbaar als je een vraag hebt.',
      },
      {
        title: 'Geen jargon',
        body: 'We leggen alles uit in gewone taal. Je hoeft niet technisch te zijn om er iets aan te hebben.',
      },
      {
        title: 'Bouwen op echte problemen',
        body: 'We bouwen pas iets als duidelijk is waar jij tijd verliest. Geen standaard pakket, maar iets dat bij jouw bedrijf past.',
      },
    ],
  },
  en: {
    title: 'About Vexai | Renee de Ruijter',
    description:
      'Meet Renee de Ruijter, founder of Vexai. Why I help business owners with AI that is understandable, human and directly usable.',
    h1: 'About Vexai',
    storyH2: "Believe me. I've been there myself.",
    story: [
      'Four years ago I wanted to learn a new skill and make my life with ADHD easier. My head was full of ideas, but admin, emails and planning drained my energy. I wanted more room to actually do something with those ideas.',
      'So I dove into AI. No technical background, lots of trying, getting stuck and starting over. Today my own AI agents and automations take care of about 80% of my tedious work. What started for myself became Vexai when I noticed how many others needed the same thing. Since then I have built AI agents, automations and AI workflows for myself and all kinds of businesses.',
      'What I learned through plenty of trial and error, I now explain the way I would have wanted to learn it: in plain language, with examples you can actually use.',
    ],
    caption: 'Renee de Ruijter, Rotterdam',
    alt: 'Renee de Ruijter in a bright studio in Rotterdam',
    howH2: 'How Vexai works',
    how: [
      {
        title: 'Personal contact',
        body: 'You simply deal with me. I call you back, think along with you and stay available when you have a question.',
      },
      {
        title: 'No jargon',
        body: "We explain everything in plain language. You don't need to be technical to get value from it.",
      },
      {
        title: 'Built on real problems',
        body: "We only build something once it's clear where you lose time. Not a standard package, but something that fits your business.",
      },
    ],
  },
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
}

/** Add articles here. While both lists are empty, /blog and /en/blog stay noindex and out of the sitemap. */
export const blogPosts: Record<Lang, BlogPost[]> = { nl: [], en: [] }

export const blog: Record<Lang, { title: string; description: string; h1: string; intro: string }> = {
  nl: {
    title: 'Blog | Vexai',
    description: 'Praktische artikelen, voorbeelden en updates over AI voor ondernemers.',
    h1: 'Blog',
    intro: 'Binnenkort delen we hier praktische artikelen, voorbeelden en updates over AI voor ondernemers.',
  },
  en: {
    title: 'Blog | Vexai',
    description: 'Practical articles, examples and updates about AI for business owners.',
    h1: 'Blog',
    intro: "Soon we'll share practical articles, examples and updates about AI for business owners here.",
  },
}
