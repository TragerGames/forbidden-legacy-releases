/* ═══════ FALE COM O SUPORTE ═══════
   Formulario -> /pagar/suporte_enviar.php, que grava a mensagem e avisa a
   equipe por e-mail (ver pagar/suporte_lib.php). O jogador recebe um
   protocolo NA TELA; o site nunca manda e-mail para o endereco digitado.
   Aceita ?tipo=bug|duvida|sugestao|pagamento|outro para ja abrir escolhido. */
var SP_TIPOS = ['duvida', 'bug', 'sugestao', 'pagamento', 'outro'];
var SP_ICO = { duvida: 'help-circle', bug: 'bug', sugestao: 'bulb', pagamento: 'card', outro: 'chatbox' };
var SP_MSG_MAX = 4000;
function ajI(id) { return '<svg class="nv-i" viewBox="0 0 512 512" aria-hidden="true"><use href="#aj-' + id + '"/></svg>'; }
var SP_MSG_MIN = 10;

var SP_TXT = {
  pt: {
    eyebrow: '☥ Suporte',
    titulo: 'Fale com o suporte',
    sub: 'Dúvida, bug ou sugestão? Mande aqui mesmo sem ter Discord. A resposta chega no seu e-mail.',
    h_form: 'Sua mensagem',
    lbl_tipo: 'Sobre o que é?',
    tipo_duvida: 'Dúvida', tipo_bug: 'Bug', tipo_sugestao: 'Sugestão', tipo_pagamento: 'Pagamento / licença', tipo_outro: 'Outro',
    lbl_email: 'Seu e-mail', ph_email: 'voce@email.com',
    dica_email: 'É para este e-mail que vamos responder.',
    lbl_nome: 'Nome ou apelido', opcional: 'opcional',
    lbl_plataforma: 'Onde você joga', plat_vazio: 'Escolha…', plat_pc: 'PC (Windows)', plat_android: 'Android', plat_linux: 'Linux', plat_ios: 'iPhone / iPad', plat_outro: 'Outro',
    lbl_codigo: 'Código do Jogador', ph_codigo: 'FL-PLAYERPC-XXXX-XXXX-XXXX',
    dica_codigo: 'Ajuda muito em bug e em pagamento. Fica em <b>Opções › Dados</b>, dentro do jogo, com o botão <b>COPIAR</b>.',
    lbl_msg: 'Mensagem',
    ph_duvida: 'Qual é a sua dúvida?',
    ph_bug: 'O que aconteceu? O que você esperava que acontecesse? Se lembrar, diga em qual tela ou contra qual duelista foi.',
    ph_sugestao: 'Conte sua ideia. Se for sobre uma carta ou duelista, diga qual.',
    ph_pagamento: 'Conte o que aconteceu com a compra ou a ativação. Se tiver, diga o e-mail usado na compra.',
    ph_outro: 'Escreva sua mensagem.',
    conta: '{n} / {max}',
    btn_enviar: 'Enviar mensagem', enviando: 'Enviando…',
    erro_email: 'Digite um e-mail válido.',
    erro_codigo: 'Esse código não parece certo. Copie direto do jogo, ou deixe em branco.',
    erro_msg_curta: 'Escreva um pouco mais, pelo menos {min} caracteres.',
    erro_msg_longa: 'A mensagem passou de {max} caracteres.',
    erro_muitas: 'Você enviou várias mensagens seguidas. Espere um pouco e tente de novo.',
    erro_dados: 'Algum campo não foi aceito. Confira e tente de novo.',
    erro_rede: 'Não foi possível enviar agora. Confira sua conexão e tente de novo.',
    ok_h: 'Mensagem enviada',
    ok_txt: 'Recebemos sua mensagem. Vamos responder no e-mail <b>{email}</b>.',
    ok_protocolo: 'Seu protocolo',
    ok_dica: 'Guarde o protocolo: se precisar falar com a gente de novo sobre o mesmo assunto, é só mencionar.',
    ok_spam: 'Nossa resposta sai de <b>forbiddenlegacy.com.br</b>. Se não chegar, olhe a caixa de spam.',
    btn_outra: 'Enviar outra mensagem',
    lado_h: 'Prefere conversar?',
    lado_discord: 'No Discord a comunidade e a equipe respondem na hora, e você acompanha as novidades.',
    btn_discord: 'Entrar no Discord',
    dicas_h: 'Para a gente ajudar mais rápido',
    dica1: 'Em <b>bug</b>, diga o que fez antes de acontecer e se acontece sempre.',
    dica2: 'Em <b>pagamento</b>, informe o e-mail usado na compra e o Código do Jogador.',
    dica3: 'Uma mensagem por assunto deixa tudo mais fácil de acompanhar.',
    guia_h: 'Antes de enviar, confira o Guia do jogo',
    guia_txt: 'Muita dúvida já tem resposta lá, com o passo a passo. É o mesmo guia do botão ? do jogo.',
    guia_ver: 'Abrir o Guia', guia_t1: 'Ativar o Founder', guia_t2: 'Save na Nuvem', guia_t3: 'Códigos de Souls e Promo',
    aviso_resposta: 'Respondemos o quanto antes. O jogo é feito por uma equipe pequena, então pode levar alguns dias.'
  },
  en: {
    eyebrow: '☥ Support',
    titulo: 'Contact support',
    sub: 'A question, a bug or an idea? Send it here, no Discord needed. We reply to your email.',
    h_form: 'Your message',
    lbl_tipo: 'What is it about?',
    tipo_duvida: 'Question', tipo_bug: 'Bug', tipo_sugestao: 'Suggestion', tipo_pagamento: 'Payment / license', tipo_outro: 'Other',
    lbl_email: 'Your email', ph_email: 'you@email.com',
    dica_email: 'This is the address we will reply to.',
    lbl_nome: 'Name or nickname', opcional: 'optional',
    lbl_plataforma: 'Where you play', plat_vazio: 'Choose…', plat_pc: 'PC (Windows)', plat_android: 'Android', plat_linux: 'Linux', plat_ios: 'iPhone / iPad', plat_outro: 'Other',
    lbl_codigo: 'Player Code', ph_codigo: 'FL-PLAYERPC-XXXX-XXXX-XXXX',
    dica_codigo: 'Very helpful for bugs and payments. In the game, it is in <b>Options › Data</b>, with a <b>COPY</b> button.',
    lbl_msg: 'Message',
    ph_duvida: 'What is your question?',
    ph_bug: 'What happened? What did you expect to happen? If you remember, tell us which screen or which duelist.',
    ph_sugestao: 'Tell us your idea. If it is about a card or a duelist, say which one.',
    ph_pagamento: 'Tell us what happened with the purchase or the activation. If you can, include the email used to buy.',
    ph_outro: 'Write your message.',
    conta: '{n} / {max}',
    btn_enviar: 'Send message', enviando: 'Sending…',
    erro_email: 'Please enter a valid email.',
    erro_codigo: 'That code does not look right. Copy it straight from the game, or leave it blank.',
    erro_msg_curta: 'Please write a bit more, at least {min} characters.',
    erro_msg_longa: 'The message is over {max} characters.',
    erro_muitas: 'You sent several messages in a row. Please wait a little and try again.',
    erro_dados: 'Some field was not accepted. Please check and try again.',
    erro_rede: 'We could not send it right now. Check your connection and try again.',
    ok_h: 'Message sent',
    ok_txt: 'We got your message. We will reply to <b>{email}</b>.',
    ok_protocolo: 'Your ticket number',
    ok_dica: 'Keep this number: if you contact us again about the same issue, just mention it.',
    ok_spam: 'Our reply comes from <b>forbiddenlegacy.com.br</b>. If it does not arrive, check your spam folder.',
    btn_outra: 'Send another message',
    lado_h: 'Rather chat?',
    lado_discord: 'On Discord the community and the team answer right away, and you keep up with the news.',
    btn_discord: 'Join the Discord',
    dicas_h: 'Help us help you faster',
    dica1: 'For a <b>bug</b>, say what you did right before it happened and whether it always happens.',
    dica2: 'For <b>payment</b>, include the email used to buy and your Player Code.',
    dica3: 'One message per topic keeps everything easy to follow.',
    guia_h: 'Before sending, check the Game guide',
    guia_txt: 'Many questions are already answered there, step by step. It is the same guide as the ? button in the game.',
    guia_ver: 'Open the Guide', guia_t1: 'Activate Founder', guia_t2: 'Cloud Save', guia_t3: 'Souls and Promo codes',
    aviso_resposta: 'We reply as soon as we can. The game is made by a small team, so it may take a few days.'
  },
  es: {
    eyebrow: '☥ Soporte',
    titulo: 'Contactar soporte',
    sub: '¿Una duda, un bug o una sugerencia? Envíalo aquí, sin necesidad de Discord. Te respondemos por correo.',
    h_form: 'Tu mensaje',
    lbl_tipo: '¿De qué se trata?',
    tipo_duvida: 'Duda', tipo_bug: 'Bug', tipo_sugestao: 'Sugerencia', tipo_pagamento: 'Pago / licencia', tipo_outro: 'Otro',
    lbl_email: 'Tu correo', ph_email: 'tu@correo.com',
    dica_email: 'Responderemos a este correo.',
    lbl_nome: 'Nombre o apodo', opcional: 'opcional',
    lbl_plataforma: 'Dónde juegas', plat_vazio: 'Elige…', plat_pc: 'PC (Windows)', plat_android: 'Android', plat_linux: 'Linux', plat_ios: 'iPhone / iPad', plat_outro: 'Otro',
    lbl_codigo: 'Código de Jugador', ph_codigo: 'FL-PLAYERPC-XXXX-XXXX-XXXX',
    dica_codigo: 'Ayuda mucho con bugs y pagos. En el juego está en <b>Opciones › Datos</b>, con el botón <b>COPIAR</b>.',
    lbl_msg: 'Mensaje',
    ph_duvida: '¿Cuál es tu duda?',
    ph_bug: '¿Qué pasó? ¿Qué esperabas que pasara? Si lo recuerdas, di en qué pantalla o contra qué duelista.',
    ph_sugestao: 'Cuéntanos tu idea. Si es sobre una carta o un duelista, di cuál.',
    ph_pagamento: 'Cuéntanos qué pasó con la compra o la activación. Si puedes, indica el correo usado en la compra.',
    ph_outro: 'Escribe tu mensaje.',
    conta: '{n} / {max}',
    btn_enviar: 'Enviar mensaje', enviando: 'Enviando…',
    erro_email: 'Escribe un correo válido.',
    erro_codigo: 'Ese código no parece correcto. Cópialo directo del juego, o déjalo en blanco.',
    erro_msg_curta: 'Escribe un poco más, al menos {min} caracteres.',
    erro_msg_longa: 'El mensaje supera los {max} caracteres.',
    erro_muitas: 'Enviaste varios mensajes seguidos. Espera un poco e inténtalo de nuevo.',
    erro_dados: 'Algún campo no fue aceptado. Revisa e inténtalo de nuevo.',
    erro_rede: 'No se pudo enviar ahora. Revisa tu conexión e inténtalo de nuevo.',
    ok_h: 'Mensaje enviado',
    ok_txt: 'Recibimos tu mensaje. Responderemos a <b>{email}</b>.',
    ok_protocolo: 'Tu número de protocolo',
    ok_dica: 'Guarda el número: si vuelves a escribirnos sobre el mismo tema, solo menciónalo.',
    ok_spam: 'Nuestra respuesta sale de <b>forbiddenlegacy.com.br</b>. Si no llega, revisa la carpeta de spam.',
    btn_outra: 'Enviar otro mensaje',
    lado_h: '¿Prefieres conversar?',
    lado_discord: 'En Discord la comunidad y el equipo responden al momento, y sigues las novedades.',
    btn_discord: 'Entrar al Discord',
    dicas_h: 'Para ayudarte más rápido',
    dica1: 'En un <b>bug</b>, di qué hiciste justo antes y si pasa siempre.',
    dica2: 'En <b>pagos</b>, indica el correo usado en la compra y tu Código de Jugador.',
    dica3: 'Un mensaje por tema hace todo más fácil de seguir.',
    guia_h: 'Antes de enviar, revisa la Guía del juego',
    guia_txt: 'Muchas dudas ya tienen respuesta ahí, paso a paso. Es la misma guía del botón ? del juego.',
    guia_ver: 'Abrir la Guía', guia_t1: 'Activar Founder', guia_t2: 'Guardado en la Nube', guia_t3: 'Códigos de Souls y Promo',
    aviso_resposta: 'Respondemos lo antes posible. El juego lo hace un equipo pequeño, así que puede tardar algunos días.'
  },
  vi: {
    eyebrow: '☥ Hỗ trợ',
    titulo: 'Liên hệ hỗ trợ',
    sub: 'Có câu hỏi, lỗi hay góp ý? Gửi tại đây, không cần Discord. Chúng tôi sẽ trả lời qua email của bạn.',
    h_form: 'Tin nhắn của bạn',
    lbl_tipo: 'Về vấn đề gì?',
    tipo_duvida: 'Câu hỏi', tipo_bug: 'Lỗi', tipo_sugestao: 'Góp ý', tipo_pagamento: 'Thanh toán / bản quyền', tipo_outro: 'Khác',
    lbl_email: 'Email của bạn', ph_email: 'ban@email.com',
    dica_email: 'Chúng tôi sẽ trả lời vào email này.',
    lbl_nome: 'Tên hoặc biệt danh', opcional: 'không bắt buộc',
    lbl_plataforma: 'Bạn chơi trên', plat_vazio: 'Chọn…', plat_pc: 'PC (Windows)', plat_android: 'Android', plat_linux: 'Linux', plat_ios: 'iPhone / iPad', plat_outro: 'Khác',
    lbl_codigo: 'Mã người chơi', ph_codigo: 'FL-PLAYERPC-XXXX-XXXX-XXXX',
    dica_codigo: 'Rất hữu ích khi báo lỗi hoặc thanh toán. Trong game, mã nằm ở <b>Tùy chọn › Dữ liệu</b>, có nút <b>SAO CHÉP</b>.',
    lbl_msg: 'Nội dung',
    ph_duvida: 'Bạn muốn hỏi gì?',
    ph_bug: 'Chuyện gì đã xảy ra? Bạn mong đợi điều gì? Nếu nhớ, hãy cho biết ở màn hình nào hoặc khi đấu với ai.',
    ph_sugestao: 'Hãy kể ý tưởng của bạn. Nếu liên quan đến một lá bài hay đấu sĩ, hãy nói tên.',
    ph_pagamento: 'Hãy kể chuyện gì xảy ra với việc mua hoặc kích hoạt. Nếu được, ghi email đã dùng để mua.',
    ph_outro: 'Viết tin nhắn của bạn.',
    conta: '{n} / {max}',
    btn_enviar: 'Gửi tin nhắn', enviando: 'Đang gửi…',
    erro_email: 'Vui lòng nhập email hợp lệ.',
    erro_codigo: 'Mã này có vẻ không đúng. Hãy sao chép trực tiếp từ game, hoặc để trống.',
    erro_msg_curta: 'Hãy viết thêm một chút, ít nhất {min} ký tự.',
    erro_msg_longa: 'Tin nhắn vượt quá {max} ký tự.',
    erro_muitas: 'Bạn đã gửi nhiều tin liên tiếp. Vui lòng đợi một lát rồi thử lại.',
    erro_dados: 'Có trường chưa hợp lệ. Vui lòng kiểm tra và thử lại.',
    erro_rede: 'Chưa gửi được lúc này. Kiểm tra kết nối rồi thử lại.',
    ok_h: 'Đã gửi tin nhắn',
    ok_txt: 'Chúng tôi đã nhận được tin nhắn. Chúng tôi sẽ trả lời tới <b>{email}</b>.',
    ok_protocolo: 'Mã phiếu của bạn',
    ok_dica: 'Hãy giữ mã này: nếu liên hệ lại về cùng vấn đề, chỉ cần nhắc tới nó.',
    ok_spam: 'Thư trả lời gửi từ <b>forbiddenlegacy.com.br</b>. Nếu không thấy, hãy kiểm tra thư rác.',
    btn_outra: 'Gửi tin nhắn khác',
    lado_h: 'Muốn trò chuyện trực tiếp?',
    lado_discord: 'Trên Discord, cộng đồng và đội ngũ trả lời ngay, và bạn theo dõi được tin mới.',
    btn_discord: 'Vào Discord',
    dicas_h: 'Để chúng tôi giúp nhanh hơn',
    dica1: 'Khi báo <b>lỗi</b>, hãy nói bạn đã làm gì ngay trước đó và lỗi có luôn xảy ra không.',
    dica2: 'Về <b>thanh toán</b>, hãy ghi email đã dùng để mua và Mã người chơi.',
    dica3: 'Mỗi tin nhắn một chủ đề giúp theo dõi dễ hơn.',
    guia_h: 'Trước khi gửi, hãy xem Hướng dẫn trò chơi',
    guia_txt: 'Nhiều câu hỏi đã có lời giải đáp từng bước ở đó. Đây là cùng hướng dẫn như nút ? trong game.',
    guia_ver: 'Mở Hướng dẫn', guia_t1: 'Kích hoạt Founder', guia_t2: 'Lưu Đám Mây', guia_t3: 'Mã Souls và Promo',
    aviso_resposta: 'Chúng tôi trả lời sớm nhất có thể. Game do một nhóm nhỏ làm, nên có thể mất vài ngày.'
  }
};

