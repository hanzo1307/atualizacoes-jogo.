/* Manifesto do servidor de atualização do 03:17 — manter igual ao
   update.json/manifesto.json (objetos redundantes, Beta 2.7: se o
   gateway falhar num objeto, o jogo tenta o próximo e, por último,
   o manifesto embutido na página pública). Script não passa por
   CORS: é a rota que o APK (file://) usa para enxergar versão nova,
   a configuração multiplayer central (campo "multiplayer") e a
   identidade do servidor oficial (campo "serverIdentity").
   Corrigir servidor = editar esses campos em todos os objetos e
   subir "revision", sem novo APK. A cada versão, atualizar todos
   os objetos (inclusive SHA-256 de cada arquivo do pacote
   híbrido), publicar o APK em download.apk e REPUBLICAR o link
   público (atualiza o snapshot da origem que o gateway entrega). */
(function(){
var manifest={
  "game": "03:17",
  "channel": "beta",
  "latestVersion": "Beta2.7",
  "versionCode": 40,
  "releasedAt": "2026-12-28",
  "mandatory": false,
  "title": "Gateway das atualizações: manifesto redundante contra o 502",
  "summary": "Manifesto publicado em objetos redundantes e embutido na página pública; se o gateway falhar num objeto, o próximo responde — logs com a origem de cada tentativa e WSS intacto.",
  "image": "assets/menu-corredor.webp",
  "categories": {
    "novidades": [
      "Manifesto com objetos redundantes no servidor: além de assets/update.js e assets/update.json, o mesmo manifesto é publicado como assets/manifesto.js e embutido na própria página pública do jogo. Se o gateway falhar ao entregar um objeto (HTTP 502), o jogo tenta o próximo, um por vez, até um responder de verdade.",
      "Diagnóstico com origem de cada tentativa: rota, objeto consultado (script, JSON ou página), caminho sem a chave do link, código HTTP e tempo em ms — e a última verificação fica guardada no aparelho para identificar a origem de falhas futuras."
    ],
    "melhorias": [
      "A rota fresca (que fura o cache) entra logo após a primeira falha do gateway: se o 502 estiver guardado no cache do gateway/CDN para o endereço limpo, o endereço fresco busca direto na origem em vez de repetir o erro guardado.",
      "A página pública só é baixada uma única vez, depois que todas as rotas do manifesto falharem e com espera progressiva; o manifesto embutido nela passa pela mesma validação de identidade e versão das outras rotas."
    ],
    "correcoes": [
      "Investigação do 502: o arquivo do manifesto existe no servidor, a URL de origem e a chave do link conferem com o link público atual, e internet e WSS estavam funcionando — a falha é o gateway não entregar o objeto do manifesto da origem dos arquivos. A Beta 2.7 contorna esse objeto específico com cópias redundantes e a cópia embutida na página, sem mascarar erro nenhum: sucesso só com manifesto válido recebido.",
      "Snapshot desatualizado detectado: se o servidor responder um manifesto mais velho que a versão instalada, o diagnóstico registra que a cópia publicada está atrasada (link precisa ser republicado), em vez de fingir que está tudo atual.",
      "Multiplayer WSS intacto: salas, protocolo 14 e sinalização não mudaram — Beta 2.3 a 2.7 jogam juntas, e o solo continua offline."
    ]
  },
  "notes": [
    {
      "b": "Gateway:",
      "t": " o 502 nasce na entrega do objeto do manifesto pela hospedagem (gateway não conseguiu resposta válida da origem/snapshot dos arquivos), não no aparelho. A Beta 2.7 publica o manifesto em objetos redundantes e embutido na página pública — o objeto que o gateway comprovadamente entrega, pois é ele que abre o jogo no link — e registra a origem de cada tentativa. Republicar o link público atualiza o snapshot da origem; se ele estiver atrasado, o diagnóstico diz isso com todas as letras."
    },
    {
      "b": "Compatibilidade:",
      "t": " protocolo 14 inalterado — Beta 2.3, 2.4, 2.5, 2.6 e 2.7 (APK ou link, Wi-Fi ou dados móveis) jogam juntas. Sem internet, o solo e o pacote já aplicado continuam abrindo normalmente."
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
    "apkFileName": "0317-Beta2.7.apk",
    "zip": "",
    "zipFileName": "03-17-Beta2.7.zip",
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
    "assets/jumpscare-grito.mp3",
    "assets/jumpscare-rosto.webp",
    "assets/jumpscare-rosto2.webp",
    "assets/menu-corredor.webp",
    "assets/menu-fundo.webp",
    "assets/monstro-voz.mp3",
    "assets/pistola-recarga.mp3",
    "assets/pistola-tiro.mp3",
    "assets/surv-female.glb",
    "assets/surv-male-a.glb",
    "assets/surv-male-b.glb",
    "assets/temporex-numbers.mp3",
    "assets/manifesto.js",
    "assets/manifesto.json"
  ],
  "history": [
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
      "assets/jumpscare-grito.mp3",
      "assets/jumpscare-rosto.webp",
      "assets/jumpscare-rosto2.webp",
      "assets/menu-corredor.webp",
      "assets/menu-fundo.webp",
      "assets/monstro-voz.mp3",
      "assets/pistola-recarga.mp3",
      "assets/pistola-tiro.mp3",
      "assets/surv-female.glb",
      "assets/surv-male-a.glb",
      "assets/surv-male-b.glb",
      "assets/temporex-numbers.mp3"
    ],
    "fileHashes": {
      "index.html": "4cc5baa7fd1edb7db4d3d8ecf46142ab196689b0d2979da9e9a65f5b6eb36550",
      "assets/amem-final.mp3": "0506f96c4bac861e7c50213bd56aa14e15b85773d553594782dd87646e76fefb",
      "assets/amem-radio.mp3": "cf23791d8f0250466f9af2cd1a6b8da9318e2c1f2856dedb62bc2cbae291409f",
      "assets/amem-sussurro.mp3": "d91fc40ad18651d854dec6e7e022ac763da8dd8b9eb34e54692db3b56f6f5bd5",
      "assets/bigfoot.glb": "ebd1aa9b2de42b441609d47d16365a2642a28fa08229764edbe4fe99c5f669d6",
      "assets/capa-apk.jpg": "8308a647274cd08578440fed6b6f2e5542b6f710ea07b334d9861586e18e0647",
      "assets/capa2-criatura.webp": "3ba2459b5e7bee39b03993b40f0ba680abee35e2aef1028f3ec69cf25124be88",
      "assets/escopeta-recarga.mp3": "81b440868d2235ddbb521a3fa8052e53bba4e286b2259df0987cb6cf7f2ea6b7",
      "assets/escopeta-tiro.mp3": "28ac5cfaeffb6946a6ad839cb7ad33ea2b2f3f7131b9d9782c4f0dbe61802234",
      "assets/jumpscare-grito.mp3": "5ecdb786e1a3a79d37f276fd6979ebdc43bc0ed013042a2f90b9cd93ec078e4a",
      "assets/jumpscare-rosto.webp": "bb31fd0e29642ee2a629c07f7495a45a366b977a247e6d582db307c62d03baf8",
      "assets/jumpscare-rosto2.webp": "34731afd65679df208f7387f539aeb77347dbc4006f08b01b18f77c37720af43",
      "assets/menu-corredor.webp": "c075b17e39545af276c22b8dc89c1aff15041d429489065de79d4e9e35c6115d",
      "assets/menu-fundo.webp": "d7efbce3c44c96693126be0e3e5443886d10e1f77dd846ec60077197c09dc205",
      "assets/monstro-voz.mp3": "5eeeac44f7f69415633e420628f31a3b87de0fc31238ab753204383553213b2e",
      "assets/pistola-recarga.mp3": "1faf414486ba8daf71b0800d9f1fea94128425c8d866a4c4112587f98b5a4c37",
      "assets/pistola-tiro.mp3": "8a558777d41d09920b93e0f10c5c60c02646258538087ea9808e27c224780e2b",
      "assets/surv-female.glb": "dadbe5750c73d9077c6c8841d4fcb71b76aa4073041944e66c271a16876821de",
      "assets/surv-male-a.glb": "699cbb06a252d370f42f1c903317826679969a55249c4fff81eb30134e42b61f",
      "assets/surv-male-b.glb": "fad00f6b6e48f0c948dd9b8608aeb14a11fd266db645056608ab7d6f2c3dec8c",
      "assets/temporex-numbers.mp3": "f2deca46b513ec757ece814defa53e25e9bced16cbfee9ba1fcbc961ae98d2cf"
    },
    "totalBytes": 12754525,
    "requiresReinstall": false,
    "rollback": "automatic-on-failed-first-boot",
    "preservesData": true,
    "worksOfflineAfterApply": true
  },
  "fileHashes": {
    "index.html": "4cc5baa7fd1edb7db4d3d8ecf46142ab196689b0d2979da9e9a65f5b6eb36550",
    "assets/amem-final.mp3": "0506f96c4bac861e7c50213bd56aa14e15b85773d553594782dd87646e76fefb",
    "assets/amem-radio.mp3": "cf23791d8f0250466f9af2cd1a6b8da9318e2c1f2856dedb62bc2cbae291409f",
    "assets/amem-sussurro.mp3": "d91fc40ad18651d854dec6e7e022ac763da8dd8b9eb34e54692db3b56f6f5bd5",
    "assets/bigfoot.glb": "ebd1aa9b2de42b441609d47d16365a2642a28fa08229764edbe4fe99c5f669d6",
    "assets/capa-apk.jpg": "8308a647274cd08578440fed6b6f2e5542b6f710ea07b334d9861586e18e0647",
    "assets/capa2-criatura.webp": "3ba2459b5e7bee39b03993b40f0ba680abee35e2aef1028f3ec69cf25124be88",
    "assets/escopeta-recarga.mp3": "81b440868d2235ddbb521a3fa8052e53bba4e286b2259df0987cb6cf7f2ea6b7",
    "assets/escopeta-tiro.mp3": "28ac5cfaeffb6946a6ad839cb7ad33ea2b2f3f7131b9d9782c4f0dbe61802234",
    "assets/jumpscare-grito.mp3": "5ecdb786e1a3a79d37f276fd6979ebdc43bc0ed013042a2f90b9cd93ec078e4a",
    "assets/jumpscare-rosto.webp": "bb31fd0e29642ee2a629c07f7495a45a366b977a247e6d582db307c62d03baf8",
    "assets/jumpscare-rosto2.webp": "34731afd65679df208f7387f539aeb77347dbc4006f08b01b18f77c37720af43",
    "assets/menu-corredor.webp": "c075b17e39545af276c22b8dc89c1aff15041d429489065de79d4e9e35c6115d",
    "assets/menu-fundo.webp": "d7efbce3c44c96693126be0e3e5443886d10e1f77dd846ec60077197c09dc205",
    "assets/monstro-voz.mp3": "5eeeac44f7f69415633e420628f31a3b87de0fc31238ab753204383553213b2e",
    "assets/pistola-recarga.mp3": "1faf414486ba8daf71b0800d9f1fea94128425c8d866a4c4112587f98b5a4c37",
    "assets/pistola-tiro.mp3": "8a558777d41d09920b93e0f10c5c60c02646258538087ea9808e27c224780e2b",
    "assets/surv-female.glb": "dadbe5750c73d9077c6c8841d4fcb71b76aa4073041944e66c271a16876821de",
    "assets/surv-male-a.glb": "699cbb06a252d370f42f1c903317826679969a55249c4fff81eb30134e42b61f",
    "assets/surv-male-b.glb": "fad00f6b6e48f0c948dd9b8608aeb14a11fd266db645056608ab7d6f2c3dec8c",
    "assets/temporex-numbers.mp3": "f2deca46b513ec757ece814defa53e25e9bced16cbfee9ba1fcbc961ae98d2cf"
  },
  "multiplayer": {
    "revision": 3,
    "protocol": 14,
    "minProtocol": 14,
    "maxProtocol": 14,
    "minClientVersion": "Beta2.3",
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
  }
};
window.__0317_UPDATE_MANIFEST__=manifest;
if(window.__0317UpdateManifest)window.__0317UpdateManifest(manifest,
  document.currentScript?document.currentScript.src:"");
})();
