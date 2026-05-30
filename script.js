// ===== Banco de perguntas "Você Prefere?" =====
const PERGUNTAS_BASE = [
  { a: { e: "🍔", t: "comida com gosto de cocô" }, b: { e: "💩", t: "cocô com gosto de comida" } },
  { a: { e: "🗣️", t: "falar tudo que pensa em voz alta" }, b: { e: "🧠", t: "ouvir o que todo mundo pensa de você" } },
  { a: { e: "😴", t: "dormir 12h mas acordar sempre cansado" }, b: { e: "⚡", t: "dormir 3h e acordar zerado" } },
  { a: { e: "🦷", t: "espirrar e soltar um dente toda vez" }, b: { e: "💨", t: "peidar alto sempre que rir" } },
  { a: { e: "📵", t: "perder todas as suas fotos pra sempre" }, b: { e: "💬", t: "vazar todas as suas conversas pra todo mundo" } },
  { a: { e: "🐍", t: "ter braços de cobra" }, b: { e: "🐘", t: "ter nariz de elefante" } },
  { a: { e: "🤡", t: "ser temido por todos" }, b: { e: "🥴", t: "ser motivo de piada de todos" } },
  { a: { e: "🚿", t: "tomar banho só de água gelada pra sempre" }, b: { e: "🔥", t: "tomar banho só de água fervendo pra sempre" } },
  { a: { e: "👃", t: "ter um chulé que ninguém aguenta" }, b: { e: "😮‍💨", t: "ter um bafo que derruba uma mosca" } },
  { a: { e: "💸", t: "ser rico mas odiado" }, b: { e: "🤗", t: "ser pobre mas amado por todos" } },
  { a: { e: "🪦", t: "saber exatamente quando vai morrer" }, b: { e: "🎲", t: "saber exatamente como vai morrer" } },
  { a: { e: "🐀", t: "comer um rato vivo" }, b: { e: "🪳", t: "comer 100 baratas mortas" } },
  { a: { e: "📢", t: "todo pensamento seu vira post público" }, b: { e: "🎥", t: "sua vida toda é transmitida ao vivo" } },
  { a: { e: "🤧", t: "ter sempre uma meleca pendurada no nariz" }, b: { e: "🦠", t: "ter sempre um restinho de comida no dente" } },
  { a: { e: "😭", t: "chorar toda vez que mente" }, b: { e: "🤥", t: "seu nariz crescer toda vez que mente" } },
  { a: { e: "🧦", t: "usar meia molhada o dia todo" }, b: { e: "🩲", t: "usar cueca/calcinha apertada o dia todo" } },
  { a: { e: "👅", t: "lamber o chão do ônibus" }, b: { e: "🚽", t: "beber a água da privada (limpa)" } },
  { a: { e: "🔇", t: "nunca mais ouvir música" }, b: { e: "📴", t: "nunca mais usar internet" } },
  { a: { e: "🐢", t: "andar pra sempre na velocidade de uma tartaruga" }, b: { e: "🌀", t: "ficar tonto pra sempre quando anda rápido" } },
  { a: { e: "👻", t: "ser invisível mas pelado o tempo todo" }, b: { e: "🦸", t: "voar mas gritando feito doido o tempo todo" } },
  { a: { e: "🍕", t: "só comer pizza fria o resto da vida" }, b: { e: "🥦", t: "só comer brócolis o resto da vida" } },
  { a: { e: "😬", t: "ter o riso mais irritante do mundo" }, b: { e: "🐗", t: "ter o ronco mais alto do mundo" } },
  { a: { e: "🧴", t: "tomar banho de maionese todo dia" }, b: { e: "🐟", t: "cheirar a peixe podre pra sempre" } },
  { a: { e: "📚", t: "esquecer tudo que aprendeu na escola" }, b: { e: "👶", t: "esquecer o nome de todos que você conhece" } },
  { a: { e: "🦶", t: "ter pés do tamanho de pranchas" }, b: { e: "🤏", t: "ter mãos do tamanho de uma criança" } },
  { a: { e: "🍝", t: "comer macarrão com a mão pra sempre" }, b: { e: "🍲", t: "comer sopa com garfo pra sempre" } },
  { a: { e: "😤", t: "soltar um peido sonoro toda vez que beija alguém" }, b: { e: "🤢", t: "arrotar na cara de quem você gosta sempre" } },
  { a: { e: "🩹", t: "ter sempre uma espinha gigante no nariz" }, b: { e: "🧓", t: "ter rugas de velho aos 20 anos" } },
  { a: { e: "🐶", t: "latir toda vez que fica nervoso" }, b: { e: "🐱", t: "miar toda vez que fica feliz" } },
  { a: { e: "💀", t: "viver só mais 1 ano mas perfeito" }, b: { e: "🧟", t: "viver 100 anos mas tudo dando errado" } },
  { a: { e: "🤐", t: "nunca mais poder mentir" }, b: { e: "🙊", t: "nunca mais poder contar a verdade" } },
  { a: { e: "👁️", t: "ter um olho gigante no meio da testa" }, b: { e: "👂", t: "ter orelhas que chegam no chão" } },
  { a: { e: "🩸", t: "suar sangue quando se esforça" }, b: { e: "😢", t: "chorar leite toda vez que se emociona" } },
  { a: { e: "🚗", t: "ir pro trabalho pelado todo dia" }, b: { e: "🎤", t: "cantar tudo que fala em público" } },
  { a: { e: "🦟", t: "ser picado por 1000 mosquitos agora" }, b: { e: "🐝", t: "levar 1 ferroada de abelha na língua" } },
  { a: { e: "🧊", t: "viver onde é sempre -20°C" }, b: { e: "🏜️", t: "viver onde é sempre 45°C" } },
  { a: { e: "📞", t: "atender ligação de número desconhecido sempre" }, b: { e: "🚪", t: "abrir a porta pra qualquer vendedor sempre" } },
  { a: { e: "🍫", t: "nunca mais comer doce" }, b: { e: "🧂", t: "nunca mais comer salgado" } },
  { a: { e: "🤕", t: "bater o dedinho do pé na quina toda manhã" }, b: { e: "🦴", t: "morder a língua todo almoço" } },
  { a: { e: "🐍", t: "dormir com uma cobra na cama" }, b: { e: "🕷️", t: "dormir coberto de aranhas" } },
  { a: { e: "👽", t: "ser abduzido por aliens uma vez" }, b: { e: "👹", t: "ver um fantasma todo dia às 3h" } },
  { a: { e: "🧼", t: "tomar banho uma vez por mês" }, b: { e: "🪥", t: "nunca mais escovar os dentes" } },
  { a: { e: "📉", t: "perder todo seu dinheiro num jogo" }, b: { e: "💔", t: "perder seu maior amor pra um inimigo" } },
  { a: { e: "🤳", t: "ter sua pior selfie em outdoor na cidade" }, b: { e: "🎙️", t: "ter seu áudio mais vergonhoso no rádio" } },
  { a: { e: "🦓", t: "ter pele listrada de zebra" }, b: { e: "🐆", t: "ter pele de pintas de onça" } },
  { a: { e: "🍺", t: "tudo que você bebe vira morno" }, b: { e: "🥤", t: "tudo que você bebe vira sem gás" } },
  { a: { e: "😵", t: "desmaiar toda vez que ri muito" }, b: { e: "🤮", t: "vomitar toda vez que se assusta" } },
  { a: { e: "🧠", t: "ser o mais inteligente mas o mais feio" }, b: { e: "💅", t: "ser o mais bonito mas o mais burro" } },
  { a: { e: "🐌", t: "deixar um rastro de baba por onde anda" }, b: { e: "🐾", t: "deixar pegadas sujas em tudo que pisa" } },
  { a: { e: "📱", t: "ler todas as mensagens que mandaram de você" }, b: { e: "🗨️", t: "deixar todos lerem o que você manda dos outros" } },
  { a: { e: "🕺", t: "dançar incontrolável quando ouve música" }, b: { e: "😴", t: "dormir na hora quando alguém fala demais" } },
  { a: { e: "🧤", t: "ter mãos sempre pegajosas" }, b: { e: "🦵", t: "ter pernas sempre formigando" } },
  { a: { e: "🍳", t: "comer ovo cru no café da manhã pra sempre" }, b: { e: "🥩", t: "comer carne crua no jantar pra sempre" } },
  { a: { e: "🎢", t: "viver num parque de diversões sem sair" }, b: { e: "🏥", t: "viver num hospital sem sair" } },
  { a: { e: "🦷", t: "ter dentes de tubarão" }, b: { e: "👅", t: "ter língua de camaleão" } },
  { a: { e: "🌧️", t: "chover só em cima de você pra sempre" }, b: { e: "☀️", t: "ter um sol te queimando só você sempre" } },
  { a: { e: "🤬", t: "xingar sem querer na frente da sua vó" }, b: { e: "😳", t: "tropeçar e cair em todo encontro importante" } },
  { a: { e: "🐔", t: "ter cocô de galinha no quintal todo dia" }, b: { e: "🐄", t: "ter cheiro de fazenda dentro de casa sempre" } },
  { a: { e: "💤", t: "roncar tão alto que acorda os vizinhos" }, b: { e: "🦶", t: "dar chutes dormindo em quem dorme do lado" } },
  { a: { e: "🧅", t: "ter hálito de cebola pra sempre" }, b: { e: "🧄", t: "ter suor com cheiro de alho pra sempre" } },
  { a: { e: "🎈", t: "flutuar 1 metro do chão sem controle" }, b: { e: "🧲", t: "atrair todo metal perto de você" } },
  { a: { e: "📺", t: "só assistir o mesmo filme pelo resto da vida" }, b: { e: "🎵", t: "só ouvir a mesma música pelo resto da vida" } },
  { a: { e: "🦗", t: "ter grilos pulando na sua casa sempre" }, b: { e: "🐜", t: "ter formigas em toda comida sua sempre" } },
  { a: { e: "😶‍🌫️", t: "esquecer o nome de quem você ama de vez em quando" }, b: { e: "🫥", t: "ser esquecido por quem você ama de vez em quando" } },
  { a: { e: "🩴", t: "andar de chinelo na neve pra sempre" }, b: { e: "🥾", t: "andar de bota pesada na praia pra sempre" } },
  { a: { e: "🤡", t: "ter cara de palhaço em toda foto" }, b: { e: "👺", t: "ter voz de desenho animado pra sempre" } },
  { a: { e: "🍬", t: "ter os dentes grudados com bala sempre" }, b: { e: "🍿", t: "ter pipoca presa entre os dentes sempre" } },
  { a: { e: "🚽", t: "só ter banheiro público pra usar pra sempre" }, b: { e: "🧻", t: "nunca ter papel higiênico quando precisa" } },
  { a: { e: "🐸", t: "ter a pele viscosa de sapo" }, b: { e: "🐊", t: "ter a pele dura de jacaré" } },
  { a: { e: "🥶", t: "ter as mãos sempre geladas" }, b: { e: "🥵", t: "ter os pés sempre suados" } },
  { a: { e: "📅", t: "reviver o pior dia da sua vida 10 vezes" }, b: { e: "🔁", t: "esquecer o melhor dia da sua vida pra sempre" } },
  { a: { e: "🦜", t: "repetir tudo que ouve em voz alta" }, b: { e: "🪞", t: "imitar todos os gestos de quem te olha" } },
  { a: { e: "🧀", t: "ter cheiro de queijo velho nos pés" }, b: { e: "🥛", t: "ter cheiro de leite azedo na boca" } },
  { a: { e: "👖", t: "usar calça molhada o dia todo" }, b: { e: "👕", t: "usar camisa de lã no calor o dia todo" } },
  { a: { e: "🤝", t: "apertar a mão suada de todo mundo sempre" }, b: { e: "💋", t: "dar beijo na bochecha de inimigos sempre" } },
  { a: { e: "🐙", t: "ter tentáculos no lugar dos braços" }, b: { e: "🦀", t: "ter garras de caranguejo nas mãos" } },
  { a: { e: "🎂", t: "comer bolo sem nada pra beber pra sempre" }, b: { e: "🥨", t: "comer biscoito seco sem água pra sempre" } },
  { a: { e: "😱", t: "tomar um susto enorme uma vez por dia" }, b: { e: "😨", t: "ficar com medinho leve o dia inteiro" } },
  { a: { e: "🦅", t: "ter visão de águia mas surdo" }, b: { e: "🦇", t: "ter audição de morcego mas cego" } },
  { a: { e: "🍔", t: "engasgar levemente todo almoço" }, b: { e: "🥤", t: "soluçar alto todo jantar" } },
  { a: { e: "🧞", t: "ter 3 desejos mas que sempre saem errados" }, b: { e: "🔮", t: "prever o futuro mas só as coisas ruins" } },
  { a: { e: "🐑", t: "ter lã grossa cobrindo o corpo" }, b: { e: "🦔", t: "ter espinhos de ouriço nas costas" } },
  { a: { e: "💻", t: "ter a internet mais lenta do mundo" }, b: { e: "🔋", t: "ter o celular sempre com 1% de bateria" } },
  { a: { e: "🤲", t: "espirrar nas mãos sem lenço sempre" }, b: { e: "🫳", t: "ter as mãos sempre cheirando a alho" } },
  { a: { e: "🦠", t: "ficar gripado todo fim de semana" }, b: { e: "🤒", t: "ter dor de cabeça toda segunda-feira" } },
  { a: { e: "🎭", t: "rir alto em todo velório que for" }, b: { e: "😭", t: "chorar alto em toda festa que for" } },
  { a: { e: "🍞", t: "ter farelo de pão grudado no rosto sempre" }, b: { e: "🍫", t: "ter chocolate borrado na boca sempre" } },
  { a: { e: "🐖", t: "fungar feito porco quando come" }, b: { e: "🐎", t: "relinchar feito cavalo quando ri" } },
  { a: { e: "🧥", t: "usar casaco de inverno no verão pra sempre" }, b: { e: "🩳", t: "usar shorts e regata no inverno pra sempre" } },
  { a: { e: "📖", t: "saber o fim de todo filme antes de assistir" }, b: { e: "🙉", t: "nunca conseguir entender o fim de nada" } },
  { a: { e: "🪰", t: "ter uma mosca te seguindo pra sempre" }, b: { e: "🐝", t: "ter uma abelha rondando você pra sempre" } },
  { a: { e: "🦠", t: "apertar a mão e dar choque em todo mundo" }, b: { e: "⚡", t: "tomar choque toda vez que toca em metal" } },
  { a: { e: "🛏️", t: "dormir num colchão de pregos toda noite" }, b: { e: "🪨", t: "usar uma pedra de travesseiro toda noite" } },
  { a: { e: "🍋", t: "tudo que você come tem gosto de limão" }, b: { e: "🌶️", t: "tudo que você come tem gosto de pimenta" } },
  { a: { e: "🤡", t: "ser o palhaço da turma pra sempre" }, b: { e: "🥱", t: "ser o chato esquecido da turma pra sempre" } },
  { a: { e: "🦟", t: "ter coceira no corpo inteiro 1 hora por dia" }, b: { e: "😖", t: "ter uma cãibra forte na perna 1 vez por dia" } },
  { a: { e: "👀", t: "ver o futuro mas não poder mudar nada" }, b: { e: "🕰️", t: "voltar no tempo mas piorar tudo" } },
  { a: { e: "🧽", t: "ter o corpo mole feito gelatina" }, b: { e: "🪵", t: "ter o corpo duro feito madeira" } },
  { a: { e: "🍕", t: "que todo mundo veja você comendo escondido" }, b: { e: "📓", t: "que todos leiam seu diário secreto" } },
  { a: { e: "🐉", t: "ser amigo de um dragão que come gente" }, b: { e: "🦖", t: "ter um dinossauro de estimação faminto" } },
  { a: { e: "🎁", t: "ganhar tudo que quer mas nunca poder usar" }, b: { e: "🪙", t: "ter dinheiro infinito mas só de moedinha" } },

  // ===== Lote pesado 😈🔥 =====
  { a: { e: "💀", t: "matar 1 estranho pra salvar 5 estranhos" }, b: { e: "🩸", t: "deixar os 5 morrerem e não fazer nada" } },
  { a: { e: "🚂", t: "puxar a alavanca e atropelar 1 pessoa" }, b: { e: "🛤️", t: "não fazer nada e o trem mata 5" } },
  { a: { e: "👨‍👩‍👧", t: "salvar sua família e deixar 1000 desconhecidos morrerem" }, b: { e: "🌍", t: "salvar os 1000 e perder sua família" } },
  { a: { e: "🤐", t: "esconder um crime grave de um amigo" }, b: { e: "🚓", t: "entregar seu melhor amigo pra polícia" } },
  { a: { e: "💉", t: "viver pra sempre vendo todo mundo morrer" }, b: { e: "⏳", t: "morrer amanhã sabendo que será esquecido" } },
  { a: { e: "🧠", t: "saber a verdade que vai te destruir" }, b: { e: "🙈", t: "viver feliz numa mentira pra sempre" } },
  { a: { e: "🔪", t: "sentir cada dor que você já causou aos outros" }, b: { e: "😶", t: "nunca mais sentir emoção nenhuma" } },
  { a: { e: "🪦", t: "ir ao seu próprio velório e ver quem chora" }, b: { e: "👂", t: "ouvir o que falam de você depois que morrer" } },
  { a: { e: "🤲", t: "doar um órgão pra um inimigo sobreviver" }, b: { e: "⚰️", t: "deixá-lo morrer e carregar a culpa" } },
  { a: { e: "💔", t: "esquecer todo mundo que você ama" }, b: { e: "🫥", t: "ser esquecido por todo mundo que você ama" } },
  { a: { e: "🔥", t: "salvar seu animal de estimação do incêndio" }, b: { e: "🧒", t: "salvar uma criança desconhecida do incêndio" } },
  { a: { e: "🤥", t: "mentir pra todo mundo o resto da vida" }, b: { e: "😬", t: "só falar verdades dolorosas pro resto da vida" } },
  { a: { e: "🧎", t: "se humilhar em público pra salvar um amigo" }, b: { e: "🚪", t: "manter a dignidade e abandonar ele" } },
  { a: { e: "👁️", t: "assistir seu pior inimigo vencer na vida" }, b: { e: "📉", t: "fracassar junto com ele" } },
  { a: { e: "🩸", t: "ferir alguém inocente pra proteger sua família" }, b: { e: "🛡️", t: "deixar sua família em risco pra não machucar ninguém" } },
  { a: { e: "🤒", t: "viver com uma dor crônica pra sempre" }, b: { e: "😵‍💫", t: "perder 20 anos de memória pra parar a dor" } },
  { a: { e: "🗣️", t: "revelar o pior segredo de quem ama pra salvá-lo" }, b: { e: "🤫", t: "guardar o segredo e vê-lo afundar" } },
  { a: { e: "💸", t: "ficar rico roubando de quem confia em você" }, b: { e: "🥖", t: "viver na miséria mas honesto" } },
  { a: { e: "👶", t: "criar o filho de um inimigo como seu" }, b: { e: "🚸", t: "abandonar a criança num orfanato" } },
  { a: { e: "⚱️", t: "escolher quem da sua família vive" }, b: { e: "🎲", t: "deixar o destino escolher por sorteio" } },
  { a: { e: "🧟", t: "virar zumbi mas ciente de tudo que faz" }, b: { e: "🔫", t: "ser o único humano cercado de zumbis" } },
  { a: { e: "😈", t: "fazer um pacto que te dá tudo mas condena outro" }, b: { e: "😇", t: "recusar e perder a única chance da sua vida" } },
  { a: { e: "🩻", t: "saber a data exata da morte de quem você ama" }, b: { e: "🤐", t: "saber e nunca poder contar a ninguém" } },
  { a: { e: "🐕", t: "sacrificar seu cachorro pra comer numa fome extrema" }, b: { e: "🍖", t: "passar fome junto com ele até o fim" } },
  { a: { e: "🧨", t: "apertar um botão: 1 morre e você ganha 1 milhão" }, b: { e: "🚫", t: "nunca apertar e nunca saber se valeria" } },
  { a: { e: "🪞", t: "trocar de vida com seu maior inimigo" }, b: { e: "🔒", t: "ficar preso na sua vida atual pra sempre" } },
  { a: { e: "🦠", t: "espalhar uma doença leve e curar um câncer seu" }, b: { e: "🛌", t: "manter sua doença e não infectar ninguém" } },
  { a: { e: "🗳️", t: "decidir o destino do mundo sozinho" }, b: { e: "🤷", t: "deixar tudo no caos sem ninguém no controle" } },
  { a: { e: "🧊", t: "ser congelado vivo por 100 anos" }, b: { e: "🔥", t: "viver os próximos 5 anos em sofrimento" } },
  { a: { e: "👻", t: "assombrar pra sempre quem te traiu" }, b: { e: "🕊️", t: "descansar em paz e perdoar tudo" } },
  { a: { e: "🩹", t: "sentir toda dor física do mundo por 1 dia" }, b: { e: "🧠", t: "sentir toda dor emocional do mundo por 1 dia" } },
  { a: { e: "💍", t: "casar com quem você odeia e ficar rico" }, b: { e: "💔", t: "ficar com quem ama e passar necessidade" } },
  { a: { e: "🪤", t: "trair quem confia em você pra se salvar" }, b: { e: "⛓️", t: "ser leal e afundar junto" } },
  { a: { e: "🧬", t: "saber que tem uma doença fatal mas viver normal" }, b: { e: "❓", t: "nunca saber de nada e morrer de repente" } },
  { a: { e: "🔇", t: "perder a voz pra sempre" }, b: { e: "🧏", t: "perder a audição pra sempre" } },
  { a: { e: "🦿", t: "perder as duas pernas" }, b: { e: "🦾", t: "perder os dois braços" } },
  { a: { e: "👁️‍🗨️", t: "ficar cego" }, b: { e: "🧠", t: "perder metade da sua memória" } },
  { a: { e: "🩸", t: "ver a morte de quem ama em sonho toda noite" }, b: { e: "😱", t: "ter pesadelos com sua própria morte toda noite" } },
  { a: { e: "🤡", t: "ser lembrado como um monstro mas rico" }, b: { e: "🕯️", t: "ser herói esquecido morrendo pobre" } },
  { a: { e: "🪦", t: "viver sabendo que causou a morte de alguém" }, b: { e: "🔁", t: "apagar a lembrança mas repetir o erro" } },
  { a: { e: "🧫", t: "ser cobaia de experimentos por 1 ano e salvar milhões" }, b: { e: "🚷", t: "recusar e deixar milhões sem cura" } },
  { a: { e: "💀", t: "escolher morrer no lugar de um estranho" }, b: { e: "🏃", t: "deixar o estranho morrer e seguir sua vida" } },
  { a: { e: "🗡️", t: "ter que escolher entre dois filhos pra salvar" }, b: { e: "🌊", t: "tentar salvar os dois e perder ambos" } },
  { a: { e: "🧯", t: "queimar suas memórias mais felizes" }, b: { e: "🥶", t: "guardar só as memórias mais traumáticas" } },
  { a: { e: "🤝", t: "perdoar quem destruiu sua vida" }, b: { e: "♟️", t: "passar a vida planejando vingança" } },
  { a: { e: "🩺", t: "ser médico que escolhe quem vive na emergência" }, b: { e: "🚑", t: "ser paciente que nunca sabe se será salvo" } },
  { a: { e: "📵", t: "sumir e deixar todos pensarem que você morreu" }, b: { e: "🪤", t: "ficar preso numa vida que você odeia" } },
  { a: { e: "👹", t: "ser temido e respeitado por crueldade" }, b: { e: "🐑", t: "ser amado mas pisado por todos" } },
  { a: { e: "🧠", t: "ler a mente de quem ama e descobrir que te odeia" }, b: { e: "🙉", t: "nunca saber o que realmente sentem por você" } },
  { a: { e: "⚰️", t: "escolher uma morte rápida e dolorida" }, b: { e: "🕰️", t: "escolher uma morte lenta e tranquila" } },
  { a: { e: "🩸", t: "ter sangue nas mãos mas salvar o mundo" }, b: { e: "🤍", t: "manter as mãos limpas e ver o mundo cair" } },
  { a: { e: "🧒", t: "voltar a ser criança mas reviver seus traumas" }, b: { e: "👴", t: "envelhecer 30 anos de uma vez mas em paz" } },
  { a: { e: "🔪", t: "machucar um pra acabar com a dor de muitos" }, b: { e: "😔", t: "deixar muitos sofrerem pra não machucar um" } },
  { a: { e: "🃏", t: "apostar sua vida num jogo de 50% de chance" }, b: { e: "🔒", t: "viver garantido mas infeliz pra sempre" } },
  { a: { e: "🫀", t: "doar seu coração agora e morrer salvando outro" }, b: { e: "⌛", t: "viver mais 1 ano e deixar o outro morrer" } },
  { a: { e: "🌑", t: "viver no escuro total mas seguro" }, b: { e: "🌪️", t: "viver na luz mas em perigo constante" } },
  { a: { e: "🧎‍♂️", t: "implorar perdão a quem você humilhou" }, b: { e: "🚶", t: "carregar a culpa calado pra sempre" } },
  { a: { e: "🩹", t: "curar todas as dores dos outros sentindo elas" }, b: { e: "🧊", t: "ser imune à dor mas incapaz de ajudar" } },
  { a: { e: "🪖", t: "ir pra uma guerra no lugar do seu irmão" }, b: { e: "🏠", t: "ficar em casa e vê-lo partir" } },
  { a: { e: "👁️", t: "ver todos os seus erros se repetindo eternamente" }, b: { e: "🌫️", t: "esquecer quem você foi por completo" } },
  { a: { e: "💣", t: "salvar uma cidade detonando você mesmo" }, b: { e: "🏃‍♂️", t: "fugir e viver com a cidade destruída na consciência" } },
  { a: { e: "🧠", t: "manter sua mente mas perder o corpo" }, b: { e: "🦿", t: "manter o corpo mas perder a memória" } },
  { a: { e: "🐍", t: "trair um amigo pra proteger sua família" }, b: { e: "🛡️", t: "proteger o amigo e arriscar sua família" } },
  { a: { e: "📜", t: "saber como o mundo acaba e não poder impedir" }, b: { e: "🙈", t: "viver alheio sem nunca desconfiar" } },
  { a: { e: "🥀", t: "amar alguém que nunca vai te amar" }, b: { e: "🧊", t: "ser amado por alguém que você nunca vai amar" } },
  { a: { e: "🩸", t: "sobreviver sendo o único da sua turma" }, b: { e: "🤝", t: "morrer junto com todos que você ama" } },
  { a: { e: "🗝️", t: "libertar um assassino pra salvar um inocente" }, b: { e: "⛓️", t: "prender o inocente pra manter o assassino preso" } },
  { a: { e: "🧠", t: "esquecer a pessoa que mais te marcou" }, b: { e: "💔", t: "lembrar dela todo dia sem nunca revê-la" } },
  { a: { e: "🪦", t: "ter um botão que ressuscita 1 pessoa, mas mata outra" }, b: { e: "🚫", t: "nunca poder trazer ninguém de volta" } },
  { a: { e: "😶‍🌫️", t: "viver invisível e ignorado por todos" }, b: { e: "🎯", t: "viver odiado e perseguido por todos" } },
  { a: { e: "🔥", t: "queimar tudo que construiu pra recomeçar" }, b: { e: "⛓️", t: "ficar preso ao passado pra sempre" } },
  { a: { e: "🩻", t: "sentir a dor da morte de alguém antes dela acontecer" }, b: { e: "🕳️", t: "não sentir nada quando alguém morre" } },
  { a: { e: "👤", t: "descobrir que toda sua vida foi uma mentira" }, b: { e: "🎭", t: "viver pra sempre sem saber quem você é de verdade" } },
  { a: { e: "🧨", t: "salvar muitos sacrificando quem você ama" }, b: { e: "💞", t: "salvar quem você ama deixando muitos morrerem" } },
  { a: { e: "🐀", t: "delatar todo mundo pra se livrar da cadeia" }, b: { e: "🔐", t: "ficar preso calado protegendo os outros" } },
  { a: { e: "🩹", t: "carregar a dor de toda sua família" }, b: { e: "🪨", t: "vê-los sofrer sem poder tirar a dor deles" } },
  { a: { e: "🌫️", t: "viver num mundo sem ninguém, mas seguro" }, b: { e: "🔪", t: "viver cercado de gente, mas em perigo" } },
  { a: { e: "👁️", t: "ver o pior de cada pessoa que conhece" }, b: { e: "🙈", t: "ser enganado por todos pra sempre" } },
  { a: { e: "⚖️", t: "ser juiz que condena inocentes às vezes" }, b: { e: "🏃", t: "ser fugitivo inocente pra sempre" } },
  { a: { e: "🧊", t: "nunca mais sentir amor" }, b: { e: "🔥", t: "nunca mais sentir paz" } },
  { a: { e: "🩸", t: "sacrificar 10 anos de vida por quem você ama" }, b: { e: "⏳", t: "ficar com seus anos e vê-la partir cedo" } },
  { a: { e: "🪞", t: "encarar todos os seus piores defeitos todo dia" }, b: { e: "🌀", t: "nunca saber por que as pessoas te deixam" } },
  { a: { e: "🗡️", t: "trair seus princípios pra salvar quem ama" }, b: { e: "🪦", t: "manter seus princípios e perdê-la" } },
  { a: { e: "🕯️", t: "morrer fazendo o certo" }, b: { e: "👑", t: "viver muito fazendo o errado" } },
  { a: { e: "🧬", t: "passar uma doença genética pros seus filhos" }, b: { e: "🚸", t: "nunca poder ter filhos" } },
  { a: { e: "🩺", t: "saber que pode salvar alguém mas não tem como pagar" }, b: { e: "💸", t: "ter o dinheiro mas chegar tarde demais" } },
  { a: { e: "🧠", t: "viver lúcido preso num corpo paralisado" }, b: { e: "🛌", t: "viver em coma sem nunca acordar" } },
  { a: { e: "🔥", t: "ser responsável por um acidente que ninguém descobriu" }, b: { e: "📢", t: "confessar e perder tudo que tem" } },
  { a: { e: "🐺", t: "abandonar quem te ama pra protegê-la de você" }, b: { e: "🩸", t: "ficar e arriscar machucá-la sem querer" } },
  { a: { e: "💀", t: "escolher entre sua morte e a de 3 estranhos" }, b: { e: "🎰", t: "deixar uma roleta decidir todos" } },
  { a: { e: "🧎", t: "se ajoelhar pro seu pior inimigo pra salvar um filho" }, b: { e: "✊", t: "manter o orgulho e arriscar o filho" } },
  { a: { e: "🪤", t: "viver numa realidade falsa mas perfeita" }, b: { e: "🌪️", t: "viver na realidade dura e verdadeira" } },
  { a: { e: "🩸", t: "ser o vilão necessário pra salvar todos" }, b: { e: "😇", t: "ser o herói inútil que não salva ninguém" } },
  { a: { e: "🕰️", t: "viver o mesmo dia trágico pra sempre" }, b: { e: "🗓️", t: "pular pro fim da sua vida agora" } },
  { a: { e: "🫥", t: "ser apagado da memória de todos que você ama" }, b: { e: "🧠", t: "lembrar de todos eles te esquecendo" } },
  { a: { e: "🔪", t: "fazer algo imperdoável pra salvar milhares" }, b: { e: "🙏", t: "manter a consciência limpa e ver milhares morrerem" } },
  { a: { e: "⚰️", t: "escolher como toda sua família morre" }, b: { e: "🎲", t: "deixar o acaso decidir por eles" } },
  { a: { e: "🧊", t: "perder a capacidade de sentir prazer" }, b: { e: "🔥", t: "perder a capacidade de sentir alívio" } },
  { a: { e: "👁️", t: "ver o futuro só pra assistir tudo dar errado" }, b: { e: "🕳️", t: "viver no escuro sem nunca entender nada" } },
  { a: { e: "🩸", t: "sobreviver carregando o peso de quem você não salvou" }, b: { e: "🕊️", t: "morrer junto pra não carregar nada" } },
  { a: { e: "🪦", t: "ser lembrado por seu pior erro pra sempre" }, b: { e: "🌫️", t: "ser completamente esquecido pela história" } },
];

