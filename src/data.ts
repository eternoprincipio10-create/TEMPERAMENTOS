import { TemperamentType, Language, BiblicalCharacter, MinistryDetail, Achievement } from './types';

export const TEMPERAMENT_DETAILS: Record<TemperamentType, {
  name: Record<Language, string>;
  element: Record<Language, string>;
  elementSymbol: string;
  elementColor: string;
  elementAccent: string;
  elementSymbolMeaning: Record<Language, string>;
  description: Record<Language, string>;
  keyTraits: Record<Language, string[]>;
  virtues: Record<Language, string[]>;
  vulnerabilities: Record<Language, string[]>;
  styleDescription: Record<Language, string>;
  leadershipStyle: Record<Language, string>;
  pastoralAdvice: Record<Language, string>;
  compatibility: Record<Language, string>;
  character: BiblicalCharacter;
}> = {
  sanguine: {
    name: { pt: 'Sanguíneo', en: 'Sanguine', fr: 'Sanguin' },
    element: { pt: 'Ar', en: 'Air', fr: 'Air' },
    elementSymbol: '💨',
    elementColor: 'from-sky-400 to-blue-500',
    elementAccent: 'text-sky-500',
    elementSymbolMeaning: {
      pt: 'Fluidez, movimento constante, comunicação que preenche o espaço e dinamismo vital.',
      en: 'Fluidity, constant movement, communication that fills the space and viral dynamism.',
      fr: 'Fluidité, mouvement continu, communication qui emplit l’espace et entrain vital.'
    },
    description: {
      pt: 'O temperamento Sanguíneo é caracterizado por uma natureza calorosa, comunicativa, espontânea e altamente sociável. É o sopro de entusiasmo e alegria que inspira a comunidade.',
      en: 'The Sanguine temperament is characterized by a warm, communicative, spontaneous, and highly social nature. It is the breath of enthusiasm and joy that inspires the community.',
      fr: 'Le tempérament Sanguin se caractérise par une nature chaleureuse, communicative, spontanée et très sociable. C’est le souffle d’enthousiasme et de joie qui inspire la communauté.'
    },
    keyTraits: {
      pt: ['Extrovertido', 'Carismático', 'Otimista', 'Espontâneo', 'Sensível a estímulos'],
      en: ['Extroverted', 'Charismatic', 'Optimist', 'Spontaneous', 'Responsive'],
      fr: ['Extraverti', 'Charismatique', 'Optimiste', 'Spontané', 'Réactif aux stimuli']
    },
    virtues: {
      pt: ['Facilidade de comunicação', 'Contagia alegria', 'Empatia imediata', 'Adaptabilidade', 'Generosidade'],
      en: ['Excellent communication', 'Spreads joy easily', 'Immediate empathy', 'High adaptability', 'Generosity'],
      fr: ['Aisance à communiquer', 'Joie communicative', 'Empathie naturelle', 'Adaptabilité', 'Générosité']
    },
    vulnerabilities: {
      pt: ['Dificuldade em terminar o que começa', 'Impulsividade', 'Necessidade extrema de aprovação', 'Inconstância', 'Desorganização'],
      en: ['Hard time finishing tasks', 'Impulsiveness', 'Deep need for approval', 'Inconstancy', 'Disorganization'],
      fr: ['Difficulté à finir ce qui est commencé', 'Impulsivité', 'Besoin de validation', 'Inconstance', 'Désorganisation']
    },
    styleDescription: {
      pt: 'No Corpo de Cristo, você funciona como a ponte relacional. Gosta de aproximar pessoas, celebrar conquistas e criar um ambiente acolhedor e dinâmico onde todos se sintam amados.',
      en: 'In the Body of Christ, you act as the relational bridge. You love bringing people close, celebrating victories, and building a warm, dynamic ecosystem where everyone feels valued.',
      fr: 'Dans le Corps de Christ, vous agissez comme le pont relationnel. Vous aimez rassembler, célébrer les victoires et créer un climat chaleureux et dynamique où chacun se sent aimé.'
    },
    leadershipStyle: {
      pt: 'Liderança Inspiradora. Lidera pelo carisma, fé entusiástica e motivação pessoal. Tende a encorajar o voluntariado pelo relacionamento próximo e pelo otimismo visível.',
      en: 'Inspirational Leadership. Leads through charisma, enthusiastic faith, and personal motivation. Tends to encourage volunteers via close relationships and visible optimism.',
      fr: 'Leadership Inspirant. Dirige par le charisme, une foi enthousiaste et la motivation. Encourage le bénévolat par un accompagnement amical et un optimisme visible.'
    },
    pastoralAdvice: {
      pt: 'Cultive a disciplina silenciosa e aprenda a concluir os compromissos assumidos antes de iniciar novos projetos. Lembre-se que Deus valoriza o servir contínuo tanto quanto o entusiasmo inicial.',
      en: 'Cultivate silent discipline and learn to complete existing commitments before starting new ventures. Remember that God values steady serving as much as initial passion.',
      fr: 'Développez la discipline personnelle et terminez vos engagements en cours avant d’en accepter d’autres. Dieu apprécie la constance autant que l’élan initial.'
    },
    compatibility: {
      pt: 'Trabalha muito bem em equipes dinâmicas ao lado de Fleumáticos, que oferecem estabilidade pacífica, e organiza-se melhor quando aconselhado por Melancólicos metodológicos.',
      en: 'Works beautifully in dynamic teams alongside Phlegmatics, who offer peaceful stability, and finds better structure under the counsel of methodical Melancholics.',
      fr: 'S’associe merveilleusement aux Phlégmatiques qui offrent une stabilité apaisante, et s’organise mieux sous l’œil attentif des Mélancoliques méthodiques.'
    },
    character: {
      name: 'Pedro',
      temperament: 'Sanguíneo-Colérico',
      description: {
        pt: 'O apóstolo Pedro representa o dinamismo do Sanguíneo. O primeiro a falar, impetuoso, zeloso, emocionalmente expressivo, capaz de caminhar sobre as águas e de errar por impulso, mas profundamente transformado pelo Evangelho.',
        en: 'The apostle Peter embodies Sanguine dynamics. The first to speak, impetuous, zealous, emotionally expressive, walking on water and making errors by impulse, but deeply transformed by Christ.',
        fr: 'L’apôtre Pierre incarne le dynamisme Sanguin. Premier à parler, impétueux, passionné, démonstratif, marchant sur les eaux mais trébuchant par élan, transfiguré par l’Évangile.'
      },
      strengths: {
        pt: ['Iniciativa ousada', 'Amor fervoroso a Jesus', 'Capacidade de mobilizar multidões no Pentecostes', 'Resiliência apostólica'],
        en: ['Bold initiative', 'Fervent love for Jesus', 'Ability to mobilize crowds at Pentecost', 'Apostolic resilience'],
        fr: ['Initiative audacieuse', 'Amour fervent pour Jésus', 'Capacité à mobiliser les foules à la Pentecôte', 'Résilience apostolique']
      },
      weaknesses: {
        pt: ['Medo repentino diante de pressões', 'Reação de agressividade impensada (espada no Getsêmani)', 'Flutuações de convicção (Gálatas 2)'],
        en: ['Sudden fear under extreme pressure', 'Thoughtless aggressive reactions (sword at Gethsemane)', 'Fluctuating convictions (Galatians 2)'],
        fr: ['Peur soudaine face à la pression', 'Réaction agressive impulsive (l’épée à Gethsémané)', 'Fluctuations doctrinales (Galates 2)']
      },
      lessons: {
        pt: ['A maturidade do caráter vem do confronto amoroso de Jesus ("Tu me amas adicionais?").', 'A estabilidade pastoral exige submeter a impetuosidade verbal à sabedoria do Espírito Santo.'],
        en: ['Character growth comes from Jesus\' loving alignment ("Do you love me?").', 'Pastoral stability requires subjecting verbal speed to the Holy Spirit\'s wisdom.'],
        fr: ['La maturité du caractère naît de l’alignement aimant de Jésus (« M’aimes-tu ? »).', 'La stabilité pastorale exige de soumettre l’impétuosité à la sagesse de l’Esprit.']
      }
    }
  },
  choleric: {
    name: { pt: 'Colérico', en: 'Choleric', fr: 'Colérique' },
    element: { pt: 'Fogo', en: 'Fire', fr: 'Feu' },
    elementSymbol: '🔥',
    elementColor: 'from-amber-500 to-red-600',
    elementAccent: 'text-amber-500',
    elementSymbolMeaning: {
      pt: 'Energia transformadora, calor gerador de ação, luz de visão estratégica e purificação combativa.',
      en: 'Transforming energy, action-generating heat, strategic visionary light, and combative purification.',
      fr: 'Énergie transformatrice, chaleur motrice d’action, lumière de vision stratégique et purification.'
    },
    description: {
      pt: 'O temperamento Colérico é definido por determinação férrea, foco em resultados, coragem combativa e visão de vanguarda. É o motor realizador que move a igreja em direção às conquistas difíceis.',
      en: 'The Choleric temperament is defined by iron determination, focus on results, courageous spirit, and vanguard vision. It is the execution engine that moves the church towards challenging victories.',
      fr: 'Le tempérament Colérique se définit par une détermination de fer, l’orientation vers les résultats, le courage et une vision d’avant-garde. C’est le moteur qui pousse l’église vers les défis.'
    },
    keyTraits: {
      pt: ['Passional', 'Focado em metas', 'Assertivo', 'Líder natural', 'Resistente à fadiga'],
      en: ['Passionate', 'Goal-oriented', 'Assertive', 'Natural leader', 'Highly resilient'],
      fr: ['Passionné', 'Axé sur les objectifs', 'Assertif', 'Leader né', 'Grande résistance']
    },
    virtues: {
      pt: ['Iniciativa resoluta', 'Visão estratégica brilhante', 'Coragem extrema ante perigos', 'Alta eficiência executiva', 'Pragmatismo estruturado'],
      en: ['Resolute initiative', 'Brilliant strategic vision', 'Extreme courage in danger', 'High executive efficiency', 'Structured pragmatism'],
      fr: ['Initiative résolue', 'Excellente vision stratégique', 'Courage extrême face au danger', 'Grande efficacité exécutive', 'Pragmatisme structuré']
    },
    vulnerabilities: {
      pt: ['Impaciência com o ritmo alheio', 'Tendência ao autoritarismo', 'Dificuldade em admitir erros pessoais', 'Baixa tolerância à incompetência', 'Dureza relacional'],
      en: ['Impatience with others\' pace', 'Tendency toward authoritarianism', 'Hard time admitting mistakes', 'Low tolerance for perceived failure', 'Relational hardness'],
      fr: ['Impatience face au rythme des autres', 'Tendance à l’autoritarisme', 'Difficulté à admettre ses erreurs', 'Faible tolérance à la lenteur', 'Dureté relationnelle']
    },
    styleDescription: {
      pt: 'No Corpo de Cristo, você é quem puxa a visão adiante. Desafia o comodismo, orienta a equipe para romper barreiras geográficas e garante que os objetivos pactuados sejam alcançados com firmeza.',
      en: 'In the Body of Christ, you pull the vision forward. You challenge complacency, push the team to break barriers, and ensure scheduled targets are achieved with absolute firmness.',
      fr: 'Dans le Corps de Christ, vous portez la vision vers l’avant. Vous bousculez le confort, incitez l’équipe à briser les barrières et veillez à ce que les objectifs soient atteints.'
    },
    leadershipStyle: {
      pt: 'Liderança Produtiva e Diretiva. Lidera pela direção clara, comando estratégico e senso de missão inabalável. Mobiliza equipes sob metas ambiciosas desafiadoras.',
      en: 'Productive and Directive Leadership. Leads via clear direction, strategic command, and unshakeable sense of mission. Mobilizes teams under ambitious challenging goals.',
      fr: 'Leadership Directif et de Résultats. Dirige par des instructions claires, un commandement stratégique et le sens de la mission. Mobilise autour d’objectifs ambitieux.'
    },
    pastoralAdvice: {
      pt: 'Lembre-se que Jesus escolheu liderar lavando os pés dos discípulos. Desenvolva intencionalmente a mansidão, a empatia e a escuta paciente. O crescimento do rebanho de Deus exige o fruto do Espírito (amor e longanimidade) tanto quanto o sucesso prático.',
      en: 'Remember Jesus chose to lead by washing His disciples\' feet. Intentionally grow in gentleness, active empathy, and patient listening. Nurturing God\'s flock requires the Fruit of the Spirit (love and longsuffering) just as much as practical wins.',
      fr: 'Rappelez-vous que Jésus a choisi de diriger en lavant les pieds de ses disciples. Développez la douceur, l’empathie et l’écoute active. Faire grandir le troupeau de Dieu demande d’abord les Fruits de l’Esprit.'
    },
    compatibility: {
      pt: 'Combina muito bem na execução prática com o suporte moderador dos Fleumáticos e cresce na integridade metodológica ao escutar a sabedoria detalhista dos Melancólicos.',
      en: 'Combines perfectly in execution with the moderating support of Phlegmatics, and grows in methodological integrity by listening to detailed Melancholic wisdom.',
      fr: 'S’associe parfaitement avec le soutien pacificateur des Phlégmatiques et gagne en pertinence en écoutant la sagesse rigoureuse des Mélancoliques.'
    },
    character: {
      name: 'Paulo',
      temperament: 'Colérico',
      description: {
        pt: 'O apóstolo Paulo representa perfeitamente o Colérico redimido pela graça. Altamente determinado, estratégico, combativo, focado na expansão global da Igreja, destemido diante de naufrágios, prisões e açoites, mas dotado de profundo cuidado pelas igrejas.',
        en: 'The apostle Paul perfectly represents the Choleric redeemed by grace. Highly determined, strategic, combative, focused on global Church planting, fearless in shipwreck, imprisonment, and trial.',
        fr: 'L’apôtre Paul illustre parfaitement le Colérique racheté par la grâce. Déterminé, stratège, combatif, orienté vers l’expansion de l’Église, intrépide devant le naufrage ou les épreuves.'
      },
      strengths: {
        pt: ['Visão missionária inovadora global', 'Inabalável firmeza de doutrina', 'Grande capacidade de escrita doutrinária estruturada', 'Coragem de confrontar desvios estruturais'],
        en: ['Global innovative missionary vision', 'Unshakeable doctrinal firmness', 'Exceptional capacity for structural writing', 'Courage to confront deviations directly'],
        fr: ['Vision missionnaire globale', 'Fermeté doctrinale absolue', 'Grande force d’écriture théorique', 'Courage de confronter les dérives de front']
      },
      weaknesses: {
        pt: ['Rigidez relacional excessiva (conflito drástico com Barnabé por causa de João Marcos)', 'Estilo verbal incisivo que provocava debates acalorados'],
        en: ['Excessive relational rigidity (sharp conflict with Barnabas over John Mark)', 'Incisive verbal style prompting sudden heavy debates'],
        fr: ['Rigidité relationnelle marquée (différend tranché avec Barnabé concernant Jean-Marc)', 'Style verbal incisif provocateur de vifs débats']
      },
      lessons: {
        pt: ['O poder de Deus aperfeiçoa-se na fraqueza humana ("Porque quando estou fraco, então sou forte").', 'O maior dom de quem lidera é o amor sacrificial que edifica o Corpo (1 Coríntios 13).'],
        en: ['God\'s power is perfected in human weakness ("For when I am weak, then I am strong").', 'The greatest gift for a leader is the sacrificial love that builds up the Body (1 Corinthians 13).'],
        fr: ['La puissance de Dieu s’accomplit dans la faiblesse humaine (« Quand je suis faible, c’est alors que je suis fort »).', 'Le plus grand don du leader est l’amour sacrificiel qui édifie l’Église (1 Corinthiens 13).']
      }
    }
  },
  melancholic: {
    name: { pt: 'Melancólico', en: 'Melancholic', fr: 'Mélancolique' },
    element: { pt: 'Terra', en: 'Earth', fr: 'Terre' },
    elementSymbol: '🌱',
    elementColor: 'from-amber-800 to-yellow-900',
    elementAccent: 'text-amber-800',
    elementSymbolMeaning: {
      pt: 'Estabilidade profunda, solidez doutrinária, raízes que sustentam o crescimento espiritual e reflexão profunda fecunda.',
      en: 'Deep stability, doctrinal solidness, structural roots that sustain spiritual growth, and fertile introspection.',
      fr: 'Profondeur stable, solidité de la doctrine, racines solides indispensables à la croissance et réflexion fertile.'
    },
    description: {
      pt: 'O temperamento Melancólico destaca-se pela sensibilidade intelectual, profundidade mental, amor pela ordem estrutural, zelo ético e detalhismo artístico. É a consciência reflexiva e a custódia da beleza na igreja.',
      en: 'The Melancholic temperament stands out for its intellectual sensitivity, mental depth, love for structural order, ethical zeal, and artistic precision. It is the reflective conscience and guardian of beauty in the church.',
      fr: 'Le tempérament Mélancolique brille par sa sensibilité intellectuelle, sa profondeur morale, l’amour de l’ordre, l’éthique et le souci du détail. C’est la conscience réflexive et esthétique.'
    },
    keyTraits: {
      pt: ['Introvertido', 'Sensível', 'Analítico', 'Meticuloso', 'Zeloso pela perfeição'],
      en: ['Introverted', 'Sensitive', 'Analytical', 'Meticulous', 'Zealous for perfection'],
      fr: ['Introverti', 'Sensible', 'Analytique', 'Méticuleux', 'Soucieux de perfection']
    },
    virtues: {
      pt: ['Sensibilidade artística ou litúrgica única', 'Pensamento lógico-teológico profundo', 'Lealdade e fidelidade eternas', 'Elevado senso de justiça e integridade', 'Capacidade de organizar métodos complexos'],
      en: ['Unique artistic/liturgical sensitivity', 'Deep logical/theological thinking', 'Everlasting loyalty and faithfulness', 'High sense of ethics and integrity', 'Capacity to organize complex methods'],
      fr: ['Sensibilité liturgique ou artistique unique', 'Réflexion logique et théologique de fond', 'Fidélité et dévouement à toute épreuve', 'Sens aigu de la justice et de la déontologie', 'Clarté pour structurer l’organisation']
    },
    vulnerabilities: {
      pt: ['Ressentimento recorrente', 'Tendência à autocrítica destrutiva', 'Pessimismo existencial ou desânimo célere', 'Perfeccionismo paralisante', 'Resistência relacional passiva'],
      en: ['Recurring resentment', 'Tendency for destructive self-criticism', 'Existential pessimism or fast despair', 'Paralyzing perfectionism', 'Passive-relational resistance'],
      fr: ['Ressentiment récurrent', 'Tendance à l’autocritique sévère', 'Pessimisme existentiel ou découragement rapide', 'Perfectionnisme paralysant', 'Résistance relationnelle passive']
    },
    styleDescription: {
      pt: 'No Corpo de Cristo, você é o guardião da integridade doctrinal e das belas estruturas litúrgicas. Gosta de criar profundidade nos ensinos, dar conselhos sábios detalhados e planejar com precisão cirúrgica.',
      en: 'In the Body of Christ, you are the guardian of doctrinal integrity and beautiful liturgical pathways. You love fostering depth in teachings, giving detailed wise counsel, and planning with surgical precision.',
      fr: 'Dans le Corps de Christ, vous êtes le gardien de la saine doctrine. Vous aimez creuser la profondeur des enseignements, prodiguer des conseils avisés et concevoir des cadres solides.'
    },
    leadershipStyle: {
      pt: 'Liderança Qualitativa e Metódica. Lidera pelo exemplo ético, precisão operacional detalhista e autoridade teórica sólida. Valoriza muito a disciplina séria e a verdade teológica.',
      en: 'Qualitative and Methodical Leadership. Leads through ethical benchmarking, operational precision, and solid theoretical authority. Highly values serious discipline and theological truths.',
      fr: 'Leadership Qualitatif et Méthodique. Dirige par l’exemplarité éthique, la rigueur opérationnelle et une solide maîtrise des sujets. Attache du prix à la discipline.'
    },
    pastoralAdvice: {
      pt: 'Combata a autocompaixão e o perfeccionismo paralisante. Lembre-se que Deus usa vasos de barro imperfeitos para manifestar sua glória. Medite frequentemente na misericórdia libertadora de Cristo, que perdoa nossas falhas de desempenho.',
      en: 'Combat self-pity and paralyzing perfectionism. Remember that God delights in using imperfect clay jars to manifest His glory. Meditate often on the freeing grace of Christ, who forgives our performance issues.',
      fr: 'Surmontez l’autocomplaisance et le perfectionnisme paralysant. Dieu utilise des vases d’argile imparfaits pour manifester sa gloire. Méditez sur la miséricorde libératrice du Christ.'
    },
    compatibility: {
      pt: 'Associa-se belamente com a alegria pragmática relacional dos Sanguíneos, que iluminam seus dias sob nuvens melancólicas, e com a estabilidade calma e paciente dos Fleumáticos.',
      en: 'Associates beautifully with the relational pragmatic joy of Sanguines, who brighten their days under melancholic clouds, and with the patient, steady calm of Phlegmatics.',
      fr: 'S’accorde divinement avec l’enthousiasme joyeux des Sanguins, qui chassent son vague à l’âme, et s’appuie sur la patience stable des Phlégmatiques.'
    },
    character: {
      name: 'Jeremias',
      temperament: 'Melancólico',
      description: {
        pt: 'O profeta Jeremias, conhecido como o "profeta chorão", representa a rara sensibilidade do Melancólico. Profundamente emotivo e analítico, deplorava o desvio da sua nação com dor poética dilacerante, mas permaneceu inabalavelmente fiel ao encargo divino no meio de duras provações.',
        en: 'The prophet Jeremiah, known as the "weeping prophet", embodies Melancholic sensitivity. Emotionally aware and analytical, lamenting his nation\'s deviation with poetic grief, yet strictly faithful to his divine office.',
        fr: 'Le prophète Jérémie, surnommé le « prophète des larmes », illustre la sensibilité du Mélancolique. Profondément sensible et analytique, pleurant les dérives de sa nation avec art dramatique.'
      },
      strengths: {
        pt: ['Zelo moral incorruptível exemplar', 'Escrita profética expressiva poética extraordinária (Lamentações)', 'Fidelidade total em ambientes de exclusão', 'Empatia extrema com a dor do povo'],
        en: ['Exemplary moral and ethical uncorrupted zeal', 'Extraordinary poetic prophetic writing (Lamentations)', 'Absolute faithfulness in harsh exclusion environments', 'Extreme empathy with the people\'s pain'],
        fr: ['Rigueur morale incorruptible modélique', 'Écriture prophétique poétique bouleversante (Lamentations)', 'Fidélité totale dans l’isolement', 'Profonde empathie pour la douleur de son peuple']
      },
      weaknesses: {
        pt: ['Tristeza melancólica existencial paralisante', 'Pensamentos frequentes de autoexclusão ("Maldito o dia em que nasci")', 'Foco na desesperança circunstancial em dias escuros'],
        en: ['Paralyzing existential sorrow', 'Frequent thoughts of self-exclusion ("Cursed be the day I was born")', 'Focus on circumstantial hopelessness in dark spells'],
        fr: ['Tristesse mélancolique paralysante', 'Tentations d’auto-exclusion désespérée (« Maudit soit le jour où je suis né »)', 'Focalisation sur l’accablement lors des moments sombres']
      },
      lessons: {
        pt: ['A palavra de Deus é fogo que queima e restaura a esperança mesmo quando queremos calar.', 'Deus nos conhece e consagra antes de sairmos do ventre materno, garantindo nossa vocação.'],
        en: ['God\'s word is a burning fire that restores hope even when we attempt to quiet down.', 'God knew we existed and consecrated us before we left our mother\'s womb, validating our calling.'],
        fr: ['La Parole de Dieu est un feu intérieur qui ravive l’espérance face aux doutes.', 'Dieu nous a formés et consacrés dès le sein maternel, légitimant d’emblée notre appel.']
      }
    }
  },
  phlegmatic: {
    name: { pt: 'Fleumático', en: 'Phlegmatic', fr: 'Phlégmatique' },
    element: { pt: 'Água', en: 'Water', fr: 'Eau' },
    elementSymbol: '💧',
    elementColor: 'from-blue-400 to-indigo-500',
    elementAccent: 'text-blue-500',
    elementSymbolMeaning: {
      pt: 'Consonância harmoniosa, quietude geradora de escuta ativa pacífica, maleabilidade adaptativa e purificação constante calma.',
      en: 'Harmonious consistency, peaceful active listening stillness, adaptive flexibility, and constant calm purification.',
      fr: 'Apaisement harmonieux, écoute active bienveillante, malléabilité tranquille et purification continue.'
    },
    description: {
      pt: 'O temperamento Fleumático destaca-se pela diplomacia natural, paciência inabalável, constância discreta, sobriedade intelectual e busca incansável pela reconciliação pacífica. É a âncora de segurança que pacifica o Corpo.',
      en: 'The Phlegmatic temperament stands out for its natural diplomacy, unshakeable patience, quiet consistency, intellectual poise, and relentless focus on reconciliation. It is the anchor of safety that pacifies the Body.',
      fr: 'Le tempérament Phlégmatique se distingue par sa diplomatie innée, sa patience, sa discrétion constante et sa recherche de l’entente. C’est le havre de paix qui pacifie le Corps.'
    },
    keyTraits: {
      pt: ['Tranquilo', 'Diplomático', 'Ponderado', 'Confiável', 'Observador arguto'],
      en: ['Tranquil', 'Diplomatic', 'Reasoned', 'Reliable', 'Sharp observer'],
      fr: ['Tranquille', 'Diplomate', 'Esprit pondéré', 'Fiable', 'Observateur attentif']
    },
    virtues: {
      pt: ['Excelente escuta terapêutica pastoral', 'Mediação diplomática pacífica de conflitos sérios', 'Constância inabalável nas tarefas rotineiras', 'Sobriedade calma em tempos de pânico geral', 'Habilidade para acalmar ânimos acalorados'],
      en: ['Excellent therapeutic pastoral listing', 'Peaceful diplomatic mediation of major disputes', 'Unshakeable reliability in standard protocols', 'Calm poise during general panic crises', 'Ability to cool down heated minds'],
      fr: ['Excellente écoute attentive de type pastoral', 'Médiation diplomatique pacifique des conflits complexes', 'Constance sans faille dans le travail ordonné', 'Sang-froid rassurant lors des crises', 'Aptitude à désamorcer les tensions relationnelles']
    },
    vulnerabilities: {
      pt: ['Inércia ou resistência passiva severa a mudanças', 'Evitação sistemática de confrontos necessários saudáveis', 'Acúmulo oculto de pequenos ressentimentos silenciosos', 'Falta de autoiniciativa arrojada', 'Zelo excessivo pela estabilidade estática'],
      en: ['Inertia or severe passive resistance to structural shifts', 'Systematic avoidance of healthy critical feedback sessions', 'Hidden build-up of unspoken micro-resentments', 'Lack of outward bold self-initiative', 'Excessive zeal for secure static equilibrium'],
      fr: ['Inertie marquée ou résistance passive au changement', 'Évitement des confrontations nécessaires', 'Acumulation muette de rancœurs', 'Manque d’initiative audacieuse extérieure', 'Souci excessif de la conservation d’un confort statique']
    },
    styleDescription: {
      pt: 'No Corpo de Cristo, você é o porto seguro. Acalma os conflitos entre lideranças inflamadas, apoia todos os irmãos nos bastidores com paciência amorosa e assegura a sustentabilidade regular das atividades.',
      en: 'In the Body of Christ, you are the safe harbor. You calm contentions between flaming leaders, assist every seeker in the background with loving patience, and guarantee the long-term running of operations.',
      fr: 'Dans le Corps de Christ, vous êtes un havre de sécurité. Vous apaisez les disputes entre leaders enflammés, accompagnez chacun dans l’ombre et assurez la continuité des chantiers.'
    },
    leadershipStyle: {
      pt: 'Liderança Facilitadora e Democrática. Lidera estimulando o diálogo, ouvindo todas as frentes com empatia pacífica e dividindo responsabilidades em harmonia cooperativa calma.',
      en: 'Facilitating and Democratic Leadership. Leads by nurturing conversations, listening to every team member with active empathy, and sharing responsibilities in warm cooperative harmony.',
      fr: 'Leadership Facilitateur et Démocratique. Dirige en encourageant le dialogue, en écoutant chacun avec bienveillance et en harmonisant le travail participatif.'
    },
    pastoralAdvice: {
      pt: 'Não confunda paz espiritual operante com isolamento cômodo ou omissão passiva. Lembre-se que Jesus foi vigoroso na ação expulsando vendilhões e exercendo o comando santo de pregação audaz. Peça a Deus coragem ativa divina para agir e confrontar o erro quando necessário.',
      en: 'Do not confuse actual spiritual peace with comfortable isolation or passive omission. Remember Jesus took aggressive physical steps cleansing the temple and exercising bold commands. Seek God\'s active supernatural courage to push out and address issues firmly.',
      fr: 'Ne confondez pas la paix de l’Esprit avec le repli confortable ou l’omission passive. Jésus savait agir avec force. Demandez à Dieu le courage divin d’affronter les situations de front.'
    },
    compatibility: {
      pt: 'Funciona maravilhosamente bem executando as visões proativas arrojadas dos Coléricos, que fornecem a tração energética em falta e é edificado pela alegria social dos Sanguíneos.',
      en: 'Works wonderfully operationalizing the bold plans of Cholerics, who supply the missing drive, and is cheered by the warm social sparkle of Sanguines.',
      fr: 'Se coordonne idéalement avec les Colériques proactifs pour leur prêter sa constance, et se trouve réanimé par l’enthousiasme joyeux des Sanguins.'
    },
    character: {
      name: 'Barnabé',
      temperament: 'Fleumático',
      description: {
        pt: 'O apóstolo Barnabé representa com maestria as virtudes do Fleumático convertido. Cujo nome traduzido significa "Filho da Consolação", acolheu Saulo quando todos o temiam com bondade incondicional, mediou reconciliações difíceis e foi consolador dos feridos relacionalmente.',
        en: 'The apostle Barnabas embodies Phlegmatic virtues. Whose name translates to "Son of Encouragement", he welcomed the feared Saul with unconditional kindness, mediated complex disputes, and supported John Mark.',
        fr: 'L’apôtre Barnabé incarne parfaitement le Phlégmatique sanctifié. Connu sous le nom de « Fils d’encouragement », il accueillit Saul de Tarse à Jérusalem quand tout le monde le fuyait.'
      },
      strengths: {
        pt: ['Generosidade sacrificial incomum (venda de herdades para socorrer pobres)', 'Mediação diplomática brilhante unificadora', 'Visão consoladora restauradora de pessoas fragilizadas', 'Estilo pastoral acolhedor sereno único'],
        en: ['Uncommon sacrificial generosity (selling land for the poor)', 'Brilliant diplomatic bridging', 'Encouraging, restorative focus on fractured, fragile individuals', 'Unique serene welcoming pastoral setup'],
        fr: ['Générosité sacrificielle rare (vente de son terrain au profit des démunis)', 'Entremise pacifique unificatrice entre apôtres', 'Regard bienveillant pour restaurer les rejetés', 'Climat pastoral accueillant propice à la confiance']
      },
      weaknesses: {
        pt: ['Dificuldade em manter pulso rijo diante de desvios (deixou-se influenciar pela dissimulação legalista em Antioquia, Gálatas 2)', 'Excesso de paciência relaxada tolerante em detrimento da reestruturação séria'],
        en: ['Hard time enforcing rigorous checks (was briefly influenced by traditional legalistic circles in Antioch, Galatians 2)', 'Excess of relaxed patience at the cost of required structural updates'],
        fr: ['Difficulté à poser un cadre ferme face à l’erreur (influencé un temps par le légalisme à Antioche, Galates 2)', 'Patience excessive retardant la réorganisation requise']
      },
      lessons: {
        pt: ['A bondade restauradora é essencial para formar gigantes na fé (sem a paciência de Barnabé, não teríamos as epístolas de Paulo ou o evangelho de SMarcos!).', 'A mediação pastoral exige blindar as decisões contra falsas pressões externas e legalismos.'],
        en: ['Encouraging kindness is vital to raise giants in the faith (without Barnabas, we wouldn\'t have Paul\'s writings or Mark\'s gospel!).', 'Pastoral mediation requires sheltering operations from external legalistic pressures.'],
        fr: ['L’accompagnement fraternel est indispensable (sans Barnabé, l’Église n’aurait pas eu l’apôtre Paul ou l’évangile de Jean-Marc !).', 'La médiation pastorale exige d’être blindée contre l’intimidation légaliste externe.']
      }
    }
  }
};