/* 2026-12-08: questionario de bug (o mesmo modelo do canal de bugs do
   Discord) e respostas rapidas para Founder/Souls no tipo Pagamento. */
var SP_EXTRA = {
  pt: {
    bug_h: 'Questionário do bug', req: 'obrigatório',
    lbl_versao: 'Versão do jogo', ph_versao: 'ex.: 4.2', dica_versao: 'Aparece no canto da tela do menu do jogo.',
    lbl_modelo: 'Modelo do celular', ph_modelo: 'ex.: Galaxy A54', dica_modelo: 'Só se for Android.',
    lbl_onde: 'Onde aconteceu', onde_vazio: 'Escolha…', onde_campanha: 'Campanha', onde_free: 'Free Duel', onde_torneio: 'Torneio', onde_torre: 'Torre Infinita', onde_pvp: 'PvP / duelo online', onde_loja: 'Loja / Card Shop', onde_deck: 'Editor de deck', onde_menu: 'Menu / opções', onde_outro: 'Outro',
    lbl_cartas: 'Contra quem / cartas', ph_cartas: 'O NPC do duelo e as cartas envolvidas',
    lbl_aconteceu: 'O que aconteceu', ph_aconteceu: 'O que você fez, passo a passo, e o que aconteceu.',
    lbl_esperado: 'O que deveria acontecer', ph_esperado: 'O que você esperava, pelo texto da carta ou pela regra.',
    lbl_freq: 'Acontece sempre?', freq_sempre: 'Sim', freq_asvezes: 'Às vezes', freq_uma: 'Só uma vez',
    lbl_anexo: 'Link de vídeo', ph_anexo: 'YouTube, Google Drive…',
    lbl_log: 'Log do duelo (colar)', ph_log: 'Cole aqui o log copiado na tela de resultado.',
    prints_h: 'Prints da tela', prints_bt: 'Escolher imagens', prints_dica: 'Até 5 imagens. Também dá para arrastar ou colar (Ctrl+V) aqui.',
    logj_h: 'Log do jogo', logj_bt: 'Escolher arquivo de log', logj_dica: 'No PC: abra o Explorador de Arquivos, cole <code>%APPDATA%\\Godot\\app_userdata\\Forbidden Legacy\\logs</code> na barra de endereço e escolha o <b>godot.log</b>.',
    remover: 'Remover', prints_max: 'No máximo 5 imagens.', prints_tipo: 'Só dá para anexar imagem (JPG, PNG, GIF ou WEBP).', logj_tipo: 'O log precisa ser um arquivo de texto (.log ou .txt).', logj_cortado: 'O log era grande: vai só o final dele, que é onde fica o erro.',
    erro_anexo: 'Um dos anexos não foi aceito: {d}', erro_anexo_grande: 'Os anexos ficaram grandes demais. Tire uma imagem e tente de novo.',
    anexos_h: 'Anexos ajudam muito',
    anexo1: '<b>Print</b> da tela no momento do erro: anexe no espaço de prints abaixo. Vídeo, cole o link.',
    anexo2: '<b>Log do duelo:</b> na tela de resultado, toque em <b>LOG DO DUELO</b> → <b>COPIAR</b> e cole no campo do log do duelo. No PC, anexe também o arquivo <b>godot.log</b>.',
    anexo3: '<b>O jogo fechou ou travou?</b> Ao abrir o jogo de novo, aceite <b>ENVIAR RELATÓRIO DE FALHA</b> (chega direto para nós) e diga a hora aproximada no campo do que aconteceu.',
    erro_versao: 'Diga a versão do jogo. Ela aparece no canto da tela do menu.',
    erro_onde: 'Escolha onde aconteceu.',
    erro_total: 'O texto todo passou de {max} caracteres. Encurte o log (o final dele basta).',
    ok_bug_anexo: 'Tem um vídeo? Poste no canal de bugs do Discord citando este protocolo.',
    lbl_assunto: 'Assunto', assunto_vazio: 'Escolha…',
    assunto_founder_ativar: 'Ativar o Founder', assunto_founder_souls: 'Cadê os 500 Souls do Founder?', assunto_souls_compra: 'Comprei Souls e o código não chegou', assunto_souls_resgate: 'Não consigo resgatar um código de Souls', assunto_dispositivos: 'Acabaram as vagas de aparelho', assunto_outro: 'Outro problema de compra',
    lbl_email_compra: 'E-mail usado na compra', ph_email_compra: 'se for diferente do seu e-mail acima',
    rapida_h: 'Resposta rápida',
    rapida_fim: 'Não resolveu? Conte o que aconteceu abaixo que a gente resolve.',
    rap_founder_ativar: '<ol><li>No jogo, abra <b>OPÇÕES</b> e entre na aba <b>Dados</b>.</li><li>Em <b>Ativar versão Founder</b>, toque em <b>ATIVAR</b>.</li><li>Digite o e-mail da compra e toque em <b>ENVIAR CÓDIGO</b>.</li><li>O código de 6 dígitos chega em instantes (olhe o spam) e vale por 10 minutos. Digite e toque em <b>ATIVAR</b>.</li></ol><a href="guia.html#founder">Ver o passo a passo no Guia</a>',
    rap_founder_souls: 'Quando você ativa o Founder, o <b>mesmo e-mail da compra</b> traz um código de Souls de bônus, que começa com <b>FL-SOUL</b>. Procure esse e-mail, inclusive no spam.<ol><li>Entre no seu perfil e abra o <b>CARD SHOP</b>.</li><li>Toque em <b>Resgatar Código</b>, ao lado dos seus Souls.</li><li>Cole o código e confirme.</li></ol>O código vale <b>uma vez só</b>, em um perfil. Escolha bem o perfil antes. <a href="guia.html#codigos">Ver no Guia</a>',
    rap_souls_compra: 'O código da compra (<b>FL-SOUL</b>, <b>FL-TICKET</b>, <b>FL-COSM</b> ou <b>FL-PACK</b>) chega no e-mail usado na compra logo depois do pagamento aprovado. Olhe a caixa de spam e as abas Promoções/Atualizações. Pagamento por boleto ou Pix pode levar um pouco mais para ser aprovado.',
    rap_souls_resgate: 'O código de Souls é ligado ao <b>Código do Jogador do aparelho da compra</b> e vale <b>uma vez só</b>, em um perfil. Resgate em <b>CARD SHOP</b> → <b>Resgatar Código</b>. Código de Discord (Promo) é outro botão: <b>Promo</b>. <a href="guia.html#codigos">Ver no Guia</a>',
    rap_dispositivos: 'Cada compra ativa até 3 aparelhos. Para liberar uma vaga: <b>OPÇÕES</b> › <b>Dados</b> › <b>Meus dispositivos</b>, confirme pelo e-mail e toque em <b>REMOVER</b> no aparelho que não usa mais. Dá para remover 2 aparelhos a cada 30 dias. <a href="guia.html#founder">Ver no Guia</a>',
    atalho_pag: 'Dúvida sobre Founder, Souls ou código?', atalho_pag_bt: 'Veja as respostas rápidas'
  },
  en: {
    bug_h: 'Bug questionnaire', req: 'required',
    lbl_versao: 'Game version', ph_versao: 'e.g. 4.2', dica_versao: 'Shown in the corner of the game menu screen.',
    lbl_modelo: 'Phone model', ph_modelo: 'e.g. Galaxy A54', dica_modelo: 'Only if Android.',
    lbl_onde: 'Where it happened', onde_vazio: 'Choose…', onde_campanha: 'Campaign', onde_free: 'Free Duel', onde_torneio: 'Tournament', onde_torre: 'Infinite Tower', onde_pvp: 'PvP / online duel', onde_loja: 'Shop / Card Shop', onde_deck: 'Deck editor', onde_menu: 'Menu / options', onde_outro: 'Other',
    lbl_cartas: 'Opponent / cards', ph_cartas: 'The duel NPC and the cards involved',
    lbl_aconteceu: 'What happened', ph_aconteceu: 'What you did, step by step, and what happened.',
    lbl_esperado: 'What should happen', ph_esperado: 'What you expected from the card text or the rule.',
    lbl_freq: 'Does it always happen?', freq_sempre: 'Yes', freq_asvezes: 'Sometimes', freq_uma: 'Only once',
    lbl_anexo: 'Video link', ph_anexo: 'YouTube, Google Drive…',
    lbl_log: 'Duel log (paste)', ph_log: 'Paste the log you copied on the result screen.',
    prints_h: 'Screenshots', prints_bt: 'Choose images', prints_dica: 'Up to 5 images. You can also drag them or paste (Ctrl+V) here.',
    logj_h: 'Game log', logj_bt: 'Choose log file', logj_dica: 'On PC: open File Explorer, paste <code>%APPDATA%\\Godot\\app_userdata\\Forbidden Legacy\\logs</code> in the address bar and pick <b>godot.log</b>.',
    remover: 'Remove', prints_max: 'Up to 5 images.', prints_tipo: 'Only images can be attached (JPG, PNG, GIF or WEBP).', logj_tipo: 'The log must be a text file (.log or .txt).', logj_cortado: 'The log was big: only its end goes, which is where the error is.',
    erro_anexo: 'One of the attachments was not accepted: {d}', erro_anexo_grande: 'The attachments are too big. Remove an image and try again.',
    anexos_h: 'Attachments help a lot',
    anexo1: '<b>Screenshot</b> of the screen when the bug happened: attach it in the screenshots space below. For a video, paste the link.',
    anexo2: '<b>Duel log:</b> on the result screen, tap <b>DUEL LOG</b> → <b>COPY</b> and paste it in the duel log field. On PC, also attach the <b>godot.log</b> file.',
    anexo3: '<b>Did the game close or freeze?</b> When you open the game again, accept <b>SEND FAILURE REPORT</b> (it comes straight to us) and tell us roughly what time it happened.',
    erro_versao: 'Tell us the game version. It is shown in the corner of the menu screen.',
    erro_onde: 'Choose where it happened.',
    erro_total: 'The whole text is over {max} characters. Shorten the log (its end is enough).',
    ok_bug_anexo: 'Got a video? Post it in the Discord bug channel with this ticket number.',
    lbl_assunto: 'Topic', assunto_vazio: 'Choose…',
    assunto_founder_ativar: 'Activate Founder', assunto_founder_souls: 'Where are my 500 Founder Souls?', assunto_souls_compra: 'I bought Souls and the code did not arrive', assunto_souls_resgate: 'I cannot redeem a Souls code', assunto_dispositivos: 'No device slots left', assunto_outro: 'Other purchase problem',
    lbl_email_compra: 'Email used to buy', ph_email_compra: 'if it is different from your email above',
    rapida_h: 'Quick answer',
    rapida_fim: 'Still stuck? Tell us what happened below and we will sort it out.',
    rap_founder_ativar: '<ol><li>In the game, open <b>OPTIONS</b> and go to the <b>Data</b> tab.</li><li>Under <b>Activate Founder version</b>, tap <b>ACTIVATE</b>.</li><li>Type the email used to buy and tap <b>SEND CODE</b>.</li><li>The 6-digit code arrives in moments (check spam) and lasts 10 minutes. Type it and tap <b>ACTIVATE</b>.</li></ol><a href="guia.html#founder">See the steps in the Guide</a>',
    rap_founder_souls: 'When you activate Founder, the <b>same purchase email</b> brings a bonus Souls code starting with <b>FL-SOUL</b>. Look for that email, spam included.<ol><li>Enter your profile and open the <b>CARD SHOP</b>.</li><li>Tap <b>Redeem Code</b>, next to your Souls.</li><li>Paste the code and confirm.</li></ol>The code works <b>only once</b>, on one profile. Pick the profile carefully. <a href="guia.html#codigos">See the Guide</a>',
    rap_souls_compra: 'The purchase code (<b>FL-SOUL</b>, <b>FL-TICKET</b>, <b>FL-COSM</b> or <b>FL-PACK</b>) arrives at the purchase email right after the payment is approved. Check spam and the Promotions/Updates tabs. Some payment methods take a little longer to be approved.',
    rap_souls_resgate: 'A Souls code is tied to the <b>Player Code of the device used to buy</b> and works <b>only once</b>, on one profile. Redeem it in <b>CARD SHOP</b> → <b>Redeem Code</b>. Discord codes (Promo) use another button: <b>Promo</b>. <a href="guia.html#codigos">See the Guide</a>',
    rap_dispositivos: 'Each purchase activates up to 3 devices. To free a slot: <b>OPTIONS</b> › <b>Data</b> › <b>My devices</b>, confirm by email and tap <b>REMOVE</b> on the device you no longer use. You can remove 2 devices every 30 days. <a href="guia.html#founder">See the Guide</a>',
    atalho_pag: 'A question about Founder, Souls or a code?', atalho_pag_bt: 'See the quick answers'
  },
  es: {
    bug_h: 'Cuestionario del bug', req: 'obligatorio',
    lbl_versao: 'Versión del juego', ph_versao: 'ej.: 4.2', dica_versao: 'Aparece en la esquina de la pantalla del menú del juego.',
    lbl_modelo: 'Modelo del celular', ph_modelo: 'ej.: Galaxy A54', dica_modelo: 'Solo si es Android.',
    lbl_onde: 'Dónde pasó', onde_vazio: 'Elige…', onde_campanha: 'Campaña', onde_free: 'Free Duel', onde_torneio: 'Torneo', onde_torre: 'Torre Infinita', onde_pvp: 'PvP / duelo en línea', onde_loja: 'Tienda / Card Shop', onde_deck: 'Editor de mazo', onde_menu: 'Menú / opciones', onde_outro: 'Otro',
    lbl_cartas: 'Contra quién / cartas', ph_cartas: 'El NPC del duelo y las cartas involucradas',
    lbl_aconteceu: 'Qué pasó', ph_aconteceu: 'Qué hiciste, paso a paso, y qué pasó.',
    lbl_esperado: 'Qué debería pasar', ph_esperado: 'Lo que esperabas según el texto de la carta o la regla.',
    lbl_freq: '¿Pasa siempre?', freq_sempre: 'Sí', freq_asvezes: 'A veces', freq_uma: 'Solo una vez',
    lbl_anexo: 'Enlace de video', ph_anexo: 'YouTube, Google Drive…',
    lbl_log: 'Log del duelo (pegar)', ph_log: 'Pega aquí el log copiado en la pantalla de resultado.',
    prints_h: 'Capturas de pantalla', prints_bt: 'Elegir imágenes', prints_dica: 'Hasta 5 imágenes. También puedes arrastrarlas o pegarlas (Ctrl+V) aquí.',
    logj_h: 'Log del juego', logj_bt: 'Elegir archivo de log', logj_dica: 'En PC: abre el Explorador de archivos, pega <code>%APPDATA%\\Godot\\app_userdata\\Forbidden Legacy\\logs</code> en la barra de dirección y elige <b>godot.log</b>.',
    remover: 'Quitar', prints_max: 'Hasta 5 imágenes.', prints_tipo: 'Solo se pueden adjuntar imágenes (JPG, PNG, GIF o WEBP).', logj_tipo: 'El log debe ser un archivo de texto (.log o .txt).', logj_cortado: 'El log era grande: va solo el final, que es donde está el error.',
    erro_anexo: 'Uno de los adjuntos no fue aceptado: {d}', erro_anexo_grande: 'Los adjuntos son demasiado grandes. Quita una imagen e inténtalo de nuevo.',
    anexos_h: 'Los adjuntos ayudan mucho',
    anexo1: '<b>Captura</b> de la pantalla en el momento del error: adjúntala en el espacio de capturas de abajo. Para un video, pega el enlace.',
    anexo2: '<b>Log del duelo:</b> en la pantalla de resultado, toca <b>LOG DEL DUELO</b> → <b>COPIAR</b> y pégalo en el campo del log del duelo. En PC, adjunta también el archivo <b>godot.log</b>.',
    anexo3: '<b>¿El juego se cerró o se congeló?</b> Al abrir el juego de nuevo, acepta <b>ENVIAR INFORME DE FALLO</b> (nos llega directo) y di la hora aproximada.',
    erro_versao: 'Indica la versión del juego. Aparece en la esquina del menú.',
    erro_onde: 'Elige dónde pasó.',
    erro_total: 'El texto completo supera los {max} caracteres. Acorta el log (basta con el final).',
    ok_bug_anexo: '¿Tienes un video? Publícalo en el canal de bugs del Discord con este protocolo.',
    lbl_assunto: 'Asunto', assunto_vazio: 'Elige…',
    assunto_founder_ativar: 'Activar Founder', assunto_founder_souls: '¿Dónde están los 500 Souls del Founder?', assunto_souls_compra: 'Compré Souls y no llegó el código', assunto_souls_resgate: 'No puedo canjear un código de Souls', assunto_dispositivos: 'Se acabaron los cupos de dispositivo', assunto_outro: 'Otro problema de compra',
    lbl_email_compra: 'Correo usado en la compra', ph_email_compra: 'si es distinto de tu correo de arriba',
    rapida_h: 'Respuesta rápida',
    rapida_fim: '¿No se resolvió? Cuéntanos qué pasó abajo y lo resolvemos.',
    rap_founder_ativar: '<ol><li>En el juego, abre <b>OPCIONES</b> y entra a la pestaña <b>Datos</b>.</li><li>En <b>Activar versión Founder</b>, toca <b>ACTIVAR</b>.</li><li>Escribe el correo de la compra y toca <b>ENVIAR CÓDIGO</b>.</li><li>El código de 6 dígitos llega al instante (revisa el spam) y vale 10 minutos. Escríbelo y toca <b>ACTIVAR</b>.</li></ol><a href="guia.html#founder">Ver el paso a paso en la Guía</a>',
    rap_founder_souls: 'Al activar Founder, el <b>mismo correo de la compra</b> trae un código de Souls de bonificación que empieza con <b>FL-SOUL</b>. Busca ese correo, también en spam.<ol><li>Entra a tu perfil y abre el <b>CARD SHOP</b>.</li><li>Toca <b>Canjear Código</b>, junto a tus Souls.</li><li>Pega el código y confirma.</li></ol>El código vale <b>una sola vez</b>, en un perfil. Elige bien el perfil. <a href="guia.html#codigos">Ver en la Guía</a>',
    rap_souls_compra: 'El código de la compra (<b>FL-SOUL</b>, <b>FL-TICKET</b>, <b>FL-COSM</b> o <b>FL-PACK</b>) llega al correo de la compra apenas se aprueba el pago. Revisa el spam y las pestañas Promociones/Notificaciones. Algunos medios de pago tardan un poco más en aprobarse.',
    rap_souls_resgate: 'El código de Souls está ligado al <b>Código de Jugador del dispositivo de la compra</b> y vale <b>una sola vez</b>, en un perfil. Canjéalo en <b>CARD SHOP</b> → <b>Canjear Código</b>. Los códigos de Discord (Promo) usan otro botón: <b>Promo</b>. <a href="guia.html#codigos">Ver en la Guía</a>',
    rap_dispositivos: 'Cada compra activa hasta 3 dispositivos. Para liberar un cupo: <b>OPCIONES</b> › <b>Datos</b> › <b>Mis dispositivos</b>, confirma por correo y toca <b>QUITAR</b> en el dispositivo que ya no usas. Se pueden quitar 2 dispositivos cada 30 días. <a href="guia.html#founder">Ver en la Guía</a>',
    atalho_pag: '¿Duda sobre Founder, Souls o un código?', atalho_pag_bt: 'Mira las respuestas rápidas'
  },
  vi: {
    bug_h: 'Mẫu báo lỗi', req: 'bắt buộc',
    lbl_versao: 'Phiên bản game', ph_versao: 'vd: 4.2', dica_versao: 'Hiện ở góc màn hình menu của game.',
    lbl_modelo: 'Mẫu điện thoại', ph_modelo: 'vd: Galaxy A54', dica_modelo: 'Chỉ khi dùng Android.',
    lbl_onde: 'Xảy ra ở đâu', onde_vazio: 'Chọn…', onde_campanha: 'Chiến dịch', onde_free: 'Free Duel', onde_torneio: 'Giải đấu', onde_torre: 'Tháp Vô Tận', onde_pvp: 'PvP / đấu trực tuyến', onde_loja: 'Cửa hàng / Card Shop', onde_deck: 'Chỉnh bộ bài', onde_menu: 'Menu / tùy chọn', onde_outro: 'Khác',
    lbl_cartas: 'Đối thủ / lá bài', ph_cartas: 'NPC trong trận và các lá bài liên quan',
    lbl_aconteceu: 'Chuyện gì đã xảy ra', ph_aconteceu: 'Bạn đã làm gì, từng bước, và chuyện gì xảy ra.',
    lbl_esperado: 'Đáng lẽ phải xảy ra gì', ph_esperado: 'Điều bạn mong đợi theo nội dung lá bài hoặc luật.',
    lbl_freq: 'Có luôn xảy ra không?', freq_sempre: 'Có', freq_asvezes: 'Thỉnh thoảng', freq_uma: 'Chỉ một lần',
    lbl_anexo: 'Link video', ph_anexo: 'YouTube, Google Drive…',
    lbl_log: 'Nhật ký trận đấu (dán)', ph_log: 'Dán nhật ký đã sao chép ở màn hình kết quả.',
    prints_h: 'Ảnh chụp màn hình', prints_bt: 'Chọn ảnh', prints_dica: 'Tối đa 5 ảnh. Bạn cũng có thể kéo thả hoặc dán (Ctrl+V) vào đây.',
    logj_h: 'Nhật ký game', logj_bt: 'Chọn tệp nhật ký', logj_dica: 'Trên PC: mở File Explorer, dán <code>%APPDATA%\\Godot\\app_userdata\\Forbidden Legacy\\logs</code> vào thanh địa chỉ rồi chọn <b>godot.log</b>.',
    remover: 'Gỡ', prints_max: 'Tối đa 5 ảnh.', prints_tipo: 'Chỉ đính kèm được ảnh (JPG, PNG, GIF hoặc WEBP).', logj_tipo: 'Nhật ký phải là tệp văn bản (.log hoặc .txt).', logj_cortado: 'Nhật ký quá lớn: chỉ gửi phần cuối, nơi có lỗi.',
    erro_anexo: 'Một tệp đính kèm không được chấp nhận: {d}', erro_anexo_grande: 'Tệp đính kèm quá lớn. Hãy bỏ bớt một ảnh rồi thử lại.',
    anexos_h: 'Tệp đính kèm giúp rất nhiều',
    anexo1: '<b>Ảnh chụp</b> màn hình lúc lỗi xảy ra: đính kèm vào ô ảnh chụp bên dưới. Với video, hãy dán link.',
    anexo2: '<b>Nhật ký trận đấu:</b> ở màn hình kết quả, chạm <b>NHẬT KÝ TRẬN</b> → <b>SAO CHÉP</b> rồi dán vào ô nhật ký trận đấu. Trên PC, hãy đính kèm thêm tệp <b>godot.log</b>.',
    anexo3: '<b>Game bị tắt hoặc treo?</b> Khi mở lại game, hãy đồng ý <b>GỬI BÁO CÁO LỖI</b> (gửi thẳng tới chúng tôi) và cho biết khoảng mấy giờ.',
    erro_versao: 'Hãy cho biết phiên bản game. Nó hiện ở góc màn hình menu.',
    erro_onde: 'Hãy chọn nơi xảy ra.',
    erro_total: 'Toàn bộ nội dung vượt quá {max} ký tự. Hãy rút ngắn nhật ký (phần cuối là đủ).',
    ok_bug_anexo: 'Có video? Đăng vào kênh báo lỗi trên Discord kèm mã phiếu này.',
    lbl_assunto: 'Chủ đề', assunto_vazio: 'Chọn…',
    assunto_founder_ativar: 'Kích hoạt Founder', assunto_founder_souls: '500 Souls của Founder ở đâu?', assunto_souls_compra: 'Đã mua Souls nhưng chưa nhận mã', assunto_souls_resgate: 'Không đổi được mã Souls', assunto_dispositivos: 'Hết lượt thiết bị', assunto_outro: 'Vấn đề mua hàng khác',
    lbl_email_compra: 'Email đã dùng để mua', ph_email_compra: 'nếu khác email ở trên',
    rapida_h: 'Trả lời nhanh',
    rapida_fim: 'Vẫn chưa được? Hãy kể chuyện gì xảy ra bên dưới, chúng tôi sẽ xử lý.',
    rap_founder_ativar: '<ol><li>Trong game, mở <b>TÙY CHỌN</b> và vào thẻ <b>Dữ liệu</b>.</li><li>Ở <b>Kích hoạt bản Founder</b>, chạm <b>KÍCH HOẠT</b>.</li><li>Nhập email đã mua và chạm <b>GỬI MÃ</b>.</li><li>Mã 6 số đến ngay (xem cả thư rác) và có hiệu lực 10 phút. Nhập mã rồi chạm <b>KÍCH HOẠT</b>.</li></ol><a href="guia.html#founder">Xem từng bước trong Hướng dẫn</a>',
    rap_founder_souls: 'Khi kích hoạt Founder, <b>chính email mua hàng</b> sẽ có một mã Souls thưởng bắt đầu bằng <b>FL-SOUL</b>. Hãy tìm email đó, kể cả trong thư rác.<ol><li>Vào hồ sơ và mở <b>CARD SHOP</b>.</li><li>Chạm <b>Đổi mã</b>, cạnh số Souls của bạn.</li><li>Dán mã và xác nhận.</li></ol>Mã chỉ dùng <b>một lần</b>, cho một hồ sơ. Hãy chọn kỹ hồ sơ. <a href="guia.html#codigos">Xem Hướng dẫn</a>',
    rap_souls_compra: 'Mã mua hàng (<b>FL-SOUL</b>, <b>FL-TICKET</b>, <b>FL-COSM</b> hoặc <b>FL-PACK</b>) được gửi tới email mua hàng ngay khi thanh toán được duyệt. Hãy xem thư rác và các thẻ Quảng cáo/Cập nhật. Một số cách thanh toán cần thêm chút thời gian để duyệt.',
    rap_souls_resgate: 'Mã Souls gắn với <b>Mã người chơi của thiết bị đã mua</b> và chỉ dùng <b>một lần</b>, cho một hồ sơ. Đổi ở <b>CARD SHOP</b> → <b>Đổi mã</b>. Mã Discord (Promo) dùng nút khác: <b>Promo</b>. <a href="guia.html#codigos">Xem Hướng dẫn</a>',
    rap_dispositivos: 'Mỗi lần mua kích hoạt được tối đa 3 thiết bị. Để giải phóng một lượt: <b>TÙY CHỌN</b> › <b>Dữ liệu</b> › <b>Thiết bị của tôi</b>, xác nhận qua email rồi chạm <b>GỠ</b> ở thiết bị không dùng nữa. Có thể gỡ 2 thiết bị mỗi 30 ngày. <a href="guia.html#founder">Xem Hướng dẫn</a>',
    atalho_pag: 'Thắc mắc về Founder, Souls hay mã?', atalho_pag_bt: 'Xem trả lời nhanh'
  }
};
Object.keys(SP_EXTRA).forEach(function (l) { Object.keys(SP_EXTRA[l]).forEach(function (k) { SP_TXT[l][k] = SP_EXTRA[l][k]; }); });
var SP_ONDE = ['campanha', 'free', 'torneio', 'torre', 'pvp', 'loja', 'deck', 'menu', 'outro'];
var SP_FREQ = ['sempre', 'asvezes', 'uma'];
var SP_ASSUNTOS = ['founder_ativar', 'founder_souls', 'souls_compra', 'souls_resgate', 'dispositivos', 'outro'];
/* O que a equipe le no e-mail sai sempre em portugues. */
var SP_PT = SP_EXTRA.pt;