const STORAGE_KEY = "vp_perguntas_custom";
const VOTES_KEY = "vp_votes";
const DAILY_KEY = "vp_daily";
const NICK_KEY = "vp_nick";
const HISTORY_KEY = "vp_history";
const DAILY_LIMIT = 5; // respostas por usuário por dia

// ===== Configuração da nuvem (Supabase) =====
// Preencha com os dados do seu projeto Supabase para ativar a porcentagem REAL
// e compartilhada entre todos os usuários. Veja o README para o passo a passo.
const SUPABASE_URL = "https://umwddfglluavmeuaizpw.supabase.co"; // ex: "https://abcdefgh.supabase.co"
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVtd2RkZmdsbHVhdm1ldWFpenB3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAwOTk2MTYsImV4cCI6MjA5NTY3NTYxNn0.DfMhRhiLkVDS5gRs7cn3uOFLh0uTDBzTvT6PwlNaC8A"; // a chave pública "anon"
const usandoNuvem = () => SUPABASE_URL.length > 0 && SUPABASE_ANON_KEY.length > 0;

// Chave estável por pergunta (independe da ordem/índice no array)
function chaveDaPergunta(q) {
  return (q.a.t + " || " + q.b.t).toLowerCase().trim().slice(0, 300);
}

const sbHeaders = () => ({
  "Content-Type": "application/json",
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
});

