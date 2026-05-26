import { Question } from './types';

export const QUESTIONS: Question[] = [
  // SECTION 1: DAILY SITUATIONS & SOCIAL PREFERENCES (10 questions)
  {
    id: 1,
    category: 'daily',
    categoryTitle: {
      pt: 'Cotidiano e Relações Sociais',
      en: 'Daily Situations & Social Life',
      fr: 'Vie Quotidienne & Relations Sociales'
    },
    text: {
      pt: 'Em uma reunião social ou celebração na igreja, você costuma:',
      en: 'In a social gathering or church celebration, you usually:',
      fr: 'Lors d’un rassemblement social ou d’une fête à l’église, vous avez tendance à :'
    },
    options: [
      {
        text: {
          pt: 'Circular por todo o salão, conversando alegremente com o maior número de pessoas possível.',
          en: 'Move around the room, joyfully conversing with as many people as possible.',
          fr: 'Circuler dans toute la salle, discutant joyeusement avec le plus de monde possible.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Procurar os líderes ou organizar o andamento do evento, focando em objetivos práticos.',
          en: 'Look for leaders or organize the event flow, focusing on practical objectives.',
          fr: 'Chercher les responsables ou organiser l’événement, en vous concentrant sur des buts pratiques.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Sentar-se em um canto tranquilo com um ou dois amigos próximos para uma conversa profunda.',
          en: 'Sit in a quiet spot with one or two close friends for a deep conversation.',
          fr: 'Vous installer dans un coin tranquille avec un ou deux amis proches pour une conversation profonde.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Observar calmamente, acompanhando o ritmo do ambiente sem necessidade de destaque.',
          en: 'Observe calmly, keeping up with the ambient flow without needing to stand out.',
          fr: 'Observer calmement, en suivant le rythme ambiant sans ressentir le besoin de vous faire remarquer.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 2,
    category: 'daily',
    categoryTitle: {
      pt: 'Cotidiano e Relações Sociais',
      en: 'Daily Situations & Social Life',
      fr: 'Vie Quotidienne & Relations Sociales'
    },
    text: {
      pt: 'Quando você começa uma nova semana, qual sentimento predomina?',
      en: 'When you start a new week, which feeling predominates?',
      fr: 'Lorsque vous commencez une nouvelle semaine, quel sentiment prédomine ?'
    },
    options: [
      {
        text: {
          pt: 'Entusiasmo com novas ideias e projetos que posso criar e apresentar aos outros.',
          en: 'Enthusiasm about new ideas and projects I can create and present to others.',
          fr: 'Enthousiasme pour les nouvelles idées et projets que je peux créer et présenter.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Determinação para bater metas, vencer desafios e colocar as pendências em ordem.',
          en: 'Determination to hit targets, overcome challenges, and get things in order.',
          fr: 'Détermination à atteindre mes objectifs, relever les défis et régler les tâches en attente.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Desejo de planejar tudo minuciosamente para evitar qualquer falha ou imprevisto.',
          en: 'Desire to plan everything meticulously to avoid any mistakes or setbacks.',
          fr: 'Désir de tout planifier minutieusement afin d’éviter toute erreur ou imprévu.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Tranquilidade e esperança de que os dias transcorram em paz e sem sobressaltos.',
          en: 'Tranquility and hope that the days go by peacefully and smoothly.',
          fr: 'Tranquillité et espoir d’avoir des journées paisibles et sans heurts.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 3,
    category: 'daily',
    categoryTitle: {
      pt: 'Cotidiano e Relações Sociais',
      en: 'Daily Situations & Social Life',
      fr: 'Vie Quotidienne & Relations Sociales'
    },
    text: {
      pt: 'Como você prefere decorar o seu ambiente de trabalho ou estudo?',
      en: 'How do you prefer to decorate your work or study environment?',
      fr: 'Comment préférez-vous décorer votre espace de travail ou d’étude ?'
    },
    options: [
      {
        text: {
          pt: 'Com fotos coloridas de amigos, lembranças de viagens e itens alegres que chamam atenção.',
          en: 'With colorful photos of friends, travel souvenirs, and bright attention-grabbing items.',
          fr: 'Avec des photos colorées d’amis, des souvenirs de voyage et des objets gais qui attirent l’œil.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Funcional e minimalista, com quadros de metas, calendários visíveis e prêmios conquistados.',
          en: 'Functional and minimalist, with target boards, visible calendars, and won awards.',
          fr: 'Fonctionnel et minimaliste, avec des tableaux d’objectifs, des calendriers visibles et des trophées.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Altamente organizado, com livros bem ordenados, tons sóbrios e detalhes artísticos de valor pessoal.',
          en: 'Highly organized, with well-ordered books, quiet tones, and artistic details of personal value.',
          fr: 'Très ordonné, avec des livres bien rangés, des tons sobres et des détails artistiques de valeur personnelle.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Confortável, simples e relaxante, priorizando o aconchego físico e a paz visual.',
          en: 'Comfortable, simple, and relaxing, prioritizing physical coziness and visual peace.',
          fr: 'Confortable, simple et relaxant, privilégiant le confort physique et la paix visuelle.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 4,
    category: 'daily',
    categoryTitle: {
      pt: 'Cotidiano e Relações Sociais',
      en: 'Daily Situations & Social Life',
      fr: 'Vie Quotidienne & Relations Sociales'
    },
    text: {
      pt: 'O que mais lhe cansa ou desmotiva em um grupo de voluntariado?',
      en: 'What tires or demotivates you most in a volunteering group?',
      fr: 'Qu’est-ce qui vous fatigue ou vous démotive le plus dans un groupe de bénévolat ?'
    },
    options: [
      {
        text: {
          pt: 'Excesso de regras formais e a falta de espaço para rir, celebrar e criar novidades.',
          en: 'Excess of formal rules and the lack of space to laugh, celebrate, and create new things.',
          fr: 'L’excès de règles formelles et le manque d’espace pour rire, célébrer et innover.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Lentidão nas tomadas de decisões e discussões sem fim que não levam a uma ação direta.',
          en: 'Slowness in decision-making and endless discussions that do not lead to direct action.',
          fr: 'La lenteur dans la prise de décision et les discussions interminables sans action concrète.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Falta de profundidade, desorganização metodológica e superficialidade na execução das tarefas.',
          en: 'Lack of depth, methodological disorganization, and superficiality in task execution.',
          fr: 'Le manque de profondeur, la désorganisation méthodologique et la superficialité d’exécution.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Ambiente com clima de tensão constante, conflitos verbais e urgências estressantes.',
          en: 'An environment with constant tension, verbal conflicts, and stressful urgent demands.',
          fr: 'Un environnement caractérisé par une tension constante, des conflits verbaux et des urgences stressantes.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 5,
    category: 'daily',
    categoryTitle: {
      pt: 'Cotidiano e Relações Sociais',
      en: 'Daily Situations & Social Life',
      fr: 'Vie Quotidienne & Relations Sociales'
    },
    text: {
      pt: 'No seu tempo livre, a atividade ideal para você é:',
      en: 'In your free time, the ideal activity for you is:',
      fr: 'Pendant votre temps libre, l’activité idéale pour vous est de :'
    },
    options: [
      {
        text: {
          pt: 'Reunir amigos para comer, bater papo, rir e inventar um programa de última hora.',
          en: 'Gather friends to eat, chat, laugh, and make up a last-minute plan.',
          fr: 'Réunir des amis pour manger, bavarder, rire et improviser une sortie de dernière minute.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Praticar esportes competitivos, ler livros de liderança acadêmica ou planejar novos negócios.',
          en: 'Play competitive sports, read academic leadership books, or plan new ventures.',
          fr: 'Faire du sport de compétition, lire des livres de leadership ou planifier de nouvelles affaires.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Apreciar arte/música, escrever em silêncio ou fazer passeios contemplativos na natureza.',
          en: 'Appreciate art/music, write in silence, or take contemplative walks in nature.',
          fr: 'Apprécier l’art/la musique, écrire en silence ou faire des promenades contemplatives dans la nature.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Descansar em casa assistindo a um bom documentário ou desfrutar de rotinas calmas sem pressa.',
          en: 'Rest at home watching a nice documentary or enjoy slow, unhurried routines.',
          fr: 'Se reposer chez soi devant un bon documentaire ou profiter de routines calmes sans hâte.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 6,
    category: 'daily',
    categoryTitle: {
      pt: 'Cotidiano e Relações Sociais',
      en: 'Daily Situations & Social Life',
      fr: 'Vie Quotidienne & Relations Sociales'
    },
    text: {
      pt: 'Como costuma ser a sua presença digital nas redes sociais ou grupos de WhatsApp?',
      en: 'What is your digital presence usually like on social media or WhatsApp groups?',
      fr: 'À quoi ressemble généralement votre présence numérique sur les réseaux sociaux ou les groupes WhatsApp ?'
    },
    options: [
      {
        text: {
          pt: 'Muito ativo, publicando fotos descontraídas e respondendo a todos com figurinhas e áudios engraçados.',
          en: 'Very active, posting casual photos and replying with funny stickers and audios.',
          fr: 'Très actif, publiant des photos détendues et répondant avec des stickers et des audios amusants.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Direto e conciso, postando realizações, opiniões fortes ou mobilizando pessoas para causas sérias.',
          en: 'Direct and concise, posting achievements, strong opinions, or mobilizing people for serious causes.',
          fr: 'Direct et concis, publiant vos réussites, des avis tranchés ou mobilisant pour des causes sérieuses.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Discreto, escrevendo reflexões inteligentes, editando posts com cuidado gramatical ou apenas observando.',
          en: 'Discreet, writing thoughtful reflections, editing posts with grammatical care, or just observing.',
          fr: 'Discret, écrivant des réflexions intelligentes, soignant le style ou observant simplement.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Neutro, raramente iniciando debates, mas curtindo mensagens com empatia e respondendo se for acionado.',
          en: 'Neutral, rarely starting debates, but reacting with empathy and responding if specifically asked.',
          fr: 'Neutre, lançant rarement des débats, mais aimant les messages avec empathie et répondant si sollicité.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 7,
    category: 'daily',
    categoryTitle: {
      pt: 'Cotidiano e Relações Sociais',
      en: 'Daily Situations & Social Life',
      fr: 'Vie Quotidienne & Relations Sociales'
    },
    text: {
      pt: 'Em reuniões de planejamento ministerial na igreja, você se destaca por:',
      en: 'In ministry planning meetings at church, you stand out for:',
      fr: 'Lors des réunions de planification ministérielle à l’église, vous vous démarquez par :'
    },
    options: [
      {
        text: {
          pt: 'Trazer energia festiva, ideias criativas, conexões externas e inspirar fé contagiante.',
          en: 'Bringing festive energy, creative ideas, external connections, and inspiring contagious faith.',
          fr: 'Apporter une énergie festive, des idées créatrices, des contacts externes et inspirer une foi contagieuse.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Definir prazos rápidos, cobrar eficácia de cada um e assumir a frente para que ocorra.',
          en: 'Defining quick deadlines, demanding efficiency from everyone, and taking the lead to make it happen.',
          fr: 'Définir des délais rapides, exiger l’efficacité de chacun et prendre les devants pour que cela aboutisse.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Preparar planilhas, identificar riscos estruturais, zelar pelos detalhes estéticos e litúrgicos.',
          en: 'Preparing spreadsheets, identifying structural risks, guarding sensory and liturgical details.',
          fr: 'Préparer des feuilles de calcul, identifier les risques structurels, veiller aux détails esthétiques et liturgiques.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Mediar disputas internas, buscar consenso, pacificar o clima e aceitar tarefas de suporte.',
          en: 'Mediating internal disputes, seeking consensus, pacifying the atmosphere, and accepting support roles.',
          fr: 'Médiatiser les différends internes, chercher le consensus, apaiser le climat et accepter des tâches de soutien.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 8,
    category: 'daily',
    categoryTitle: {
      pt: 'Cotidiano e Relações Sociais',
      en: 'Daily Situations & Social Life',
      fr: 'Vie Quotidienne & Relations Sociales'
    },
    text: {
      pt: 'Quando você conhece alguém pela primeira vez na igreja, você geralmente:',
      en: 'When you meet someone for the first time at church, you usually:',
      fr: 'Lorsque vous rencontrez quelqu’un pour la première fois à l’église, vous avez tendance à :'
    },
    options: [
      {
        text: {
          pt: 'Sorri abertamente, inicia a conversa na hora falando sobre vários assuntos e já o apresenta a outros.',
          en: 'Smile openly, start chatting right away about multiple topics, and introduce them to others.',
          fr: 'Sourire ouvertement, engager immédiatement la conversation sur divers sujets et le présenter à autrui.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Analisa o perfil e potencial da pessoa, perguntando o que ela faz e como pode somar ao grupo.',
          en: 'Analyze their profile and potential, asking what they do and how they can contribute to the group.',
          fr: 'Analyser le profil et le potentiel de la personne, lui demander ce qu’elle fait et comment elle peut contribuer.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Observa os gestos, fala em tom amigável, mas mantém certa reserva para analisar a sinceridade.',
          en: 'Observe their gestures, speak in a friendly tone, but keep some distance to assess sincerity.',
          fr: 'Observer ses gestes, parler d’un ton aimable, mais garder une certaine réserve pour évaluer sa sincérité.'
        },
        scores: { phlegmatic: 1, melancholic: 2 }
      },
      {
        text: {
          pt: 'Dá as boas-vindas com suavidade calada, demonstra atenção empática e deixa a pessoa ditar o ritmo.',
          en: 'Welcome them with quiet gentleness, show empathetic attention, and let them set the pace.',
          fr: 'Accueillir avec une douceur discrète, faire preuve d’attention empathique et la laisser dicter le rythme.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 9,
    category: 'daily',
    categoryTitle: {
      pt: 'Cotidiano e Relações Sociais',
      en: 'Daily Situations & Social Life',
      fr: 'Vie Quotidienne & Relations Sociales'
    },
    text: {
      pt: 'Qual destas frases mais se assemelha à sua filosofia de vida relacional?',
      en: 'Which of these statements best matches your relational philosophy of life?',
      fr: 'Laquelle de ces phrases correspond le mieux à votre philosophie de vie relationnelle ?'
    },
    options: [
      {
        text: {
          pt: 'A vida é mais alegre quando compartilhada em festa com muitas conexões humanas!',
          en: 'Life is more joyful when shared in celebration with many human connections!',
          fr: 'La vie est plus joyeuse lorsqu’elle est partagée en fête avec de nombreuses connexions humaines !'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Falar sem agir é pura perda de tempo; resultados reais mudam a realidade da nossa sociedade.',
          en: 'Talking without acting is a pure waste of time; real results are what change our societal reality.',
          fr: 'Parler sans agir est une perte de temps ; les résultats réels changent la réalité de notre société.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Poucas amizades com profunda intimidade e verdade valem mais do que centenas de conhecidos rasos.',
          en: 'A few deeply intimate and true friendships are worth more than hundreds of shallow acquaintances.',
          fr: 'Quelques amitiés profondes et sincères valent mieux que des centaines de connaissances superficielles.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Viver em paz com todos, cultivando serenidade constante e evitando dramas emocionais fatigantes.',
          en: 'Live in peace with all, cultivating constant serenity and avoiding draining emotional drama.',
          fr: 'Vivre en paix avec tous, cultiver une sérénité constante et éviter les drames émotionnels fatigants.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 10,
    category: 'daily',
    categoryTitle: {
      pt: 'Cotidiano e Relações Sociais',
      en: 'Daily Situations & Social Life',
      fr: 'Vie Quotidienne & Relations Sociales'
    },
    text: {
      pt: 'Sua atitude frente a compromissos de agenda diários costuma ser:',
      en: 'Your attitude towards daily scheduled appointments is usually:',
      fr: 'Votre attitude vis-à-vis des rendez-vous quotidiens planifiés est d’ordinaire :'
    },
    options: [
      {
        text: {
          pt: 'Um pouco flexível demais; às vezes me atraso porque parei para conversar com alguém no caminho.',
          en: 'A bit too flexible; sometimes I arrive late because I stopped to talk to someone on the way.',
          fr: 'Un peu trop flexible ; je suis parfois en retard car je me suis arrêté pour discuter en chemin.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Muito impaciente com atrasos alheios. Gosto de otimizar o tempo ao máximo.',
          en: 'Very impatient with others’ delays. I like to optimize time to the maximum limit.',
          fr: 'Très impatient face aux retards d’autrui. J’aime optimiser le temps au maximum.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Meticuloso. Chego cedo, preparo notas escritas estruturadas e fico frustrado com imprevistos.',
          en: 'Meticulous. I arrive early, prepare structured written notes, and get frustrated with setbacks.',
          fr: 'Méticuleux. J’arrive en avance, prépare des notes structuradas et suis frustré par les imprévus.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Constante e calmo. Gosto de manter uma agenda que não me tire da minha zona de tranquilidade.',
          en: 'Steady and calm. I like keeping a schedule that does not push me out of my zone of tranquility.',
          fr: 'Constant et calme. J’aime avoir un agenda qui ne bouscule pas ma zone de confort.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },

  // SECTION 2: DECISIONS & PRESSURE (10 questions)
  {
    id: 11,
    category: 'pressure',
    categoryTitle: {
      pt: 'Decisões sob Pressão',
      en: 'Decisions and Pressure',
      fr: 'Prise de Décision sous Pression'
    },
    text: {
      pt: 'Se ocorre uma crise séria de última hora antes de uma atividade ministerial na igreja, você:',
      en: 'If a major last-minute crisis occurs before a ministry activity at church, you:',
      fr: 'Si une crise grave survient à la dernière minute avant une activité à l’église, vous :'
    },
    options: [
      {
        text: {
          pt: 'Improvisa com bom humor e carisma, acalmando o grupo e fazendo todos rirem e participarem.',
          en: 'Improvise with good humor and charisma, calming the group and making everyone laugh and participate.',
          fr: 'Improvisez avec humour et charisme, rassurez le groupe et faites participer tout le monde en souriant.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Assume o comando imediatamente com autoridade clara, distribui papéis focada em resolver o problema técnico.',
          en: 'Take control immediately with clear authority, distribute roles focused on solving the technical issue.',
          fr: 'Prenez immédiatement les commandes avec autorité, distribuez les rôles pour résoudre le problème technique.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Fica bastante angustiado internamente, analisa qual planejamento falhou e tenta consertar com precisão.',
          en: 'Get deeply anxious internally, analyze which planning phase failed, and try to fix it with precision.',
          fr: 'Ressentez une forte angoisse interne, analysez où la planification a échoué et tentez de réparer précisément.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Mantém a respiração compassada, não se apressa e busca pacificar o ambiente com ações práticas lentas.',
          en: 'Keep your breathing steady, do not rush, and seek to pacify the environment with slow, practical steps.',
          fr: 'Gardez votre calme en respirant bien, ne vous pressez pas et cherchez à apaiser le climat par des actions lentes.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 12,
    category: 'pressure',
    categoryTitle: {
      pt: 'Decisões sob Pressão',
      en: 'Decisions and Pressure',
      fr: 'Prise de Décision sous Pression'
    },
    text: {
      pt: 'Diante de uma tomada de decisão importante e de alto risco para o seu ministério, você decide baseado em:',
      en: 'When facing an important, high-risk decision for your ministry, what do you decide based on?',
      fr: 'Devant une décision importante et risquée pour votre ministère, vous décidez en vous basant sur :'
    },
    options: [
      {
        text: {
          pt: 'Intuição espiritual instantânea e o entusiasmo do grupo que está servindo comigo.',
          en: 'Instant spiritual intuition and the enthusiasm of the group serving with me.',
          fr: 'Une intuition spirituelle instantanée et l’enthousiasme du groupe qui s’engage avec moi.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Minha visão estratégica, coragem pessoal e o impacto de crescimento que aquilo vai gerar.',
          en: 'My strategic vision, personal courage, and the growth impact it will generate.',
          fr: 'Votre vision stratégique, votre courage et l’impact de croissance que cela va générer.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Estudos detalhados de dados bíblicos, consulta de históricos anteriores e reflexão silenciosa prolongada.',
          en: 'Detailed studies of biblical data, consulting previous historical records, and prolonged silent reflection.',
          fr: 'Des études détaillées de données bibliques, l’examen des précédents et une longue réflexion silencieuse.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Consenso geral da liderança pastoral, aprovação pacífica da equipe e buscando menores riscos possíveis.',
          en: 'General consensus of pastoral leadership, peaceful approval of the team, seeking the lowest possible risks.',
          fr: 'Le consensus général de la direction pastorale, l’accord apaisé de l’équipe avec un minimum de risques.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 13,
    category: 'pressure',
    categoryTitle: {
      pt: 'Decisões sob Pressão',
      en: 'Decisions and Pressure',
      fr: 'Prise de Décision sous Pression'
    },
    text: {
      pt: 'Como você reage quando alguém contesta rudemente a sua autoridade ministerial em público?',
      en: 'How do you react when someone rudely challenges your ministerial authority in public?',
      fr: 'Comment réagissez-vous quand quelqu’un conteste rudement votre autorité ministérielle en public ?'
    },
    options: [
      {
        text: {
          pt: 'Fico magoado com facilidade, mas tento disfarçar fazendo uma piada para reverter o climão.',
          en: 'I get hurt easily, but try to mask it by making a joke to diffuse the awkwardness.',
          fr: 'Je suis vite blessé, mais j’essaie de le masquer par une plaisanterie pour désamorcer la gêne.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Reajo de pronto com pulso firme e voz assertiva, defendendo meus pontos e restaurando a liderança na hora.',
          en: 'I respond instantly with a firm hand and assertive voice, defending my points and restoring leadership on the spot.',
          fr: 'Je réagis immédiatement avec fermeté et assertivité, défendant mes positions et rétablissant l’ordre sur-le-champ.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Fico profundamente chocado internamente, mudo de feição e me calo, registrando a injustiça para analisar depois.',
          en: 'I feel deeply shocked internally, my facial expression changes and I go quiet, recording the injustice to analyze later.',
          fr: 'Je suis choqué intérieurement, mon visage se ferme et je me tais, enregistrant l’injustice pour l’analyser plus tard.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Mantenho as feições neutras e voz calma, escuto pacientemente sem revidar e proponho conversar em particular depois.',
          en: 'I keep neutral expressions and a calm voice, listen patiently without fighting back, and propose to speak privately later.',
          fr: 'Je reste de marbre et calme, j’écoute sans répliquer et propose de poursuivre l’entretien en privé.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 14,
    category: 'pressure',
    categoryTitle: {
      pt: 'Decisões sob Pressão',
      en: 'Decisions and Pressure',
      fr: 'Prise de Décision sous Pression'
    },
    text: {
      pt: 'Se um plano de grande relevância fracassa completamente na hora da execução, você:',
      en: 'If a highly relevant plan fails completely at execution time, you:',
      fr: 'Si un projet d’envergure échoue complètement lors de sa réalisation, vous :'
    },
    options: [
      {
        text: {
          pt: 'Digo que Deus sabe de todas as coisas, oriento a equipe de forma entusiasmada a seguir em frente e mudo logo de foco.',
          en: 'Say God knows all things, enthusiastically guide the team to move forward, and quickly change focus.',
          fr: 'Dites que Dieu sait tout, encouragez l’équipe avec enthousiasme à aller de l’avant et changez vite d’idée.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Fico extremamente bravo com a incompetência e já começo a liderar um plano B com agressividade.',
          en: 'Get extremely angry with incompetence and immediately start leading a Plan B aggressively.',
          fr: 'Devenez très en colère pour l’incompétence et lancez un plan B avec vigueur.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Sofro bastante com a frustração, sinto-me responsável pelo erro e reviso detalhadamente cada ponto onde as coisas deram errado.',
          en: 'Suffer deeply with frustration, feel responsible for the error, and review in detail where things failed.',
          fr: 'Souffrez de la frustration, vous sentez responsable et étudiez en détail chaque point de défaillance.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Aceito o fracasso sem demonstrar desespero, mantenho o fluxo das obrigações normais e ajudo as pessoas a acalmarem suas mentes.',
          en: 'Accept the failure without showing panic, keep up with normal duties, and help people soothe their minds.',
          fr: 'Acceptez l’échec sans paniquer, poursuivez vos tâches habituelles et aidez les autres à se calmer.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 15,
    category: 'pressure',
    categoryTitle: {
      pt: 'Decisões sob Pressão',
      en: 'Decisions and Pressure',
      fr: 'Prise de Décision sous Pression'
    },
    text: {
      pt: 'Sob pressão de prazos curtíssimos para entregar um relatório ministerial importante, você costuma:',
      en: 'Under pressure of very tight deadlines to deliver an important ministry report, you usually:',
      fr: 'Sous la pression de délais très courts pour remettre un rapport de ministère, vous :'
    },
    options: [
      {
        text: {
          pt: 'Deixar tudo para a última hora porque me distraí no convívio, mas consigo entregar usando criatividade rápida.',
          en: 'Leave everything to the last minute because I got distracted in socializing, but deliver using quick creativity.',
          fr: 'Laissez tout au dernier moment par distraction relationnelle, mais y parvenez grâce à de l’improvisation.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Focar obsessivamente no trabalho, delegando tarefas aos outros com cobrança firme de cooperação rápida.',
          en: 'Focus obsessively on work, delegating tasks to others while demandingly checking quick cooperation.',
          fr: 'Vous concentrez de manière obsessionnelle sur le travail, déléguant avec exigence pour aller vite.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Trabalhar até de madrugada para garantir que cada detalhe, fonte bibliográfica e estética estejam impecáveis.',
          en: 'Work late into the night to ensure that every analytical detail, source citation, and aesthetic formatting looks perfect.',
          fr: 'Travailler tard dans la nuit pour vous assurer que chaque détail, source et mise en page soient impeccables.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Manter meu ritmo de trabalho equilibrado normal, sem perder noites de sono e ignorando excessos dramáticos.',
          en: 'Maintain my normal balanced work pace, without losing sleep and ignoring dramatic panics.',
          fr: 'Maintenir votre rythme de travail régulier sans perdre de sommeil et en ignorant la panique ambiante.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },

  // SECTION 3: COMMUNICATION & CONFLICT RESOLUTION (10 questions)
  {
    id: 16,
    category: 'conflict',
    categoryTitle: {
      pt: 'Comunicação e Conflitos',
      en: 'Communication & Conflicts',
      fr: 'Communication et Conflits'
    },
    text: {
      pt: 'Quando há opiniões divergentes em sua equipe ministerial sobre um projeto espiritual, o que você procura fazer?',
      en: 'When there are diverging opinions in your ministry team regarding a spiritual project, what do you try to do?',
      fr: 'Quand il y a des divergences d’opinions au sein de l’équipe paroissiale, que cherchez-vous à faire ?'
    },
    options: [
      {
        text: {
          pt: 'Tento animar a todos, mudar o foco para o que nos une emocionalmente e resolver o climão com leveza verbal.',
          en: 'Try to cheer everyone up, shift focus to what unites us emotionally, and solve tension with verbal lightness.',
          fr: 'Tenter de remonter le moral, recentrer sur ce qui unit émotionnellement et lever les doutes avec légèreté.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Defendo firmemente a ideia que me parece mais eficaz do ponto de vista estratégico de resultados e impacto prático.',
          en: 'Firmly defend the idea that seems most effective from a strategic standpoint of results and practical impact.',
          fr: 'Défendre fermement l’idée qui paraît la plus efficace d’un point de vue stratégique et pour l’impact concret.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Apresento argumentos teóricos estruturados, pondero os prós e contras éticos detalhados de cada posicionamento.',
          en: 'Present structured theoretical arguments and ponder the detailed ethical pros and cons of each position.',
          fr: 'Présenter des arguments théoriques structurés, peser les pour et les contre éthiques de chaque position.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Ouço pacientemente todas as partes, facilito a conciliação diplomática para manter a harmonia interna.',
          en: 'Listen patiently to all parties and facilitate diplomatic conciliation to preserve internal harmony.',
          fr: 'Écouter patiemment toutes les parties et faciliter la conciliation diplomatique pour préserver l’harmonie.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 17,
    category: 'conflict',
    categoryTitle: {
      pt: 'Comunicação e Conflitos',
      en: 'Communication & Conflicts',
      fr: 'Communication et Conflits'
    },
    text: {
      pt: 'Diante de uma discussão acalorada onde as pessoas perdem a paciência na igreja, sua postura imediata é:',
      en: 'Faced with a heated argument where people lose their temper at church, your immediate posture is:',
      fr: 'Face à une dispute animée où les gens perdent patience à l’église, votre attitude immédiate est de :'
    },
    options: [
      {
        text: {
          pt: 'Sentir cansaço rápido com a energia ruim do momento e tentar descontrair com gracejos acalorados.',
          en: 'Feel quick exhaustion from the negative energy and try to break the ice with warm banter.',
          fr: 'Ressentir une grande lassitude face à l’ambiance négative et essayer de détendre l’atmosphère par l’humour.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Intervir com voz forte, ditar uma direção lógica para acabar com a bagunça verbal desagradável.',
          en: 'Intervene with a strong voice and dictate a logical direction to end the unpleasant verbal mess.',
          fr: 'Intervenir d’une voix forte et imposer une direction logique pour faire cesser ce désordre stérile.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Retirar-me interiormente com sofrimento moral severo e ficar repensando as causas tristes desse evento por dias.',
          en: 'Retreat internally with severe moral distress and spend days rethinking the sad causes of this event.',
          fr: 'Vous replier sur vous-même avec déception et repenser tristement aux causes de cet incident pendant des jours.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Pedir calma em tom de voz sereno e agir como bombeiro moderador calmo de forma imparcial entre os lados.',
          en: 'Ask for calm in a serene tone of voice and act as a calm, impartial moderator between both sides.',
          fr: 'Demander le calme d’un ton serein et agir en médiateur neutre et apaisant entre les deux camps.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },

  // SECTION 4: ORGANIZATION & INITIATIVE (10 questions)
  {
    id: 18,
    category: 'organization',
    categoryTitle: {
      pt: 'Organização e Iniciativa',
      en: 'Organization & Initiative',
      fr: 'Organisation et Initiative'
    },
    text: {
      pt: 'Como você costuma lidar com o planejamento de tarefas complexas?',
      en: 'How do you usually deal with planning complex tasks?',
      fr: 'Comment gérez-vous d’ordinaire la planification de tâches complexes ?'
    },
    options: [
      {
        text: {
          pt: 'Tenho ótimas ideias de início, mas perco o foco na execução se ela for rotineira e exijo apoio administrativo.',
          en: 'I have great ideas initially, but lose focus on execution if it gets routine and requires administrative backup.',
          fr: 'J’ai d’excellentes idées au départ, mais je me lasse si l’exécution est trop routinière.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Vou direto para a ação prática com determinação inflexível, delegando tarefas aos outros sem hesitar.',
          en: 'I head straight into practical action with unyielding resolve, delegating tasks to others without hesitation.',
          fr: 'Je passe directement à l’action avec détermination, en déléguant les tâches sans hésiter.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Crio um cronograma altamente detalhado com checklists, contemplando possíveis riscos metodológicos com antecedência.',
          en: 'I build a highly detailed planning structure with checklists, addressing methodological risks well in advance.',
          fr: 'Je crée un calendrier très détaillé avec des listes, en anticipant les risques méthodologiques bien à l’avance.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Prefiro seguir um cronograma estável já desenhado por outros voluntários, operando com paciência e constância calada.',
          en: 'I prefer following a stable timeline already laid out by other volunteers, working with patience and quiet constancy.',
          fr: 'Je préfère suivre un planning stable établi par d’autres, en travaillant avec patience et constance.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },

  // SECTION 5: SPIRITUAL LIFE & LEADERSHIP STYLE (10 questions)
  {
    id: 19,
    category: 'spiritual',
    categoryTitle: {
      pt: 'Vida Espiritual e Liderança',
      en: 'Spiritual Life & Leadership',
      fr: 'Vie Spirituelle et Leadership'
    },
    text: {
      pt: 'Seu estilo natural de exercer liderança espiritual baseia-se em:',
      en: 'Your natural style of exercising spiritual leadership is based on:',
      fr: 'Votre style naturel d’exercice du leadership spirituel repose sur :'
    },
    options: [
      {
        text: {
          pt: 'Inspirar entusiasmo contagiante com visões de fé alegres que aproximam pessoas rapidamente.',
          en: 'Inspiring contagious enthusiasm with joyful visions of faith that draw people in quickly.',
          fr: 'Inspirer un enthousiasme communicatif par des visions de foi joyeuses qui rassemblent vite.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Definir metas de expansão para a igreja, conduzir de forma assertiva e mover o grupo para conquistas concretas.',
          en: 'Setting expansion goals for the church, leading assertively, and moving the group towards concrete victories.',
          fr: 'Fixer des objectifs d’expansion pour l’église, diriger avec assurance et guider vers des victoires concrètes.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Zelar com rigor pela sã doutrina teológica bíblica cristã, ensinar com profundidade analítica exemplar.',
          en: 'Rigorous preservation of sound biblical theology, teaching with exemplary analytical depth.',
          fr: 'Veiller rigoureusement à la saine doctrine biblique, enseigner avec une rigueur analytique exemplaire.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Servir com humildade humilde de bastidores, escutar as necessidades do grupo e promover pacificação harmoniosa.',
          en: 'Serving with humble support in the background, listening to team needs, and fostering harmonious pacification.',
          fr: 'Servir humblement dans les coulisses, écouter les besoins du groupe et encourager l’accord.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },

  // SECTION 6: EMPATHY & EMOTIONAL INTEL (12 questions scaled)
  {
    id: 20,
    category: 'emotional',
    categoryTitle: {
      pt: 'Empatia e Inteligência Emocional',
      en: 'Empathy & Emotional Intel',
      fr: 'Empathie & Intelligence Émotionnelle'
    },
    text: {
      pt: 'Como você reage emocionalmente quando vê um irmão na igreja chorando solitário na última fileira?',
      en: 'How do you react emotionally when you see a brother at church crying alone in the back row?',
      fr: 'Comment réagissez-vous quand vous voyez un frère à l’église pleurer seul sur le dernier banc ?'
    },
    options: [
      {
        text: {
          pt: 'Sinto um impulso comovido imediato de abraçar afetuosamente a pessoa na hora e dar palavras de esperança carismáticas.',
          en: 'Feel an immediate emotional urge to hug the person right away and offer charismatic words of hope.',
          fr: 'Ressentir un élan immédiat de l’enlacer chaleureusement sur l’instant et lui donner l’espoir.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Penso de imediato em qual problema prático ou de conselho lógico ele tem e como consertar a situação dele.',
          en: 'Immediately think of what practical trouble or logical advice is needed and how to fix their situation.',
          fr: 'Penser aussitôt à quel problème logique ou d’organisation il fait face et comment y remédier.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Sinto uma empatia profunda e dolorosa, ponderando sobre o sofrimento dele antes de me aproximar respeitosamente em silêncio.',
          en: 'Feel a deep, painful empathy, pondering their emotional sorrow before respectfully approaching in silence.',
          fr: 'Ressentir une empathie profonde et douloureuse, méditant sur sa peine avant de l’approcher respectueusement.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Permaneço em atitude de intercessão calma e suave, aproximando-me com discrição amável para escutar sem julgar.',
          en: 'Stay in a calm and soft intercessory attitude, approaching with friendly discretion to listen without judgment.',
          fr: 'Rester dans une attitude d’intercession paisible, s’approcher discrètement pour écouter sans juger.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 21,
    category: 'daily',
    categoryTitle: {
      pt: 'Cotidiano e Relações Sociais',
      en: 'Daily Situations & Social Life',
      fr: 'Vie Quotidienne & Relations Sociales'
    },
    text: {
      pt: 'Como você lida com rotinas repetitivas que exigem atenção continuada por longos períodos?',
      en: 'How do you deal with repetitive routines requiring continuous attention over long periods?',
      fr: 'Comment gérez-vous les tâches de routine nécessitant une attention continue sur de longues périodes ?'
    },
    options: [
      {
        text: {
          pt: 'Fico extremamente entediado rapidamente e tento arrumar um jeito de quebrar a rotina conversando ou criando novidades.',
          en: 'I get extremely bored quickly and find a way to break the routine by chatting or inventing novelties.',
          fr: 'Je m’ennuie très vite et je cherche un moyen de briser la routine en parlant ou en innovant.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Realizo de forma acelerada focando em despachar logo para focar em tarefas estrategicamente mais impactantes.',
          en: 'I do them at an accelerated speed, aiming to clear them off quickly to focus on more strategically impactful tasks.',
          fr: 'Je les effectue à toute vitesse pour m’en débarrasser et me concentrer sur des tâches de plus grande valeur.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Executo com extrema perícia estruturada de alta qualidade, mas sinto peso mental se as exigências não forem bem justificadas.',
          en: 'I execute them with high-quality structured expertise, but feel intellectual burden if demands are not fully justified.',
          fr: 'Je les exécute avec une grande maîtrise mais je ressens une fatigue mentale si les consignes manquent de sens.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Lido muito bem, executando as etapas com enorme constância calma, regularidade previsível e paciência inabalável.',
          en: 'I handle them exceptionally well, running the steps with high calm consistency, predictable regularity, and steady patience.',
          fr: 'Je m’en sors très bien, en exécutant les étapes avec beaucoup de calme, de régularidade et une patience infinie.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 22,
    category: 'pressure',
    categoryTitle: {
      pt: 'Decisões sob Pressão',
      en: 'Decisions and Pressure',
      fr: 'Prise de Décision sous Pression'
    },
    text: {
      pt: 'Em reuniões para definir metas anuais de contribuição ou expansão da comunidade cristã:',
      en: 'In meetings to define annual contribution or expansion goals for the Christian community:',
      fr: 'Lors de réunions pour définir les objectifs d’expansion de la congrégation :'
    },
    options: [
      {
        text: {
          pt: 'Proponho desafios arrojados e grandiosos com enorme entusiasmo contagiante de vitória.',
          en: 'I propose bold and grandiose milestones with massive contagious victorious enthusiasm.',
          fr: 'Je propose des projets audacieux inspirants avec un grand enthousiasme.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Exijo metas claras de produtividade pragmática, cobrando planejamento administrativo executável e agressivo.',
          en: 'I demand clear pragmatical productivity metrics, pushing for aggressive actionable roadmap plans.',
          fr: 'J’exige des indicateurs mesurables de réussite et un plan de route déterminé.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Expresso forte cautela profunda, cobrando análises financeiras históricas detalhadas e controle de riscos sérios.',
          en: 'I express deep caution, requesting detailed historical ledger reviews and serious risk management protocols.',
          fr: 'Je manifeste une grande réserve, exigeant des études de budget détaillées et un contrôle des risques.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Sugiro metas pacíficas e moderadas que garantam a união pacífica da igreja sem gerar estresse ou divisões.',
          en: 'I suggest peaceable and moderate targets that preserve church unity without causing anxiety or relational strain.',
          fr: 'Je suggère des objectifs réalistes et tempérés qui garantissent la paix sans fatigue inutile.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 23,
    category: 'conflict',
    categoryTitle: {
      pt: 'Comunicação e Conflitos',
      en: 'Communication & Conflicts',
      fr: 'Communication et Conflits'
    },
    text: {
      pt: 'Como você expõe as suas opiniões em discordância com os pastores ou coordenadores principais?',
      en: 'How do you express dissenting opinions to pastors or core coordinators?',
      fr: 'Comment exposez-vous vos avis contraires aux pasteurs ou coordinateurs principaux ?'
    },
    options: [
      {
        text: {
          pt: 'Falo de forma espontânea e calorosa, tentando descontrair para que aceitem minhas ideias sem atritos.',
          en: 'I speak in a spontaneous and warm manner, trying to keep it light so they buy my ideas without friction.',
          fr: 'Je parle de façon chaleureuse et spontanée, cherchant à séduire pour faire accepter mes idées.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Marco uma audiência formal direta para debater com firmeza lógica e provar a ineficácia do caminho atual.',
          en: 'I schedule a direct formal meeting to debate with logical firmness and highlight the inefficiencies of current plans.',
          fr: 'Je demande un entretien direct pour débattre avec rigueur et mettre en avant les failles de la stratégie.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Escrevo uma carta detalhada de ponderações teológicas e técnicas ricas em detalhes para que leiam com calma.',
          en: 'I write a detailed letter containing comprehensive theological and technical remarks to be read at their own convenience.',
          fr: 'J’écris une lettre détaillée de suggestions théologiques et méthodologiques bien référencées.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Raramente confronto diretamente; prefiro expressar minhas observações sutis com amabilidade e humildade pacífica.',
          en: 'I rarely make direct confrontations; I prefer to offer subtle points with gentle amiability and peaceful humility.',
          fr: 'Je confronte rarement de front ; je préfère soumettre mes suggestions avec discrétion et douceur.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 24,
    category: 'organization',
    categoryTitle: {
      pt: 'Organização e Iniciativa',
      en: 'Organization & Initiative',
      fr: 'Organisation et Initiative'
    },
    text: {
      pt: 'Em relação à limpeza física e ordem espacial do ambiente litúrgico coletivo na igreja:',
      en: 'Regarding the physical cleanliness and order of the church space:',
      fr: 'Concernant l’entretien physique et l’ordre des lieux de culte :'
    },
    options: [
      {
        text: {
          pt: 'Não reparo muito nos pequenos detalhes, a menos que alguém chame a atenção de forma divertida.',
          en: 'I do not pay close attention to small details unless someone brings it up in a playful manner.',
          fr: 'Je ne prête pas trop attention aux micro-détails matériels, sauf si on l’évoque avec humour.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Prefiro mandar limpar com extrema urgência se identificar caos visível, delegando ordens duras.',
          en: 'I demand urgent cleaning immediately if I spot visible mess, assigning direct duties firmly.',
          fr: 'J’ordonne un rangement immédiat si je constate un grand désordre, en distribuant fermement les corvées.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Fico muito incomodado e irritado internamente se vejo coisas tortas ou mal higienizadas, limpando eu mesmo meticulosamente.',
          en: 'I feel deeply bothered and irritated internally if I see crooked or dirty settings, cleaning it up myself meticulously.',
          fr: 'Je suis très agacé si je vois des objets mal rangés ou sales, et je préfère nettoyer méticuleusement moi-même.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Ajuto tranquilamente e sem pressa se for convocado a cooperar num mutirão comunitário organizado por outros.',
          en: 'I assist peacefully and calmly if called to assist in a volunteer drive coordinated by other leaders.',
          fr: 'J’aide calmement de bon cœur si je suis convié à un nettoyage collectif organisé.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 25,
    category: 'spiritual',
    categoryTitle: {
      pt: 'Vida Espiritual e Liderança',
      en: 'Spiritual Life & Leadership',
      fr: 'Vie Spirituelle et Leadership'
    },
    text: {
      pt: 'Ao conduzir grupos pequenos de discipulado espiritual cristão, qual dinâmica você privilegia?',
      en: 'When conducting small faith-sharing Christian study circles, which dynamic do you prioritize?',
      fr: 'Lors de l’animation de petits cercles d’étude biblique et de partage :'
    },
    options: [
      {
        text: {
          pt: 'Momentos divertidos de comunhão alegre, dinâmicas teatrais interativas e comidas fartas.',
          en: 'Joyful moments of fellowship sharing, interactive group dynamics, and generous snacks.',
          fr: 'Des moments chaleureux de partage informel, des jeux interactifs et des collations généreuses.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Foco no aprendizado disciplinado voltado para colocar em prática missões audaciosas de evangelização rápida.',
          en: 'Focus on disciplined learning designed to instantly deploy bold immediate community outreach missions.',
          fr: 'Le focus sur l’apprentissage discipliné réclamant de relever des défis concrets d’évangélisation rapide.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Passeios teológicos doutrinários profundos e estudos bíblicos exegéticos complexos com cadernos de notas.',
          en: 'Deep structural doctrinal theological insights and complex exegetical studies with comprehensive workbooks.',
          fr: 'Des analyses théologiques de fond et des études exégétiques rigoureuses avec notes personnelles d’appui.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Ouvir serenamente as partilhas de vida de cada participante de forma doce, orando em paz em mútua aceitação.',
          en: 'Serenely listening to each participant\'s life updates with sweet focus, praying in comforting mutual acceptance.',
          fr: 'Écouter sereinement le vécu spirituel de chacun, en priant ensemble dans un climat de bienveillance tranquille.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  },
  {
    id: 26,
    category: 'emotional',
    categoryTitle: {
      pt: 'Empatia e Inteligência Emocional',
      en: 'Empathy & Emotional Intel',
      fr: 'Empathie & Intelligence Émotionnelle'
    },
    text: {
      pt: 'Como você administra suas próprias fragilidades ou frustrações internas?',
      en: 'How do you handle your own internal emotional vulnerabilities or frustrations?',
      fr: 'Comment gérez-vous vos propres faiblesses ou frustrations intérieures ?'
    },
    options: [
      {
        text: {
          pt: 'Disperso minha mente com novos passeios, conversando, ou rindo para me distrair do incômodo chato.',
          en: 'I distract my mind with social activities, talking, or laughing to change focus from annoying worries.',
          fr: 'Je change d’air en discutant ou en m’amusant pour évacuer la contrariété.'
        },
        scores: { sanguine: 3 }
      },
      {
        text: {
          pt: 'Incomodo-me com minha própria fraqueza e prefiro descontar essa frustração em trabalhos intensos ou esportes sérios.',
          en: 'I feel irritated with my own perceived weakness, channeling that frustration into intense work or sports.',
          fr: 'Je m’agace d’être vulnérable et je compense cette frustration dans un travail acharné ou le sport.'
        },
        scores: { choleric: 3 }
      },
      {
        text: {
          pt: 'Reflito longamente de forma introspectiva profunda, tentando compreender com precisão as causas da minha dor.',
          en: 'I think deeply and introspectively for extended periods, trying to precisely understand the roots of my pain.',
          fr: 'Je médite longuement sur ma tristesse, tentant de comprendre de manière lucide la source de ma douleur.'
        },
        scores: { melancholic: 3 }
      },
      {
        text: {
          pt: 'Assimilo as frustrações em silêncio calmo, dormindo ou relaxando, acreditando que o tempo trará a paz natural.',
          en: 'I absorb frustrations in quiet silence, resting or sleeping, confident that time will naturally restore clarity.',
          fr: 'J’assimile cela en silence, en prenant du repos, confiant dans le fait que le temps apaisera doucement cela.'
        },
        scores: { phlegmatic: 3 }
      }
    ]
  }
];