var SP_RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var SP_RE_CODIGO = /^FL-PLAYER(?:PC|AND|MAC|LNX|IOS)?(?:-[0-9A-F]{4}){3,4}$/;

var SP = {
  etapa: 'form', tipo: 'duvida', email: '', nome: '', plataforma: '', codigo: '', mensagem: '',
  erros: {}, avisoChave: '', enviando: false, protocolo: '', aberto_em: Date.now(),
  bug: { versao: '', modelo: '', onde: '', cartas: '', esperado: '', freq: '', anexo: '', log: '' },
  prints: [], logArq: null, anexoErro: '',
  pag: { assunto: '', email_compra: '' }, enviadoTipo: ''
};

(function () {
  try {
    var t = new URLSearchParams(location.search).get('tipo');
    if (t && SP_TIPOS.indexOf(t) >= 0) SP.tipo = t;
    var a = new URLSearchParams(location.search).get('assunto');
    if (a && SP_ASSUNTOS.indexOf(a) >= 0) { SP.tipo = 'pagamento'; SP.pag.assunto = a; }
  } catch (e) {}
})();

function spTx(k, vars) {
  var l = (typeof langAtual === 'function') ? langAtual() : 'pt';
  var s = (SP_TXT[l] && SP_TXT[l][k]) || SP_TXT.en[k] || SP_TXT.pt[k] || k;
  if (vars) Object.keys(vars).forEach(function (a) { s = s.split('{' + a + '}').join(vars[a]); });
  return s;
}
function spEsc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
/* Conta caractere de verdade (emoji e acento contam 1), igual ao que a pessoa ve. */
function spTam(s) { return Array.from(String(s)).length; }

