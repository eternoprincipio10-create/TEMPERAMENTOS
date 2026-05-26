import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { ScoreBreakdown, TemperamentType, Language } from './src/types';

// In-memory data store for members so results persist across page changes
const MEMBERS_DB = [
  {
    id: 'm1',
    name: 'Ana Paula Rodrigues',
    email: 'anapaula@igrejaluz.org',
    phone: '(11) 98765-4321',
    church: 'Igreja da Aliança - Central',
    age: 28,
    gender: 'female',
    primary: 'sanguine' as TemperamentType,
    secondary: 'phlegmatic' as TemperamentType,
    scores: { sanguine: 45, choleric: 15, melancholic: 10, phlegmatic: 30 },
    empathy: 9,
    leadership: 6,
    recommendedMinistries: ['acolhimento', 'evangelismo']
  },
  {
    id: 'm2',
    name: 'Marcos André Silveira',
    email: 'marcos.andre@comunidadeviva.br',
    phone: '(21) 99881-2233',
    church: 'Comunidade Videira - Barra',
    age: 42,
    gender: 'male',
    primary: 'choleric' as TemperamentType,
    secondary: 'sanguine' as TemperamentType,
    scores: { sanguine: 25, choleric: 50, melancholic: 10, phlegmatic: 15 },
    empathy: 5,
    leadership: 10,
    recommendedMinistries: ['lideranca', 'evangelismo']
  },
  {
    id: 'm3',
    name: 'Débora Maria Vasconcelos',
    email: 'debora.m@igrejaluz.org',
    phone: '(31) 97112-4455',
    church: 'Igreja da Aliança - Central',
    age: 35,
    gender: 'female',
    primary: 'melancholic' as TemperamentType,
    secondary: 'phlegmatic' as TemperamentType,
    scores: { sanguine: 15, choleric: 5, melancholic: 55, phlegmatic: 25 },
    empathy: 8,
    leadership: 4,
    recommendedMinistries: ['ensino', 'intercessao']
  },
  {
    id: 'm4',
    name: 'Roberto Carlos Dias',
    email: 'robertocdios@gmail.com',
    phone: '(41) 98844-3322',
    church: 'Primeira Igreja Batista',
    age: 51,
    gender: 'male',
    primary: 'phlegmatic' as TemperamentType,
    secondary: 'melancholic' as TemperamentType,
    scores: { sanguine: 10, choleric: 10, melancholic: 30, phlegmatic: 50 },
    empathy: 10,
    leadership: 5,
    recommendedMinistries: ['intercessao', 'ensino']
  },
  {
    id: 'm5',
    name: 'Juliana Mendes Santos',
    email: 'julianamendes@igrejaluz.org',
    phone: '(11) 97722-1100',
    church: 'Igreja da Aliança - Central',
    age: 23,
    gender: 'female',
    primary: 'sanguine' as TemperamentType,
    secondary: 'choleric' as TemperamentType,
    scores: { sanguine: 48, choleric: 32, melancholic: 12, phlegmatic: 8 },
    empathy: 7,
    leadership: 8,
    recommendedMinistries: ['evangelismo', 'lideranca']
  },
  {
    id: 'm6',
    name: 'Thiago Nogueira Duarte',
    email: 'thiagond@gmail.com',
    phone: '(19) 99113-4411',
    church: 'Presbiteriana Unida',
    age: 31,
    gender: 'male',
    primary: 'choleric' as TemperamentType,
    secondary: 'melancholic' as TemperamentType,
    scores: { sanguine: 12, choleric: 45, melancholic: 33, phlegmatic: 10 },
    empathy: 4,
    leadership: 9,
    recommendedMinistries: ['lideranca', 'ensino']
  },
  {
    id: 'm7',
    name: 'Sarah Jane Smith',
    email: 'sarah.jsmith@church.com',
    phone: '+1 202-555-0143',
    church: 'Grace Covenant Church',
    age: 29,
    gender: 'female',
    primary: 'phlegmatic' as TemperamentType,
    secondary: 'sanguine' as TemperamentType,
    scores: { sanguine: 30, choleric: 8, melancholic: 12, phlegmatic: 50 },
    empathy: 9,
    leadership: 7,
    recommendedMinistries: ['acolhimento', 'intercessao']
  },
  {
    id: 'm8',
    name: 'Jean-Pierre Laurent',
    email: 'jp.laurent@eglise.fr',
    phone: '+33 6 5555 1234',
    church: 'Église Réformée de Paris',
    age: 45,
    gender: 'male',
    primary: 'melancholic' as TemperamentType,
    secondary: 'choleric' as TemperamentType,
    scores: { sanguine: 15, choleric: 30, melancholic: 45, phlegmatic: 10 },
    empathy: 6,
    leadership: 7,
    recommendedMinistries: ['ensino', 'lideranca']
  }
];