// Registra o voto (com nickname) e devolve os totais + nomes reais de cada lado
async function votarNaNuvem(chave, side, apelido) {
  const ins = await fetch(`${SUPABASE_URL}/rest/v1/vote_names`, {
    method: "POST",
    headers: { ...sbHeaders(), Prefer: "return=minimal" },
    body: JSON.stringify({ question_key: chave, nickname: apelido, side }),
  });
  if (!ins.ok) throw new Error("Supabase insert " + ins.status);
  return await buscarVotos(chave);
}

// Busca todos os votos de uma pergunta e agrupa os nomes por lado
async function buscarVotos(chave) {
  const url = `${SUPABASE_URL}/rest/v1/vote_names`
    + `?question_key=eq.${encodeURIComponent(chave)}`
    + `&select=nickname,side&order=created_at.desc`;
  const resp = await fetch(url, { headers: sbHeaders() });
  if (!resp.ok) throw new Error("Supabase select " + resp.status);
  const linhas = await resp.json();
  const nomesA = [];
  const nomesB = [];
  linhas.forEach((l) => (l.side === "a" ? nomesA : nomesB).push(l.nickname));
  return { a: nomesA.length, b: nomesB.length, nomesA, nomesB };
}

// ===== Estado =====
let perguntas = [];
let votos = {};      // index -> { a, b }
let ordem = [];      // ordem embaralhada de índices
let cursor = 0;      // posição atual na ordem
let respondidaAtual = false;
let streak = 0;
let respostasHoje = 0; // quantas o usuário já respondeu hoje
let nick = "";         // apelido do usuário
let jogoIniciado = false;