function spPost(corpo) {
  return fetch('/pagar/suporte_enviar.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo), cache: 'no-store' })
    .then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        d = (d && typeof d === 'object') ? d : {};
        if (!r.ok && !d.erro) d.erro = 'erro_servidor';
        return d;
      });
    })
    .catch(function () { return { ok: false, erro: 'rede' }; });
}

function spErroCampo(campo) {
  var k = SP.erros[campo];
  return k ? '<div class="flp-erro-campo">' + spTx(k, { min: SP_MSG_MIN, max: SP_MSG_MAX }) + '</div>' : '';
}
function spInv(campo) { return SP.erros[campo] ? ' class="invalido" aria-invalid="true"' : ''; }

/* Guia do jogo (2026-11-18): antes do formulario, o convite para conferir o
   guia (guia.html, o mesmo do botao ? do jogo) e os topicos mais pedidos. */
function spGuia() {
  return '<div class="sp-guia"><img src="img/guia/livro.webp" alt="" width="34" height="34"><div>' +
    '<b>' + spTx('guia_h') + '</b><p>' + spTx('guia_txt') + '</p>' +
    '<div class="sp-guia-links"><a href="guia.html">' + spTx('guia_ver') + '</a>' +
    '<a href="guia.html#founder">' + spTx('guia_t1') + '</a><a href="guia.html#nuvem">' + spTx('guia_t2') + '</a>' +
    '<a href="guia.html#codigos">' + spTx('guia_t3') + '</a></div></div></div>';
}

