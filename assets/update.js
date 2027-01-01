/* Manifesto do servidor de atualizacao do 03:17 (Beta 2.31).
   Manter igual ao update.json/manifesto.json. */
(function(){
var manifest=
{
  "game": "03:17",
  "channel": "beta",
  "latestVersion": "Beta2.31",
  "versionCode": 64,
  "releasedAt": "2026-12-31",
  "mandatory": false,
  "title": "Loja nova, MEUS EQUIPAMENTOS e preparação",
  "summary": "Loja reformulada: toda compra pede confirmação visual e mostra COMPRA REALIZADA com o saldo atualizado na hora; permanente e sobrevivente ficam COMPRADO e nunca são cobrados de novo. Nova aba MEUS EQUIPAMENTOS com tudo que você já comprou, separado em armas, equipamentos e sobreviventes, com nome, imagem, descrição e equipar/desequipar. Antes de acordar, a tela de PREPARAÇÃO mostra os 6 espaços: equipado da loja entra na partida e é usado nela; desequipado continua guardado pra outra partida. No multiplayer cada jogador tem o próprio inventário, moedas e equipamentos; só sincroniza o sobrevivente equipado e o Walkie-Talkie permanente equipado. Permanente nunca se perde ao sair ou morrer. Correcao das tabuas brancas atravessando o corredor: era a placa de protecao do corredor atravessando a folha de 6 portas e a grade, com material metalico estourando branco na lanterna. Vaos recentrados nas portas reais, material fosco, barricadas voltam a sumir ao destrancar e a grade do subsolo volta a subir visualmente. Desempenho com abordagem nova: preset Medio leve de verdade (resolucao, sombra 512, menos luzes no shader) e governador adaptativo pelo FPS real medido no aparelho, que corta resolucao/sombra/grao/vinheta/cone/poeira em niveis quando o FPS cai, sem tocar em portas, placas, texturas ou objetos. Criterio de sucesso e o teste no aparelho, sem promessa de FPS. Arma de fogo na Sala de Segurança: faz sentido sala de segurança guardar arma de verdade. Continuam 2 itens visíveis garantidos, mas um deles pode virar pistola, escopeta ou arma de tranquilizantes, já com munição. Chance por dificuldade: Fácil 40% (pistola 16%, escopeta 12%, tranquilizante 12%), Médio 35% (15/10/10), Difícil 30% (13/8,5/8,5) e HARD 25% (11/7/7). O conjunto garantido escondido nos caches não muda; se a mesma arma também estiver num cache, a segunda vira munição. No multiplayer o anfitrião sorteia e todo mundo vê a mesma sala. Correção prioritária: os itens essenciais da campanha voltaram a aparecer na sala certa. A causa era o congelamento de matrizes da otimização: o ponto de coleta mudava pra sala sorteada, mas o desenho do item ficava na sala original. Agora lanterna, chaves, fusível, cartão, módulo e documentos de senha ficam fora do culling/oclusão, acompanham a sala sorteada com destaque e são reverificados a cada atualização de objetivo — sem duplicar, sem ressuscitar item coletado e sem pedir de novo item que já está com a equipe. Tábuas das barricadas encostadas na folha com pregos, e móveis/objetos flutuando apoiados: gaveteiro, pallet, encostos, pedestal, banquinho, escada de mão, colchão encostado, caixa inclinada, mala, caixa empilhada, garrafa do bebedouro e pernas do carrinho médico. Inspecao completa do mapa: a textura da parede nao estica mais (UV em aspecto quadrado, 1024px, normal de mundo), decal nao atravessa cartaz, grafite nem placa de protecao, manchas do subsolo encostaram na parede, barricada encostou na porta, pisos ganharam hierarquia sem z-fighting nem movel enterrado, cano nao fura viga nem estica ferrugem por 40 m e nada atravessa o chao. Sem remover detalhe, sem baixar qualidade. Auditoria completa de desempenho sem tirar nada do jogo: nenhum objeto removido, nenhuma textura reduzida, iluminação e atmosfera intactas. Portas, batentes, placas e avisos continuam sem pop-in, mas agora são desenhados agrupados por material e setor — na vista do corredor ELE ESCUTA os desenhos caíram de ~800 para ~340 por quadro. O culling varre só o andar atual, a colisão e a rota do monstro não varrem mais o mapa inteiro, o solo não paga as luzes de parceiro apagadas e vazamentos de memória de itens largados/sinalizadores foram fechados. Escadas e troca de andar sem descarregar o mapa. Portas e placas sem pop-in: folha, batente, soleira, leitor de trava, barricada, elevador, placas de sala, quadros AVISOS, placa SAÍDA e a pichação ELE ESCUTA não somem mais ao virar a câmera nem ao abrir porta — são importantes e agora revelam antes de entrar na vista. O corredor continua leve sem desenhar o prédio todo atrás da parede: varredura de culling menor por quadro, decals/papéis/entulho por setor, sombra da lanterna no alcance útil e oclusão recalibrada por qualidade. O 03:17 agora abre como produção da NOXIUM GAMES: tela preta com interferência, a logo oficial prateada surgindo com fumaça e som misterioso, o título 03:17 em clima de terror e o crédito CRIADO POR RENATO SOUSA, antes da transição suave pro menu. Uma vez por abertura do app e pulável com um toque. Sair do prédio não é mais o fim: ele persegue o grupo pela floresta de quatro, seguindo o rastro, e uma armadilha antiga de caça — fosso coberto e jaula que cai das copas — prende a criatura no trecho final. Prende, nunca mata: ele fica lutando contra as grades enquanto a porta final de ferro se abre. Todos os jogadores vivos precisam atravessar pra vir a transição pros créditos, com a recompensa da fuga de +100 moedas uma vez só. A floresta ganhou copas em camadas, árvores mortas emoldurando a trilha, samambaias, poças, cogumelos pálidos, postes com marca âmbar, feixes de luar, neblina baixa e sons de coruja e galhos quebrando — tudo instanciado/compartilhado, sem luz dinâmica nova. O item que a missão está pedindo agora — fusível, chave, cartão, módulo, lanterna ou o documento com a senha — ganha um contorno luminoso discreto amarelo/branco com brilho suave, pra achar sem percorrer a sala encostando em tudo. Só o alvo atual acende: item de missão futura não é revelado, nada acende atrás de parede e, quando alguém coleta, o destaque apaga pra equipe toda. Coletável comum visível (arma, pilhas, Walkie-Talkie e item largado/caído) acende de perto. Alcance de coleta maior: missão e documento a 2,6 m, coletável a 2,3 m e drop a 2,2 m, com nome e opção de interação ao olhar na direção. Sem luz dinâmica nova por item, pra não pesar no Android, e sem efeito exagerado que quebre o terror.",
  "image": "assets/menu-novo.jpg",
  "categories": {
    "novidades": [
      "MEUS EQUIPAMENTOS e tela de preparação: compre com confirmação, equipe o que vai levar e guarde o resto pra outra partida.",
      "Identidade oficial NOXIUM GAMES: abertura cinematográfica com a logo do estúdio, interferência, fumaça, som misterioso gerado, título 03:17 e crédito CRIADO POR RENATO SOUSA, com transição suave pro menu. Pulável com um toque.",
      "Floresta e final cinematográfico: sair do prédio não é mais o fim — ele persegue o grupo pela floresta de quatro, uma armadilha antiga (fosso e jaula que cai) prende a criatura no trecho final sem matar, a porta final se abre e todos os vivos precisam atravessar pra vir os créditos. Floresta mais densa e viva, com neblina, luar entre as copas, coruja e galhos quebrando.",
      "Monstro presente de verdade: nada de partida inteira vendo ele só duas vezes. Ele guarda memória das regiões onde houve barulho, porta aberta e objetivo avançado (com o tempo essa memória esfria), patrulha mais por lá e às vezes some pra outro andar sem avisar. Gerador ligado, senha errada no painel e grade chacoalhada ele sempre investiga, errando o ponto conforme a distância. O ciclo dele encurtou — patrulha, retorno e sumiço mais curtos, reaparição só no som bem mais rara no Médio — e quando ele investiga e não acha, fareja os esconderijos e ronda a mesma região antes de ir embora. Ele nunca nasce na sua frente: aparece fora da vista, no fim do corredor, e vem investigando. Barreira inicial, tempos de atordoamento e sumiço de 8 segundos depois de matar continuam os mesmos.",
      "Missões redistribuídas: a cada partida, chave do laboratório, fusível, chave da sala elétrica, módulo do leitor e os documentos com as senhas ficam em salas sorteadas dos três andares — Observação, Enfermaria, ala sul, Escritórios, Reuniões, Almoxarifado, Caldeira, Cisterna, Oficina e outras salas pouco usadas entram no caminho. Ninguém termina sem passar pelo 2º andar e pelo subsolo, e cada objetivo fica longe do anterior, sem maratona.",
      "Senhas novas a cada partida: gerador, Sala de Segurança (energia + senha) e Sala Elétrica (chave + senha) têm códigos de 4 dígitos diferentes a cada vez — o código antigo não vale mais. Cada senha está em um documento pelo prédio; depois de lido, fica anotada nos objetivos pra equipe toda. Errar faz bipe e pode atrair a criatura, mas nunca bloqueia a fechadura.",
      "Objetivos mais claros: a tela de objetivos mostra o passo atual com a sala certa daquela partida, o progresso das 5 etapas e as senhas já anotadas. No multiplayer, o anfitrião sorteia a missão pra sala toda — quem entra no meio ou reconecta recebe a mesma missão, as mesmas senhas e o progresso da equipe.",
      "Chat no lobby: na tela da sala, antes de começar, dá pra conversar por texto e voz com quem está no lobby — histórico rolável, nome e cor por jogador, mensagens recentes pra quem entrar depois e conversa limpa ao sair/trocar de sala, sem vazar pra outra sala.",
      "Walkie-Talkies no prédio: 1 por partida no solo/duo/trio (70% Sala de Segurança e 30% área de máquinas do porão — Sala ou Depósito de Máquinas); grupo de 4 encontra 2, um em cada área. Achar um libera o rádio coletivo pra equipe toda; antes disso só voz por proximidade. Na loja (ITENS), Walkie-Talkie permanente por 5.000 moedas: compra única, fica seu pra sempre neste aparelho e já entra com o rádio liberado.",
      "Histórico de salas recentes apaga depois de 10 minutos exatos do registro — limpeza ao abrir a tela e durante o uso, sem apagar a sala atual ativa nem o nome fixo.",
      "Porão seco: águas removidas — sem água rasa, poças, piso molhado, passo molhado ou pingos no subsolo. A área alagada virou área de serviço. Sujeira, mofo, ferrugem, canos, registros, ralos e barris continuam, e os corpos ficam.",
      "Porta falsa fora: fim de corredor que não abria virou parede de verdade, sem folha nem maçaneta de enfeite. Porta real, trancada e barricada continuam como eram.",
      "Móveis fora das portas: bancadas, mesas e prateleiras que tampavam a passagem no 3º andar (e uma no 2º) foram afastadas — porta abre e o caminho fica livre.",
      "Corpos de vítimas anteriores pelo prédio, com a base dos personagens que já temos: a maior parte no porão, poucos nos outros andares, sem exagero e sem bloquear rota.",
      "Personagem agora compra e equipa na loja: comprou, equipou — a campanha começa com ele, sem tela de escolha de personagens antes da partida solo.",
      "CAMPANHA / SOLO na pegada nova: história curta, SELECIONE A DIFICULDADE com Fácil, Médio, Difícil e HARD à esquerda e painel com recursos, ameaças, experiência e barreira inicial de cada uma — o sobrevivente equipado da loja aparece discretamente e é só tocar em ACORDAR.",
      "Ícones novos gerados por imagem, sem emoji: armas, balas, dardos, cartuchos, sinalizador, garrafa, pilhas, medicamento, bandagem e lanterna na loja, na mochila e na hotbar.",
      "Códigos secretos na pegada da referência: corredor escuro, título 03:17, painel central, campo e botão grandes e histórico real de resgates neste aparelho.",
      "Configurações novas na pegada da referência: corredor escuro, GRÁFICOS / CONTROLES / ÁUDIO / INTERFACE à esquerda, cartões LEVE / MÉDIO / ALTO / ULTRA e FPS 30 / 60 / 90 / 120 / AUTO — tudo funcional, salvo neste aparelho e aplicado na hora.",
      "Loja nova na pegada da referência: menu ARMAS / PERSONAGENS / ITENS à esquerda, cartões com retrato, preço e COMPRAR, moedas no topo — os 7 sobreviventes reais, armas e itens reais, sem moeda inventada.",
      "Multiplayer: seu nome fica fixo neste aparelho — digitou uma vez, já vem preenchido ao abrir (Vinícius é só o exemplo).",
      "Tela multiplayer nova: ENTRAR EM SALA e CRIAR SALA à esquerda, LISTA DE SALAS à direita — só salas recentes reais deste aparelho, sem sala inventada; tocar numa recente preenche o código.",
      "Desempenho: pacotes do multiplayer menores, estado só quando muda, voz mais leve e luzes de efeito sem travar o primeiro tiro/sinalizador.",
      "Mochila: toque num item e aparece o botão grande JOGAR FORA — o item cai no chão na sua frente e você ou um aliado pega de volta. Não some.",
      "Agora dá pra dropar itens: botão LARGAR no inventário, o item cai no chão e você ou um aliado pega de volta.",
      "Painel de vida, integridade e moedas mais pra cima, longe do analógico — na bússola, cada jogador tem um pontinho da sua cor — vermelho, verde, azul e roxo (caído pisca com contorno branco), sem nome e sem vida de aliado.",
      "Multiplayer mais leve: menos travada jogando com a equipe.",
      "Quem vira espectador fica com a lanterna infinita.",
      "Quando o monstro mata um jogador, ele some por 8 segundos.",
      "O sinalizador fica na mão aceso por 2 minutos — se largar aceso no chão, continua aceso pelo tempo que falta; depois apaga e cai.",
      "Cabeça dos jogadores sem girar, com limites humanos.",
      "HUD mais limpa: vida mais pra cima, longe do analógico, e bússola no lugar do painel da equipe, sem mostrar a vida dos aliados.",
      "Som das armas corrigido: tiro e recarga voltam a tocar, pra você e pros parceiros perto.",
      "No multiplayer, o exemplo de nome agora é Vinícius.",
      "Garrafa com vidro de verdade: ao arremessar, ela quebra com o som do áudio que você mandou — você e os parceiros perto escutam, e ele ouve também.",
      "3º andar vivo: moedas esquecidas, ratos e baratas também lá em cima — e um objetivo secundário opcional, recuperar o registro lacrado da direção no Arquivo Administrativo (+40 moedas).",
      "Sala da ala sul do 2º andar renomeada pra Sala de Treinamento — não confunde mais com o Escritório B.",
      "Morreu, volta pra sala inicial: quem morre de verdade acorda no dormitório onde a partida começa — itens, moedas e objetivo da equipe ficam.",
      "Pegou do chão, foi pra mão: arma ou item de defesa largado entra equipado na hora, trocando com o que estava na mão sem perder nada — e o sinalizador aceso largado no chão dá pra pegar de volta, aceso pelo tempo que falta."
    ],
    "melhorias": [
      "Desempenho avançado sem perda visual: draw calls de portas/placas agrupados, culling por andar, índices de colisão/rota, solo sem spots de parceiro apagados e vazamentos fechados — sem remover objeto, textura ou atmosfera.",
      "Visibilidade de itens: item da missão atual com contorno luminoso discreto e brilho suave, coletável comum acendendo de perto, sem atravessar parede, sem revelar item futuro e apagando pra equipe toda ao coletar; alcance de coleta maior, sem precisar encostar.",
      "Indicador do servidor mais claro: na aba ATUALIZAÇÃO agora aparece “Servidor online” em verde quando está tudo no ar e “Servidor offline” em vermelho quando está fora — sem texto técnico.",
      "Desempenho ao sair da sala: paredes por andar, revelação em fatias, pré-aquecimento sem vazar entre andares e resolução que reage mais rápido à queda de FPS.",
      "Desempenho: pacotes do multiplayer menores, estado só quando muda, voz mais leve e luzes de efeito sem travar o primeiro tiro/sinalizador.",
      "Pacotes do multiplayer menores e parceiro longe sem custar desenho nem animação."
    ],
    "correcoes": [
      "Itens essenciais invisíveis corrigidos na raiz (matriz do item acompanha a sala sorteada; progressão fora do culling/oclusão).",
      "Tábuas de barricada sem vão nem interseção com a folha e objetos flutuando apoiados no chão/superfície.",
      "Portas e placas sem pop-in: folha, batente, soleira, leitor de trava, barricada, elevador, placas de sala, quadros AVISOS, placa SAÍDA e a pichação ELE ESCUTA não somem mais ao virar a câmera nem ao abrir porta — são importantes e agora revelam antes de entrar na vista. O corredor continua leve sem desenhar o prédio todo atrás da parede: varredura de culling menor por quadro, decals/papéis/entulho por setor, sombra da lanterna no alcance útil e oclusão recalibrada por qualidade.",
      "Travamentos por área investigados: desenho duplicado ao sair do dormitório removido, oclusão por qualidade e sombra da lanterna no alcance útil — sem remover objetos do cenário.",
      "Verificação inteligente de itens: pegou o fusível antes da chave, a chave antes do fusível ou qualquer item de missão fora da ordem, o jogo reconhece na hora — objetivo nunca pede de novo item que já está na mochila da equipe. A reverificação acontece ao coletar, voltar a uma sala, interagir com mecanismo, abrir mochila/objetivos, renascer e sincronizar no multiplayer; item coletado cedo já aparece em CONCLUÍDOS.",
      "Reauditoria: Fácil com menos encontros e Médio sem buraco longo sem ver a criatura; painel de senha cabe inteiro na tela deitada do celular; sala multiplayer agora exige todo mundo na Beta2.23 ou mais nova (versão antiga recebe aviso pra atualizar, em vez de missão quebrada).",
      "Queda de FPS ao virar à direita saindo da sala inicial corrigida: o corredor leste agora é pré-aquecido em fatias durante a intro e a abertura da porta, objetos atrás de paredes a mais de 20 m não são desenhados e a sombra da lanterna só projeta objetos até 20 m — sem baixar o visual.",
      "10 vistorias do travamento multiplayer: posição/monstro descartam atraso cedo em vez de acumular rajada, quem retoma a vaga não congela pros colegas, sinalizador aceso não força snapshot inteiro, voz com teto de bitrate e silêncio leve, nome do parceiro sem reconstruir textura a cada roster, entrar no meio e trocar de andar sem pico de varredura.",
      "Cabeça dos bonecos sem girar: corrigido de verdade na prévia, no lobby e no multiplayer — a cabeça acompanha o olhar com limite humano e nunca acumula volta.",
      "Lanterna de 10 minutos exatos: bateria cheia rende 600 s de luz contínua, e cada pilha recarrega 50% da carga. Pilhas reserva continuam valendo o mesmo.",
      "Multiplayer sem trava pra quem não é o dono da sala: posição atrasada não acumula mais no canal do convidado, estado igual não reaplica e parceiro longe anima mais leve.",
      "Chat de voz pra todos: a chamada de voz agora se forma mesmo com o microfone de alguém desligado — quem liga o mic depois entra falando sem precisar reconectar, e chamada que falha tenta de novo sozinha.",
      "Chat escrito melhor: mensagem aparece no topo livre sem HUD cobrindo, histórico rolável pra subir e ver as últimas (com botão de novas mensagens), nome com a cor do jogador e teclado sem esconder o campo.",
      "Campanha solo sem chat de voz: os botões de chat e microfone só aparecem no multiplayer. Os SINAIS continuam no solo, porque gritar atrai o monstro.",
      "Abertura corrigida: o erro que impedia o 3D de iniciar na Beta2.19 foi resolvido na raiz — menu, campanha, multiplayer e loja voltam a abrir normalmente, com tudo da atualização anterior preservado.",
      "Quinas fechadas: os pontos abertos nos cantos dos cômodos e fins de corredor foram vedados em todos os andares — sem fresta pra dentro da parede, sem ver o vazio encostando a câmera na quina. Vergas novas fecham também o vão sobre os vidros da observação e da sala de espera do 3º andar. A estante secreta ganhou fundo fechado e verga sobre a passagem, e a fresta no batente da porta da Oficina do subsolo foi fechada.",
      "Animação de todos os personagens corrigida: cabeça acompanha o olhar sem girar, interagir não contorce o corpo, parceiro lento anda no ritmo certo e agachar não afunda no piso.",
      "Armas remodeladas mais realistas na mão: aço escovado, polímero com pegada, madeira com veio, detalhes e recuo imediato — continuam só atordoando, nos mesmos tempos.",
      "Texturas corrigidas: placas, cartazes e decals com cor certa e sem sangrar na borda; piso e teto sem esticar conforme a laje; menos cintilação sob a lanterna.",
      "Ícones da mochila corrigidos: armas, munição, lanterna e categorias aparecem de verdade, sem imagem quebrada, sem sobrepor e sem piscar — na mochila, na loja e na hotbar, sem emoji como ícone.",
      "Vistoria em todos os andares: a tábua/painel claro que ainda aparecia na boca da escadaria foi removida (apoio virou montante escuro recuado) e painéis iguais foram conferidos nos 4 andares.",
      "Cabeça dos jogadores girando: olhar com teto de desvio e rosto junto com a cabeça.",
      "Armas sem som: áudios recarregam se falharem e o som acorda ao usar a arma.",
      "Escadas mais confiáveis: a troca de andar não oscila mais no patamar e voltar na hora funciona.",
      "Painel flutuante da escadaria removido.",
      "Chuva abafando o monstro: volume menor dentro do prédio e pegadas/respiração/voz mais presentes.",
      "Vistoria dos andares: placas/móveis flutuando ou sobrepostos, rodapés atravessando passagens e luzes em verga de porta corrigidos.",
      "Monstro agora ameaça o 3º andar de verdade (sem anunciar escadaria que não existe) e não nasce em sala selada.",
      "Som de outro andar não some mais: passos, voz do parceiro e portas usam a distância real entre andares.",
      "Co-op sincroniza barricada removida, estante secreta e duto; loot não some com a mochila cheia.",
      "Segunda vistoria completa: espectador não atira mais, monstro some 8s de verdade sem barulho ressuscitar, voz dele e grito do jumpscare com os áudios do Renato tocando, loot e drops do co-op sincronizados pra quem entra no meio.",
      "Otimização completa em todos os andares: outro andar não desenha, geometrias repetidas compartilhadas, rota do monstro sem pico e chuva só no que aparece na tela.",
      "Ratos com guincho de verdade: o áudio que você mandou, editado e espacial, ocasional e discreto em todos os andares.",
      "Objetivo sempre em dia: painéis abertos atualizam quando o parceiro coleta, subetapa já feita não é pedida de novo e reconexão não perde item de missão."
    ]
  },
  "notes": [
    {
      "b": "Loja e equipamentos:",
      "t": " confirmação e sucesso em toda compra, saldo na hora, aba MEUS EQUIPAMENTOS (armas/equipamentos/sobreviventes) e tela de preparação com 6 espaços antes da partida, no solo e no lobby. Desequipado fica guardado; permanente nunca se perde."
    },
    {
      "b": "Arma de fogo na Segurança:",
      "t": " 2 itens visíveis garantidos; um pode ser pistola, escopeta ou tranquilizante com munição. Fácil 40%, Médio 35%, Difícil 30%, HARD 25%. Caches garantidos intactos e sorteio sincronizado pelo anfitrião."
    },
    {
      "b": "Itens de progressão visíveis:",
      "t": " chave, fusível, cartão, módulo, lanterna e documento de senha aparecem na sala indicada pelo objetivo, com o destaque da missão. Coletou, some pra equipe; já está na mochila, o objetivo reconhece em qualquer ordem."
    },
    {
      "b": "Tábuas apoiadas:",
      "t": " barricadas encostadas na folha com pregos e móveis/objetos que flutuavam agora apoiam no chão ou na superfície, sem remover detalhe do cenário."
    },
    {
      "b": "Geometria e texturas:",
      "t": " Inspecao completa do mapa: a textura da parede nao estica mais (UV em aspecto quadrado, 1024px, normal de mundo), decal nao atravessa cartaz, grafite nem placa de protecao, manchas do subsolo encostaram na parede, barricada encostou na porta, pisos ganharam hierarquia sem z-fighting nem movel enterrado, cano nao fura viga nem estica ferrugem por 40 m e nada atravessa o chao. Sem remover detalhe, sem baixar qualidade."
    },
    {
      "b": "Desempenho sem perda visual:",
      "t": " auditoria completa de CPU/GPU/memória — portas e placas agrupadas por material/setor (sem pop-in), culling só do andar atual, colisão e rota do monstro por índice, solo sem luzes de parceiro apagadas no shader e vazamentos de itens largados fechados. Nada removido, textura e iluminação intactas."
    },
    {
      "b": "Abertura NOXIUM GAMES:",
      "t": " o jogo abre com a identidade oficial do estúdio — interferência, logo prateada com fumaça e som misterioso, título 03:17 e o crédito CRIADO POR RENATO SOUSA — antes de cair no menu. Uma vez por abertura do app, toque pra pular."
    },
    {
      "b": "Final na floresta:",
      "t": " ele persegue vocês pela trilha de quatro; a armadilha antiga prende ele na jaula (sem matar) e a porta final abre. Todos os vivos atravessam pra vir os créditos — quem caiu pode ser levantado, espectador e quem desconectou não travam a equipe. Recompensa da fuga +100 moedas, uma vez só."
    },
    {
      "b": "Item da missão visível:",
      "t": " o alvo atual ganha contorno luminoso discreto amarelo/branco e brilho suave; coletável comum acende de perto. Nada acende atrás de parede nem revela item futuro, e coletou, apaga pra equipe toda. Coleta a 2,6 m na missão/documento, 2,3 m em coletável e 2,2 m em drop — sem encostar no objeto."
    },
    {
      "b": "Corredor da parede ELE ESCUTA leve:",
      "t": " objetos das salas atrás da parede não desenham mais nessa vista (desenhos estimados de ~490 pra ~165 no Médio), sombra da lanterna sem projetor atrás de parede e decals/papéis só do andar atual. Sem remover detalhe nenhum."
    },
    {
      "b": "Virar a câmera sem tranco:",
      "t": " o desenho duplicado do pré-aquecimento do corredor leste saiu do gameplay; objetos atrás de parede saem do desenho mais cedo por qualidade e a sombra da lanterna projeta só o alcance útil. Nenhum objeto ou detalhe foi removido."
    },
    {
      "b": "Menos custo contínuo:",
      "t": " áudio reutiliza um buffer de ruído único, interação é varrida por distância, móveis animados param de recompor matriz, gamepad ausente não custa por quadro e o grão de filme pausa no Leve."
    },
    {
      "b": "Morreu no co-op, itens caem:",
      "t": " tudo que você carregava — cura, munição, pilhas, armas, lanterna, chaves, fusível, cartão e módulo — fica no chão onde você morreu, pra equipe recolher item a item. Item de missão caído não conta como possuído até alguém pegar de volta, e o objetivo aponta recuperar onde caiu. Moedas nunca caem: saldo intacto, sem desconto e ninguém recolhe moeda de outro. Espectador continua com lanterna infinita; ao respawnar vale a regra normal. Solo não muda."
    },
    {
      "b": "Itens em qualquer ordem:",
      "t": " pegou fusível, chave, cartão ou módulo fora da ordem guiada, o objetivo reconhece automaticamente e avança quando o requisito que faltava fecha. Vale solo e multiplayer, com item de qualquer jogador contando pra equipe."
    },
    {
      "b": "Monstro presente:",
      "t": " ele ronda as regiões de ruído, porta e objetivo, investiga gerador, senha errada e grade sempre, e não some por minutos. No Fácil ele aparece menos e dá mais respiro; no Médio, sinal dele em até cerca de 1 minuto e investigação da região mais frequente — sem nascer na sua frente. Barreira, atordoamentos e sumiço pós-morte iguais."
    },
    {
      "b": "Missões redistribuídas:",
      "t": " itens e documentos mudam de sala a cada partida, espalhados pelos três andares e longe um do outro — ninguém termina sem passar pelo 2º andar e pelo subsolo. O objetivo na tela diz a sala certa daquela partida."
    },
    {
      "b": "Senhas novas a cada partida:",
      "t": " gerador, Sala de Segurança e Sala Elétrica têm códigos diferentes a cada vez, em documentos pelo prédio. Leu o documento, a senha fica anotada nos objetivos pra equipe. Errar faz bipe e pode atrair a criatura."
    },
    {
      "b": "Equipar/desequipar permanente:",
      "t": " na loja, o Walkie-Talkie permanente comprado pode ser equipado ou desequipado — desequipado, o rádio volta a precisar ser achado no mapa; a compra continua sua."
    },
    {
      "b": "Chat no lobby:",
      "t": " na tela da sala, antes de começar, dá pra conversar por texto e voz com quem está no lobby — histórico rolável, nome e cor por jogador, mensagens recentes pra quem entrar depois e conversa limpa ao sair/trocar de sala, sem vazar pra outra sala."
    },
    {
      "b": "Corredor leste sem queda de FPS:",
      "t": " sair da sala inicial e virar à direita não trava mais — pré-aquecimento em fatias na intro/porta, oclusão atrás de paredes além de 20 m e sombra da lanterna só até 20 m, sem baixar o visual."
    },
    {
      "b": "Servidor online / offline:",
      "t": " na aba ATUALIZAÇÃO o indicador agora diz “Servidor online” em verde ou “Servidor offline” em vermelho, sem texto técnico."
    },
    {
      "b": "Walkie-Talkies no prédio:",
      "t": " agora o rádio coletivo precisa ser encontrado — solo, duo e trio têm 1 por partida (70% na Sala de Segurança, 30% na área de máquinas do porão); grupo de 4 tem 2, um em cada área. Achar um libera o rádio pra equipe toda. Na loja, o Walkie-Talkie permanente custa 5.000 moedas, compra única pra sempre: quem tem já entra com o rádio liberado, sem precisar achar no mapa."
    },
    {
      "b": "Amém só no começo:",
      "t": " o canto do rádio agora toca só no início da partida, uma vez — não volta no gerador, nos sustos, na morte nem na fuga."
    },
    {
      "b": "Walkie-Talkie:",
      "t": " segure o botão do rádio pra falar com a sala toda de qualquer distância, solte pra parar — com bip de rádio e nome de quem transmite. O fone abre a comunicação: volume e silêncio de cada jogador, ouvir equipe ligado/desligado e ativar/desativar o rádio. Voz por proximidade continua igual."
    },
    {
      "b": "Multiplayer sem trava:",
      "t": " 10 vistorias no travamento — posição e monstro sem acumular atraso no convidado, quem retoma a vaga não congela, sinalizador não força ressincronização inteira, voz mais leve no uplink e nome do parceiro sem reconstruir textura a cada entrada."
    },
    {
      "b": "Salas recentes:",
      "t": " o histórico de salas apaga sozinho depois de 10 minutos — só ficam salas reais recentes deste aparelho, sem sala inventada."
    },
    {
      "b": "Cabeça e lanterna:",
      "t": " bonecos sem cabeça girando na prévia e no multiplayer; lanterna de 10 minutos exatos e cada pilha recarregando 50% da carga."
    },
    {
      "b": "Pilha rápida:",
      "t": " botão USAR PILHA na tela quando a lanterna fraqueja e ações no topo da mochila — sem descer nas informações pra usar ou equipar."
    },
    {
      "b": "Multiplayer:",
      "t": " convidado sem trava de posição atrasada e chat de voz formando pra todos, mesmo com mic desligado no começo."
    },
    {
      "b": "Solo:",
      "t": " chat e microfone somem na campanha; SINAIS continuam."
    },
    {
      "b": "Porão seco:",
      "t": " águas removidas a pedido — sem água nos pés, sem poças, sem passo molhado e sem pingos. Sujeira, mofo, ferrugem, canos, ralos e barris continuam."
    },
    {
      "b": "Correção urgente:",
      "t": " o erro que travava a abertura do 3D na Beta2.19 foi resolvido — o jogo volta a abrir normalmente, com tudo da atualização anterior."
    },
    {
      "b": "Texturas:",
      "t": " placas, cartazes e paredes com cor certa, sem sangrar na borda, sem esticar e com menos cintilação sob a lanterna."
    },
    {
      "b": "Armas:",
      "t": " remodeladas mais realistas na mão — aço escovado, pegada de borracha, madeira com veio, detalhes e recuo imediato. Continuam só atordoando, nos mesmos tempos."
    },
    {
      "b": "Personagens:",
      "t": " animação e texturas de todos corrigidas — cabeça acompanha o olhar sem girar, interagir não contorce o corpo, parceiro anda no ritmo certo e agachar não afunda no piso."
    },
    {
      "b": "Desempenho:",
      "t": " menos queda de FPS ao sair da sala — o prédio revela os objetos em fatias e a resolução reage mais rápido."
    },
    {
      "b": "Portas:",
      "t": " porta que não abria e era só enfeite virou parede. Porta real, trancada e barricada continuam como eram."
    },
    {
      "b": "Móveis:",
      "t": " os que tampavam porta no 3º andar foram afastados — caminho livre."
    },
    {
      "b": "Corpos:",
      "t": " vítimas anteriores pelo prédio, com a base dos personagens que já temos — a maior parte no porão, sem exagero e sem bloquear rota."
    },
    {
      "b": "Quinas:",
      "t": " pontos abertos nos cantos fechados em todos os andares — sem fresta pra dentro da parede nem ver o vazio encostando a câmera na quina."
    },
    {
      "b": "Atualização:",
      "t": " baixa só os arquivos alterados e mantém a versão anterior se algo falhar. Salvamentos e progresso intactos."
    },
    {
      "b": "Objetivo sempre em dia:",
      "t": " mochila e painel de objetivos abertos atualizam na hora quando um parceiro pega item de missão; porta já destravada e fusível já instalado não são pedidos de novo; reconectar não perde item coletado e progresso de outra sala não mistura com a partida atual."
    }
  ],
  "compatibility": {
    "platform": "Android",
    "minAndroid": "7.0 (API 24)",
    "packageName": "com.renato.oultimosinal",
    "preservesData": true,
    "installOverPrevious": true,
    "multiplayerProtocol": 14,
    "multiplayerSameVersionRequired": false,
    "apkRequiredFor": [
      "invólucro nativo Android",
      "permissões",
      "ícone",
      "nome do pacote"
    ],
    "multiplayerMinClientVersion": "Beta2.3"
  },
  "download": {
    "apk": "",
    "apkFileName": "0317-Beta2.31.apk",
    "zip": "",
    "zipFileName": "03-17-Beta2.31.zip",
    "sizeBytes": null,
    "sha256": ""
  },
  "files": [
    "index.html",
    "assets/update.json",
    "assets/update.js",
    "assets/amem-final.mp3",
    "assets/amem-radio.mp3",
    "assets/amem-sussurro.mp3",
    "assets/bigfoot.glb",
    "assets/capa-apk.jpg",
    "assets/capa2-criatura.webp",
    "assets/escopeta-recarga.mp3",
    "assets/escopeta-tiro.mp3",
    "assets/garrafa-quebra.mp3",
    "assets/jumpscare-grito.mp3",
    "assets/jumpscare-rosto.webp",
    "assets/jumpscare-rosto2.webp",
    "assets/menu-corredor.webp",
    "assets/menu-fundo.webp",
    "assets/menu-novo.jpg",
    "assets/monstro-voz.mp3",
    "assets/pistola-recarga.mp3",
    "assets/pistola-tiro.mp3",
    "assets/surv-female.glb",
    "assets/surv-male-a.glb",
    "assets/surv-male-b.glb",
    "assets/temporex-numbers.mp3",
    "assets/manifesto.js",
    "assets/manifesto.json",
    "assets/rato-guincho.mp3",
    "assets/icons/balas.webp",
    "assets/icons/bandagem.webp",
    "assets/icons/bastao.webp",
    "assets/icons/cartuchos.webp",
    "assets/icons/choque.webp",
    "assets/icons/dardos.webp",
    "assets/icons/escopeta.webp",
    "assets/icons/garrafa.webp",
    "assets/icons/lanterna.webp",
    "assets/icons/pilhas.webp",
    "assets/icons/pistola.webp",
    "assets/icons/remedio.webp",
    "assets/icons/sinalizador.webp",
    "assets/icons/tranqGun.webp",
    "assets/noxium-games.jpg"
  ],
  "history": [
    {
      "version": "Beta2.31",
      "releasedAt": "2026-12-31",
      "title": "Loja nova, MEUS EQUIPAMENTOS e preparação",
      "image": "assets/menu-novo.jpg",
      "summary": "Loja reformulada: toda compra pede confirmação visual e mostra COMPRA REALIZADA com o saldo atualizado na hora; permanente e sobrevivente ficam COMPRADO e nunca são cobrados de novo. Nova aba MEUS EQUIPAMENTOS com tudo que você já comprou, separado em armas, equipamentos e sobreviventes, com nome, imagem, descrição e equipar/desequipar. Antes de acordar, a tela de PREPARAÇÃO mostra os 6 espaços: equipado da loja entra na partida e é usado nela; desequipado continua guardado pra outra partida. No multiplayer cada jogador tem o próprio inventário, moedas e equipamentos; só sincroniza o sobrevivente equipado e o Walkie-Talkie permanente equipado. Permanente nunca se perde ao sair ou morrer."
    },
    {
      "version": "Beta2.30",
      "releasedAt": "2026-12-30",
      "title": "Arma de fogo pode nascer na Sala de Segurança",
      "image": "assets/menu-novo.jpg",
      "summary": "Arma de fogo na Sala de Segurança: faz sentido sala de segurança guardar arma de verdade. Continuam 2 itens visíveis garantidos, mas um deles pode virar pistola, escopeta ou arma de tranquilizantes, já com munição. Chance por dificuldade: Fácil 40% (pistola 16%, escopeta 12%, tranquilizante 12%), Médio 35% (15/10/10), Difícil 30% (13/8,5/8,5) e HARD 25% (11/7/7). O conjunto garantido escondido nos caches não muda; se a mesma arma também estiver num cache, a segunda vira munição. No multiplayer o anfitrião sorteia e todo mundo vê a mesma sala."
    },
    {
      "version": "Beta2.29",
      "releasedAt": "2026-12-30",
      "title": "Itens de progressão visíveis e tábuas apoiadas",
      "image": "assets/menu-novo.jpg"
    },
    {
      "version": "Beta2.28",
      "releasedAt": "2026-12-30",
      "title": "Geometria e texturas corrigidas: parede sem esticar, nada flutuando",
      "image": "assets/menu-novo.jpg"
    },
    {
      "version": "Beta2.27",
      "releasedAt": "2026-12-30",
      "title": "Desempenho avançado sem perda visual: corredor muito mais leve",
      "image": "assets/menu-novo.jpg",
      "summary": "Auditoria completa de desempenho sem tirar nada do jogo: nenhum objeto removido, nenhuma textura reduzida, iluminação e atmosfera intactas. Portas, batentes, placas e avisos continuam sem pop-in, mas agora são desenhados agrupados por material e setor — na vista do corredor ELE ESCUTA os desenhos caíram de ~800 para ~340 por quadro. O culling varre só o andar atual, a colisão e a rota do monstro não varrem mais o mapa inteiro, o solo não paga as luzes de parceiro apagadas e vazamentos de memória de itens largados/sinalizadores foram fechados. Escadas e troca de andar sem descarregar o mapa."
    },
    {
      "version": "Beta2.26",
      "releasedAt": "2026-12-30",
      "title": "Portas e placas sem pop-in + corredor ELE ESCUTA mais leve",
      "image": "assets/menu-novo.jpg",
      "summary": "Portas e placas sem pop-in: folha, batente, soleira, leitor de trava, barricada, elevador, placas de sala, quadros AVISOS, placa SAÍDA e a pichação ELE ESCUTA não somem mais ao virar a câmera nem ao abrir porta — são importantes e agora revelam antes de entrar na vista. O corredor continua leve sem desenhar o prédio todo atrás da parede: varredura de culling menor por quadro, decals/papéis/entulho por setor, sombra da lanterna no alcance útil e oclusão recalibrada por qualidade."
    },
    {
      "version": "Beta2.25",
      "releasedAt": "2026-12-30",
      "title": "Abertura NOXIUM GAMES + Floresta e final cinematográfico: perseguição, armadilha que prende a criatura e porta final + itens da missão com destaque discreto",
      "image": "assets/menu-novo.jpg",
      "summary": "O 03:17 agora abre como produção da NOXIUM GAMES: tela preta com interferência, a logo oficial prateada surgindo com fumaça e som misterioso, o título 03:17 em clima de terror e o crédito CRIADO POR RENATO SOUSA, antes da transição suave pro menu. Uma vez por abertura do app e pulável com um toque. Sair do prédio não é mais o fim: ele persegue o grupo pela floresta de quatro, seguindo o rastro, e uma armadilha antiga de caça — fosso coberto e jaula que cai das copas — prende a criatura no trecho final. Prende, nunca mata: ele fica lutando contra as grades enquanto a porta final de ferro se abre. Todos os jogadores vivos precisam atravessar pra vir a transição pros créditos, com a recompensa da fuga de +100 moedas uma vez só. A floresta ganhou copas em camadas, árvores mortas emoldurando a trilha, samambaias, poças, cogumelos pálidos, postes com marca âmbar, feixes de luar, neblina baixa e sons de coruja e galhos quebrando — tudo instanciado/compartilhado, sem luz dinâmica nova. O item que a missão está pedindo agora — fusível, chave, cartão, módulo, lanterna ou o documento com a senha — ganha um contorno luminoso discreto amarelo/branco com brilho suave, pra achar sem percorrer a sala encostando em tudo. Só o alvo atual acende: item de missão futura não é revelado, nada acende atrás de parede e, quando alguém coleta, o destaque apaga pra equipe toda. Coletável comum visível (arma, pilhas, Walkie-Talkie e item largado/caído) acende de perto. Alcance de coleta maior: missão e documento a 2,6 m, coletável a 2,3 m e drop a 2,2 m, com nome e opção de interação ao olhar na direção. Sem luz dinâmica nova por item, pra não pesar no Android, e sem efeito exagerado que quebre o terror."
    },
    {
      "version": "Beta2.24",
      "releasedAt": "2026-12-30",
      "title": "Correção de travamentos por área: virar a câmera sem tranco, objetos atrás de parede fora do desenho mais cedo e menos custo contínuo no Android",
      "image": "assets/menu-novo.jpg",
      "summary": "Investigação dos travamentos ao entrar em áreas cheias de objetos e virar a câmera, principalmente pra direita saindo do dormitório. Achado principal: durante o jogo, o pré-aquecimento do corredor leste desenhava a cena inteira uma segunda vez a cada poucos quadros — esse desenho duplicado saiu do gameplay e ficou só na intro. Objetos atrás de parede agora saem do desenho a partir de 14 m no Médio (antes 20 m) e a sombra da lanterna projeta até 14 m no Médio, sem remover nenhum objeto ou detalhe do cenário. Também caiu custo contínuo: um único buffer de ruído de áudio reutilizado em vez de criar um novo a cada passo/efeito, interação varrida por distância antes de testar condições, gavetas/estante sem recompor matriz pra sempre, sem consulta de gamepad quando não há controle e grão de filme parado no Leve. Multiplayer, solo, salvamentos, moedas, códigos e sistema de atualizações intactos. FPS real só o teste no aparelho confirma."
    },
    {
      "version": "Beta2.23",
      "releasedAt": "2026-12-29",
      "title": "Missões redistribuídas, senhas novas a cada partida, monstro presente, chat no lobby e servidor online/offline, itens em qualquer ordem, drop de itens ao morrer no co-op",
      "image": "assets/menu-novo.jpg",
      "summary": "Morreu no co-op, seus itens caem onde você morreu pra equipe recolher — moedas nunca caem e o espectador mantém a lanterna infinita. Item coletado fora da ordem agora é reconhecido: fusível, chaves, cartão e módulo contam assim que entram na mochila da equipe, sem o objetivo pedir de novo o que já foi pego. O monstro voltou a aparecer: ele agora ronda as regiões onde houve ruído, porta e objetivo, investiga gerador, senha errada e grade sempre, e não fica minutos sumido — no Médio você ouve sinal dele em até 1 minuto e ele investiga a sua região em até cerca de 1min45, sem nascer na sua frente. A missão mudou de verdade: os itens e documentos de cada partida agora ficam em salas sorteadas dos três andares — chave do laboratório, fusível e chave da sala elétrica, módulo e documentos mudam de lugar a cada vez, longe um do outro, e ninguém termina sem passar pelo 2º andar e pelo subsolo. As senhas também são novas a cada partida: gerador, Sala de Segurança e Sala Elétrica têm códigos de 4 dígitos diferentes, escondidos em documentos pelo prédio; depois de ler, a senha fica anotada nos objetivos pra equipe toda. Errar a senha faz bipe — e algo pode ouvir. Chat da sala no lobby: antes de acordar, quem está na sala conversa por texto e voz na própria tela da sala — histórico rolável com nome e cor de cada jogador, quem entrar depois vê as mensagens recentes e sair da sala limpa a conversa. Queda de FPS ao virar à direita saindo da sala inicial corrigida: o corredor leste agora é pré-aquecido em fatias durante a intro e a abertura da porta, objetos atrás de paredes a mais de 20 m não são desenhados e a sombra da lanterna só projeta objetos até 20 m — sem baixar o visual. Na aba ATUALIZAÇÃO o indicador agora diz “Servidor online” em verde ou “Servidor offline” em vermelho, sem texto técnico. Tudo da Beta2.22 continua: cabeça sem girar, lanterna de 10 minutos, pilha rápida +50%, travamento do convidado corrigido, voz pra todos, Walkie-Talkie completo, chat escrito rolável, histórico de salas de 10 minutos e Amém só no começo. Salvamentos, moedas, códigos e Walkie-Talkie permanente intactos."
    },
    {
      "version": "Beta2.22",
      "releasedAt": "2026-12-29",
      "title": "Cabeça sem girar, lanterna 10 minutos, convidado sem trava e voz pra todos",
      "image": "assets/menu-novo.jpg",
      "summary": "Cabeça dos bonecos sem girar: corrigido de verdade na prévia, no lobby e no multiplayer — a cabeça acompanha o olhar com limite humano e nunca acumula volta. Lanterna de 10 minutos exatos: bateria cheia rende 600 s de luz contínua, e cada pilha recarrega 50% da carga. Pilha rápida: quando a lanterna fraqueja, aparece o botão USAR PILHA na tela — um toque troca e recarrega 50% da carga, sem abrir a mochila nem descer nas informações; na mochila, usar pilha e equipar ficam no topo do detalhe. Multiplayer sem trava pra quem não é o dono da sala: posição atrasada não acumula mais no canal do convidado, estado igual não reaplica e parceiro longe anima mais leve. Chat de voz pra todos: a chamada de voz agora se forma mesmo com o microfone de alguém desligado — quem liga o mic depois entra falando sem precisar reconectar, e chamada que falha tenta de novo sozinha. Chat escrito melhor: mensagem aparece no topo livre sem HUD cobrindo, histórico rolável pra subir e ver as últimas (com botão de novas mensagens), nome com a cor do jogador e teclado sem esconder o campo. Campanha solo sem chat de voz: os botões de chat e microfone só aparecem no multiplayer. Os SINAIS continuam no solo, porque gritar atrai o monstro. Tudo o resto continua: porão seco com corpos, texturas, armas remodeladas, portas falsas fora, móveis fora das portas e quinas fechadas. Salvamentos, moedas e códigos intactos."
    },
    {
      "version": "Beta2.21",
      "releasedAt": "2026-12-29",
      "title": "Porão seco: águas removidas, corpos ficam",
      "image": "assets/menu-novo.jpg",
      "summary": "Águas do porão removidas (sem poças, piso molhado, passo molhado ou pingos); sujeira, canos, ralos e os 9 corpos continuam."
    },
    {
      "version": "Beta2.20",
      "releasedAt": "2026-12-29",
      "title": "Correção urgente: o jogo volta a abrir",
      "image": "assets/menu-novo.jpg",
      "summary": "Correção do erro que travava a abertura do 3D na Beta2.19: o material de vidro e papel das armas na mão era lido de um objeto que ainda não existia. Agora vem dos materiais do mapa, já criados antes. Menu sai do CARREGANDO, campanha, multiplayer e loja abrem, e tudo da Beta2.19 continua: texturas, armas remodeladas, animações, porão sujo com água nos pés, corpos, portas falsas removidas, móveis fora das portas, quinas fechadas e desempenho."
    },
    {
      "version": "Beta2.19",
      "releasedAt": "2026-12-29",
      "title": "Texturas, armas, animações, porão sujo e desempenho",
      "image": "assets/menu-novo.jpg",
      "summary": "Texturas corrigidas: placas, cartazes e decals com cor certa e sem sangrar na borda; piso e teto sem esticar conforme a laje; menos cintilação sob a lanterna. Armas remodeladas mais realistas na mão: aço escovado, polímero com pegada, madeira com veio, detalhes e recuo imediato — continuam só atordoando, nos mesmos tempos. Animação de todos os personagens corrigida: cabeça acompanha o olhar sem girar, interagir não contorce o corpo, parceiro lento anda no ritmo certo e agachar não afunda no piso. Desempenho ao sair da sala: paredes por andar, revelação em fatias, pré-aquecimento sem vazar entre andares e resolução que reage mais rápido à queda de FPS. Salvamentos e progresso intactos. Porão com cara de porão: sujeira, mofo, ferrugem, ralos e água nos pés com passo molhado. Porta que não abria e era só enfeite virou parede. Móveis que tampavam porta no 3º andar foram afastados. Corpos de vítimas anteriores, a maior parte no porão, sem exagero. Quinas fechadas: os pontos abertos nos cantos dos cômodos e fins de corredor foram vedados em todos os andares — sem fresta pra dentro da parede, sem ver o vazio encostando a câmera na quina. Vergas novas fecham também o vão sobre os vidros da observação e da sala de espera do 3º andar. A estante secreta ganhou fundo fechado e verga sobre a passagem, e a fresta no batente da porta da Oficina do subsolo foi fechada.",
      "highlights": [
        "Quinas fechadas: os pontos abertos nos cantos dos cômodos e fins de corredor foram vedados em todos os andares — sem fresta pra dentro da parede, sem ver o vazio encostando a câmera na quina. Vergas novas fecham também o vão sobre os vidros da observação e da sala de espera do 3º andar. A estante secreta ganhou fundo fechado e verga sobre a passagem, e a fresta no batente da porta da Oficina do subsolo foi fechada.",
        "Porão com cara de porão: mais sujeira, mofo e ferrugem nas paredes, canos e registros, ralos e água rasa nos pés — passo molhado na área alagada e nas poças, sem travar o movimento.",
        "Porta falsa fora: fim de corredor que não abria virou parede de verdade, sem folha nem maçaneta de enfeite. Porta real, trancada e barricada continuam como eram.",
        "Móveis fora das portas: bancadas, mesas e prateleiras que tampavam a passagem no 3º andar (e uma no 2º) foram afastadas — porta abre e o caminho fica livre.",
        "Corpos de vítimas anteriores pelo prédio, com a base dos personagens que já temos: a maior parte no porão, poucos nos outros andares, sem exagero e sem bloquear rota.",
        "Texturas corrigidas: placas, cartazes e decals com cor certa e sem sangrar na borda; piso e teto sem esticar conforme a laje; menos cintilação sob a lanterna.",
        "Armas remodeladas mais realistas na mão: aço escovado, polímero com pegada, madeira com veio, detalhes e recuo imediato — continuam só atordoando, nos mesmos tempos.",
        "Animação de todos os personagens corrigida: cabeça acompanha o olhar sem girar, interagir não contorce o corpo, parceiro lento anda no ritmo certo e agachar não afunda no piso.",
        "Desempenho ao sair da sala: paredes por andar, revelação em fatias, pré-aquecimento sem vazar entre andares e resolução que reage mais rápido à queda de FPS."
      ]
    },
    {
      "version": "Beta2.18",
      "releasedAt": "2026-12-29",
      "title": "Ícones da loja e da mochila corrigidos, título sem duplicar",
      "image": "assets/menu-novo.jpg",
      "summary": "Ícones da loja e da mochila corrigidos e título da loja sem duplicar: armas, itens, munição e categorias aparecem de verdade, sem imagem quebrada, sem sobrepor e sem piscar — sem emoji como ícone. Personagem agora compra e equipa na loja: comprou, equipou — a campanha começa com ele, sem tela de escolha de personagens antes da partida solo. Ao clicar em CAMPANHA, aparece a história do jogo e a escolha de dificuldade (Fácil, Médio, Difícil e HARD, com a barreira do monstro de cada uma) — o sobrevivente equipado da loja aparece discretamente e é só começar. Ícones novos gerados por imagem, sem emoji: armas, balas, dardos, cartuchos, sinalizador, garrafa, pilhas, medicamento, bandagem e lanterna na loja, na mochila e na hotbar. Códigos secretos na pegada da referência, com painel central e histórico real de resgates. Configurações novas na pegada da referência, com categorias à esquerda e cartões de qualidade/FPS. Loja nova com categorias ARMAS, PERSONAGENS e ITENS. Botão JOGAR FORA grande e óbvio ao tocar num item da mochila: cai no chão na frente, pega de volta direto na mão, aliado também pega, sem duplicar. Vistoria em todos os andares: o painel claro de apoio na boca da escadaria foi removido nas 4 caixas. Painel de vida/integridade/moedas mais pra cima, longe do analógico, e pontinhos coloridos na bússola (vermelho, verde, azul e roxo). Nome do multiplayer fixo neste aparelho e tela multiplayer nova com salas recentes reais. Desempenho melhor no multiplayer e no gráfico. Salvamentos e progresso intactos.",
      "highlights": [
        "Ícones da mochila corrigidos: armas, munição, lanterna e categorias aparecem de verdade, sem imagem quebrada, sem sobrepor e sem piscar — na mochila, na loja e na hotbar, sem emoji como ícone."
      ],
      "categories": {
        "novidades": [],
        "melhorias": [],
        "correcoes": [
          "Ícones da mochila corrigidos: armas, munição, lanterna e categorias aparecem de verdade, sem imagem quebrada, sem sobrepor e sem piscar — na mochila, na loja e na hotbar, sem emoji como ícone."
        ]
      },
      "notes": [
        {
          "b": "Correção:",
          "t": " Ícones da mochila corrigidos: armas, munição, lanterna e categorias aparecem de verdade, sem imagem quebrada, sem sobrepor e sem piscar — na mochila, na loja e na hotbar, sem emoji como ícone. (Beta2.18)."
        },
        {
          "b": "Atualização:",
          "t": " baixa só os arquivos alterados e mantém a versão anterior se algo falhar."
        }
      ]
    },
    {
      "version": "Beta2.17",
      "releasedAt": "2026-12-29",
      "title": "Ícones de armas e munição gerados por imagem, sem emoji",
      "image": "assets/menu-novo.jpg",
      "summary": "Ícones novos gerados por imagem, sem emoji: armas, balas, dardos, cartuchos, sinalizador, garrafa, pilhas, medicamento, bandagem e lanterna na loja, na mochila e na hotbar. Códigos secretos na pegada da referência, com painel central e histórico real de resgates. Configurações novas na pegada da referência, com categorias à esquerda e cartões de qualidade/FPS. Loja nova com categorias ARMAS, PERSONAGENS e ITENS. Botão JOGAR FORA grande e óbvio ao tocar num item da mochila: cai no chão na frente, pega de volta direto na mão, aliado também pega, sem duplicar. Vistoria em todos os andares: o painel claro de apoio na boca da escadaria foi removido nas 4 caixas. Painel de vida/integridade/moedas mais pra cima, longe do analógico, e pontinhos coloridos na bússola (vermelho, verde, azul e roxo). Nome do multiplayer fixo neste aparelho e tela multiplayer nova com salas recentes reais. Desempenho melhor no multiplayer e no gráfico. Salvamentos e progresso intactos."
    },
    {
      "version": "Beta2.16",
      "releasedAt": "2026-12-29",
      "title": "Loja, configurações e códigos novos, multiplayer com nome fixo e mais leve",
      "image": "assets/menu-novo.jpg",
      "summary": "Códigos secretos na pegada da referência. Configurações novas na pegada da referência. Botão JOGAR FORA na mochila, tábua da escadaria removida, nome do multiplayer fixo, tela multiplayer nova com salas recentes reais e desempenho melhor no multiplayer e no gráfico. Salvamentos e progresso intactos.",
      "highlights": [
        "Códigos secretos na pegada da referência: corredor escuro, título 03:17, painel central, campo e botão grandes e histórico real de resgates neste aparelho.",
        "Configurações novas na pegada da referência: corredor escuro, GRÁFICOS / CONTROLES / ÁUDIO / INTERFACE à esquerda, cartões LEVE / MÉDIO / ALTO / ULTRA e FPS 30 / 60 / 90 / 120 / AUTO — tudo funcional, salvo neste aparelho e aplicado na hora.",
        "Loja nova na pegada da referência: menu ARMAS / PERSONAGENS / ITENS à esquerda, cartões com retrato, preço e COMPRAR, moedas no topo — os 7 sobreviventes reais, armas e itens reais, sem moeda inventada.",
        "Multiplayer: seu nome fica fixo neste aparelho — digitou uma vez, já vem preenchido ao abrir (Vinícius é só o exemplo).",
        "Tela multiplayer nova: ENTRAR EM SALA e CRIAR SALA à esquerda, LISTA DE SALAS à direita — só salas recentes reais deste aparelho, sem sala inventada; tocar numa recente preenche o código.",
        "Desempenho: pacotes do multiplayer menores, estado só quando muda, voz mais leve e luzes de efeito sem travar o primeiro tiro/sinalizador.",
        "Mochila: toque num item e aparece o botão grande JOGAR FORA — o item cai no chão na sua frente e você ou um aliado pega de volta. Não some.",
        "Vistoria em todos os andares: a tábua/painel claro que ainda aparecia na boca da escadaria foi removida (apoio virou montante escuro recuado) e painéis iguais foram conferidos nos 4 andares."
      ],
      "categories": {
        "novidades": [
          "Códigos secretos na pegada da referência: corredor escuro, título 03:17, painel central, campo e botão grandes e histórico real de resgates neste aparelho.",
          "Configurações novas na pegada da referência: corredor escuro, GRÁFICOS / CONTROLES / ÁUDIO / INTERFACE à esquerda, cartões LEVE / MÉDIO / ALTO / ULTRA e FPS 30 / 60 / 90 / 120 / AUTO — tudo funcional, salvo neste aparelho e aplicado na hora.",
          "Loja nova na pegada da referência: menu ARMAS / PERSONAGENS / ITENS à esquerda, cartões com retrato, preço e COMPRAR, moedas no topo — os 7 sobreviventes reais, armas e itens reais, sem moeda inventada.",
          "Multiplayer: seu nome fica fixo neste aparelho — digitou uma vez, já vem preenchido ao abrir (Vinícius é só o exemplo).",
          "Tela multiplayer nova: ENTRAR EM SALA e CRIAR SALA à esquerda, LISTA DE SALAS à direita — só salas recentes reais deste aparelho, sem sala inventada; tocar numa recente preenche o código.",
          "Mochila: toque num item e aparece o botão grande JOGAR FORA — o item cai no chão na sua frente e você ou um aliado pega de volta. Não some."
        ],
        "melhorias": [
          "Desempenho: pacotes do multiplayer menores, estado só quando muda, voz mais leve e luzes de efeito sem travar o primeiro tiro/sinalizador."
        ],
        "correcoes": [
          "Vistoria em todos os andares: a tábua/painel claro que ainda aparecia na boca da escadaria foi removida (apoio virou montante escuro recuado) e painéis iguais foram conferidos nos 4 andares."
        ]
      },
      "notes": [
        {
          "b": "O que chegou de novo:",
          "t": " botão JOGAR FORA direto na mochila ao tocar no item, tábua da escadaria removida, nome do multiplayer fixo neste aparelho, tela multiplayer nova com salas recentes reais (só as que você criou ou entrou) e desempenho melhor no multiplayer e no gráfico e configurações novas e códigos secretos na pegada da referência (Beta2.16)."
        },
        {
          "b": "Atualização:",
          "t": " baixa só os arquivos alterados e mantém a versão anterior se algo falhar."
        }
      ]
    },
    {
      "version": "Beta2.15",
      "releasedAt": "2026-12-29",
      "title": "Dropar itens, escadas confiáveis e monstro audível",
      "image": "assets/menu-novo.jpg",
      "summary": "Multiplayer com menos travada, dropar itens no chão e pegar de volta, escadas sem oscilar de andar, chuva mais baixa com o monstro audível, espectador com lanterna infinita, monstro some por 8 segundos quando mata, sinalizador aceso na mão por 2 minutos, cabeça sem girar, HUD com bússola e som das armas corrigido. Garrafa quebrando com o vidro do áudio do Renato. Salvamentos e progresso intactos. Vistoria completa dos andares 1, 2 e 3 com correções de arquitetura, monstro, áudio entre andares e sincronização do co-op. E o 3º andar ganhou moedas, ratos, baratas e o objetivo secundário do registro da direção.",
      "highlights": [
        "Agora dá pra dropar itens: botão LARGAR no inventário, o item cai no chão e você ou um aliado pega de volta.",
        "Escadas mais confiáveis: a troca de andar não oscila mais no patamar e voltar na hora funciona.",
        "Chuva bem mais baixa e abafada dentro do prédio — pegadas, respiração e voz do monstro ficam na frente.",
        "Painel flutuante da escadaria removido.",
        "Multiplayer mais leve: menos travada jogando com a equipe.",
        "Quem vira espectador fica com a lanterna infinita.",
        "Quando o monstro mata um jogador, ele some por 8 segundos.",
        "O sinalizador fica na mão aceso por 2 minutos — se largar aceso no chão, continua aceso pelo tempo que falta; depois apaga e cai.",
        "Cabeça dos jogadores sem girar, com limites humanos.",
        "HUD mais limpa: vida mais pra cima, longe do analógico, e bússola no lugar do painel da equipe, sem mostrar a vida dos aliados.",
        "Som das armas corrigido: tiro e recarga voltam a tocar, pra você e pros parceiros perto.",
        "No multiplayer, o exemplo de nome agora é Vinícius.",
        "Garrafa com vidro de verdade: ao arremessar, ela quebra com o som do áudio que você mandou — você e os parceiros perto escutam, e ele ouve também.",
        "Vistoria completa dos andares 1, 2 e 3: placas e móveis flutuando ou sobrepostos corrigidos, armário que jogava você na parede, monstro que não chegava ao 3º andar, som de outro andar sumindo, contadores de documentos/andares e sincronização do co-op (barricada, estante secreta, duto e loot com mochila cheia).",
        "3º andar vivo: moedas esquecidas, ratos e baratas também lá em cima — e um objetivo secundário opcional, recuperar o registro lacrado da direção no Arquivo Administrativo (+40 moedas).",
        "Sala da ala sul do 2º andar renomeada pra Sala de Treinamento — não confunde mais com o Escritório B."
      ],
      "categories": {
        "novidades": [
          "Agora dá pra dropar itens: botão LARGAR no inventário, o item cai no chão e você ou um aliado pega de volta.",
          "Multiplayer mais leve: menos travada jogando com a equipe.",
          "Quem vira espectador fica com a lanterna infinita.",
          "Quando o monstro mata um jogador, ele some por 8 segundos.",
          "O sinalizador fica na mão aceso por 2 minutos — se largar aceso no chão, continua aceso pelo tempo que falta; depois apaga e cai.",
          "Cabeça dos jogadores sem girar, com limites humanos.",
          "HUD mais limpa: vida mais pra cima, longe do analógico, e bússola no lugar do painel da equipe, sem mostrar a vida dos aliados.",
          "Som das armas corrigido: tiro e recarga voltam a tocar, pra você e pros parceiros perto.",
          "No multiplayer, o exemplo de nome agora é Vinícius.",
          "Garrafa com vidro de verdade: ao arremessar, ela quebra com o som do áudio que você mandou — você e os parceiros perto escutam, e ele ouve também.",
          "3º andar vivo: moedas esquecidas, ratos e baratas também lá em cima — e um objetivo secundário opcional, recuperar o registro lacrado da direção no Arquivo Administrativo (+40 moedas).",
          "Sala da ala sul do 2º andar renomeada pra Sala de Treinamento — não confunde mais com o Escritório B."
        ],
        "melhorias": [
          "Pacotes do multiplayer menores e parceiro longe sem custar desenho nem animação."
        ],
        "correcoes": [
          "Cabeça dos jogadores girando: olhar com teto de desvio e rosto junto com a cabeça.",
          "Armas sem som: áudios recarregam se falharem e o som acorda ao usar a arma.",
          "Escadas mais confiáveis: a troca de andar não oscila mais no patamar e voltar na hora funciona.",
          "Painel flutuante da escadaria removido.",
          "Chuva abafando o monstro: volume menor dentro do prédio e pegadas/respiração/voz mais presentes.",
          "Vistoria dos andares: placas/móveis flutuando ou sobrepostos, rodapés atravessando passagens e luzes em verga de porta corrigidos.",
          "Monstro agora ameaça o 3º andar de verdade (sem anunciar escadaria que não existe) e não nasce em sala selada.",
          "Som de outro andar não some mais: passos, voz do parceiro e portas usam a distância real entre andares.",
          "Co-op sincroniza barricada removida, estante secreta e duto; loot não some com a mochila cheia."
        ]
      },
      "notes": [
        {
          "b": "O que chegou de novo:",
          "t": " dropar itens no chão, escadas confiáveis, chuva mais baixa com o monstro audível, multiplayer mais leve, espectador com lanterna infinita, monstro some por 8 segundos ao matar, sinalizador 2 minutos na mão, cabeça sem girar, bússola na HUD e som das armas corrigido e garrafa quebrando com o vidro do áudio do Renato (Beta2.15)."
        },
        {
          "b": "Atualização:",
          "t": " baixa só os arquivos alterados e mantém a versão anterior se algo falhar."
        }
      ]
    },
    {
      "version": "Beta2.14",
      "releasedAt": "2026-12-29",
      "title": "Nota com as principais atualizações",
      "image": "assets/menu-novo.jpg",
      "summary": "A aba ATUALIZAÇÃO agora mostra uma nota clara com as principais novidades da versão. Também traz o inventário novo, o monstro correndo de quatro na perseguição, sobreviventes corrigidos e escadas sem travada. Multiplayer, salvamentos e progresso intactos.",
      "highlights": [
        "Nota de atualizações: agora esta aba mostra as principais novidades de cada versão.",
        "Inventário novo, com categorias, grade de itens e detalhes de cada item.",
        "O monstro patrulha em pé e, quando vê você, corre de quatro igual um lobo.",
        "Sobreviventes sem girar nem se contorcer, cada um com apresentação própria na escolha.",
        "Jogo mais leve no celular e escadas sem travada ao trocar de andar."
      ],
      "categories": {
        "novidades": [
          "Nota de atualizações: agora esta aba mostra as principais novidades de cada versão.",
          "Inventário novo, com categorias, grade de itens e detalhes de cada item.",
          "O monstro patrulha em pé e, quando vê você, corre de quatro igual um lobo.",
          "Sobreviventes sem girar nem se contorcer, cada um com apresentação própria na escolha.",
          "Jogo mais leve no celular e escadas sem travada ao trocar de andar."
        ],
        "melhorias": [
          "Jogo mais leve em aparelhos como o Moto g34, sem remover nenhum sistema.",
          "Transição entre andares contínua, sem sensação de troca de mapa."
        ],
        "correcoes": [
          "Sobreviventes não giram sem parar nem se contorcem.",
          "Travada ao subir e descer escadas corrigida."
        ]
      },
      "notes": [
        {
          "b": "O que chegou de novo:",
          "t": " nota com as principais atualizações nesta aba, inventário novo, monstro correndo de quatro, sobreviventes corrigidos e escadas sem travada (Beta2.14)."
        },
        {
          "b": "Atualização:",
          "t": " baixa só os arquivos alterados e mantém a versão anterior se algo falhar."
        }
      ]
    },
    {
      "version": "Beta2.13",
      "releasedAt": "2026-12-29",
      "title": "Otimizacao, monstro de quatro, personagens e inventario novo",
      "image": "assets/menu-novo.jpg",
      "summary": "Jogo mais leve no celular; o monstro anda em pe patrulhando e, quando ve voce, desce de quatro e corre que nem lobo; sobreviventes param de girar e se contorcer; inventario novo com categorias, grade de itens e detalhes. Multiplayer, salvamentos e progresso intactos.",
      "categories": {
        "novidades": [
          "Inventario novo, sombrio e minimalista, na pegada da referencia do Renato: categorias (armas, municao, cura, ferramentas, chaves, documentos), grade de itens com quantidade e painel de detalhes com descricao, atributos reais e acoes usar/equipar/entregar. Sanidade, vida e espaco da mochila no topo.",
          "O monstro anda em pe patrulhando e investigando; quando ve o jogador e persegue, desce de quatro e corre que nem lobo, e levanta de novo ao perder o alvo.",
          "Sobreviventes corrigidos: sem girar sem parar e sem se contorcer — cabeca e tronco com limites humanos, corpo virado pra direcao certa.",
          "Na escolha do personagem, cada um se apresenta com gesto da sua categoria: o seguranca saca o tranquilizante e mira, a medica confere o estojo, o mecanico gira a chave, a investigadora levanta a camera e assim por diante, voltando a olhar pra voce."
        ],
        "melhorias": [
          "Otimizacao de desempenho para aparelhos como o Moto g34, sem remover nenhum sistema.",
          "Grao de filme pre-renderizado, luzes tremendo a meia taxa no Leve/Medio e resolucao dinamica sem oscilar.",
          "Menos trabalho por quadro: olhos do monstro sem alocacao, luzes invisiveis fora da conta e HUD da equipe atualizada a ~7 Hz.",
          "Transicao entre andares continua: luzes pre-aquecidas em pares na escada/elevador, resolucao dinamica sem reagir ao pico da troca e estado do co-op fora do frame da transicao."
        ],
        "correcoes": [
          "Personagens girando/contorcendo: rotacoes procedurais nos eixos errados dos ossos foram removidas/corrigidas e a mistura de animacoes nao cai mais na pose de repouso.",
          "Giro do parceiro no multiplayer limitado e normalizado.",
          "Travada ao subir/descer escadas (sensacao de troca de mapa): a causa era o conjunto de luzes pontuais mudando inteiro no frame da troca de andar, forcando recompilacao dos shaders. Agora as luzes do andar de destino sao pre-aquecidas em pares durante a subida, o culling usa o alcance real de cada luz com teto por qualidade e nada e forcado no frame da troca — transicao continua, sem congelamento."
        ]
      },
      "notes": [
        {
          "b": "O que chegou de novo:",
          "t": " otimizacao de desempenho, monstro correndo de quatro na perseguicao, sobreviventes sem girar/contorcer, apresentacao de cada personagem na escolha e inventario novo com categorias e detalhes (Beta2.13)."
        },
        {
          "b": "Atualização:",
          "t": " baixa só os arquivos alterados, valida a integridade e mantém a versão anterior se algo falhar."
        }
      ],
      "highlights": [
        "Inventário novo, com categorias, grade de itens e detalhes de cada item.",
        "O monstro patrulha em pé e, quando vê você, corre de quatro igual um lobo.",
        "Sobreviventes sem girar nem se contorcer, cada um com apresentação própria na escolha.",
        "Jogo mais leve no celular e escadas sem travada ao trocar de andar."
      ]
    },
    {
      "version": "Beta2.12",
      "releasedAt": "2026-12-29",
      "title": "Correcao da atualizacao do menu novo",
      "image": "assets/menu-novo.jpg",
      "summary": "Corrige a atualizacao da Beta2.10 para o menu novo: o tamanho total do pacote estava desatualizado e o mapa de arquivos do servidor nao incluia a imagem do menu, entao o download nao conferia e a versao anterior era mantida. Agora o pacote confere por completo. Menu minimalista, multiplayer e salvamentos preservados."
    },
    {
      "version": "Beta2.11",
      "releasedAt": "2026-12-29",
      "title": "Menu novo minimalista",
      "image": "assets/menu-novo.jpg",
      "summary": "Menu inicial novo, minimalista e bonito, na pegada da imagem enviada pelo Renato: corredor escuro com a criatura ao fundo, titulo 03:17 SURVIVAL HORROR no centro e lista limpa a esquerda, sem icones, placas ou textos sobrando. Multiplayer, atualizacoes e salvamentos preservados."
    },
    {
      "version": "Beta2.10",
      "releasedAt": "2026-12-28",
      "title": "Indicador do servidor",
      "image": "assets/menu-corredor.webp",
      "summary": "Ponto verde quando o servidor esta ativo e vermelho quando esta offline, no menu e na tela de atualizacao. Sem texto tecnico; multiplayer, atualizacoes e menu silencioso preservados."
    },
    {
      "version": "Beta2.9",
      "releasedAt": "2026-12-28",
      "title": "Tela de atualização limpa e menu inicial sem música",
      "image": "assets/menu-corredor.webp",
      "summary": "Interface de atualização elegante e direta: versão instalada, versão mais recente, data e status. Menu inicial volta a ser silencioso, como antes. Multiplayer e salvamentos preservados."
    },
    {
      "version": "Beta2.8",
      "releasedAt": "2026-12-28",
      "title": "Atualizador GitHub Raw",
      "image": "assets/menu-corredor.webp",
      "summary": "APK com consulta ao manifesto HTTPS no GitHub Raw, download só dos arquivos alterados, validação de integridade e recuperação segura. Multiplayer preservado."
    },
    {
      "version": "Beta2.7",
      "releasedAt": "2026-12-28",
      "title": "Gateway das atualizações: manifesto redundante contra o 502",
      "image": "assets/menu-corredor.webp",
      "summary": "Manifesto publicado em objetos redundantes e embutido na página pública; se o gateway falhar num objeto, o próximo responde — logs com a origem de cada tentativa e WSS intacto."
    },
    {
      "version": "Beta2.6",
      "releasedAt": "2026-12-28",
      "title": "HTTPS das atualizações sem rajada (fim do 502)",
      "image": "assets/menu-corredor.webp",
      "summary": "Manifesto consultado uma rota por vez, com cache, esperas progressivas para 502/503/504 e sem baixar a página de 2 MB pelo gateway que falhou — WSS e multiplayer intactos."
    },
    {
      "version": "Beta2.5",
      "releasedAt": "2026-12-28",
      "title": "Descoberta automática do servidor oficial",
      "image": "assets/menu-corredor.webp",
      "summary": "O jogo localiza e testa o servidor oficial sozinho ao abrir (HTTPS + WSS), reconecta com espera progressiva sem duplicar conexões e mostra diagnóstico por camadas — mesmo servidor no APK e no link, sem configurar nada."
    },
    {
      "version": "Beta2.4",
      "releasedAt": "2026-12-28",
      "title": "Infraestrutura do servidor multiplayer",
      "image": "assets/menu-corredor.webp",
      "summary": "Configuração de salas centralizada no manifesto do servidor, sessões com retomada de vaga, heartbeat independente, fila de mensagens e controle de versões do cliente — APK e link público compatíveis, sem recriar o multiplayer."
    },
    {
      "version": "Beta2.3",
      "releasedAt": "2026-12-28",
      "title": "Verificação de atualizações corrigida",
      "image": "assets/capa2-criatura.webp",
      "summary": "Mais rotas reais para o servidor, espera maior em rede lenta, nova tentativa automática em 1 minuto após falha e diagnóstico que diferencia sem internet de servidor indisponível ou recusando a consulta."
    },
    {
      "version": "Beta2.2",
      "releasedAt": "2026-12-28",
      "title": "Central de atualizações e servidor refeito",
      "image": "assets/capa2-criatura.webp",
      "summary": "Endereço público completo, manifesto em script+JSON, aviso sem interromper a partida, histórico com datas e download seguro por cima da versão atual."
    },
    {
      "version": "Beta2.1.1",
      "releasedAt": "2026-12-28",
      "title": "Teste do servidor de atualização",
      "image": "assets/menu-corredor.webp",
      "summary": "Versão de teste da aba ATUALIZAÇÃO, sem mudança no jogo; o teste expôs a rota que recebia 403."
    },
    {
      "version": "Beta2.1",
      "releasedAt": "2026-12-28",
      "title": "Primeira aba de atualização com servidor",
      "image": "assets/menu-fundo.webp",
      "summary": "A aba passou a consultar um manifesto no servidor e a oferecer download quando houvesse versão maior."
    },
    {
      "version": "Beta2.0",
      "releasedAt": "2026-12-28",
      "title": "Vistoria estrutural dos andares",
      "image": "assets/menu-corredor.webp",
      "summary": "Vigas, sancas, janelas e paredes corrigidas nos andares e no subsolo; queda do monstro sem atravessar parede."
    },
    {
      "version": "Beta1.9",
      "releasedAt": "2026-12-28",
      "title": "Mão vazia e aba ATUALIZAÇÃO",
      "image": "assets/capa-apk.jpg",
      "summary": "Slot MÃO na hotbar e aba ATUALIZAÇÃO no menu com notas da versão e download do jogo completo."
    },
    {
      "version": "Beta1.8",
      "releasedAt": "2026-12-28",
      "title": "Pistola e jumpscare novo",
      "image": "assets/jumpscare-rosto2.webp",
      "summary": "Pistola com os áudios do Renato, carregador de 6 e atordoamento de 30s; jumpscare com grito exclusivo e rosto novo."
    },
    {
      "version": "Beta1.7",
      "releasedAt": "2026-12-28",
      "title": "Aranha realista e paredes estáveis",
      "image": "assets/menu-fundo.webp",
      "summary": "Fim da cintilação nas molduras, aranha tarântula realista só ao abrir gaveta e sem dano."
    },
    {
      "version": "Beta1.6",
      "releasedAt": "2026-12-28",
      "title": "Corredores livres e arma no dormitório",
      "image": "assets/menu-corredor.webp",
      "summary": "Pilares removidos de frente às portas e 40% de chance de bastão ou choque no dormitório inicial."
    },
    {
      "version": "Beta1.5",
      "releasedAt": "2026-12-28",
      "title": "Armas garantidas em toda partida",
      "image": "assets/capa2-criatura.webp",
      "summary": "Escopeta, tranquilizante, bastão, choque, sinalizador e garrafa sempre existem; só o esconderijo é sorteado."
    },
    {
      "version": "Beta1.4",
      "releasedAt": "2026-12-28",
      "title": "Correções da escadaria e das armas",
      "image": "assets/menu-corredor.webp",
      "summary": "Rodada de correções incorporada à Beta 1.5: entrada da escadaria livre e armas presentes em toda partida."
    },
    {
      "version": "Beta1.3",
      "releasedAt": "2026-12-28",
      "title": "Configurações que cabem e queda do monstro",
      "image": "assets/menu-fundo.webp",
      "summary": "Categorias das configurações cabem e rolam; apagado, o monstro desaba devagar e respira até levantar."
    },
    {
      "version": "Beta1.2",
      "releasedAt": "2026-12-28",
      "title": "Configurações e loja em tela cheia",
      "image": "assets/capa-apk.jpg",
      "summary": "Botões maiores, espaço de verdade e FPS sempre visível e atualizado."
    },
    {
      "version": "Beta1.1",
      "releasedAt": "2026-12-28",
      "title": "Tempos de atordoamento exatos",
      "image": "assets/menu-corredor.webp",
      "summary": "Armas de fogo 30s, tranquilizante 1min30 e corpo a corpo 5s; botão voltar fixo nas telas secundárias."
    },
    {
      "version": "Beta1.0",
      "releasedAt": "2026-12-28",
      "title": "Sobreviventes e monstro revisados",
      "image": "assets/capa2-criatura.webp",
      "summary": "Modelos e animações revisados, brechas fechadas e paleta do monstro mais escura, sem mudar a forma dele."
    },
    {
      "version": "Beta0.9",
      "releasedAt": "2026-12-28",
      "title": "Elevador, escadaria e configurações profissionais",
      "image": "assets/menu-fundo.webp",
      "summary": "Elevador com portas deslizantes e sons metálicos; qualidade, limite de FPS e sensibilidades salvos por jogador."
    },
    {
      "version": "Beta0.8",
      "releasedAt": "2026-12-28",
      "title": "Chave mestra",
      "image": "assets/menu-corredor.webp",
      "summary": "Código CHAVEMESTRA0317 destranca salas, saída, elevador e grades, persistindo para a equipe."
    },
    {
      "version": "Beta0.7",
      "releasedAt": "2026-12-28",
      "title": "Identidade por andar e pulo refeito",
      "image": "assets/menu-fundo.webp",
      "summary": "Cada andar com identidade própria, pulo sobre móveis e auditoria de colisões e hitboxes."
    },
    {
      "version": "Beta0.6",
      "releasedAt": "2026-12-28",
      "title": "Passos dele e sangue podre",
      "image": "assets/capa2-criatura.webp",
      "summary": "Passos espaciais do monstro, sem frases narrativas na tela e cores de sangue podre escuras."
    },
    {
      "version": "Beta0.5",
      "releasedAt": "2026-12-28",
      "title": "Terceiro andar administrativo",
      "image": "assets/menu-corredor.webp",
      "summary": "Andar de administração e pesquisas acessível só pelo elevador destravável, com vistoria do térreo."
    },
    {
      "version": "Beta0.4",
      "releasedAt": "2026-12-28",
      "title": "Cores do monstro e ala sul sinalizada",
      "image": "assets/menu-fundo.webp",
      "summary": "Cores originais do modelo restauradas, corredores mais largos e ala sul maior e sinalizada."
    },
    {
      "version": "Beta0.3",
      "releasedAt": "2026-12-28",
      "title": "Ala sul nos três andares",
      "image": "assets/menu-corredor.webp",
      "summary": "Salão, recepção, administração, refeitório, cozinha, escritórios e depósitos; IA anti-travamento."
    },
    {
      "version": "Beta0.2",
      "releasedAt": "2026-12-28",
      "title": "Novo monstro e sobreviventes refeitos",
      "image": "assets/capa2-criatura.webp",
      "summary": "Modelo enviado pelo Renato virou o monstro e os humanos foram refeitos mantendo identidades e classes."
    },
    {
      "version": "Beta0.1",
      "releasedAt": "2026-12-27",
      "title": "Nova numeração: 1 a 4 jogadores e dificuldades",
      "image": "assets/menu-corredor.webp",
      "summary": "Recomeço da numeração com multiplayer de 1 a 4 jogadores e dificuldades Fácil, Médio, Difícil e HARD."
    }
  ],
  "hotUpdate": {
    "enabled": true,
    "files": [
      "index.html",
      "assets/amem-final.mp3",
      "assets/amem-radio.mp3",
      "assets/amem-sussurro.mp3",
      "assets/bigfoot.glb",
      "assets/capa-apk.jpg",
      "assets/capa2-criatura.webp",
      "assets/escopeta-recarga.mp3",
      "assets/escopeta-tiro.mp3",
      "assets/garrafa-quebra.mp3",
      "assets/jumpscare-grito.mp3",
      "assets/jumpscare-rosto.webp",
      "assets/jumpscare-rosto2.webp",
      "assets/menu-corredor.webp",
      "assets/menu-fundo.webp",
      "assets/menu-novo.jpg",
      "assets/monstro-voz.mp3",
      "assets/pistola-recarga.mp3",
      "assets/pistola-tiro.mp3",
      "assets/surv-female.glb",
      "assets/surv-male-a.glb",
      "assets/surv-male-b.glb",
      "assets/temporex-numbers.mp3",
      "assets/rato-guincho.mp3",
      "assets/icons/balas.webp",
      "assets/icons/bandagem.webp",
      "assets/icons/bastao.webp",
      "assets/icons/cartuchos.webp",
      "assets/icons/choque.webp",
      "assets/icons/dardos.webp",
      "assets/icons/escopeta.webp",
      "assets/icons/garrafa.webp",
      "assets/icons/lanterna.webp",
      "assets/icons/pilhas.webp",
      "assets/icons/pistola.webp",
      "assets/icons/remedio.webp",
      "assets/icons/sinalizador.webp",
      "assets/icons/tranqGun.webp",
      "assets/noxium-games.jpg"
    ],
    "fileHashes": {
      "index.html": "8b5e800851c9517afdbaef7a9318d0719617e9fb026f36b4cf6de97c9d757b8c",
      "assets/amem-final.mp3": "0506f96c4bac861e7c50213bd56aa14e15b85773d553594782dd87646e76fefb",
      "assets/amem-radio.mp3": "cf23791d8f0250466f9af2cd1a6b8da9318e2c1f2856dedb62bc2cbae291409f",
      "assets/amem-sussurro.mp3": "d91fc40ad18651d854dec6e7e022ac763da8dd8b9eb34e54692db3b56f6f5bd5",
      "assets/bigfoot.glb": "ebd1aa9b2de42b441609d47d16365a2642a28fa08229764edbe4fe99c5f669d6",
      "assets/capa-apk.jpg": "8308a647274cd08578440fed6b6f2e5542b6f710ea07b334d9861586e18e0647",
      "assets/capa2-criatura.webp": "3ba2459b5e7bee39b03993b40f0ba680abee35e2aef1028f3ec69cf25124be88",
      "assets/escopeta-recarga.mp3": "81b440868d2235ddbb521a3fa8052e53bba4e286b2259df0987cb6cf7f2ea6b7",
      "assets/escopeta-tiro.mp3": "28ac5cfaeffb6946a6ad839cb7ad33ea2b2f3f7131b9d9782c4f0dbe61802234",
      "assets/garrafa-quebra.mp3": "fe432e7764bd21b955d9a4273f605d5103144e6d82713464a710adde63adc609",
      "assets/jumpscare-grito.mp3": "5ecdb786e1a3a79d37f276fd6979ebdc43bc0ed013042a2f90b9cd93ec078e4a",
      "assets/jumpscare-rosto.webp": "bb31fd0e29642ee2a629c07f7495a45a366b977a247e6d582db307c62d03baf8",
      "assets/jumpscare-rosto2.webp": "34731afd65679df208f7387f539aeb77347dbc4006f08b01b18f77c37720af43",
      "assets/menu-corredor.webp": "c075b17e39545af276c22b8dc89c1aff15041d429489065de79d4e9e35c6115d",
      "assets/menu-fundo.webp": "d7efbce3c44c96693126be0e3e5443886d10e1f77dd846ec60077197c09dc205",
      "assets/menu-novo.jpg": "0cb12e6ceca776d5e72f2d6a1d1f8ff070374cfb95a98b181c2264ba487aa59e",
      "assets/monstro-voz.mp3": "5eeeac44f7f69415633e420628f31a3b87de0fc31238ab753204383553213b2e",
      "assets/pistola-recarga.mp3": "1faf414486ba8daf71b0800d9f1fea94128425c8d866a4c4112587f98b5a4c37",
      "assets/pistola-tiro.mp3": "8a558777d41d09920b93e0f10c5c60c02646258538087ea9808e27c224780e2b",
      "assets/surv-female.glb": "dadbe5750c73d9077c6c8841d4fcb71b76aa4073041944e66c271a16876821de",
      "assets/surv-male-a.glb": "699cbb06a252d370f42f1c903317826679969a55249c4fff81eb30134e42b61f",
      "assets/surv-male-b.glb": "fad00f6b6e48f0c948dd9b8608aeb14a11fd266db645056608ab7d6f2c3dec8c",
      "assets/temporex-numbers.mp3": "f2deca46b513ec757ece814defa53e25e9bced16cbfee9ba1fcbc961ae98d2cf",
      "assets/rato-guincho.mp3": "08f64607d788410e12794c21345584e65946123013a51cbd7e418b3b9faba3c1",
      "assets/icons/balas.webp": "ccef900fe5b6fcab1f24228fdfac90ca7feaef61124acfa7db292e49eb99c680",
      "assets/icons/bandagem.webp": "f7a8a1faccbc882af7480fda1fe0c51fa5ee98890511ceaffee00445f878016f",
      "assets/icons/bastao.webp": "3b1d438e06924674ae839ad3d4d682f1ed12dcb602ecbbe9f0c601a72ad41fd7",
      "assets/icons/cartuchos.webp": "17afd77fa18e75e07102229bc796c5c101708b3bb3ff0860821b2344a49cc884",
      "assets/icons/choque.webp": "ccae9459ada07221eeab495fe00068b424aa9bb492783e0b092069b76ca801ca",
      "assets/icons/dardos.webp": "a69aba322974cff089699d79be05131f164dc8f74ba1b7d65d4b7637567d1a1d",
      "assets/icons/escopeta.webp": "a7384e90bc77f121c2e08e3a84d63ea42f0188f544dd549d51b3382bbeabe062",
      "assets/icons/garrafa.webp": "875f6a3bf4b44bae7bf70ad2f5330216d9e3abd26f6424a6ec8e08303642d415",
      "assets/icons/lanterna.webp": "5403cab9c92f9962072aadddbb16a5049be5b68f947f3e489c5cf42b5a246ea4",
      "assets/icons/pilhas.webp": "91bd3055a46d95a9c78a1f9d4e9341b521c0af341b14e725213690a6c2dc6ab4",
      "assets/icons/pistola.webp": "4858ceafef318030c3e5d1f372163e79ee1d2454f7484653307303fc28cf7fbf",
      "assets/icons/remedio.webp": "7a3df04d48fe9fec95a9a76b42010fd8a79cf98259341e68a69a34eb2aa4d8f4",
      "assets/icons/sinalizador.webp": "286fe8296cfd011ec4d2c57af93249e16efb55891cf4b2c771364cc22d1d961b",
      "assets/icons/tranqGun.webp": "02de9b3e5b3d6683c24c8021a0bf56ca4a249aca302f8a85426109c7c8735780",
      "assets/noxium-games.jpg": "56fda71fdf015be529602a3a8537dfd09f548056ffcb69a8a943572d9c6dabe0"
    },
    "totalBytes": 13474083,
    "requiresReinstall": false,
    "rollback": "automatic-on-failed-first-boot",
    "preservesData": true,
    "worksOfflineAfterApply": true
  },
  "fileHashes": {
    "index.html": "8b5e800851c9517afdbaef7a9318d0719617e9fb026f36b4cf6de97c9d757b8c",
    "assets/amem-final.mp3": "0506f96c4bac861e7c50213bd56aa14e15b85773d553594782dd87646e76fefb",
    "assets/amem-radio.mp3": "cf23791d8f0250466f9af2cd1a6b8da9318e2c1f2856dedb62bc2cbae291409f",
    "assets/amem-sussurro.mp3": "d91fc40ad18651d854dec6e7e022ac763da8dd8b9eb34e54692db3b56f6f5bd5",
    "assets/bigfoot.glb": "ebd1aa9b2de42b441609d47d16365a2642a28fa08229764edbe4fe99c5f669d6",
    "assets/capa-apk.jpg": "8308a647274cd08578440fed6b6f2e5542b6f710ea07b334d9861586e18e0647",
    "assets/capa2-criatura.webp": "3ba2459b5e7bee39b03993b40f0ba680abee35e2aef1028f3ec69cf25124be88",
    "assets/escopeta-recarga.mp3": "81b440868d2235ddbb521a3fa8052e53bba4e286b2259df0987cb6cf7f2ea6b7",
    "assets/escopeta-tiro.mp3": "28ac5cfaeffb6946a6ad839cb7ad33ea2b2f3f7131b9d9782c4f0dbe61802234",
    "assets/garrafa-quebra.mp3": "fe432e7764bd21b955d9a4273f605d5103144e6d82713464a710adde63adc609",
    "assets/jumpscare-grito.mp3": "5ecdb786e1a3a79d37f276fd6979ebdc43bc0ed013042a2f90b9cd93ec078e4a",
    "assets/jumpscare-rosto.webp": "bb31fd0e29642ee2a629c07f7495a45a366b977a247e6d582db307c62d03baf8",
    "assets/jumpscare-rosto2.webp": "34731afd65679df208f7387f539aeb77347dbc4006f08b01b18f77c37720af43",
    "assets/menu-corredor.webp": "c075b17e39545af276c22b8dc89c1aff15041d429489065de79d4e9e35c6115d",
    "assets/menu-fundo.webp": "d7efbce3c44c96693126be0e3e5443886d10e1f77dd846ec60077197c09dc205",
    "assets/menu-novo.jpg": "0cb12e6ceca776d5e72f2d6a1d1f8ff070374cfb95a98b181c2264ba487aa59e",
    "assets/monstro-voz.mp3": "5eeeac44f7f69415633e420628f31a3b87de0fc31238ab753204383553213b2e",
    "assets/pistola-recarga.mp3": "1faf414486ba8daf71b0800d9f1fea94128425c8d866a4c4112587f98b5a4c37",
    "assets/pistola-tiro.mp3": "8a558777d41d09920b93e0f10c5c60c02646258538087ea9808e27c224780e2b",
    "assets/surv-female.glb": "dadbe5750c73d9077c6c8841d4fcb71b76aa4073041944e66c271a16876821de",
    "assets/surv-male-a.glb": "699cbb06a252d370f42f1c903317826679969a55249c4fff81eb30134e42b61f",
    "assets/surv-male-b.glb": "fad00f6b6e48f0c948dd9b8608aeb14a11fd266db645056608ab7d6f2c3dec8c",
    "assets/temporex-numbers.mp3": "f2deca46b513ec757ece814defa53e25e9bced16cbfee9ba1fcbc961ae98d2cf",
    "assets/rato-guincho.mp3": "08f64607d788410e12794c21345584e65946123013a51cbd7e418b3b9faba3c1",
    "assets/icons/balas.webp": "ccef900fe5b6fcab1f24228fdfac90ca7feaef61124acfa7db292e49eb99c680",
    "assets/icons/bandagem.webp": "f7a8a1faccbc882af7480fda1fe0c51fa5ee98890511ceaffee00445f878016f",
    "assets/icons/bastao.webp": "3b1d438e06924674ae839ad3d4d682f1ed12dcb602ecbbe9f0c601a72ad41fd7",
    "assets/icons/cartuchos.webp": "17afd77fa18e75e07102229bc796c5c101708b3bb3ff0860821b2344a49cc884",
    "assets/icons/choque.webp": "ccae9459ada07221eeab495fe00068b424aa9bb492783e0b092069b76ca801ca",
    "assets/icons/dardos.webp": "a69aba322974cff089699d79be05131f164dc8f74ba1b7d65d4b7637567d1a1d",
    "assets/icons/escopeta.webp": "a7384e90bc77f121c2e08e3a84d63ea42f0188f544dd549d51b3382bbeabe062",
    "assets/icons/garrafa.webp": "875f6a3bf4b44bae7bf70ad2f5330216d9e3abd26f6424a6ec8e08303642d415",
    "assets/icons/lanterna.webp": "5403cab9c92f9962072aadddbb16a5049be5b68f947f3e489c5cf42b5a246ea4",
    "assets/icons/pilhas.webp": "91bd3055a46d95a9c78a1f9d4e9341b521c0af341b14e725213690a6c2dc6ab4",
    "assets/icons/pistola.webp": "4858ceafef318030c3e5d1f372163e79ee1d2454f7484653307303fc28cf7fbf",
    "assets/icons/remedio.webp": "7a3df04d48fe9fec95a9a76b42010fd8a79cf98259341e68a69a34eb2aa4d8f4",
    "assets/icons/sinalizador.webp": "286fe8296cfd011ec4d2c57af93249e16efb55891cf4b2c771364cc22d1d961b",
    "assets/icons/tranqGun.webp": "02de9b3e5b3d6683c24c8021a0bf56ca4a249aca302f8a85426109c7c8735780",
    "assets/noxium-games.jpg": "56fda71fdf015be529602a3a8537dfd09f548056ffcb69a8a943572d9c6dabe0"
  },
  "multiplayer": {
    "revision": 3,
    "protocol": 14,
    "minProtocol": 14,
    "maxProtocol": 14,
    "minClientVersion": "Beta2.23",
    "maxPlayers": 4,
    "roomPrefix": "oultimosinal-",
    "maintenance": "",
    "motd": "",
    "signaling": {
      "host": "0.peerjs.com",
      "port": 443,
      "path": "/",
      "secure": true
    },
    "iceServers": [
      {
        "urls": "stun:stun.l.google.com:19302"
      },
      {
        "urls": "stun:stun1.l.google.com:19302"
      },
      {
        "urls": "turn:openrelay.metered.ca:80",
        "username": "openrelayproject",
        "credential": "openrelayproject"
      },
      {
        "urls": "turn:openrelay.metered.ca:443",
        "username": "openrelayproject",
        "credential": "openrelayproject"
      },
      {
        "urls": "turn:openrelay.metered.ca:443?transport=tcp",
        "username": "openrelayproject",
        "credential": "openrelayproject"
      }
    ],
    "discovery": {
      "auto": true,
      "https": true,
      "wss": true,
      "reconnectInitialMs": 15000,
      "reconnectMaxMs": 300000
    }
  },
  "serverIdentity": {
    "game": "03:17",
    "name": "Servidor oficial 03:17",
    "discovery": "auto",
    "https": true,
    "wss": true
  },
  "highlights": [
    "Loja reformulada: toda compra pede confirmação visual e mostra COMPRA REALIZADA com o saldo atualizado na hora; permanente e sobrevivente ficam COMPRADO e nunca são cobrados de novo. Nova aba MEUS EQUIPAMENTOS com tudo que você já comprou, separado em armas, equipamentos e sobreviventes, com nome, imagem, descrição e equipar/desequipar. Antes de acordar, a tela de PREPARAÇÃO mostra os 6 espaços: equipado da loja entra na partida e é usado nela; desequipado continua guardado pra outra partida. No multiplayer cada jogador tem o próprio inventário, moedas e equipamentos; só sincroniza o sobrevivente equipado e o Walkie-Talkie permanente equipado. Permanente nunca se perde ao sair ou morrer.",
    "Arma de fogo na Sala de Segurança: faz sentido sala de segurança guardar arma de verdade. Continuam 2 itens visíveis garantidos, mas um deles pode virar pistola, escopeta ou arma de tranquilizantes, já com munição. Chance por dificuldade: Fácil 40% (pistola 16%, escopeta 12%, tranquilizante 12%), Médio 35% (15/10/10), Difícil 30% (13/8,5/8,5) e HARD 25% (11/7/7). O conjunto garantido escondido nos caches não muda; se a mesma arma também estiver num cache, a segunda vira munição. No multiplayer o anfitrião sorteia e todo mundo vê a mesma sala.",
    "Itens de progressão visíveis: lanterna, chaves, fusível, cartão, módulo e documentos com senha aparecem na sala sorteada da partida, com destaque da missão atual — corrigido o desenho que ficava na sala original enquanto a coleta ia pra sala certa. Item coletado não volta, item com a equipe não é pedido de novo e vale solo e multiplayer.",
    "Tábuas e objetos apoiados: barricadas encostadas na folha com pregos e móveis flutuando corrigidos nos andares — gaveteiro, pallet, encostos de cadeira/banco, pedestal de mesa, banquinho, escada de mão, colchão, caixa inclinada e carrinho médico com pernas até as rodas.",
    "Inspecao completa do mapa: a textura da parede nao estica mais (UV em aspecto quadrado, 1024px, normal de mundo), decal nao atravessa cartaz, grafite nem placa de protecao, manchas do subsolo encostaram na parede, barricada encostou na porta, pisos ganharam hierarquia sem z-fighting nem movel enterrado, cano nao fura viga nem estica ferrugem por 40 m e nada atravessa o chao. Sem remover detalhe, sem baixar qualidade.",
    "Auditoria completa de desempenho sem tirar nada do jogo: nenhum objeto removido, nenhuma textura reduzida, iluminação e atmosfera intactas. Portas, batentes, placas e avisos continuam sem pop-in, mas agora são desenhados agrupados por material e setor — na vista do corredor ELE ESCUTA os desenhos caíram de ~800 para ~340 por quadro. O culling varre só o andar atual, a colisão e a rota do monstro não varrem mais o mapa inteiro, o solo não paga as luzes de parceiro apagadas e vazamentos de memória de itens largados/sinalizadores foram fechados. Escadas e troca de andar sem descarregar o mapa.",
    "Portas e placas sem pop-in: folha, batente, soleira, leitor de trava, barricada, elevador, placas de sala, quadros AVISOS, placa SAÍDA e a pichação ELE ESCUTA não somem mais ao virar a câmera nem ao abrir porta — são importantes e agora revelam antes de entrar na vista. O corredor continua leve sem desenhar o prédio todo atrás da parede: varredura de culling menor por quadro, decals/papéis/entulho por setor, sombra da lanterna no alcance útil e oclusão recalibrada por qualidade.",
    "Identidade oficial NOXIUM GAMES: abertura cinematográfica com a logo do estúdio, interferência, fumaça, som misterioso gerado, título 03:17 e crédito CRIADO POR RENATO SOUSA, com transição suave pro menu. Pulável com um toque.",
    "Floresta e final cinematográfico: sair do prédio não é mais o fim — ele persegue o grupo pela floresta de quatro, uma armadilha antiga (fosso e jaula que cai) prende a criatura no trecho final sem matar, a porta final se abre e todos os vivos precisam atravessar pra vir os créditos. Floresta mais densa e viva, com neblina, luar entre as copas, coruja e galhos quebrando.",
    "Visibilidade de itens: item da missão atual com contorno luminoso discreto e brilho suave, coletável comum acendendo de perto, sem atravessar parede, sem revelar item futuro e apagando pra equipe toda ao coletar; alcance de coleta maior, sem precisar encostar.",
    "Travamentos por área investigados: desenho duplicado ao sair do dormitório removido, oclusão por qualidade e sombra da lanterna no alcance útil — sem remover objetos do cenário.",
    "Drop de itens ao morrer no multiplayer: morreu de verdade no co-op, tudo que carregava cai no local da morte — consumíveis e munição em pilhas por tipo (pega o que cabe na mochila, o resto fica), armas achadas, ferramenta, lanterna, chaves, fusível, cartão de acesso e módulo do leitor. A equipe vê os mesmos itens, o anfitrião arbitra a coleta pra ninguém duplicar nem pegar o mesmo item ao mesmo tempo, e os itens continuam lá mesmo se quem morreu sair da partida. Item de missão no chão não conta como possuído: o objetivo volta a pedir recuperar onde caiu e só avança quando alguém recolhe. Moedas protegidas: nunca caem, saldo intacto antes/depois da morte e da reconexão, sem desconto e sem ninguém recolher moeda de outro. Espectador mantém a lanterna infinita mesmo com a lanterna caída; ao respawnar na sala inicial vale a regra normal. Item permanente da loja e kit de classe não caem nem se perdem; walkie achado não cai porque o rádio coletivo já é da equipe. Solo intacto.",
    "Verificação inteligente de itens: pegou o fusível antes da chave, a chave antes do fusível ou qualquer item de missão fora da ordem, o jogo reconhece na hora — objetivo nunca pede de novo item que já está na mochila da equipe. A reverificação acontece ao coletar, voltar a uma sala, interagir com mecanismo, abrir mochila/objetivos, renascer e sincronizar no multiplayer; item coletado cedo já aparece em CONCLUÍDOS.",
    "Monstro presente de verdade: nada de partida inteira vendo ele só duas vezes. Ele guarda memória das regiões onde houve barulho, porta aberta e objetivo avançado (com o tempo essa memória esfria), patrulha mais por lá e às vezes some pra outro andar sem avisar. Gerador ligado, senha errada no painel e grade chacoalhada ele sempre investiga, errando o ponto conforme a distância. O ciclo dele encurtou — patrulha, retorno e sumiço mais curtos, reaparição só no som bem mais rara no Médio — e quando ele investiga e não acha, fareja os esconderijos e ronda a mesma região antes de ir embora. Ele nunca nasce na sua frente: aparece fora da vista, no fim do corredor, e vem investigando. Barreira inicial, tempos de atordoamento e sumiço de 8 segundos depois de matar continuam os mesmos.",
    "Reauditoria: Fácil com menos encontros e Médio sem buraco longo sem ver a criatura; painel de senha cabe inteiro na tela deitada do celular; sala multiplayer agora exige todo mundo na Beta2.23 ou mais nova (versão antiga recebe aviso pra atualizar, em vez de missão quebrada).",
    "Missões redistribuídas: a cada partida, chave do laboratório, fusível, chave da sala elétrica, módulo do leitor e os documentos com as senhas ficam em salas sorteadas dos três andares — Observação, Enfermaria, ala sul, Escritórios, Reuniões, Almoxarifado, Caldeira, Cisterna, Oficina e outras salas pouco usadas entram no caminho. Ninguém termina sem passar pelo 2º andar e pelo subsolo, e cada objetivo fica longe do anterior, sem maratona.",
    "Senhas novas a cada partida: gerador, Sala de Segurança (energia + senha) e Sala Elétrica (chave + senha) têm códigos de 4 dígitos diferentes a cada vez — o código antigo não vale mais. Cada senha está em um documento pelo prédio; depois de lido, fica anotada nos objetivos pra equipe toda. Errar faz bipe e pode atrair a criatura, mas nunca bloqueia a fechadura.",
    "Equipar/desequipar permanente: na loja, o Walkie-Talkie permanente comprado pode ser equipado ou desequipado — desequipado, o rádio volta a precisar ser achado no mapa; a compra continua sua.",
    "Chat no lobby: na tela da sala, antes de começar, dá pra conversar por texto e voz com quem está no lobby — histórico rolável, nome e cor por jogador, mensagens recentes pra quem entrar depois e conversa limpa ao sair/trocar de sala, sem vazar pra outra sala.",
    "Queda de FPS ao virar à direita saindo da sala inicial corrigida: o corredor leste agora é pré-aquecido em fatias durante a intro e a abertura da porta, objetos atrás de paredes a mais de 20 m não são desenhados e a sombra da lanterna só projeta objetos até 20 m — sem baixar o visual.",
    "Indicador do servidor mais claro: na aba ATUALIZAÇÃO agora aparece “Servidor online” em verde quando está tudo no ar e “Servidor offline” em vermelho quando está fora — sem texto técnico.",
    "Amém só no começo: o áudio que você mandou toca uma única vez no início da partida, no rádio — removidos os disparos no gerador/objetivo, nos sustos e sussurros, na morte e no final da fuga.",
    "Comunicação nova: três botões discretos no mesmo canto — fone (abre a comunicação e mostra se você ouve a equipe), microfone e Walkie-Talkie Push-to-Talk pra falar com a sala toda de qualquer distância, com bip suave de rádio e indicação de quem transmite. No painel, volume e silêncio individuais por jogador. Solo continua sem comunicação multiplayer.",
    "10 vistorias do travamento multiplayer: posição/monstro descartam atraso cedo em vez de acumular rajada, quem retoma a vaga não congela pros colegas, sinalizador aceso não força snapshot inteiro, voz com teto de bitrate e silêncio leve, nome do parceiro sem reconstruir textura a cada roster, entrar no meio e trocar de andar sem pico de varredura.",
    "Histórico de salas recentes apaga depois de 10 minutos exatos do registro — limpeza ao abrir a tela e durante o uso, sem apagar a sala atual ativa nem o nome fixo.",
    "Cabeça dos bonecos sem girar: corrigido de verdade na prévia, no lobby e no multiplayer — a cabeça acompanha o olhar com limite humano e nunca acumula volta.",
    "Lanterna de 10 minutos exatos: bateria cheia rende 600 s de luz contínua, e cada pilha recarrega 50% da carga. Pilhas reserva continuam valendo o mesmo.",
    "Multiplayer sem trava pra quem não é o dono da sala: posição atrasada não acumula mais no canal do convidado, estado igual não reaplica e parceiro longe anima mais leve.",
    "Chat de voz pra todos: a chamada de voz agora se forma mesmo com o microfone de alguém desligado — quem liga o mic depois entra falando sem precisar reconectar, e chamada que falha tenta de novo sozinha.",
    "Chat escrito melhor: mensagem aparece no topo livre sem HUD cobrindo, histórico rolável pra subir e ver as últimas (com botão de novas mensagens), nome com a cor do jogador e teclado sem esconder o campo.",
    "Campanha solo sem chat de voz: os botões de chat e microfone só aparecem no multiplayer. Os SINAIS continuam no solo, porque gritar atrai o monstro.",
    "Porão seco: as águas foram removidas a pedido do Renato — sem água rasa, poças, piso molhado, passo molhado ou pingos no subsolo; a antiga área alagada virou área de serviço seca. O porão mantém sujeira, mofo, ferrugem, canos, registros, ralos e barris, e os 9 corpos continuam (maioria no porão, sem exagero).",
    "Abertura corrigida: o erro que impedia o 3D de iniciar na Beta2.19 foi resolvido na raiz — menu, campanha, multiplayer e loja voltam a abrir normalmente, com tudo da atualização anterior preservado.",
    "Quinas fechadas: os pontos abertos nos cantos dos cômodos e fins de corredor foram vedados em todos os andares — sem fresta pra dentro da parede, sem ver o vazio encostando a câmera na quina. Vergas novas fecham também o vão sobre os vidros da observação e da sala de espera do 3º andar. A estante secreta ganhou fundo fechado e verga sobre a passagem, e a fresta no batente da porta da Oficina do subsolo foi fechada.",
    "Porta falsa fora: fim de corredor que não abria virou parede de verdade, sem folha nem maçaneta de enfeite. Porta real, trancada e barricada continuam como eram.",
    "Móveis fora das portas: bancadas, mesas e prateleiras que tampavam a passagem no 3º andar (e uma no 2º) foram afastadas — porta abre e o caminho fica livre.",
    "Corpos de vítimas anteriores pelo prédio, com a base dos personagens que já temos: a maior parte no porão, poucos nos outros andares, sem exagero e sem bloquear rota.",
    "Texturas corrigidas: placas, cartazes e decals com cor certa e sem sangrar na borda; piso e teto sem esticar conforme a laje; menos cintilação sob a lanterna.",
    "Armas remodeladas mais realistas na mão: aço escovado, polímero com pegada, madeira com veio, detalhes e recuo imediato — continuam só atordoando, nos mesmos tempos.",
    "Animação de todos os personagens corrigida: cabeça acompanha o olhar sem girar, interagir não contorce o corpo, parceiro lento anda no ritmo certo e agachar não afunda no piso.",
    "Desempenho ao sair da sala: paredes por andar, revelação em fatias, pré-aquecimento sem vazar entre andares e resolução que reage mais rápido à queda de FPS.",
    "Ícones da loja e da mochila corrigidos e título da loja sem duplicar: armas, itens, munição e categorias aparecem de verdade, sem imagem quebrada, sem sobrepor e sem piscar — sem emoji como ícone.",
    "10 vistorias em todos os andares + desempenho: grade do subsolo não prende mais quem está dentro, caches da sala secreta só por dentro, documentos sem contar duplicado no co-op, monstro volta em 8s exatos, luzes dentro do teto, folhas do elevador deslizam, exterior não vira 2º andar no áudio, reconexão e drops do multiplayer mais confiáveis.",
    "Personagem agora compra e equipa na loja: comprou, equipou — a campanha começa com ele, sem tela de escolha de personagens antes da partida solo.",
    "CAMPANHA / SOLO na pegada nova: história curta, SELECIONE A DIFICULDADE com Fácil, Médio, Difícil e HARD à esquerda e painel com recursos, ameaças, experiência e barreira inicial de cada uma — o sobrevivente equipado da loja aparece discretamente e é só tocar em ACORDAR.",
    "Ícones novos gerados por imagem, sem emoji: armas, balas, dardos, cartuchos, sinalizador, garrafa, pilhas, medicamento, bandagem e lanterna na loja, na mochila e na hotbar.",
    "Códigos secretos na pegada da referência: corredor escuro, título 03:17, painel central, campo e botão grandes e histórico real de resgates neste aparelho.",
    "Configurações novas na pegada da referência: corredor escuro, GRÁFICOS / CONTROLES / ÁUDIO / INTERFACE à esquerda, cartões LEVE / MÉDIO / ALTO / ULTRA e FPS 30 / 60 / 90 / 120 / AUTO — tudo funcional, salvo neste aparelho e aplicado na hora.",
    "Loja nova na pegada da referência: menu ARMAS / PERSONAGENS / ITENS à esquerda, cartões com retrato, preço e COMPRAR, moedas no topo — os 7 sobreviventes reais, armas e itens reais, sem moeda inventada.",
    "Multiplayer: seu nome fica fixo neste aparelho — digitou uma vez, já vem preenchido ao abrir (Vinícius é só o exemplo).",
    "Tela multiplayer nova: ENTRAR EM SALA e CRIAR SALA à esquerda, LISTA DE SALAS à direita — só salas recentes reais deste aparelho, sem sala inventada; tocar numa recente preenche o código.",
    "Desempenho: pacotes do multiplayer menores, estado só quando muda, voz mais leve e luzes de efeito sem travar o primeiro tiro/sinalizador.",
    "Mochila: toque num item e aparece o botão grande JOGAR FORA — o item cai no chão na sua frente e você ou um aliado pega de volta. Não some.",
    "Vistoria em todos os andares: a tábua/painel claro que ainda aparecia na boca da escadaria foi removida (apoio virou montante escuro recuado) e painéis iguais foram conferidos nos 4 andares.",
    "Painel de vida, integridade e moedas mais pra cima, longe do analógico — na bússola, cada jogador tem um pontinho da sua cor — vermelho, verde, azul e roxo (caído pisca com contorno branco), sem nome e sem vida de aliado.",
    "Agora dá pra dropar itens: botão LARGAR no inventário, o item cai no chão e você ou um aliado pega de volta.",
    "Escadas mais confiáveis: a troca de andar não oscila mais no patamar e voltar na hora funciona.",
    "Chuva bem mais baixa e abafada dentro do prédio — pegadas, respiração e voz do monstro ficam na frente.",
    "Painel flutuante da escadaria removido.",
    "Multiplayer mais leve: menos travada jogando com a equipe.",
    "Quem vira espectador fica com a lanterna infinita.",
    "Quando o monstro mata um jogador, ele some por 8 segundos.",
    "O sinalizador fica na mão aceso por 2 minutos — se largar aceso no chão, continua aceso pelo tempo que falta; depois apaga e cai.",
    "Cabeça dos jogadores sem girar, com limites humanos.",
    "HUD mais limpa: vida mais pra cima, longe do analógico, e bússola no lugar do painel da equipe, sem mostrar a vida dos aliados.",
    "Som das armas corrigido: tiro e recarga voltam a tocar, pra você e pros parceiros perto.",
    "No multiplayer, o exemplo de nome agora é Vinícius.",
    "Garrafa com vidro de verdade: ao arremessar, ela quebra com o som do áudio que você mandou — você e os parceiros perto escutam, e ele ouve também.",
    "Vistoria completa dos andares 1, 2 e 3: placas e móveis flutuando ou sobrepostos corrigidos, armário que jogava você na parede, monstro que não chegava ao 3º andar, som de outro andar sumindo, contadores de documentos/andares e sincronização do co-op (barricada, estante secreta, duto e loot com mochila cheia).",
    "3º andar vivo: moedas esquecidas, ratos e baratas também lá em cima — e um objetivo secundário opcional, recuperar o registro lacrado da direção no Arquivo Administrativo (+40 moedas).",
    "Sala da ala sul do 2º andar renomeada pra Sala de Treinamento — não confunde mais com o Escritório B.",
    "Segunda vistoria completa: espectador não atira mais, monstro some 8s de verdade sem barulho ressuscitar, voz dele e grito do jumpscare com os áudios do Renato tocando, loot e drops do co-op sincronizados pra quem entra no meio.",
    "Otimização completa em todos os andares: outro andar não desenha, geometrias repetidas compartilhadas, rota do monstro sem pico e chuva só no que aparece na tela.",
    "Ratos com guincho de verdade: o áudio que você mandou, editado e espacial, ocasional e discreto em todos os andares.",
    "Morreu, volta pra sala inicial: quem morre de verdade acorda no dormitório onde a partida começa — itens, moedas e objetivo da equipe ficam.",
    "Pegou do chão, foi pra mão: arma ou item de defesa largado entra equipado na hora, trocando com o que estava na mão sem perder nada — e o sinalizador aceso largado no chão dá pra pegar de volta, aceso pelo tempo que falta.",
    "Objetivo sempre em dia: painéis abertos atualizam quando o parceiro coleta, subetapa já feita não é pedida de novo e reconexão não perde item de missão."
  ]
};
})();