// ===== Elementos =====
const el = (sel) => document.querySelector(sel);
const duel = el("#duel");
const textA = el('[data-role="text-a"]');
const textB = el('[data-role="text-b"]');
const emojiA = el('[data-role="emoji-a"]');
const emojiB = el('[data-role="emoji-b"]');
const fillA = el('[data-role="fill-a"]');
const fillB = el('[data-role="fill-b"]');
const pctA = el('[data-role="pct-a"]');
const pctB = el('[data-role="pct-b"]');
const optA = el(".option--a");
const optB = el(".option--b");
const nextBtn = el("#nextBtn");
const hint = el("#hint");
const streakEl = el("#streak");
const qCountEl = el("#qCount");
const dailyEl = el("#daily");
const kickerEl = el("#kicker");
const controlsEl = el("#controls");
const lockScreen = el("#lockScreen");
const countdownEl = el("#countdown");
const namesA = el('[data-role="names-a"]');
const namesB = el('[data-role="names-b"]');
const greetEl = el("#greet");
const greetNameEl = el("#greetName");
const nickGate = el("#nickGate");
const nickInput = el("#nickInput");
const nickSave = el("#nickSave");
const nickMsg = el("#nickMsg");
const histModal = el("#histModal");
const histNick = el("#histNick");
const histCount = el("#histCount");
const histList = el("#histList");
let countdownTimer = null;