// Lazy initialize Gemini API client with safety checks
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== 'MY_GEMINI_API_KEY') {
      try {
        aiClient = new GoogleGenAI({
          apiKey: key,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            }
          }
        });
      } catch (err) {
        console.error('Failed to initialize GoogleGenAI with key:', err);
      }
    }
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Route: Generate personalized pastoral interpretation through Gemini
  app.post('/api/analyze', async (req, res) => {
    const { scores, primary, secondary, profile, language = 'pt' } = req.body as {
      scores: ScoreBreakdown;
      primary: TemperamentType;
      secondary: TemperamentType;
      profile: { name: string; age: number; church: string; gender?: string };
      language: Language;
    };

    if (!scores || !primary || !secondary || !profile) {
      return res.status(400).json({ error: 'Missing required evaluation results parameters.' });
    }

    const ai = getAiClient();
    if (ai) {
      try {
        const systemPrompt = `You are a warm, wise, compassionate and mature Christian Christian Pastor, psychologist, and spiritual counselor representing "DNA Ministerial".
Your task is to write a deeply moving, personalized, and solid pastoral reflection (3-4 concise paragraphs) analyzing the user's ministerial DNA scorecard results.

User Details:
- Name: ${profile.name}
- Age: ${profile.age}
- Church Unit: ${profile.church}
- Primary Temperament: ${primary}
- Secondary Temperament: ${secondary}
- Split Scores: Sanguine: ${scores.sanguine}%, Choleric: ${scores.choleric}%, Melancholic: ${scores.melancholic}%, Phlegmatic: ${scores.phlegmatic}%
- Language: Only write your response in ${language === 'pt' ? 'Portuguese (Brazilian)' : language === 'fr' ? 'French' : 'English'}.

Guidelines for the feedback text:
1. Address the user directly by their first name.
2. Blend elements of behavioral psychology (such as DISC characteristics) with genuine evangelical stewardship, without being overly religious or cliché.
3. Validate their profile (dominant element: Sanguine->Air/Ar, Choleric->Fire/Fogo, Melancholic->Earth/Terra, Phlegmatic->Water/Água). Highlight how they fits uniquely in the Body of Christ (1 Corinthians 12).
4. Point out areas of natural friction (such as emotional risks/tendencies) with warmth, offering a gentle pastoral recommendation or practical prayer focus.
5. Provide a personalized spiritual blessing / encouragement for their service in their local local church (${profile.church}).
6. Keep the response formatted in elegant Markdown. Avoid self-praise or system logs. Do not mention API keys or software terms.`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.5-flash',
          contents: 'Analyze my ministerial DNA and give me practical pastoral wisdom.',
          config: {
            systemInstruction: systemPrompt,
            temperature: 0.8,
          }
        });

        const textOutput = response.text;
        if (textOutput) {
          return res.json({ result: textOutput });
        }
      } catch (err) {
        console.error('Gemini API call error:', err);
      }
    }

    // High-quality local offline fallback if API Key is not set or network fails
    const fallbacks: Record<Language, Record<TemperamentType, string>> = {
      pt: {
        sanguine: `Olá, ${profile.name}! Que alegria ver como Deus te revestiu de dinamismo e entusiasmo relacional. Como um perfil predominantemente Sanguíneo (Elemento Ar), sua presença é como um brisa fresca que traz alegria e une a comunidade cristã na unidade da ${profile.church}. Sua facilidade em comunicar e demonstrar empatia imediata é uma virtude essencial para ministérios de comunhão, acolhimento e expansão missionária.

No entanto, lembre-se de que o Ar precisa de constância para não se dispersar. Há tendências de impulsividade ou de deixar de lado tarefas rotineiras que exigem perseverança perseverante. Busque cultivar a disciplina do silêncio e o hábito de concluir o que inicia. Deus completará a boa obra em você!`,
        choleric: `Olá, ${profile.name}! É nítida a determinação férrea e a coragem resoluta que Deus colocou em seu coração. Sob a dominância Colérica (Elemento Fogo), você é um motor ativo de liderança, impulsionando a visão e ajudando a romper o comodismo com foco prático de expansão ministerial. Seu temperamento é essencial para colocar projetos desafiadores em ação com velocidade na ${profile.church}.

Como o Fogo, porém, seu dinamismo exige temperança para não machucar vidas com impaciência ou imposições diretas. Integre o fruto do Espírito — amor, benignidade e longanimidade — à sua assertividade nativa. Conduza servindo e lavando os pés com mansidão graciosa!`,
        melancholic: `Olá, ${profile.name}! Vejo no seu diagnóstico um apreço singular pela profundidade intelectual, beleza e verdade teológica profunda. Como um perfil predominantemente Melancólico (Elemento Terra), Deus lhe concedeu raízes espirituais fortes para zelar com integridade pela sã doutrina e pela beleza estética nos bastidores da ${profile.church}. Seu rigor analítico é um escudo de proteção para a igreja.

O desafio da Terra de profundidade é evitar isolamentos sombrios ou o perfeccionismo paralisante. Compreenda com doçura que Deus opera por meio de vasos imperfeitos. Entregue suas angústias existenciais à misericórdia de Cristo e deixe sua fé frutificar alegremente na comunhão!`,
        phlegmatic: `Olá, ${profile.name}! A paz e a diplomacia que habitam na sua natureza são tesouros preciosos que pacificam as tensões humanas. Sob a dominância Fleumática (Elemento Água), você funciona como um porto seguro e um mediador indispensável no seio da ${profile.church}. Sua paciência compassiva e excelente escuta acolhedora geram um ambiente de profunda cura e refúgio restaurador.

A Água calma, no entanto, deve guardar-se contra a inércia, a procrastinação ou a omissão diante de confrontos necessários e sadios. Não confunda paz com mera facilidade estática. Ore por coragem santa ativa e tome decisões com ousadia, pois o Senhor conta com seu servir operoso!`
      },
      en: {
        sanguine: `Hello, ${profile.name}! What a joy to witness how God has endowed you with relational enthusiasm. As a Sanguine profile (Air Element), your presence acts as a fresh breeze raising joy and gathering communities inside ${profile.church}. Your gift to connect and communicate easily is key for cell groups and hospitality ministries.

However, remember that Air needs stability so it doesn't scatter. Watch out for impulsiveness. Seek silent disciplines and continuous service. God will finish what He began in your life!`,
        choleric: `Hello, ${profile.name}! The unshakeable resolve God has placed in your heart is outstanding. Driven by a Choleric profile (Fire Element), you are a motor of vision and speed, carrying boards forward to break complacency inside ${profile.church}. Your drive to execute goals brings massive impact.

But like Fire, your passion needs temperance so you don't burn bridges with impatient demands. Practice the fruits of love and long-suffering. Lead by washing feet in soft humility!`,
        melancholic: `Hello, ${profile.name}! I recognize in your profile a unique appreciation for intellectual depth, doctrinal integrity, and beauty. Guided by a Melancholic profile (Earth Element), God has anchored you with strong spiritual roots to guard truths and liturgy inside ${profile.church}.

The challenge of deep Earth is to avoid dark shadows or paralyzing perfectionism. Understand kindly that God loves using incomplete vessels. Rest your analytical worries in Christ's free grace and let your service bring forth rich flowers!`,
        phlegmatic: `Hello, ${profile.name}! The serenity and diplomatic warmth of your character are priceless assets in a noisy world. Under Phlegmatic guidelines (Water Element), you serve as a safe haven of active listening, patching up relational rifts in ${profile.church}.

Yet quiet Water must guard against the temptation of passivity or avoidance of healthy, necessary conflicts. Seek active boldness. Step forward to take up duties actively, knowing that the Lord guides your way!`
      },
      fr: {
        sanguine: `Bonjour, ${profile.name}! C'est une grande joie d'observer l'enthousiasme spirituel dont Dieu vous a pourvu. Sous l'égide du profil Sanguin (Élément Air), votre présence joyeuse agit comme un vent vivifiant unissant les cœurs au sein de ${profile.church}. Votre facilité de contact est précieuse pour l'évangélisation.

N'oubliez pas que l'Air doit cultiver la régularité pour ne pas s'évaporer. Veillez à terminer vos chantiers engagés avant d'innover à tout va. Que le Seigneur fortifie votre persévérance!`,
        choleric: `Bonjour, ${profile.name}! Votre audace et votre sens des responsabilités sont des cadeaux pour la congrégation. Dominé par les traits Colériques (Élément Feu), vous êtes un meneur-né, capable de mener à bien des projets avec intégrité pour l'avancement de ${profile.church}.

Toutefois, comme le Feu, prenez garde de ne pas blesser par impatience. Intégrez la douceur et la bienveillance pastorale à votre leadership directif. Guidez par l'exemple de l'amour universel!`,
        melancholic: `Bonjour, ${profile.name}! Votre soif d'absolu, de rigueur d'étude et de beauté liturgique est une bénédiction. Comme un tempérament Mélancolique (Élément Terre), Dieu vous a enraciné profondément pour préserver l'authenticité biblique dans les coulisses de ${profile.church}.

Le risque de la Terre est le repli ou le perfectionnisme qui décourage. Acceptez que Dieu accomplisse sa force à travers nos fragilités. Confiez vos fardeaux au Christ et servez dans la concorde fraternelle!`,
        phlegmatic: `Bonjour, ${profile.name}! La paix universelle et la diplomatie douce qui vous définissent sont salutaires. Sous les traits Phlégmatiques (Élément Eau), vous apportez une ancre de sérénité, soignant les âmes par votre écoute thérapeutique à ${profile.church}.

Cependant, l'Eau tranquille doit éviter de se figer dans la passivité ou de fuir les discussions franches. Demandez de l’audace chrétienne au Saint-Esprit et agissez avec autorité constructive!`
      }
    };

    const fallbackResponse = fallbacks[language][primary] || fallbacks.pt.sanguine;
    return res.json({ result: fallbackResponse });
  });

  // API Route: Register a completed evaluation profile to the Pastoral Board database
  app.post('/api/members', (req, res) => {
    const { name, email, phone, church, age, gender, scoreBreakdown, primary, secondary } = req.body;

    if (!name || !email || !church || !primary) {
      return res.status(400).json({ error: 'Missing required fields for registered member.' });
    }

    const newMember = {
      id: 'usr_' + Date.now(),
      name,
      email,
      phone: phone || '',
      church,
      age: Number(age) || 25,
      gender: gender || 'other',
      primary: primary as TemperamentType,
      secondary: secondary as TemperamentType,
      scores: scoreBreakdown || { sanguine: 25, choleric: 25, melancholic: 25, phlegmatic: 25 },
      empathy: primary === 'phlegmatic' || primary === 'melancholic' ? 9 : 6,
      leadership: primary === 'choleric' || secondary === 'choleric' ? 9 : 5,
      recommendedMinistries: primary === 'sanguine' ? ['acolhimento', 'evangelismo'] :
                             primary === 'choleric' ? ['lideranca', 'evangelismo'] :
                             primary === 'melancholic' ? ['ensino', 'intercessao'] : ['intercessao', 'acolhimento']
    };

    MEMBERS_DB.push(newMember);
    return res.json({ success: true, member: newMember });
  });

  // API Route: Get all registered church members
  app.get('/api/members', (req, res) => {
    res.json(MEMBERS_DB);
  });

  // Vite development middleware or production compiled asset deployment configurations
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DNA Ministerial Server running on port ${PORT}`);
  });
}

startServer();