function spCampo(id, rot, extra, corpo, erroK, dicaK) {
  return '<div class="field"><label for="' + id + '">' + spTx(rot) + (extra || '') + '</label>' + corpo +
    (erroK && SP.erros[erroK] ? spErroCampo(erroK) : (dicaK ? '<div class="flp-dica">' + spTx(dicaK) + '</div>' : '')) + '</div>';
}
function spBlocoBug(parte) {
  var b = SP.bug, req = ' <span class="sp-req" aria-hidden="true">*</span>', opc = ' <span class="sp-opc">' + spTx('opcional') + '</span>';
  var onde = [''].concat(SP_ONDE).map(function (o) {
    return '<option value="' + o + '"' + (b.onde === o ? ' selected' : '') + '>' + spTx(o ? 'onde_' + o : 'onde_vazio') + '</option>';
  }).join('');
  var freq = SP_FREQ.map(function (f) {
    return '<label class="sp-tipo"><input type="radio" name="sp-freq" value="' + f + '"' + (b.freq === f ? ' checked' : '') + '><span>' + spTx('freq_' + f) + '</span></label>';
  }).join('');
  var inp = function (id, v, ph, max, err) {
    return '<input id="' + id + '" type="text" maxlength="' + max + '" placeholder="' + spEsc(spTx(ph)) + '" value="' + spEsc(v) + '"' + (err ? spInv(err) : '') + '>';
  };
  if (parte === 'fim') return '<div class="sp-bug">' +
    spCampo('sp-esperado', 'lbl_esperado', opc, '<textarea id="sp-esperado" maxlength="1500" placeholder="' + spEsc(spTx('ph_esperado')) + '">' + spEsc(b.esperado) + '</textarea>') +
    '<div class="sp-anexos"><b>' + ajI('attach') + spTx('anexos_h') + '</b><ul><li>' + spTx('anexo1') + '</li><li>' + spTx('anexo2') + '</li><li>' + spTx('anexo3') + '</li></ul></div>' +
    spZonaPrints() + spZonaLog() +
    spCampo('sp-anexo', 'lbl_anexo', opc, '<input id="sp-anexo" type="url" inputmode="url" maxlength="300" placeholder="' + spEsc(spTx('ph_anexo')) + '" value="' + spEsc(b.anexo) + '">') +
  '</div>';
  return '<div class="sp-bug"><div class="sp-bug-h">' + ajI('bug') + spTx('bug_h') + '</div>' +
    '<div class="sp-linha">' +
      spCampo('sp-versao', 'lbl_versao', req, inp('sp-versao', b.versao, 'ph_versao', 40, 'versao'), 'versao', 'dica_versao') +
      spCampo('sp-modelo', 'lbl_modelo', opc, inp('sp-modelo', b.modelo, 'ph_modelo', 60), '', 'dica_modelo') +
    '</div>' +
    '<div class="sp-linha">' +
      spCampo('sp-onde', 'lbl_onde', req, '<select id="sp-onde"' + spInv('onde') + '>' + onde + '</select>', 'onde') +
      spCampo('sp-cartas', 'lbl_cartas', opc, inp('sp-cartas', b.cartas, 'ph_cartas', 200)) +
    '</div>' +
    '<div class="field"><label id="sp-freq-lbl">' + spTx('lbl_freq') + opc + '</label><div class="sp-freq" role="radiogroup" aria-labelledby="sp-freq-lbl">' + freq + '</div></div>' +
  '</div>';
}
/* == ANEXOS DO BUG (2026-12-16, pedido do Trager: "um espaco pra prints e
   o log do jogo, um espaco pra cada") ======================================
   Vao para /pagar/suporte_enviar_anexos.php junto do formulario. Print grande
   encolhe AQUI antes de subir (lado maior 1920 px, JPEG 0.85): celular tira
   foto de 4-12 MB e o servidor aceita 4 MB por imagem e 7 MB juntas. Log maior
   que o teto vai so' o FINAL, que e' onde fica o erro. */