// ===== Persistência =====
function carregar() {
  const custom = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  perguntas = [...PERGUNTAS_BASE, ...custom];
  votos = JSON.parse(localStorage.getItem(VOTES_KEY) || "{}");
  qCountEl.textContent = perguntas.length;
}
function salvarVotos() {
  localStorage.setItem(VOTES_KEY, JSON.stringify(votos));
}
function salvarCustom(nova) {
  const custom = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  custom.push(nova);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(custom));
}

// ===== Limite diário =====
function hojeStr() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
function carregarLimite() {
  const dados = JSON.parse(localStorage.getItem(DAILY_KEY) || "null");
  if (dados && dados.date === hojeStr()) {
    respostasHoje = dados.count;
  } else {
    respostasHoje = 0;
    localStorage.setItem(DAILY_KEY, JSON.stringify({ date: hojeStr(), count: 0 }));
  }
}
function registrarResposta() {
  respostasHoje += 1;
  localStorage.setItem(DAILY_KEY, JSON.stringify({ date: hojeStr(), count: respostasHoje }));
}
function limiteAtingido() {
  return respostasHoje >= DAILY_LIMIT;
}
function restantesHoje() {
  return Math.max(0, DAILY_LIMIT - respostasHoje);
}
function atualizarLimiteUI() {
  dailyEl.textContent = restantesHoje();
}