export const MINISTRIES: Record<string, MinistryDetail> = {
  evangelismo: {
    id: 'evangelismo',
    name: { pt: 'Evangelismo & Missões', en: 'Outreach & Missions', fr: 'Évangélisation & Missions' },
    description: {
      pt: 'Proclamação audaciosa e criativa do Evangelho a pessoas afastadas da fé, organizando células externas, viagens de expansão ou evangelismos ao ar livre.',
      en: 'Bold and creative proclamation of the Gospel to those outside the faith, organizing home groups, mission trips, or open-air campaigns.',
      fr: 'Annonce courageuse et créative de l’Évangile aux personnes éloignées, organisation de réunions, de voyages ou d’événements en plein air.'
    },
    compatibleTemperaments: ['sanguine', 'choleric'],
    primaryGifts: {
      pt: ['Cura', 'Fé audaz', 'Evangelismo', 'Profecia', 'Comunicação assertiva'],
      en: ['Healing', 'Bold faith', 'Evangelism', 'Prophecy', 'Assertive presentation'],
      fr: ['Guérison', 'Foi audacieuse', 'Évangélisation', 'Prophétie', 'Communication de persuasion']
    },
    whyFits: {
      pt: 'Sua personalidade altamente expressiva e contagiosa (Sanguíneo) facilita conexões imediatas com estranhos e prega a fé com alegria espontânea, enquanto sua atitude voltada a resultados e ousadia (Colérico) fornece o motor dinâmico e focado para abrir novas frentes espirituais rompedoras de barreiras.',
      en: 'Your highly expressive and contagious persona (Sanguine) makes linking with newcomers instant and joy-driven, while your results-oriented and audacious drive (Choleric) fuels the dynamic required to launch new breakthrough faith outposts.',
      fr: 'Votre personnalité expressive (Sanguin) facilite les contacts avec les inconnus pour annoncer la foi avec joie, tandis que votre tempérament actif et audacieux (Colérique) est le moteur idéal pour ouvrir de nouveaux chantiers.'
    }
  },
  ensino: {
    id: 'ensino',
    name: { pt: 'Ensino Bíblico & Teologia', en: 'Teaching & Theology', fr: 'Enseignement & Théologie' },
    description: {
      pt: 'Elaboração e condução de aulas doutrinárias, classes de Escola Teológica Bíblica, seminários de aprofundamento ou discipulados sistemáticos formativos.',
      en: 'Creation and leading of doctrinal courses, Bible School classes, deep academic seminars, or systematic developmental discipleship circles.',
      fr: 'Élaboration et direction de cours de théologie biblique, de conférences d’étude et d’accompagnement spirituel régulier du troupeau.'
    },
    compatibleTemperaments: ['melancholic', 'phlegmatic'],
    primaryGifts: {
      pt: ['Ensino', 'Palavra de Sabedoria', 'Exegese', 'Discernimento de espíritos', 'Aconselhamento'],
      en: ['Teaching', 'Word of Wisdom', 'Exegesis', 'Discerning of spirits', 'Counseling'],
      fr: ['Enseignement', 'Parole de Sagesse', 'Exégèse', 'Discernement des esprits', 'Conseil pastoral']
    },
    whyFits: {
      pt: 'Seu desejo de profundidade intelectual, apreço pelas fontes exegéticas estruturadas cuidadas e precisão conceitual bíblica (Melancólico) assegura um conteúdo teológico altamente consolidado livre de erros rasos, enquanto sua paciência acolhedora exemplar e clareza ponderada mansa de escuta (Fleumático) promove uma transmissão de conhecimento didática e pacífica excelente que edifica a todos em mansidão.',
      en: 'Your drive for intellectual depth, appreciation for structural bibliographic sources, and doctrinal accuracy (Melancholic) guarantees rich theological content free of superficial errors, while your soothing patience and clear-headed gentle listening (Phlegmatic) foster an outstanding educational transmission of scripture that raises everyone smoothly.',
      fr: 'Votre quête de profondeur, l’amour des sources exégétiques précises et de la fidélité doctrinale (Mélancolique) préservent d’un savoir superficiel, tandis que votre patience naturelle et votre modération didactique (Phlégmatique) facilitent une transmission claire que chacun reçoit paisiblement.'
    }
  },
  intercessao: {
    id: 'intercessao',
    name: { pt: 'Intercessão & Oração Secreta', en: 'Intercession & Spiritual Battle', fr: 'Intercession & Prière' },
    description: {
      pt: 'Clamor focado e sustentação espiritual nos bastidores pelas lideranças, famílias, enfermos e salvação espiritual, gerindo reuniões de oração contínuas ou vigílias da comunidade.',
      en: 'Focused cry and spiritual support in the background for leaders, families, seekers, and the sick, managing continuous prayer meetings or vigils.',
      fr: 'Intercession soutenue et prière d’accompagnement des ministères, des familles et des épreuves du peuple de Dieu.'
    },
    compatibleTemperaments: ['melancholic', 'phlegmatic'],
    primaryGifts: {
      pt: ['Oração incessante', 'Fé silenciosa', 'Misericórdia profunda', 'Discernimento espiritual', 'Sensibilidade profética'],
      en: ['Praying without ceasing', 'Silent faith', 'Deep mercy', 'Spiritual discernment', 'Prophetic sensitivity'],
      fr: ['Prière continuelle', 'Foi silencieuse', 'Miséricorde', 'Discernement spirituel', 'Sensibilité prophétique']
    },
    whyFits: {
      pt: 'Sua profunda sensibilidade empática interior que sintoniza com o sofrimento e dor alheias com forte caridade compassiva (Melancólico) se funde à sua enorme paciência, constância estável inabalável e fidelidade devotada em longos tempos de serviço silencioso (Fleumático), estabelecendo a âncora espiritual de bastidores perfeita para erguer um clamor fervoroso contínuo e acolhedor pelos necessitados.',
      en: 'Your deep empathetic sensitivity that aligns with others\' pain and trials (Melancholic) blends with your steady patience, silent consistency, and reliable devotion in quiet places (Phlegmatic), establishing the ultimate prayer anchor to lift fervent, uncomplaining intercession for the flock.',
      fr: 'Votre sensibilité interne qui vibre à la souffrance d’autrui (Mélancolique) fusionne avec votre patience, constance et fidélité silencieuse (Phlégmatique), érigeant le rempart de prière par excellence.'
    }
  },
  lideranca: {
    id: 'lideranca',
    name: { pt: 'Liderança & Coordenação', en: 'Leadership & Board Coordination', fr: 'Leadership & Gouvernance' },
    description: {
      pt: 'Visão, planejamento global e organização de ministérios práticos da igreja, plantação de congregações ou condução de conselhos colegiados de líderes voluntários.',
      en: 'Vision, global planning, and physical orchestration of church practical setups, congregation planting, or leading executive boards of volunteers.',
      fr: 'Portée de la vision, conception globale et gestion administrative des chantiers ou direction de conseils collégiaux.'
    },
    compatibleTemperaments: ['choleric', 'sanguine'],
    primaryGifts: {
      pt: ['Liderança/Governo', 'Palavra de Conhecimento', 'Profecia de visão', 'Administração executiva', 'Ousadia ministerial'],
      en: ['Leadership/Administration', 'Word of Knowledge', 'Visionary Prophecy', 'Executive Management', 'Ministerial boldness'],
      fr: ['Leadership/Gouvernance', 'Parole de Connaissance', 'Vision prophétique', 'Direction opérationnelle', 'Audace']
    },
    whyFits: {
      pt: 'Sua firmeza de caráter decidida, coragem resoluta diante de adversidades, foco obstinado em realizar metas de alto impacto prático com determinação exemplar (Colérico) se soma ao seu carisma relacional estonteante, facilidade maravilhosa de agregar pessoas em entusiasmo coletivo de fé contagiante (Sanguíneo), capacitando-o a motivar, governar e fazer as frentes da igreja acontecerem sem esmorecer.',
      en: 'Your firm deciveness, heroic resolve under trials, and relentless focus on actionable results (Choleric) team up with your amazing charisma and gift to align multi-disciplinary tasks under a cheerful collective banner of faith (Sanguine), making you highly skilled to guide, govern, and deploy church ministries and plants.',
      fr: 'Votre force de décision, votre audace face à la contestation et votre orientation vers les réalisations claires (Colérique) s’accordent à votre charisme inné et votre pouvoir d’entraînement (Sanguin).'
    }
  },
  acolhimento: {
    id: 'acolhimento',
    name: { pt: 'Acolhimento & Recepção', en: 'Hosting & Welcome Desk', fr: 'Accueil & Hospitalité' },
    description: {
      pt: 'Recepção amável de novos membros nos cultos, triagem de necessidades de emergência na entrada da igreja, integração social acolhedora de visitantes de primeira viagem.',
      en: 'Warm welcoming of newcomers at services, triaging of immediate emergency support requests, and socially linking first-time visitors with appropriate communities.',
      fr: 'Accueil amical des fidèles, orientation des nouveaux arrivants et hébergement temporaire ou hospitalité.'
    },
    compatibleTemperaments: ['sanguine', 'phlegmatic'],
    primaryGifts: {
      pt: ['Misericórdia caridosa', 'Serviço humilde', 'Hospitalidade', 'Exortação doce', 'Comunicação empática'],
      en: ['Loving mercy', 'Humble service', 'Hospitality', 'Sweet encouragement', 'Empathetic linkage'],
      fr: ['Miséricorde active', 'Service bénévole', 'Hospitalité divine', 'Encouragement amical', 'Empathie immediate']
    },
    whyFits: {
      pt: 'Sua alegria relacional radiante instantânea, sorriso fácil que faz visitantes sentirem-se imediatamente amados de forma carismática (Sanguíneo) se alia à sua constância calma e pacífica silenciosa que escuta atentamente as necessidades de cada um e propaga calma (Fleumático), estabelecendo a primeira impressão de amor sacrificial e aconchego perfeito que toda igreja acolhedora cultiva.',
      en: 'Your cheerful relational sparkle and quick smile that make seekers instantly feel loved (Sanguine) combine with your steady, relaxed patience which carefully listens without rush (Phlegmatic), delivering the perfect welcome and warmth every modern church fosters.',
      fr: 'Votre joie rayonnante qui dissipe l’inquiétude et met immédiatement à l’aise (Sanguin) se combine à votre tempérament de patience neutre rassurante (Phlégmatique) pour donner la meilleure première impression.'
    }
  }
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'start_journey',
    title: { pt: 'Primeiro Sopro', en: 'First Breath', fr: 'Premier Souffle' },
    description: {
      pt: 'Completou seu cadastro com sucesso no DNA Ministerial.',
      en: 'Successfully completed your registration in DNA Ministerial.',
      fr: 'Inscription réalisée avec succès sur DNA Ministériel.'
    },
    icon: '✨',
    completed: true
  },
  {
    id: 'test_done',
    title: { pt: 'Autoconhecimento Profundo', en: 'Deep Self-Knowledge', fr: 'Connaissance de Soi' },
    description: {
      pt: 'Respondeu a todas as perguntas da avaliação temperamental.',
      en: 'Answered all questions of the temperament assessment.',
      fr: 'Toutes les questions de l’évaluation ont été complétées.'
    },
    icon: '🧠',
    completed: false
  },
  {
    id: 'element_unlocked',
    title: { pt: 'Sinal Cósmico do Elemento', en: 'Unlocked Element Meaning', fr: 'Égérie de l’Élément' },
    description: {
      pt: 'Descobriu a conexão profunda do seu temperamento com os 4 elementos clássicos.',
      en: 'Discovered the deep connection of your temperament with the 4 classical elements.',
      fr: 'Découverte de la relation intime du tempérament avec les 4 éléments classiques.'
    },
    icon: '🔮',
    completed: false
  },
  {
    id: 'ai_analysis',
    title: { pt: 'Revelação Pastoral IA', en: 'AI Pastoral Revelation', fr: 'Révélation Pastorale IA' },
    description: {
      pt: 'Gerou sua análise pastoral sob medida interpretada pelo modelo inteligente.',
      en: 'Generated your customized pastoral analysis interpreted by the smart AI model.',
      fr: 'Analyse pastorale sur mesure générée par l’intelligence artificielle.'
    },
    icon: '🕊️',
    completed: false
  },
  {
    id: 'ministerial_match',
    title: { pt: 'Vocação Desperta', en: 'Awakened Calling', fr: 'Vocation Réveillée' },
    description: {
      pt: 'Encontrou os ministérios ideais que correspondem ao seu perfil psicológico e espiritual.',
      en: 'Found the ideal ministries matching your psychological and spiritual blueprint.',
      fr: 'Ministères idéaux identifiés d’après vos traits de personnalité.'
    },
    icon: '⚓',
    completed: false
  }
];

