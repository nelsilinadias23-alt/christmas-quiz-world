/* ===== CHRISTMAS QUIZ WORLD – QUESTIONS DATABASE ===== */
/* 80 perguntas originais em português europeu – 10 por categoria */

const QUESTIONS = {
  filmes: {
    name: "🎬 Filmes e Séries de Natal",
    questions: [
      {
        q: "Para onde ia a família de Kevin em 'Sozinho em Casa'?",
        options: ["Paris", "Londres", "Roma", "Nova Iorque"],
        correct: 0,
        explain: "A família McCallister ia para Paris. Kevin fica sozinho em Chicago.",
        difficulty: "easy"
      },
      {
        q: "Como se chama o personagem de Jim Carrey no filme 'O Grinch'?",
        options: ["O Grinch de Whoville", "The Grinch", "Max o Grinch", "Não tem nome próprio"],
        correct: 1,
        explain: "É simplesmente conhecido como 'The Grinch'.",
        difficulty: "easy"
      },
      {
        q: "O que John McClane escreve numa camisa em 'Die Hard'?",
        options: ["Now I have a machine gun", "Ho Ho Ho", "Yippee-ki-yay", "Welcome to the party"],
        correct: 0,
        explain: "Escreve 'Now I have a machine gun. Ho-ho-ho.' – uma das cenas mais icónicas.",
        difficulty: "medium"
      },
      {
        q: "Que filme de Natal de 1946 só ficou famoso muitos anos depois?",
        options: ["It's a Wonderful Life", "Miracle on 34th Street", "White Christmas", "A Christmas Carol"],
        correct: 0,
        explain: "'It's a Wonderful Life' perdeu dinheiro em 1946. Tornou-se clássico quando os direitos caducaram e a TV o passou grátis.",
        difficulty: "medium"
      },
      {
        q: "Que profissão tem o personagem de Hugh Grant em 'Love Actually'?",
        options: ["Primeiro-Ministro", "Escritor", "Jornalista", "Ator"],
        correct: 0,
        explain: "Hugh Grant interpreta o Primeiro-Ministro do Reino Unido.",
        difficulty: "easy"
      },
      {
        q: "Qual destes filmes não se passa no Natal?",
        options: ["The Holiday", "Elf", "Groundhog Day", "The Polar Express"],
        correct: 2,
        explain: "'Groundhog Day' (O Feitiço do Tempo) é sobre o Dia da Marmota, em fevereiro.",
        difficulty: "easy"
      },
      {
        q: "Quem é o personagem principal de 'O Estranho Mundo de Jack'?",
        options: ["Jack Skellington", "Oogie Boogie", "Sally", "Zero"],
        correct: 0,
        explain: "Jack Skellington, o Rei do Halloween, tenta 'melhorar' o Natal.",
        difficulty: "easy"
      },
      {
        q: "Quem faz o papel de Jovie no filme 'Elf'?",
        options: ["Zooey Deschanel", "Kate Winslet", "Cameron Diaz", "Reese Witherspoon"],
        correct: 0,
        explain: "Zooey Deschanel interpreta Jovie, a colega de trabalho de que Buddy se apaixona.",
        difficulty: "medium"
      },
      {
        q: "Quantos fantasmas visitam Scrooge em 'Um Conto de Natal'?",
        options: ["3", "4", "2", "5"],
        correct: 1,
        explain: "O fantasma de Jacob Marley + os três Fantasmas do Natal (Passado, Presente e Futuro) = 4.",
        difficulty: "medium"
      },
      {
        q: "Como se chama a cidade para onde vai o comboio em 'Polar Express'?",
        options: ["Não tem nome específico", "North Pole City", "Christmas Town", "Whoville"],
        correct: 0,
        explain: "O destino é o Polo Norte, mas a cidade em si não recebe um nome próprio no filme.",
        difficulty: "hard"
      }
    ]
  },

  musicas: {
    name: "🎵 Músicas e Canções Natalícias",
    questions: [
      {
        q: "Qual é a música de Natal mais vendida de sempre?",
        options: ["White Christmas – Bing Crosby", "All I Want for Christmas Is You", "Last Christmas", "Jingle Bells"],
        correct: 0,
        explain: "'White Christmas' de Bing Crosby vendeu mais de 50 milhões de cópias.",
        difficulty: "medium"
      },
      {
        q: "Quem canta e escreveu 'All I Want for Christmas Is You'?",
        options: ["Mariah Carey", "Whitney Houston", "Celine Dion", "Britney Spears"],
        correct: 0,
        explain: "Mariah Carey escreveu e lançou o tema em 1994. É um fenómeno anual.",
        difficulty: "easy"
      },
      {
        q: "Que música foi tocada no espaço em 1965?",
        options: ["Jingle Bells", "Silent Night", "White Christmas", "Rudolph the Red-Nosed Reindeer"],
        correct: 0,
        explain: "Os astronautas da Gemini 6 tocaram 'Jingle Bells' com uma harmónica e sinos.",
        difficulty: "hard"
      },
      {
        q: "Quantas prendas são oferecidas ao todo na música 'The Twelve Days of Christmas'?",
        options: ["364", "78", "184", "220"],
        correct: 0,
        explain: "Somando todas as prendas de todos os dias (1+2+...+12 e as repetições) chega-se a 364 prendas no total.",
        difficulty: "hard"
      },
      {
        q: "Quem criou a melodia de 'Noite Feliz'?",
        options: ["Franz Xaver Gruber", "Mozart", "Beethoven", "Johann Strauss"],
        correct: 0,
        explain: "Franz Xaver Gruber compôs a melodia em 1818; a letra é de Joseph Mohr.",
        difficulty: "medium"
      },
      {
        q: "Que banda lançou 'Last Christmas' em 1984?",
        options: ["Wham!", "Duran Duran", "Culture Club", "Spandau Ballet"],
        correct: 0,
        explain: "George Michael e Andrew Ridgeley (Wham!) lançaram o clássico em 1984.",
        difficulty: "easy"
      },
      {
        q: "Em que ano foi lançada 'Jingle Bells'?",
        options: ["1857", "1890", "1920", "1942"],
        correct: 0,
        explain: "A canção foi publicada em 1857 sob o título 'One Horse Open Sleigh'.",
        difficulty: "hard"
      },
      {
        q: "Qual destas músicas não é uma canção de Natal?",
        options: ["My Way – Frank Sinatra", "Have Yourself a Merry Little Christmas", "The Christmas Song", "Winter Wonderland"],
        correct: 0,
        explain: "'My Way' é um standard de Sinatra, não uma canção de Natal.",
        difficulty: "easy"
      },
      {
        q: "Quem cantou primeiro 'Rockin' Around the Christmas Tree'?",
        options: ["Brenda Lee", "Elvis Presley", "Chuck Berry", "Connie Francis"],
        correct: 0,
        explain: "Brenda Lee gravou o tema em 1958, com apenas 13 anos.",
        difficulty: "medium"
      },
      {
        q: "Qual destas é uma canção tradicional de Natal portuguesa?",
        options: ["Não existe essa letra famosa", "Ó Ramo Verde", "Natal dos Simples", "Canção de Natal"],
        correct: 0,
        explain: "Não há uma canção portuguesa tradicional com essa abertura específica tão conhecida. As mais comuns são 'Natal dos Simples' ou temas religiosos.",
        difficulty: "hard"
      }
    ]
  },

  tradicoes: {
    name: "🎄 Tradições e Costumes de Natal",
    questions: [
      {
        q: "Em que país é comum comer KFC no Natal?",
        options: ["Japão", "Coreia do Sul", "China", "Tailândia"],
        correct: 0,
        explain: "Uma campanha de marketing dos anos 70 tornou o KFC uma tradição natalícia no Japão.",
        difficulty: "medium"
      },
      {
        q: "O que diz a tradição sobre beijar alguém debaixo do visco?",
        options: ["Beijá-lo/a", "Oferecer um presente", "Dizer 'Feliz Natal'", "Fazer um pedido"],
        correct: 0,
        explain: "A tradição do beijo debaixo do visgo vem de costumes nórdicos e celtas antigos.",
        difficulty: "easy"
      },
      {
        q: "Que festa romana influenciou algumas tradições de Natal?",
        options: ["Saturnália", "Lupercalia", "Bacanal", "Floralia"],
        correct: 0,
        explain: "A Saturnália (dezembro) tinha banquetes, troca de presentes e liberdade temporária de escravos.",
        difficulty: "medium"
      },
      {
        q: "Em que século a árvore de Natal se tornou popular no Reino Unido e nos EUA?",
        options: ["Século XIX", "Século XVII", "Século XVIII", "Século XX"],
        correct: 0,
        explain: "A rainha Vitória e o príncipe Alberto popularizaram a árvore na década de 1840.",
        difficulty: "medium"
      },
      {
        q: "Em que dia se celebra o Dia de Reis?",
        options: ["6 de janeiro", "25 de dezembro", "1 de janeiro", "12 de dezembro"],
        correct: 0,
        explain: "A Epifania celebra a visita dos Magos e marca o fim do período natalício em muitos países.",
        difficulty: "easy"
      },
      {
        q: "Quem criou o 'Christmas cracker' inglês?",
        options: ["Tom Smith", "Charles Dickens", "Henry Cole", "Prince Albert"],
        correct: 0,
        explain: "O confeiteiro londrino Tom Smith inventou o cracker por volta de 1847.",
        difficulty: "hard"
      },
      {
        q: "Que tradição portuguesa acontece na noite de 24 de dezembro?",
        options: ["Consoada e Missa do Galo", "Abrir todos os presentes à meia-noite", "Fazer fogueiras na rua", "Comer apenas doce"],
        correct: 0,
        explain: "A Consoada (jantar de véspera) seguida da Missa do Galo é a tradição principal.",
        difficulty: "easy"
      },
      {
        q: "Qual é a planta de Natal, vermelha e verde, que vem do México?",
        options: ["Poinsétia (Flor-do-Natal)", "Azevinho", "Visgo", "Pinheiro-silvestre"],
        correct: 0,
        explain: "A poinsétia (Euphorbia pulcherrima) foi introduzida nos EUA por Joel Poinsett.",
        difficulty: "medium"
      },
      {
        q: "Em que ano o Natal passou a ser feriado nos Estados Unidos?",
        options: ["1870", "1776", "1865", "1901"],
        correct: 0,
        explain: "O presidente Ulysses S. Grant assinou a lei em 1870.",
        difficulty: "hard"
      },
      {
        q: "De onde vem o nome 'Xmas'?",
        options: ["O 'X' representa a letra grega Chi (Χ), início de Christos", "Abreviação de 'Christmas'", "Símbolo medieval de Cristo", "Erro de tipografia antigo"],
        correct: 0,
        explain: "Chi (Χ) é a primeira letra de Χριστός (Christos) em grego.",
        difficulty: "hard"
      }
    ]
  },

  mundo: {
    name: "🌍 Natal pelo Mundo",
    questions: [
      {
        q: "Em que cidade da Finlândia fica a casa do Pai Natal?",
        options: ["Rovaniemi", "Helsínquia", "Turku", "Tampere"],
        correct: 0,
        explain: "Rovaniemi, na Lapónia, é considerada a 'cidade oficial' do Pai Natal.",
        difficulty: "medium"
      },
      {
        q: "Em que país o Pai Natal é chamado 'Joulupukki'?",
        options: ["Finlândia", "Suécia", "Noruega", "Dinamarca"],
        correct: 0,
        explain: "Joulupukki é o nome finlandês do Pai Natal.",
        difficulty: "hard"
      },
      {
        q: "Quantos Yule Lads visitam as crianças na Islândia?",
        options: ["13", "7", "9", "12"],
        correct: 0,
        explain: "Os 13 Yule Lads (jólasveinar) visitam uma por noite nos 13 dias antes do Natal.",
        difficulty: "hard"
      },
      {
        q: "Em que país o Dia de Reis é muito importante?",
        options: ["Espanha e vários países da América Latina", "Itália", "França", "Alemanha"],
        correct: 0,
        explain: "Em Espanha e na América Latina, o 6 de janeiro é o grande dia de prendas para muitas crianças.",
        difficulty: "easy"
      },
      {
        q: "Que país oferece a árvore de Natal de Trafalgar Square, em Londres?",
        options: ["Noruega", "Suécia", "Dinamarca", "Finlândia"],
        correct: 0,
        explain: "Desde 1947 a Noruega oferece a árvore em agradecimento pelo apoio britânico na II Guerra Mundial.",
        difficulty: "medium"
      },
      {
        q: "Em que oceano fica a Ilha Christmas?",
        options: ["Oceano Índico", "Oceano Pacífico", "Oceano Atlântico", "Oceano Ártico"],
        correct: 0,
        explain: "Christmas Island fica no Oceano Índico, a sul de Java.",
        difficulty: "hard"
      },
      {
        q: "O que é um 'Weihnachtsmarkt' na Alemanha?",
        options: ["Mercado de Natal", "Árvore de Natal", "Doce típico", "Cântico"],
        correct: 0,
        explain: "Os Weihnachtsmärkte são os famosos mercados de Natal alemães.",
        difficulty: "easy"
      },
      {
        q: "Em que país a Befana leva presentes às crianças?",
        options: ["Itália", "Grécia", "Portugal", "Roménia"],
        correct: 0,
        explain: "A Befana voa na vassoura e deixa prendas nas meias na noite de 5 para 6 de janeiro.",
        difficulty: "medium"
      },
      {
        q: "Que peixe é tradicional comer no Natal na República Checa?",
        options: ["Comer carpa de Natal", "Pescar à meia-noite", "Oferecer peixe vivo", "Fazer sopa de peixe apenas"],
        correct: 0,
        explain: "A carpa frita é o prato principal da consoada checa.",
        difficulty: "hard"
      },
      {
        q: "Em que país as crianças deixam sapatos à janela para São Nicolau?",
        options: ["Países Baixos e Bélgica", "França apenas", "Reino Unido", "Espanha"],
        correct: 0,
        explain: "Sinterklaas (São Nicolau) é celebrado a 5/6 de dezembro nos Países Baixos e Bélgica.",
        difficulty: "medium"
      }
    ]
  },

  painatal: {
    name: "🎅 Curiosidades sobre o Pai Natal",
    questions: [
      {
        q: "Como se chamava o santo que inspirou o Pai Natal e onde nasceu?",
        options: ["São Nicolau, na atual Turquia", "São Basílio, na Grécia", "São Francisco, em Itália", "São Patrício, na Irlanda"],
        correct: 0,
        explain: "São Nicolau foi bispo de Mira (atual Turquia) no século IV.",
        difficulty: "medium"
      },
      {
        q: "Que empresa ajudou a tornar famosa a imagem do Pai Natal de fato vermelho?",
        options: ["Coca-Cola", "Pepsi", "Macy's", "Sears"],
        correct: 0,
        explain: "Os anúncios da Coca-Cola com Haddon Sundblom fixaram a imagem do Santa vermelho e branco.",
        difficulty: "easy"
      },
      {
        q: "Quantas renas puxam o trenó do Pai Natal, sem contar com Rudolph?",
        options: ["8", "6", "9", "7"],
        correct: 0,
        explain: "Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner e Blitzen – 8 renas.",
        difficulty: "easy"
      },
      {
        q: "Que empresa criou Rudolph, a rena do nariz vermelho?",
        options: ["Montgomery Ward", "Coca-Cola", "Sears", "Macy's"],
        correct: 0,
        explain: "Robert L. May criou Rudolph para um livrinho promocional da Montgomery Ward.",
        difficulty: "hard"
      },
      {
        q: "Qual é a morada do Pai Natal indicada pelos correios dos EUA?",
        options: ["123 Elf Road, North Pole, 88888", "1 Santa Lane, North Pole", "Christmas Avenue, Alaska", "Não existe morada oficial"],
        correct: 0,
        explain: "Os correios americanos usam 123 Elf Road, North Pole, 88888 para cartas ao Pai Natal.",
        difficulty: "hard"
      },
      {
        q: "Em que estado dos EUA existe uma cidade chamada North Pole?",
        options: ["Alasca", "Minnesota", "Michigan", "Vermont"],
        correct: 0,
        explain: "North Pole, no Alasca, tem cerca de 2.000 habitantes e uma forte temática natalícia.",
        difficulty: "medium"
      },
      {
        q: "Como se chama a mulher do Pai Natal?",
        options: ["Mrs. Claus", "Mary Christmas", "Holly", "Não tem nome fixo"],
        correct: 0,
        explain: "É simplesmente conhecida como Mrs. Claus.",
        difficulty: "easy"
      },
      {
        q: "Segundo a pergunta, quantos presentes o Pai Natal teria de entregar numa noite?",
        options: ["Centenas de milhões", "Alguns milhões", "Milhares", "Impossível de estimar"],
        correct: 0,
        explain: "Estimativas brincalhonas apontam para centenas de milhões de lares – daí a magia!",
        difficulty: "medium"
      },
      {
        q: "De que cor eram algumas roupas antigas de São Nicolau?",
        options: ["Verde ou vermelho bispo", "Apenas vermelho", "Azul", "Branco"],
        correct: 0,
        explain: "Antes da Coca-Cola, São Nicolau aparecia frequentemente de verde, vermelho ou outras cores de bispo.",
        difficulty: "hard"
      },
      {
        q: "Em que livro aparecem os nomes das oito renas do Pai Natal?",
        options: ["A Visit from St. Nicholas (The Night Before Christmas)", "A Christmas Carol", "The Polar Express", "Rudolph the Red-Nosed Reindeer"],
        correct: 0,
        explain: "O poema de Clement Clarke Moore (1823) introduziu os nomes das renas.",
        difficulty: "hard"
      }
    ]
  },

  gastronomia: {
    name: "🍪 Gastronomia Natalícia",
    questions: [
      {
        q: "Como se chama o bolo de Natal em forma de tronco?",
        options: ["Bûche de Noël", "Panettone", "Stollen", "Yule Log Cake"],
        correct: 0,
        explain: "Bûche de Noël é o nome francês clássico do tronco de Natal.",
        difficulty: "medium"
      },
      {
        q: "O que é o recheio dos tradicionais 'mince pies' britânicos?",
        options: ["Uma mistura de frutas secas, especiarias e por vezes suet (sem carne)", "Carne picada temperada", "Doce de maçã", "Pasta de amêndoa"],
        correct: 0,
        explain: "Originalmente tinha carne; hoje é quase sempre uma mistura doce de frutas e especiarias.",
        difficulty: "medium"
      },
      {
        q: "Qual é o nome do pão doce italiano típico do Natal?",
        options: ["Panettone", "Pandoro", "Torrone", "Panforte"],
        correct: 0,
        explain: "O panettone é o clássico de Milão, alto e com frutas cristalizadas.",
        difficulty: "easy"
      },
      {
        q: "Qual é um doce de Natal português feito com ovos e açúcar?",
        options: ["Bolo-rei / Bolo-rainha e rabanadas", "Apenas o bolo-rei", "Sonhos", "Filhoses"],
        correct: 0,
        explain: "Bolo-rei (ou rainha) e rabanadas são os grandes clássicos da mesa portuguesa.",
        difficulty: "easy"
      },
      {
        q: "Que bebida quente com especiarias é comum no Natal em alguns países?",
        options: ["Mulled wine / Vinho quente (e wassail)", "Eggnog apenas", "Chocolate quente", "Cidra normal"],
        correct: 0,
        explain: "O vinho quente (Glühwein, mulled wine) e o wassail são clássicos de inverno.",
        difficulty: "easy"
      },
      {
        q: "O que é o 'Stollen' alemão?",
        options: ["Pão doce alemão de Natal com frutas e marzipan", "Bolo francês", "Biscoito sueco", "Doce polaco de mel"],
        correct: 0,
        explain: "O Christstollen é o pão de frutas alemão, muitas vezes com recheio de massa de amêndoa.",
        difficulty: "medium"
      },
      {
        q: "Que ingredientes são usados no 'eggnog' tradicional?",
        options: ["Ovos, leite/nata, açúcar e álcool (rum ou brandy)", "Apenas leite e canela", "Chocolate e natas", "Cidra e ovos"],
        correct: 0,
        explain: "O eggnog clássico leva gemas, leite ou nata, açúcar e normalmente uma bebida espirituosa.",
        difficulty: "medium"
      },
      {
        q: "Em que país o torrão chamado 'turrón' é um doce típico de Natal?",
        options: ["Espanha", "Itália", "Portugal", "México"],
        correct: 0,
        explain: "O turrón de Jijona e Alicante é o grande clássico espanhol de Natal.",
        difficulty: "easy"
      },
      {
        q: "Qual destes doces não é típico do Natal português?",
        options: ["Pastel de nata", "Bolo-rei", "Rabanadas", "Filhoses"],
        correct: 0,
        explain: "O pastel de nata é de todo o ano (e de Belém); os outros são fortemente associados ao Natal.",
        difficulty: "easy"
      },
      {
        q: "Quantos bastões de açúcar a empresa Spangler diz fazer por dia?",
        options: ["2,7 milhões", "500 mil", "10 milhões", "100 mil"],
        correct: 0,
        explain: "A fabricante americana Spangler afirma produzir cerca de 2,7 milhões de candy canes por dia.",
        difficulty: "hard"
      }
    ]
  },

  gerais: {
    name: "🧠 Conhecimentos Gerais",
    questions: [
      {
        q: "Em que ano foi criado o primeiro cartão de Natal comercial?",
        options: ["1843", "1860", "1901", "1822"],
        correct: 0,
        explain: "Sir Henry Cole encomendou o primeiro cartão de Natal comercial em 1843.",
        difficulty: "medium"
      },
      {
        q: "Que rei inglês é associado à tradição de comer peru no Natal?",
        options: ["Henrique VIII", "Isabel I", "Vitória", "Eduardo VII"],
        correct: 0,
        explain: "Henrique VIII é frequentemente associado à introdução do peru como prato de festa.",
        difficulty: "hard"
      },
      {
        q: "Quantos anos demora uma árvore de Natal a crescer até cerca de 2 metros?",
        options: ["7 anos", "3 anos", "12 anos", "5 anos"],
        correct: 0,
        explain: "Uma árvore típica de 1,8–2 m demora cerca de 7 anos a crescer.",
        difficulty: "medium"
      },
      {
        q: "Que presidente dos EUA tornou o Natal um feriado nacional?",
        options: ["Ulysses S. Grant", "Abraham Lincoln", "Theodore Roosevelt", "Franklin D. Roosevelt"],
        correct: 0,
        explain: "Ulysses S. Grant em 1870.",
        difficulty: "hard"
      },
      {
        q: "Que país lançou o primeiro selo de Natal?",
        options: ["Canadá (em 1898)", "Reino Unido", "Estados Unidos", "Alemanha"],
        correct: 0,
        explain: "O Canadá emitiu o primeiro selo de Natal em 1898 com a inscrição 'Xmas 1898'.",
        difficulty: "hard"
      },
      {
        q: "Em que ano foi colocada a primeira árvore de Natal no Rockefeller Center?",
        options: ["1931", "1945", "1950", "1929"],
        correct: 0,
        explain: "A primeira árvore (não oficial) foi colocada por trabalhadores da construção em 1931.",
        difficulty: "hard"
      },
      {
        q: "Quem criou as primeiras luzes elétricas de Natal?",
        options: ["Edward H. Johnson (assistente de Edison)", "Thomas Edison diretamente", "Nikola Tesla", "George Westinghouse"],
        correct: 0,
        explain: "Edward H. Johnson, colega de Edison, criou a primeira árvore com luzes elétricas em 1882.",
        difficulty: "hard"
      },
      {
        q: "De que palavra vem o nome 'Noel'?",
        options: ["Vem do latim 'natalis' (nascimento)", "Significa 'noite' em francês antigo", "É uma abreviação de 'Noël'", "Nome de um santo"],
        correct: 0,
        explain: "Noel deriva do latim 'natalis', referente ao nascimento de Cristo.",
        difficulty: "medium"
      },
      {
        q: "Em que dia se celebra o Dia de Santo Estêvão?",
        options: ["26 de dezembro", "25 de dezembro", "6 de janeiro", "1 de dezembro"],
        correct: 0,
        explain: "A canção 'Good King Wenceslas' refere-se ao Dia de Santo Estêvão, 26 de dezembro.",
        difficulty: "medium"
      },
      {
        q: "Quantas aves aparecem ao todo na música 'The Twelve Days of Christmas'?",
        options: ["184", "364", "78", "12"],
        correct: 0,
        explain: "Somando partridges, doves, hens, calling birds, geese e swans em todos os dias chega-se a 184 aves.",
        difficulty: "hard"
      }
    ]
  },

  cultura: {
    name: "🎁 Desafios e Cultura Pop",
    questions: [
      {
        q: "Qual é a frase mais conhecida de John McClane em 'Die Hard'?",
        options: ["Yippee-ki-yay, motherf***er", "I'll be back", "Hasta la vista", "Come with me if you want to live"],
        correct: 0,
        explain: "A frase tornou-se um dos maiores catchphrases do cinema de ação.",
        difficulty: "easy"
      },
      {
        q: "Como se chama o feriado criado na série 'Seinfeld'?",
        options: ["Festivus", "Festivus for the Rest of Us", "Seinfeld Day", "Holiday for the Rest"],
        correct: 0,
        explain: "Festivus, celebrado a 23 de dezembro, foi popularizado pelo episódio de Seinfeld.",
        difficulty: "medium"
      },
      {
        q: "Qual é o nome do episódio de Natal mais conhecido de 'The Office'?",
        options: ["A várias festas, mas o 'Christmas Party' da 2.ª temporada é icónico", "Apenas um episódio", "Não há especial de Natal", "O episódio do secret Santa"],
        correct: 0,
        explain: "Vários episódios de Natal; o da 2.ª temporada com o secret Santa e a festa é um dos mais lembrados.",
        difficulty: "medium"
      },
      {
        q: "Que personagem de 'Friends' está ligado à criação de um feriado próprio?",
        options: ["Chandler (não)", "Nenhum odeia de forma fixa, mas há episódios temáticos", "Ross", "Joey"],
        correct: 1,
        explain: "Friends tem vários episódios de Natal, mas nenhum personagem principal tem um 'anti-Natal' permanente como tema central.",
        difficulty: "hard"
      },
      {
        q: "Em que filme Clark Griswold tenta encher a casa de luzes de Natal?",
        options: ["National Lampoon's Christmas Vacation", "Home Alone", "The Santa Clause", "Jingle All the Way"],
        correct: 0,
        explain: "Chevy Chase como Clark Griswold na clássica 'Christmas Vacation'.",
        difficulty: "easy"
      },
      {
        q: "Como se chama o elfo de 'Rudolph' que quer ser dentista?",
        options: ["Hermey", "Buddy", "Keebler", "Sparky"],
        correct: 0,
        explain: "Hermey o elfo prefere odontologia a fazer brinquedos.",
        difficulty: "hard"
      },
      {
        q: "Quem interpreta Scrooge em 'The Muppet Christmas Carol'?",
        options: ["Michael Caine", "Steve Martin", "Bill Murray", "Jim Carrey"],
        correct: 0,
        explain: "Michael Caine faz de Scrooge rodeado pelos Muppets.",
        difficulty: "medium"
      },
      {
        q: "Que videojogo tem eventos ou mapas especiais de Natal?",
        options: ["Vários (Fortnite, Among Us, etc.), mas 'Among Us' tem skins e mapas de inverno", "Apenas Minecraft", "Só GTA", "Nenhum"],
        correct: 0,
        explain: "Muitos jogos modernos lançam eventos e skins de Natal; Among Us e Fortnite são exemplos populares entre jovens adultos.",
        difficulty: "easy"
      },
      {
        q: "Qual destas frases aparece no filme 'Elf'?",
        options: ["Smiling's my favorite", "I love lamp", "This is the way", "Winter is coming"],
        correct: 0,
        explain: "Buddy (Will Ferrell) diz várias vezes 'Smiling's my favorite'.",
        difficulty: "easy"
      },
      {
        q: "O que está Billy Mack a tentar promover em 'Love Actually'?",
        options: ["Um single de Natal", "Um álbum de rock", "Um filme", "Um livro"],
        correct: 0,
        explain: "Billy Mack promove o seu single de Natal 'Christmas Is All Around'.",
        difficulty: "medium"
      }
    ]
  }
};

/* Helper: get all questions flattened */
function getAllQuestions() {
  const all = [];
  Object.keys(QUESTIONS).forEach(key => {
    QUESTIONS[key].questions.forEach(q => {
      all.push({ ...q, categoryKey: key, categoryName: QUESTIONS[key].name });
    });
  });
  return all;
}

/* Get questions by category and difficulty filter */
function getQuestionsForGame(categoryKey, difficulty, count = 10) {
  let pool = [];
  if (categoryKey === "all" || categoryKey === "surprise") {
    pool = getAllQuestions();
  } else {
    pool = QUESTIONS[categoryKey].questions.map(q => ({
      ...q,
      categoryKey,
      categoryName: QUESTIONS[categoryKey].name
    }));
  }

  // O jogo passa a privilegiar perguntas fáceis.
  // Se uma categoria não tiver perguntas fáceis suficientes, completa com perguntas médias.
  if (categoryKey !== "surprise") {
    const easyQuestions = pool.filter(q => q.difficulty === "easy");
    const mediumQuestions = pool.filter(q => q.difficulty === "medium");
    pool = easyQuestions.concat(mediumQuestions);
  }

  // Embaralha a ordem das perguntas em cada partida.
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, count);
}