// Milissegundos até a próxima meia-noite (quando o dia vira)
function msAteAmanha() {
  const agora = new Date();
  const amanha = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + 1, 0, 0, 0, 0);
  return amanha - agora;
}

function entrarModoBloqueio() {
  kickerEl.style.display = "none";
  duel.style.display = "none";
  controlsEl.style.display = "none";
  hint.style.display = "none";
  lockScreen.hidden = false;
  iniciarCountdown();
}

function sairModoBloqueio() {
  if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
  lockScreen.hidden = true;
  kickerEl.style.display = "";
  duel.style.display = "";
  controlsEl.style.display = "";
  hint.style.display = "";
}

function iniciarCountdown() {
  tickCountdown();
  if (countdownTimer) clearInterval(countdownTimer);
  countdownTimer = setInterval(tickCountdown, 1000);
}

function tickCountdown() {
  const ms = msAteAmanha();
  if (ms <= 0) {
    // virou o dia: libera tudo de novo
    carregarLimite();
    atualizarLimiteUI();
    sairModoBloqueio();
    novaOrdem();
    render();
    return;
  }
  const totalSeg = Math.floor(ms / 1000);
  const h = String(Math.floor(totalSeg / 3600)).padStart(2, "0");
  const m = String(Math.floor((totalSeg % 3600) / 60)).padStart(2, "0");
  const s = String(totalSeg % 60).padStart(2, "0");
  countdownEl.textContent = `${h}:${m}:${s}`;
}