export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  pt: {
    appName: 'DNA Ministerial',
    appSubtitle: 'Identidade, Temperamento, Dons e Vocação no Corpo de Cristo.',
    homeTitle: 'Descubra seu DNA Ministerial',
    homeSubtitle: 'Entenda como Deus formou sua personalidade, seus dons e sua vocação dentro do Corpo de Cristo através de um diagnóstico profundo apoiado na psicologia e nas Escrituras.',
    btnStart: 'Fazer Avaliação',
    btnKnow: 'Conhecer Temperamentos',
    btnMinistries: 'Descobrir Ministérios',
    btnPastoral: 'Painel Liderança Pastoral',
    guestMode: 'Entrar como Visitante',
    createAccount: 'Identificação Ministerial',
    onboardingIntro: 'Antes de iniciarmos a avaliação profunda, insira alguns dados básicos para personalizarmos seu relatório ministerial.',
    fullName: 'Nome Completo',
    email: 'E-mail',
    phone: 'Telefone (Opcional)',
    churchUnit: 'Igreja / Congregação',
    age: 'Idade',
    gender: 'Sexo (Opcional)',
    selectGender: 'Selecione',
    male: 'Masculino',
    female: 'Feminino',
    other: 'Prefiro não declarar',
    startAssessment: 'Iniciar Avaliação Dinâmica',
    fillingAssessment: 'Avaliação em Andamento',
    questionOf: 'Pergunta {current} de {total}',
    categoryTitle: 'Categoria de Diagnóstico',
    next: 'Próximo',
    back: 'Voltar',
    finish: 'Calcular DNA Ministerial',
    processingScoresTitle: 'Sondando seu DNA Ministerial',
    processingScoresSub: 'Nosso algoritmo de psicologia comportamental cristã e inteligência emocional está gerando seu mapa de temperamento...',
    generatingAiFeedback: 'Solicitando conselho pastoral especializado à IA...',
    scoresReady: 'Seu Diagnóstico Ministerial está pronto!',
    viewResultButton: 'Ver Relatório Completo',
    dominantTemperament: 'Temperamento Dominante',
    secondaryTemperament: 'Temperamento Secundário',
    elementSymbol: 'Elemento Clássico Associado',
    biblicalRelation: 'Relação com Personagem Bíblico',
    growthJourney: 'Plano de Crescimento Pessoal Diário',
    recommendations: 'Ministérios Recomendados para o seu Perfil',
    achievementsUnlocked: 'Conquistas Espirituais Desbloqueadas',
    pastoralFeedbackTitle: 'Reflexão Pastoral da IA',
    notEvaluatedYet: 'Você ainda não realizou a sua avaliação.',
    exportPdf: 'Exportar Relatório PDF',
    resetTest: 'Realizar Nova Avaliação',
    adminTitle: 'Painel da Liderança Pastoral',
    adminSubtitle: 'Audite a saúde relacional, dons de equipes e encontre pessoas ideais para os ministérios.',
    findLeaders: 'Simulador: Montar Equipe Equilibrada',
    selectMinistryTarget: 'Selecione o Ministério Alvo',
    suggestTeam: 'Sugerir Líder e Colaboradores Ideais',
    memberTable: 'Quadro de Membros Registrados',
    searchPlaceholder: 'Buscar membro por nome ou igreja...',
    allTemperaments: 'Todos os Temperamentos',
    filterByMinistry: 'Compatibilidade de Ministério',
    filterByMinEmpathy: 'Mínimo de Empatia',
    filterByMinLeadership: 'Mínimo de Liderança',
    noMembersFound: 'Nenhum membro corresponde aos filtros selecionados.',
    memberProfile: 'Perfil do Membro',
    primary: 'Primário',
    secondary: 'Secundário',
    leadership: 'Liderança',
    empathy: 'Empatia',
    suggestedRoles: 'Funções Recomendadas',
    backToHome: 'Voltar para Home',
    languageName: 'Português',
    strengths: 'Forças e Virtudes',
    weaknesses: 'Fraquezas e Riscos Emocionais',
    pastoralTips: 'Conselho do Pastor',
    whyThisMinistry: 'Por que isso combina com você',
    keyVirtues: 'Virtudes Naturais',
    risks: 'Riscos Emocionais',
    growthAreas: 'Áreas de Crescimento',
    biblicalLessons: 'Lições Práticas com {name}',
    level: 'Nível',
    totalPoints: 'Pontos Ministeriais',
    membersDistribution: 'Distribuição Coletiva de Perfis'
  },
  en: {
    appName: 'DNA Ministerial',
    appSubtitle: 'Identity, Temperaments, Spiritual Gifts, and Active Ministry Calling.',
    homeTitle: 'Discover your Ministerial DNA',
    homeSubtitle: 'Understand how God crafted your personality, your spiritual gifts, and your vocation inside the Body of Christ via an in-depth diagnosis backed by psychology and scripture.',
    btnStart: 'Start Assessment',
    btnKnow: 'Know Temperaments',
    btnMinistries: 'Explore Ministries',
    btnPastoral: 'Pastoral Leadership Panel',
    guestMode: 'Join as Guest',
    createAccount: 'Ministerial Identification',
    onboardingIntro: 'Before we begin the evaluation, please enter some basic data so we can tailor your ministerial report.',
    fullName: 'Full Name',
    email: 'Email',
    phone: 'Phone (Optional)',
    churchUnit: 'Church / Congregation',
    age: 'Age',
    gender: 'Gender (Optional)',
    selectGender: 'Select',
    male: 'Male',
    female: 'Female',
    other: 'Prefer not to say',
    startAssessment: 'Start Dynamic Assessment',
    fillingAssessment: 'Assessment in Progress',
    questionOf: 'Question {current} of {total}',
    categoryTitle: 'Diagnostic Category',
    next: 'Next',
    back: 'Back',
    finish: 'Calculate Ministerial DNA',
    processingScoresTitle: 'Probing Your Ministerial DNA',
    processingScoresSub: 'Our algorithm of Christian behavioral psychology and emotional intelligence is generating your custom map...',
    generatingAiFeedback: 'Requesting custom pastoral counseling from AI...',
    scoresReady: 'Your Ministerial Blueprint is ready!',
    viewResultButton: 'View Full Blueprint Report',
    dominantTemperament: 'Dominant Temperament',
    secondaryTemperament: 'Secondary Temperament',
    elementSymbol: 'Associated Classical Element',
    biblicalRelation: 'Biblical Character Match',
    growthJourney: 'Daily Personal Growth Blueprint',
    recommendations: 'Recommended Ministries for Your Profile',
    achievementsUnlocked: 'Unlocked Spiritual Achievements',
    pastoralFeedbackTitle: 'AI Pastoral Reflection',
    notEvaluatedYet: 'You have not done your assessment yet.',
    exportPdf: 'Export Full PDF Report',
    resetTest: 'Take New Assessment',
    adminTitle: 'Pastoral Leadership Board',
    adminSubtitle: 'Audit individual profiles, team dynamics, and find the ideal matched servants for active ministries.',
    findLeaders: 'Simulate Balanced Ministries Team',
    selectMinistryTarget: 'Select Target Ministry',
    suggestTeam: 'Suggest Ideal Leader & Collaborators',
    memberTable: 'Registered Servants Register',
    searchPlaceholder: 'Search servants by name or church...',
    allTemperaments: 'All Temperaments',
    filterByMinistry: 'Ministry Compatibility',
    filterByMinEmpathy: 'Minimum Empathy Score',
    filterByMinLeadership: 'Minimum Leadership Score',
    noMembersFound: 'No servants match the specified criteria.',
    memberProfile: 'Servant profile',
    primary: 'Primary',
    secondary: 'Secondary',
    leadership: 'Leadership',
    empathy: 'Empathy',
    suggestedRoles: 'Recommended Roles',
    backToHome: 'Back to Homepage',
    languageName: 'English',
    strengths: 'Strengths & Virtues',
    weaknesses: 'Weaknesses & Emotional Risks',
    pastoralTips: 'Pastor\'s Advice',
    whyThisMinistry: 'Why this aligns with your profile',
    keyVirtues: 'Natural Virtues',
    risks: 'Emotional Risks',
    growthAreas: 'Growth Target Areas',
    biblicalLessons: 'Practical Wisdom from {name}',
    level: 'Development Level',
    totalPoints: 'Ministerial Points',
    membersDistribution: 'Overall Temperaments Distribution'
  },
  fr: {
    appName: 'DNA Ministerial',
    appSubtitle: 'Identité, Tempéraments, Dons Spirituels et Appel Pratique de Service.',
    homeTitle: 'Découvrez votre ADN Ministériel',
    homeSubtitle: 'Découvrez comment Dieu a façonné votre personnalité, vos dons spirituels et votre service au sein du Corps de Christ grâce à un audit de psychologie et d’écritures.',
    btnStart: 'Faire l’Évaluation',
    btnKnow: 'Découvrir Tempéraments',
    btnMinistries: 'Explorer Ministères',
    btnPastoral: 'Conseil de Gouvernance Pastorale',
    guestMode: 'Entrer en Anonyme',
    createAccount: 'Identification Ministérielle',
    onboardingIntro: 'Avant de commencer, merci de renseigner quelques coordonnées pour personnaliser vos résultats.',
    fullName: 'Nom Complet',
    email: 'E-mail',
    phone: 'Téléphone (Optionnel)',
    churchUnit: 'Paroisse / Église',
    age: 'Âge',
    gender: 'Sexe (Optionnel)',
    selectGender: 'Sélectionner',
    male: 'Masculin',
    female: 'Féminin',
    other: 'Ne pas spécifier',
    startAssessment: 'Lancer l’Évaluation Dynamique',
    fillingAssessment: 'Évaluation en cours...',
    questionOf: 'Question {current} sur {total}',
    categoryTitle: 'Domaine Diagnostique',
    next: 'Suivant',
    back: 'Retour',
    finish: 'Calculer l’ADN Ministériel',
    processingScoresTitle: 'Analyse d’ADN Ministériel',
    processingScoresSub: 'Notre algorithme de psychologie chrétienne calcule la répartition de vos tempéraments...',
    generatingAiFeedback: 'Génération de conseils pastoraux par l’intelligence artificielle...',
    scoresReady: 'Vos résultats d’ADN spirituel sont disponibles !',
    viewResultButton: 'Visualiser le Bilan Complet',
    dominantTemperament: 'Tempérament Principal',
    secondaryTemperament: 'Tempérament Secondaire',
    elementSymbol: 'Élément Originel Associé',
    biblicalRelation: 'Association Biblique Inspirante',
    growthJourney: 'Parcours Personnel d’Épanouissement',
    recommendations: 'Vos Ministères de Prédilection',
    achievementsUnlocked: 'Distinctions Spirituelles Obtenues',
    pastoralFeedbackTitle: 'Réflection Spirituelle IA',
    notEvaluatedYet: 'Vous n’avez pas encore passé d’évaluation.',
    exportPdf: 'Télécharger le Bilan PDF',
    resetTest: 'Repasser le Test',
    adminTitle: 'Espace de Leadership Pastoral',
    adminSubtitle: 'Analysez les profils d’engagements, cultivez les dons et composez des équipes équilibrées.',
    findLeaders: 'Planifier des Équipes Équilibrées',
    selectMinistryTarget: 'Sélectionner le Ministère Visé',
    suggestTeam: 'Suggérer Leader & Conseillers Idéaux',
    memberTable: 'Registre des Visages de l’Église',
    searchPlaceholder: 'Chercher par nom, paroisse ou attribut...',
    allTemperaments: 'Tous les tempéraments',
    filterByMinistry: 'Adéquation au Ministère',
    filterByMinEmpathy: 'Seuil Minimum d’Empathie',
    filterByMinLeadership: 'Seuil Minimum de Leadership',
    noMembersFound: 'Aucun enregistrement ne correspond aux filtres.',
    memberProfile: 'Fiche du Membre',
    primary: 'Principal',
    secondary: 'Seconde',
    leadership: 'Dirigeant',
    empathy: 'Sensible',
    suggestedRoles: 'Recommandations d’affectations',
    backToHome: 'Retour à l’Accueil',
    languageName: 'Français',
    strengths: 'Forces & Vertus Innées',
    weaknesses: 'Faiblesses & Risques Comportementaux',
    pastoralTips: 'Conseil de Sagesse',
    whyThisMinistry: 'Pourquoi cela vous correspond',
    keyVirtues: 'Vertus Naturelles',
    risks: 'Risques Émotionnels',
    growthAreas: 'Chantiers de Progrès',
    biblicalLessons: 'Enseignements tirés de {name}',
    level: 'Degré d’Accomplissement',
    totalPoints: 'Points Ministériels accumulés',
    membersDistribution: 'Distribution d’ADN Collectif'
  }
};