var SP_PRINTS_MAX = 5, SP_PRINT_LADO = 1920, SP_PRINT_LEVE_B = 1200 * 1024, SP_LOG_MAX_B = 1900 * 1024;
function spZonaPrints() {
  var opc = ' <span class="sp-opc">' + spTx('opcional') + '</span>';
  var minis = SP.prints.map(function (p, i) {
    return '<div class="sp-mini"><img src="' + p.url + '" alt="' + spEsc(p.nome) + '"><button type="button" class="sp-x" data-tira-print="' + i + '" aria-label="' + spEsc(spTx('remover') + ' ' + p.nome) + '">✕</button></div>';
  }).join('');
  return '<div class="field"><label id="sp-prints-lbl">' + ajI('image') + spTx('prints_h') + opc + '</label>' +
    '<div class="sp-zona" id="sp-zona-prints" tabindex="-1" aria-labelledby="sp-prints-lbl">' +
      '<div class="sp-zona-topo">' +
        (SP.prints.length < SP_PRINTS_MAX ? '<label class="sp-zona-bt">＋ ' + spTx('prints_bt') + '<input type="file" id="sp-prints" accept="image/png,image/jpeg,image/gif,image/webp" multiple></label>' : '') +
        '<span class="sp-zona-dica">' + spTx('prints_dica') + ' (' + SP.prints.length + '/' + SP_PRINTS_MAX + ')</span>' +
      '</div>' +
      (minis ? '<div class="sp-minis">' + minis + '</div>' : '') +
      (SP.anexoErro && SP.anexoErro.campo === 'prints' ? '<div class="sp-zona-erro" role="alert">' + SP.anexoErro.txt + '</div>' : '') +
    '</div></div>';
}
function spZonaLog() {
  var opc = ' <span class="sp-opc">' + spTx('opcional') + '</span>', a = SP.logArq;
  return '<div class="field"><label id="sp-logj-lbl">' + ajI('document-text') + spTx('logj_h') + opc + '</label>' +
    '<div class="sp-zona" id="sp-zona-log" tabindex="-1" aria-labelledby="sp-logj-lbl">' +
      '<div class="sp-zona-topo">' +
        (a ? '' : '<label class="sp-zona-bt">＋ ' + spTx('logj_bt') + '<input type="file" id="sp-logj" accept=".log,.txt,text/plain"></label>') +
        '<span class="sp-zona-dica">' + spTx('logj_dica') + '</span>' +
      '</div>' +
      (a ? '<div class="sp-arq"><span>' + ajI('document-text') + spEsc(a.nome) + ' · ' + spKb(a.blob.size) + (a.cortado ? ' · ' + spTx('logj_cortado') : '') + '</span><button type="button" class="sp-x" id="sp-tira-log" aria-label="' + spEsc(spTx('remover')) + '">✕</button></div>' : '') +
      (SP.anexoErro && SP.anexoErro.campo === 'log' ? '<div class="sp-zona-erro" role="alert">' + SP.anexoErro.txt + '</div>' : '') +
      '<div class="field" style="margin:14px 0 0"><label for="sp-log">' + spTx('lbl_log') + opc + '</label>' +
        '<textarea id="sp-log" class="sp-log" spellcheck="false" placeholder="' + spEsc(spTx('ph_log')) + '">' + spEsc(SP.bug.log) + '</textarea></div>' +
    '</div></div>';
}
function spKb(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
function spLimparAnexos() {
  SP.prints.forEach(function (p) { try { URL.revokeObjectURL(p.url); } catch (e) {} });
  SP.prints = []; SP.logArq = null; SP.anexoErro = '';
}
/* Encolhe a imagem quando precisa. GIF fica como veio (perderia a animacao). */
function spPreparaPrint(f) {
  return new Promise(function (ok) {
    var leve = f.size <= SP_PRINT_LEVE_B;
    if (f.type === 'image/gif') return ok(f);
    var url = URL.createObjectURL(f), img = new Image();
    img.onload = function () {
      var w = img.naturalWidth, h = img.naturalHeight, k = Math.min(1, SP_PRINT_LADO / Math.max(w, h));
      if (leve && k === 1) { URL.revokeObjectURL(url); return ok(f); }
      var c = document.createElement('canvas');
      c.width = Math.round(w * k); c.height = Math.round(h * k);
      var g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      c.toBlob(function (b) { ok(b && b.size < f.size ? new File([b], (f.name || 'print').replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' }) : f); }, 'image/jpeg', 0.85);
    };
    img.onerror = function () { URL.revokeObjectURL(url); ok(null); };
    img.src = url;
  });
}
function spAddPrints(lista) {
  spLerCampos(); SP.anexoErro = '';
  var arq = Array.prototype.filter.call(lista || [], function (f) { return f && f.size; });
  var ruins = arq.filter(function (f) { return !/^image\/(png|jpeg|gif|webp)$/.test(f.type); });
  arq = arq.filter(function (f) { return ruins.indexOf(f) < 0; });
  if (ruins.length) SP.anexoErro = { campo: 'prints', txt: spTx('prints_tipo') };
  var vagas = SP_PRINTS_MAX - SP.prints.length;
  if (arq.length > vagas) { arq = arq.slice(0, Math.max(0, vagas)); SP.anexoErro = { campo: 'prints', txt: spTx('prints_max') }; }
  if (!arq.length) { spRender(); return; }
  Promise.all(arq.map(spPreparaPrint)).then(function (prontos) {
    prontos.forEach(function (f, i) {
      if (!f) { SP.anexoErro = { campo: 'prints', txt: spTx('prints_tipo') }; return; }
      if (SP.prints.length >= SP_PRINTS_MAX) return;
      SP.prints.push({ blob: f, nome: arq[i].name || 'print', url: URL.createObjectURL(f) });
    });
    spRender();
    var z = document.getElementById('sp-zona-prints'); if (z) z.focus();
  });
}
function spAddLog(f) {
  spLerCampos(); SP.anexoErro = '';
  if (!f) return;
  if (!/\.(log|txt)$/i.test(f.name || '') && f.type && f.type.indexOf('text/') !== 0) {
    SP.anexoErro = { campo: 'log', txt: spTx('logj_tipo') }; spRender(); return;
  }
  var cortado = f.size > SP_LOG_MAX_B;
  var blob = cortado ? f.slice(f.size - SP_LOG_MAX_B, f.size, 'text/plain') : f;
  blob.text().then(function (txt) {
    if (txt.indexOf('\u0000') >= 0) { SP.anexoErro = { campo: 'log', txt: spTx('logj_tipo') }; spRender(); return; }
    /* O corte pode cair no meio de uma linha (ou de um acento): comeca na proxima linha. */
    if (cortado) { var q = txt.indexOf('\n'); txt = '[...]\n' + (q >= 0 ? txt.slice(q + 1) : txt); }
    SP.logArq = { nome: f.name || 'godot.log', blob: cortado ? new Blob([txt], { type: 'text/plain' }) : f, cortado: cortado };
    spRender();
    var z = document.getElementById('sp-zona-log'); if (z) z.focus();
  }).catch(function () { SP.anexoErro = { campo: 'log', txt: spTx('logj_tipo') }; spRender(); });
}
function spTemAnexos() { return SP.tipo === 'bug' && (SP.prints.length > 0 || !!SP.logArq); }
function spPostAnexos(corpo) {
  var fd = new FormData();
  fd.append('dados', JSON.stringify(corpo));
  SP.prints.forEach(function (p) { fd.append('prints[]', p.blob, p.nome.replace(/\.[^.]+$/, '') + (p.blob.type === 'image/jpeg' ? '.jpg' : '')); });
  if (SP.logArq) fd.append('log', SP.logArq.blob, SP.logArq.nome);
  return fetch('/pagar/suporte_enviar_anexos.php', { method: 'POST', body: fd, cache: 'no-store' })
    .then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        d = (d && typeof d === 'object') ? d : {};
        if (!r.ok && !d.erro) d.erro = r.status === 413 ? 'grande_demais' : 'erro_servidor';
        if (r.status === 413 && !d.campo) d.campo = 'prints';
        return d;
      });
    })
    .catch(function () { return { ok: false, erro: 'rede' }; });
}

/* Colar (Ctrl+V) um print copiado: vale em qualquer ponto do formulario de bug. */
document.addEventListener('paste', function (e) {
  if (SP.etapa !== 'form' || SP.tipo !== 'bug' || !e.clipboardData) return;
  var imgs = Array.prototype.filter.call(e.clipboardData.files || [], function (f) { return /^image\//.test(f.type); });
  if (!imgs.length) return;
  e.preventDefault(); spAddPrints(imgs);
});

function spBlocoPag() {
  var p = SP.pag, opc = ' <span class="sp-opc">' + spTx('opcional') + '</span>';
  var ops = [''].concat(SP_ASSUNTOS).map(function (a) {
    return '<option value="' + a + '"' + (p.assunto === a ? ' selected' : '') + '>' + spTx(a ? 'assunto_' + a : 'assunto_vazio') + '</option>';
  }).join('');
  var rap = (p.assunto && p.assunto !== 'outro')
    ? '<div class="sp-rapida" role="status"><div class="sp-rapida-h">' + ajI('bulb') + spTx('rapida_h') + '</div>' + spTx('rap_' + p.assunto) +
      '<div class="sp-rapida-fim">' + spTx('rapida_fim') + '</div></div>' : '';
  return spCampo('sp-assunto', 'lbl_assunto', '', '<select id="sp-assunto">' + ops + '</select>') + rap +
    spCampo('sp-email-compra', 'lbl_email_compra', opc, '<input id="sp-email-compra" type="email" autocomplete="off" inputmode="email" maxlength="254" placeholder="' + spEsc(spTx('ph_email_compra')) + '" value="' + spEsc(p.email_compra) + '">');
}
/* Junta o questionario na mensagem que o servidor ja aceita (um campo so).
   Rotulos em portugues: quem le e' a equipe. */
function spMontarMensagem() {
  var m = SP.mensagem.trim(), L = [];
  if (SP.tipo === 'bug') {
    var b = SP.bug, P = SP_PT;
    L.push('📌 ' + P.lbl_versao + ': ' + b.versao);
    if (b.modelo) L.push('📱 ' + P.lbl_modelo + ': ' + b.modelo);
    L.push('📍 ' + P.lbl_onde + ': ' + (b.onde ? P['onde_' + b.onde] : '-'));
    if (b.cartas) L.push('🃏 ' + P.lbl_cartas + ': ' + b.cartas);
    if (b.freq) L.push('🔁 ' + P.lbl_freq + ' ' + P['freq_' + b.freq]);
    L.push('', '📝 ' + P.lbl_aconteceu + ':', m);
    if (b.esperado.trim()) L.push('', '✅ ' + P.lbl_esperado + ':', b.esperado.trim());
    if (b.anexo.trim()) L.push('', '📎 ' + P.lbl_anexo + ': ' + b.anexo.trim());
    if (b.log.trim()) L.push('', '📜 ' + P.lbl_log + ':', b.log.trim());
    return L.join('\n');
  }
  if (SP.tipo === 'pagamento' && (SP.pag.assunto || SP.pag.email_compra)) {
    if (SP.pag.assunto) L.push('🏷 ' + SP_PT.lbl_assunto + ': ' + SP_PT['assunto_' + SP.pag.assunto]);
    if (SP.pag.email_compra) L.push('✉ ' + SP_PT.lbl_email_compra + ': ' + SP.pag.email_compra);
    L.push('', m);
    return L.join('\n');
  }
  return m;
}

function spTelaForm() {
  var tipos = SP_TIPOS.map(function (t) {
    return '<label class="sp-tipo"><input type="radio" name="sp-tipo" value="' + t + '"' + (SP.tipo === t ? ' checked' : '') + '><span>' + ajI(SP_ICO[t]) + spTx('tipo_' + t) + '</span></label>';
  }).join('');
  var plats = ['', 'pc', 'android', 'linux', 'ios', 'outro'].map(function (p) {
    return '<option value="' + p + '"' + (SP.plataforma === p ? ' selected' : '') + '>' + spTx(p ? 'plat_' + p : 'plat_vazio') + '</option>';
  }).join('');
  var tam = spTam(spMontarMensagem());
  var opc = ' <span class="sp-opc">' + spTx('opcional') + '</span>';

  return '<h2 class="flp-h">' + spTx('h_form') + '</h2>' +
    (SP.avisoChave ? '<div class="flp-aviso" role="status">' + spTx(SP.avisoChave) + '</div>' : '') +
    '<form id="sp-form" novalidate>' +
      '<div class="field"><label id="sp-tipo-lbl">' + spTx('lbl_tipo') + '</label>' +
        '<div class="sp-tipos" role="radiogroup" aria-labelledby="sp-tipo-lbl">' + tipos + '</div></div>' +
      (SP.tipo === 'duvida' || SP.tipo === 'outro' ? '<p class="sp-atalho">' + spTx('atalho_pag') + ' <button type="button" id="sp-ir-pag">' + spTx('atalho_pag_bt') + '</button></p>' : '') +
      '<div class="field"><label for="sp-email">' + spTx('lbl_email') + '</label>' +
        '<input id="sp-email" type="email" autocomplete="email" inputmode="email" maxlength="254" placeholder="' + spTx('ph_email') + '" value="' + spEsc(SP.email) + '"' + spInv('email') + '>' +
        (SP.erros.email ? spErroCampo('email') : '<div class="flp-dica">' + spTx('dica_email') + '</div>') + '</div>' +
      '<div class="sp-linha">' +
        '<div class="field"><label for="sp-nome">' + spTx('lbl_nome') + opc + '</label>' +
          '<input id="sp-nome" type="text" autocomplete="nickname" maxlength="60" value="' + spEsc(SP.nome) + '"></div>' +
        '<div class="field"><label for="sp-plataforma">' + spTx('lbl_plataforma') + opc + '</label>' +
          '<select id="sp-plataforma">' + plats + '</select></div>' +
      '</div>' +
      '<div class="field flp-codigo"><label for="sp-codigo">' + spTx('lbl_codigo') + opc + '</label>' +
        '<input id="sp-codigo" type="text" autocomplete="off" spellcheck="false" maxlength="40" placeholder="' + spTx('ph_codigo') + '" value="' + spEsc(SP.codigo) + '"' + spInv('codigo') + '>' +
        (SP.erros.codigo ? spErroCampo('codigo') : '<div class="flp-dica">' + spTx('dica_codigo') + '</div>') + '</div>' +
      (SP.tipo === 'pagamento' ? spBlocoPag() : '') +
      (SP.tipo === 'bug' ? spBlocoBug('inicio') : '') +
      '<div class="field"><label for="sp-msg">' + spTx(SP.tipo === 'bug' ? 'lbl_aconteceu' : 'lbl_msg') + (SP.tipo === 'bug' ? ' <span class="sp-req" aria-hidden="true">*</span>' : '') + '</label>' +
        '<textarea id="sp-msg" maxlength="' + SP_MSG_MAX + '" placeholder="' + spEsc(spTx(SP.tipo === 'bug' ? 'ph_aconteceu' : 'ph_' + SP.tipo)) + '"' + spInv('mensagem') + '>' + spEsc(SP.mensagem) + '</textarea>' +
        '<div class="sp-conta' + (tam >= SP_MSG_MAX ? ' limite' : '') + '" id="sp-conta"><span>' + (SP.erros.mensagem ? spTx(SP.erros.mensagem, { min: SP_MSG_MIN, max: SP_MSG_MAX }) : '') + '</span><span>' + spTx('conta', { n: tam, max: SP_MSG_MAX }) + '</span></div></div>' +
      (SP.tipo === 'bug' ? spBlocoBug('fim') : '') +
      /* Isca para robo: fora da tela e fora do Tab. Pessoa nunca preenche. */
      '<div class="sp-isca" aria-hidden="true"><label for="sp-site">Site</label><input id="sp-site" name="site" type="text" tabindex="-1" autocomplete="off"></div>' +
      '<button class="flp-btn bt bt-o" type="submit"' + (SP.enviando ? ' disabled' : '') + '>' + ajI('send') + spTx(SP.enviando ? 'enviando' : 'btn_enviar') + '</button>' +
    '</form>';
}

function spTelaOk() {
  return '<div class="flp-selo">' + ajI('checkmark') + '</div>' +
    '<h2 class="flp-resultado-h">' + spTx('ok_h') + '</h2>' +
    '<p class="flp-texto">' + spTx('ok_txt', { email: spEsc(SP.email) }) + '</p>' +
    '<div class="flp-lado-h" style="margin-bottom:4px">' + spTx('ok_protocolo') + '</div>' +
    '<div class="sp-protocolo">' + spEsc(SP.protocolo) + '</div>' +
    '<p class="flp-nota" style="margin-top:0">' + spTx('ok_dica') + '</p>' +
    (SP.enviadoTipo === 'bug' ? '<p class="flp-nota">' + spTx('ok_bug_anexo') + '</p>' : '') +
    '<p class="flp-nota">' + spTx('ok_spam') + '</p>' +
    '<button class="flp-btn-sec bt bt-n" type="button" id="sp-outra">' + spTx('btn_outra') + '</button>';
}

function spLado() {
  return spGuia() + '<div class="aj-lado-c"><div class="flp-lado-h">' + spTx('lado_h') + '</div>' +
    '<p class="flp-texto">' + spTx('lado_discord') + '</p>' +
    '<a class="flp-btn-sec bt bt-n" href="https://discord.gg/forbidden-legacy" target="_blank" rel="noopener">' + ajI('logo-discord') + spTx('btn_discord') + '</a></div>' +
    '<div class="aj-lado-c"><div class="flp-lado-h">' + spTx('dicas_h') + '</div>' +
    '<ul class="sp-lista"><li>' + spTx('dica1') + '</li><li>' + spTx('dica2') + '</li><li>' + spTx('dica3') + '</li></ul>' +
    '<p class="flp-nota">' + spTx('aviso_resposta') + '</p></div>';
}

function spRender() {
  var principal = document.getElementById('sp-principal');
  var lado = document.getElementById('sp-lado');
  if (!principal || !lado) return;
  principal.innerHTML = SP.etapa === 'ok' ? spTelaOk() : spTelaForm();
  lado.innerHTML = spLado();
  spLigar();
}

/* Chamado pelo setLang do site: troca de idioma redesenha tudo. */
function flRedesenhar() {
  document.querySelectorAll('[data-t]').forEach(function (el) { el.innerHTML = spTx(el.dataset.t); });
  spRender();
}

function spLerCampos() {
  var g = function (id) { var e = document.getElementById(id); return e ? e.value : ''; };
  SP.email = g('sp-email').trim();
  SP.nome = g('sp-nome').trim();
  SP.plataforma = g('sp-plataforma');
  SP.codigo = g('sp-codigo').toUpperCase().replace(/\s+/g, '');
  SP.mensagem = g('sp-msg');
  var marcado = document.querySelector('input[name="sp-tipo"]:checked');
  if (marcado) SP.tipo = marcado.value;
  if (document.getElementById('sp-versao')) {
    SP.bug.versao = g('sp-versao').trim(); SP.bug.modelo = g('sp-modelo').trim();
    SP.bug.onde = g('sp-onde'); SP.bug.cartas = g('sp-cartas').trim();
    SP.bug.esperado = g('sp-esperado'); SP.bug.anexo = g('sp-anexo').trim(); SP.bug.log = g('sp-log');
    var fq = document.querySelector('input[name="sp-freq"]:checked'); SP.bug.freq = fq ? fq.value : '';
  }
  if (document.getElementById('sp-assunto')) {
    SP.pag.assunto = g('sp-assunto'); SP.pag.email_compra = g('sp-email-compra').trim();
  }
}

function spValidar() {
  var e = {};
  if (!SP_RE_EMAIL.test(SP.email)) e.email = 'erro_email';
  if (SP.codigo && !SP_RE_CODIGO.test(SP.codigo)) e.codigo = 'erro_codigo';
  var tam = spTam(SP.mensagem.trim());
  if (tam < SP_MSG_MIN) e.mensagem = 'erro_msg_curta';
  else if (spTam(spMontarMensagem()) > SP_MSG_MAX) e.mensagem = SP.tipo === 'bug' ? 'erro_total' : 'erro_msg_longa';
  if (SP.tipo === 'bug') {
    if (spTam(SP.bug.versao) < 2) e.versao = 'erro_versao';
    if (!SP.bug.onde) e.onde = 'erro_onde';
  }
  SP.erros = e;
  return !Object.keys(e).length;
}

function spLigar() {
  var f = document.getElementById('sp-form');
  if (f) {
    /* Guarda o que foi digitado a cada tecla: trocar o idioma redesenha o
       formulario, e sem isto tudo que a pessoa escreveu sumiria. */
    f.addEventListener('input', function (ev) {
      spLerCampos();
      if (ev.target && ev.target.id === 'sp-codigo') {
        var c = ev.target, p = c.selectionStart;
        c.value = c.value.toUpperCase(); c.setSelectionRange(p, p);
      }
      if (ev.target && /^sp-(msg|versao|modelo|cartas|esperado|anexo|log|email-compra)$/.test(ev.target.id)) {
        var conta = document.getElementById('sp-conta');
        var tam = spTam(spMontarMensagem());
        if (conta) {
          conta.lastChild.textContent = spTx('conta', { n: tam, max: SP_MSG_MAX });
          conta.classList.toggle('limite', tam >= SP_MSG_MAX);
        }
      }
    });
    f.addEventListener('change', function (ev) {
      spLerCampos();
      if (ev.target && (ev.target.name === 'sp-tipo' || ev.target.id === 'sp-assunto')) {
        var foco = ev.target.name === 'sp-tipo' ? 'input[name="sp-tipo"][value="' + SP.tipo + '"]' : '#sp-assunto';
        SP.erros = {}; spRender();
        var el = document.querySelector(foco); if (el) el.focus();
      }
    });
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (SP.enviando) return;
      spLerCampos();
      SP.avisoChave = '';
      if (!spValidar()) {
        spRender();
        var primeiro = document.querySelector('#sp-form [aria-invalid="true"]');
        if (primeiro) primeiro.focus();
        return;
      }
      SP.enviando = true; spRender();
      (spTemAnexos() ? spPostAnexos : spPost)({
        tipo: SP.tipo, email: SP.email, nome: SP.nome, codigo: SP.codigo,
        plataforma: SP.plataforma, mensagem: spMontarMensagem(),
        idioma: (typeof langAtual === 'function') ? langAtual() : 'pt',
        site: (document.getElementById('sp-site') || {}).value || '',
        tempo_ms: Date.now() - SP.aberto_em
      }).then(function (d) {
        SP.enviando = false;
        if (d.ok) {
          SP.etapa = 'ok'; SP.protocolo = d.protocolo || ''; SP.enviadoTipo = SP.tipo;
          spLimparAnexos();
          spRender();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        if (d.erro === 'anexo_invalido') SP.anexoErro = { campo: d.campo === 'log' ? 'log' : 'prints', txt: spTx('erro_anexo', { d: spEsc(d.detalhe || '') }) };
        else if (d.erro === 'grande_demais' && d.campo === 'prints') SP.anexoErro = { campo: 'prints', txt: spTx('erro_anexo_grande') };
        else if (d.erro === 'dados_invalidos' && d.campo === 'email') SP.erros = { email: 'erro_email' };
        else if (d.erro === 'dados_invalidos' && d.campo === 'codigo') SP.erros = { codigo: 'erro_codigo' };
        else if (d.erro === 'dados_invalidos' && d.campo === 'mensagem') SP.erros = { mensagem: 'erro_msg_curta' };
        else if (d.erro === 'grande_demais') SP.erros = { mensagem: 'erro_msg_longa' };
        else SP.avisoChave = { muitas_tentativas: 'erro_muitas', dados_invalidos: 'erro_dados' }[d.erro] || 'erro_rede';
        spRender();
      });
    });
  }
  var ipr = document.getElementById('sp-prints');
  if (ipr) ipr.addEventListener('change', function () { spAddPrints(ipr.files); });
  var ilg = document.getElementById('sp-logj');
  if (ilg) ilg.addEventListener('change', function () { spAddLog(ilg.files[0]); });
  document.querySelectorAll('[data-tira-print]').forEach(function (b) {
    b.addEventListener('click', function () {
      spLerCampos();
      var p = SP.prints.splice(+b.getAttribute('data-tira-print'), 1)[0];
      if (p) try { URL.revokeObjectURL(p.url); } catch (e) {}
      SP.anexoErro = ''; spRender();
      var z = document.getElementById('sp-zona-prints'); if (z) z.focus();
    });
  });
  var tl = document.getElementById('sp-tira-log');
  if (tl) tl.addEventListener('click', function () { spLerCampos(); SP.logArq = null; SP.anexoErro = ''; spRender(); var z = document.getElementById('sp-zona-log'); if (z) z.focus(); });
  [['sp-zona-prints', function (fs) { spAddPrints(fs); }], ['sp-zona-log', function (fs) { spAddLog(fs[0]); }]].forEach(function (par) {
    var z = document.getElementById(par[0]); if (!z) return;
    ['dragenter', 'dragover'].forEach(function (t) { z.addEventListener(t, function (e) { e.preventDefault(); z.classList.add('sobre'); }); });
    z.addEventListener('dragleave', function (e) { if (!z.contains(e.relatedTarget)) z.classList.remove('sobre'); });
    z.addEventListener('drop', function (e) { e.preventDefault(); z.classList.remove('sobre'); if (e.dataTransfer && e.dataTransfer.files.length) par[1](e.dataTransfer.files); });
  });
  var ip = document.getElementById('sp-ir-pag');
  if (ip) ip.addEventListener('click', function () {
    spLerCampos(); SP.tipo = 'pagamento'; SP.erros = {}; spRender();
    var a = document.getElementById('sp-assunto'); if (a) a.focus();
  });
  var o = document.getElementById('sp-outra');
  if (o) o.addEventListener('click', function () {
    SP.etapa = 'form'; SP.mensagem = ''; SP.protocolo = ''; SP.erros = {}; SP.avisoChave = '';
    SP.bug = { versao: SP.bug.versao, modelo: SP.bug.modelo, onde: '', cartas: '', esperado: '', freq: '', anexo: '', log: '' };
    spLimparAnexos();
    SP.pag = { assunto: '', email_compra: SP.pag.email_compra };
    SP.aberto_em = Date.now();
    spRender();
  });
}
flRedesenhar();