// ===== Perguntas do dia (iguais para todos) =====
// Número estável que muda só uma vez por dia (ex: 20260530)
function seedDoDia() {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}

// Gerador pseudoaleatório com semente (determinístico)
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Embaralhamento determinístico usando o gerador com semente
function shuffleSemente(arr, rand) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Seleciona DAILY_LIMIT perguntas do baú fixo, iguais para todos no mesmo dia
function novaOrdem() {
  const rand = mulberry32(seedDoDia());
  const indicesBase = PERGUNTAS_BASE.map((_, i) => i);
  ordem = shuffleSemente(indicesBase, rand).slice(0, DAILY_LIMIT);
  // retoma na primeira pergunta ainda não respondida hoje
  cursor = Math.min(respostasHoje, ordem.length);
}

// ===== Renderizar pergunta =====
function render() {
  // Já respondeu as 5 do dia: mostra o bloqueio direto
  if (limiteAtingido() || cursor >= ordem.length) {
    entrarModoBloqueio();
    return;
  }
  const idx = ordem[cursor];
  const q = perguntas[idx];

  respondidaAtual = false;
  duel.classList.remove("revealed");
  optA.classList.remove("chosen", "locked");
  optB.classList.remove("chosen", "locked");
  nextBtn.disabled = true;
  fillA.style.width = "0%";
  fillB.style.width = "0%";
  pctA.textContent = "";
  pctB.textContent = "";
  namesA.innerHTML = "";
  namesB.innerHTML = "";
  hint.textContent = "Toque numa opção pra ver o que o povo escolheu 👀";

  emojiA.textContent = q.a.e;
  emojiB.textContent = q.b.e;
  textA.textContent = q.a.t;
  textB.textContent = q.b.t;
}

// Mostra as barras/porcentagens reais, os nomes e a frase de maioria
function mostrarResultado(pa, pb, side, nomesA, nomesB) {
  duel.classList.add("revealed");
  requestAnimationFrame(() => {
    fillA.style.width = pa + "%";
    fillB.style.width = pb + "%";
  });
  pctA.textContent = pa + "%";
  pctB.textContent = pb + "%";
  renderNomes(namesA, nomesA);
  renderNomes(namesB, nomesB);

  const escolhaPct = side === "a" ? pa : pb;
  if (escolhaPct >= 50) {
    hint.textContent = `Você está com a maioria (${escolhaPct}%) 😎`;
  } else {
    hint.textContent = `Corajoso! Só ${escolhaPct}% pensam como você 🤪`;
  }
}

// Voto local (sem nuvem): conhece apenas o próprio nome
function votarLocal(idx, side) {
  if (!votos[idx]) votos[idx] = { a: 0, b: 0 };
  votos[idx][side] += 1;
  salvarVotos();
  return {
    a: votos[idx].a,
    b: votos[idx].b,
    nomesA: side === "a" ? [nick] : [],
    nomesB: side === "b" ? [nick] : [],
  };
}

// ===== Responder =====
async function responder(side) {
  if (respondidaAtual) return;
  if (limiteAtingido()) { entrarModoBloqueio(); return; }
  respondidaAtual = true;

  const idx = ordem[cursor];
  const q = perguntas[idx];

  optA.classList.add("locked");
  optB.classList.add("locked");
  (side === "a" ? optA : optB).classList.add("chosen");

  let a, b, nomesA, nomesB;
  if (usandoNuvem()) {
    hint.textContent = "Contando os votos de todo mundo... ⏳";
    try {
      const r = await votarNaNuvem(chaveDaPergunta(q), side, nick);
      a = r.a; b = r.b; nomesA = r.nomesA; nomesB = r.nomesB;
    } catch (e) {
      // Se a nuvem falhar, cai pro placar local (só deste navegador)
      console.warn("Falha ao votar na nuvem, usando contagem local:", e);
      ({ a, b, nomesA, nomesB } = votarLocal(idx, side));
    }
  } else {
    // Sem nuvem configurada: conta apenas localmente (real, mas só deste navegador)
    ({ a, b, nomesA, nomesB } = votarLocal(idx, side));
  }

  const total = a + b || 1;
  const pa = Math.round((a / total) * 100);
  const pb = 100 - pa;
  mostrarResultado(pa, pb, side, nomesA, nomesB);
  registrarHistorico(q, side, side === "a" ? pa : pb);

  streak += 1;
  streakEl.textContent = streak;

  registrarResposta();
  atualizarLimiteUI();

  if (limiteAtingido()) {
    nextBtn.disabled = true;
    setTimeout(entrarModoBloqueio, 1800);
  } else {
    nextBtn.disabled = false;
  }

  lancarConfete();
}

// ===== Próxima =====
function proxima() {
  cursor += 1;
  render();
}

// ===== Confete =====
const canvas = el("#confetti");
const ctx = canvas.getContext("2d");
let particulas = [];
function ajustarCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
ajustarCanvas();
window.addEventListener("resize", ajustarCanvas);

function lancarConfete() {
  const cores = ["#ffd34d", "#ff3d81", "#2fe6c9", "#7b5cff", "#00d4ff", "#ff9f1c"];
  for (let i = 0; i < 80; i++) {
    particulas.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 12,
      vy: (Math.random() - 0.5) * 12 - 4,
      g: 0.25 + Math.random() * 0.2,
      size: 5 + Math.random() * 7,
      cor: cores[Math.floor(Math.random() * cores.length)],
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 0.3,
      vida: 90 + Math.random() * 40,
    });
  }
  if (!animando) animarConfete();
}

let animando = false;
function animarConfete() {
  animando = true;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particulas.forEach((p) => {
    p.vy += p.g;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vrot;
    p.vida -= 1;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.cor;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  });
  particulas = particulas.filter((p) => p.vida > 0 && p.y < canvas.height + 30);
  if (particulas.length > 0) {
    requestAnimationFrame(animarConfete);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    animando = false;
  }
}

// ===== Modal de criar pergunta =====
const modal = el("#modal");
const modalMsg = el("#modalMsg");
const inA = el("#inA");
const inB = el("#inB");

function abrirModal() {
  modal.hidden = false;
  modalMsg.textContent = "";
  modalMsg.className = "modal__msg";
  inA.value = "";
  inB.value = "";
  inA.focus();
}
function fecharModal() { modal.hidden = true; }

function salvarPergunta() {
  const a = inA.value.trim();
  const b = inB.value.trim();
  if (a.length < 2 || b.length < 2) {
    modalMsg.textContent = "Preenche as duas opções, vai! 😅";
    modalMsg.className = "modal__msg err";
    return;
  }
  const nova = { a: { e: "🤔", t: a }, b: { e: "😈", t: b } };
  salvarCustom(nova);
  perguntas.push(nova);
  qCountEl.textContent = perguntas.length;
  // Obs: as 5 perguntas do dia são fixas e iguais para todos, então a pergunta
  // criada fica salva no baú, mas não entra na rotação diária.
  modalMsg.textContent = "Salva no baú! 🎉 (as perguntas do dia são fixas pra todos)";
  modalMsg.className = "modal__msg ok";
  lancarConfete();
  setTimeout(fecharModal, 1400);
}

// ===== Histórico de respostas (por nick) =====
function lerHistoricoTudo() {
  return JSON.parse(localStorage.getItem(HISTORY_KEY) || "{}");
}
function lerMeuHistorico() {
  const tudo = lerHistoricoTudo();
  return tudo[nick] || [];
}
function registrarHistorico(q, side, pct) {
  if (!nick) return;
  const tudo = lerHistoricoTudo();
  const lista = tudo[nick] || [];
  lista.unshift({
    ea: q.a.e, ta: q.a.t,
    eb: q.b.e, tb: q.b.t,
    side, pct, ts: Date.now(),
  });
  tudo[nick] = lista;
  localStorage.setItem(HISTORY_KEY, JSON.stringify(tudo));
}

function abrirHistorico() {
  const lista = lerMeuHistorico();
  histNick.textContent = nick;
  histCount.textContent = lista.length === 0
    ? "Você ainda não respondeu nenhuma pergunta 🤔"
    : `${lista.length} pergunta${lista.length > 1 ? "s" : ""} respondida${lista.length > 1 ? "s" : ""}`;

  histList.innerHTML = "";
  lista.forEach((it) => {
    const card = document.createElement("div");
    card.className = "histitem";

    const escolhida = document.createElement("div");
    escolhida.className = "histitem__opt histitem__opt--chosen";
    escolhida.innerHTML = `<span>${it.side === "a" ? it.ea : it.eb}</span> ${it.side === "a" ? it.ta : it.tb}`;

    const outra = document.createElement("div");
    outra.className = "histitem__opt";
    outra.innerHTML = `<span>${it.side === "a" ? it.eb : it.ea}</span> ${it.side === "a" ? it.tb : it.ta}`;

    const tag = document.createElement("div");
    tag.className = "histitem__tag";
    tag.textContent = "Você escolheu" + (typeof it.pct === "number" ? ` • ${it.pct}% concordam` : "");

    card.appendChild(tag);
    card.appendChild(escolhida);
    card.appendChild(outra);
    histList.appendChild(card);
  });

  histModal.hidden = false;
}
function fecharHistorico() { histModal.hidden = true; }

// ===== Nickname =====
function carregarNick() {
  return (localStorage.getItem(NICK_KEY) || "").trim();
}
function mostrarGreeting() {
  greetNameEl.textContent = nick;
  greetEl.hidden = false;
}
function abrirNickGate(prefill) {
  nickInput.value = prefill || "";
  nickMsg.textContent = "";
  nickGate.hidden = false;
  setTimeout(() => nickInput.focus(), 50);
}
function confirmarNick() {
  const v = nickInput.value.trim().replace(/\s+/g, " ");
  if (v.length < 2) {
    nickMsg.textContent = "Coloca um nick com pelo menos 2 letras 🙂";
    return;
  }
  nick = v;
  localStorage.setItem(NICK_KEY, nick);
  mostrarGreeting();
  nickGate.hidden = true;
  if (!jogoIniciado) iniciarJogo();
}

// Mostra os nomes de quem votou em cada lado
function renderNomes(cont, nomes) {
  cont.innerHTML = "";
  if (!nomes || nomes.length === 0) {
    const vazio = document.createElement("span");
    vazio.className = "namechip namechip--empty";
    vazio.textContent = "ninguém ainda 👻";
    cont.appendChild(vazio);
    return;
  }
  const MAX = 14;
  nomes.slice(0, MAX).forEach((n) => {
    const chip = document.createElement("span");
    chip.className = "namechip" + (n === nick ? " namechip--me" : "");
    chip.textContent = n;
    cont.appendChild(chip);
  });
  if (nomes.length > MAX) {
    const more = document.createElement("span");
    more.className = "namechip namechip--more";
    more.textContent = `+${nomes.length - MAX} outros`;
    cont.appendChild(more);
  }
}

function iniciarJogo() {
  jogoIniciado = true;
  carregar();
  carregarLimite();
  atualizarLimiteUI();
  novaOrdem();
  render();
}

// ===== Eventos =====
optA.addEventListener("click", () => responder("a"));
optB.addEventListener("click", () => responder("b"));
nextBtn.addEventListener("click", proxima);
el("#addBtn").addEventListener("click", abrirModal);
el("#closeModal").addEventListener("click", fecharModal);
el("#saveQ").addEventListener("click", salvarPergunta);
modal.addEventListener("click", (e) => { if (e.target === modal) fecharModal(); });

nickSave.addEventListener("click", confirmarNick);
nickInput.addEventListener("keydown", (e) => { if (e.key === "Enter") confirmarNick(); });
greetEl.addEventListener("click", abrirHistorico);
el("#closeHist").addEventListener("click", fecharHistorico);
el("#changeNick").addEventListener("click", () => { fecharHistorico(); abrirNickGate(nick); });
histModal.addEventListener("click", (e) => { if (e.target === histModal) fecharHistorico(); });

document.addEventListener("keydown", (e) => {
  if (!nickGate.hidden) return; // tela de nick aberta: ignora atalhos do jogo
  if (e.key === "Escape" && !modal.hidden) fecharModal();
  if (e.key === "Escape" && !histModal.hidden) fecharHistorico();
  if (modal.hidden && histModal.hidden) {
    if (e.key === "1" || e.key.toLowerCase() === "a") responder("a");
    if (e.key === "2" || e.key.toLowerCase() === "b") responder("b");
    if (e.key === "Enter" && !nextBtn.disabled) proxima();
  }
});

// ===== Início =====
nick = carregarNick();
if (nick) {
  mostrarGreeting();
  iniciarJogo();
} else {
  abrirNickGate();
}
