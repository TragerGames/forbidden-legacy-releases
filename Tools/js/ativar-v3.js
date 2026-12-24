/* ═══════ ATIVAR OUTRO DISPOSITIVO ═══════
   Fluxo: e-mail da compra + Codigo do Jogador -> codigo de confirmacao no
   e-mail -> licenca enviada ao e-mail. A pagina NUNCA entrega o arquivo:
   quem recebe e sempre o e-mail da compra. */
function ajI(id) { return '<svg class="nv-i" viewBox="0 0 512 512" aria-hidden="true"><use href="#aj-' + id + '"/></svg>'; }
var AD_LIMITE = 3;

var AD_TXT = {
  pt: {
    eyebrow: '☥ Versão Founder',
    titulo: 'Ativar outro dispositivo',
    sub: 'Jogue com a mesma compra no PC e no celular. Cada compra Founder libera até 3 dispositivos, sem custo.<br><b>Mais fácil:</b> no próprio jogo, em <b>Opções → Ativar Founder</b>, digite o e-mail da compra e o código que chega nele. Sem arquivo.',
    passo1: 'Seus dados', passo2: 'Confirmação', passo3: 'Licença',
    h_form: 'Novo dispositivo',
    lbl_email: 'E-mail usado na compra', ph_email: 'voce@email.com',
    lbl_idioma: 'Idioma do e-mail',
    lbl_codigo: 'Código do Jogador do novo dispositivo', ph_codigo: 'FL-PLAYERPC-XXXX-XXXX-XXXX',
    dica_codigo: 'Abra o jogo <b>no dispositivo novo</b> e copie o código na tela de ativação.',
    dica_idioma: 'O código de confirmação e a licença chegam neste idioma.',
    erro_email: 'Digite um e-mail válido.',
    erro_codigo: 'Isso não parece um Código do Jogador. Ele começa com FL-PLAYER.',
    btn_enviar: 'Enviar código de confirmação', enviando: 'Enviando…',
    h_otp: 'Confirme que o e-mail é seu',
    otp_texto: 'Se houver uma compra Founder em <b>{email}</b>, enviamos um código de 6 dígitos. Ele vale por 10 minutos. Confira também o spam.',
    lbl_otp: 'Código de confirmação', btn_confirmar: 'Confirmar e ativar',
    otp_errado: 'Código incorreto. Restam {n} tentativas.',
    reenviar: 'Reenviar código', reenviar_em: 'Reenviar em {s}s', voltar: 'Corrigir e-mail ou código',
    h_ok: 'Licença enviada',
    ok_texto: 'O arquivo da licença foi para <b>{email}</b>.',
    ok_p1: 'Abra esse e-mail no dispositivo novo e baixe o arquivo <b>.json</b>.',
    ok_p2: 'No jogo, vá em <b>Opções → Ativar versão Founder → Importar arquivo de licença</b>.',
    ok_p3: 'Escolha o arquivo baixado. A versão Founder fica ativa na hora.',
    ok_nota: 'Não chegou em 5 minutos? Confira o spam antes de pedir de novo.',
    h_reenviado: 'Este dispositivo já estava ativado',
    reenviado_texto: 'Enviamos de novo a mesma licença para <b>{email}</b>. Nenhuma vaga foi usada.',
    h_limite: 'Esta compra já usa os 3 dispositivos',
    limite_texto: 'Para trocar um dispositivo antigo por este, fale com o suporte no Discord e informe o e-mail da compra.',
    h_bloqueado: 'Este código não pode ser ativado por aqui',
    bloqueado_texto: 'Por segurança, alguns códigos só podem ser liberados pelo suporte. Fale com a gente no Discord e informe o e-mail da compra.',
    btn_discord: 'Falar com o suporte no Discord', btn_outro: 'Ativar mais um dispositivo',
    lado_h: 'Como funciona',
    regra1: 'Até <b>3 dispositivos</b> por compra Founder, contando o da compra.',
    regra2: 'Use o <b>mesmo e-mail da compra</b>: o código de confirmação e a licença chegam nele.',
    regra3: 'Reinstalou no mesmo aparelho? Peça de novo: a mesma licença volta <b>sem gastar vaga</b>.',
    regra4: 'Vale para Windows, Linux e Android.',
    onde_h: 'Onde está o código', onde_1: 'Opções', onde_2: 'Ativar versão Founder', onde_3: 'Copiar código',
    vagas_h: 'Dispositivos desta compra', vagas_de: '{u} de 3 em uso',
    tag_compra: 'compra', tag_novo: 'novo',
    erro_rede: 'Não foi possível falar com o servidor. Confira sua internet e tente de novo.',
    erro_muitas: 'Muitas tentativas. Aguarde alguns minutos e tente de novo.',
    erro_dados: 'Confira o e-mail e o código e tente de novo.',
    otp_curto: 'Digite os 6 números do código que chegou no e-mail.',
    otp_expirado: 'Este código expirou ou já foi usado. Clique em <b>Reenviar código</b> para receber outro.',
    erro_email: 'Não conseguimos enviar o e-mail agora. Tente de novo em alguns minutos: se a licença já tiver sido criada, ela é reenviada sem gastar vaga.',
    reenviado_msg: 'Enviamos um código novo. Use só o mais recente.'
  },
  en: {
    eyebrow: '☥ Founder Version',
    titulo: 'Activate another device',
    sub: 'Play the same purchase on PC and phone. Each Founder purchase covers up to 3 devices, at no cost.<br><b>Easier:</b> inside the game, go to <b>Options → Activate Founder</b>, type your purchase email and the code sent to it. No file needed.',
    passo1: 'Your details', passo2: 'Confirmation', passo3: 'License',
    h_form: 'New device',
    lbl_email: 'Email used for the purchase', ph_email: 'you@email.com',
    lbl_idioma: 'Email language',
    lbl_codigo: 'Player Code of the new device', ph_codigo: 'FL-PLAYERPC-XXXX-XXXX-XXXX',
    dica_codigo: 'Open the game <b>on the new device</b> and copy the code from the activation screen.',
    dica_idioma: 'The confirmation code and the license arrive in this language.',
    erro_email: 'Enter a valid email.',
    erro_codigo: 'That does not look like a Player Code. It starts with FL-PLAYER.',
    btn_enviar: 'Send confirmation code', enviando: 'Sending…',
    h_otp: 'Confirm this email is yours',
    otp_texto: 'If there is a Founder purchase under <b>{email}</b>, we sent a 6-digit code. It is valid for 10 minutes. Check your spam folder too.',
    lbl_otp: 'Confirmation code', btn_confirmar: 'Confirm and activate',
    otp_errado: 'Wrong code. {n} attempts left.',
    reenviar: 'Resend code', reenviar_em: 'Resend in {s}s', voltar: 'Fix email or code',
    h_ok: 'License sent',
    ok_texto: 'The license file was sent to <b>{email}</b>.',
    ok_p1: 'Open that email on the new device and download the <b>.json</b> file.',
    ok_p2: 'In the game, go to <b>Options → Activate Founder Version → Import license file</b>.',
    ok_p3: 'Pick the downloaded file. Founder is active right away.',
    ok_nota: 'Nothing after 5 minutes? Check spam before asking again.',
    h_reenviado: 'This device was already activated',
    reenviado_texto: 'We sent the same license again to <b>{email}</b>. No slot was used.',
    h_limite: 'This purchase already uses all 3 devices',
    limite_texto: 'To swap an old device for this one, contact support on Discord with your purchase email.',
    h_bloqueado: 'This code cannot be activated here',
    bloqueado_texto: 'For security, some codes can only be released by support. Reach us on Discord with your purchase email.',
    btn_discord: 'Contact support on Discord', btn_outro: 'Activate one more device',
    lado_h: 'How it works',
    regra1: 'Up to <b>3 devices</b> per Founder purchase, including the one you bought on.',
    regra2: 'Use the <b>same email as the purchase</b>: the confirmation code and the license go there.',
    regra3: 'Reinstalled on the same device? Ask again: the same license comes back <b>without using a slot</b>.',
    regra4: 'Works on Windows, Linux and Android.',
    onde_h: 'Where to find the code', onde_1: 'Options', onde_2: 'Activate Founder Version', onde_3: 'Copy code',
    vagas_h: 'Devices on this purchase', vagas_de: '{u} of 3 in use',
    tag_compra: 'purchase', tag_novo: 'new',
    erro_rede: 'Could not reach the server. Check your connection and try again.',
    erro_muitas: 'Too many attempts. Wait a few minutes and try again.',
    erro_dados: 'Check the email and the code and try again.',
    otp_curto: 'Enter the 6 digits of the code sent to your email.',
    otp_expirado: 'This code expired or was already used. Click <b>Resend code</b> to get a new one.',
    erro_email: 'We could not send the email right now. Try again in a few minutes: if the license was already created, it is sent again without using a slot.',
    reenviado_msg: 'We sent a new code. Use only the latest one.'
  },
  es: {
    eyebrow: '☥ Versión Founder',
    titulo: 'Activar otro dispositivo',
    sub: 'Juega con la misma compra en PC y en el celular. Cada compra Founder cubre hasta 3 dispositivos, sin costo.<br><b>Más fácil:</b> en el propio juego, en <b>Opciones → Activar Founder</b>, escribe el correo de la compra y el código que llega a él. Sin archivo.',
    passo1: 'Tus datos', passo2: 'Confirmación', passo3: 'Licencia',
    h_form: 'Nuevo dispositivo',
    lbl_email: 'Correo usado en la compra', ph_email: 'tu@correo.com',
    lbl_idioma: 'Idioma del correo',
    lbl_codigo: 'Código de Jugador del nuevo dispositivo', ph_codigo: 'FL-PLAYERPC-XXXX-XXXX-XXXX',
    dica_codigo: 'Abre el juego <b>en el dispositivo nuevo</b> y copia el código en la pantalla de activación.',
    dica_idioma: 'El código de confirmación y la licencia llegan en este idioma.',
    erro_email: 'Escribe un correo válido.',
    erro_codigo: 'Eso no parece un Código de Jugador. Empieza con FL-PLAYER.',
    btn_enviar: 'Enviar código de confirmación', enviando: 'Enviando…',
    h_otp: 'Confirma que el correo es tuyo',
    otp_texto: 'Si hay una compra Founder en <b>{email}</b>, enviamos un código de 6 dígitos. Vale por 10 minutos. Revisa también el spam.',
    lbl_otp: 'Código de confirmación', btn_confirmar: 'Confirmar y activar',
    otp_errado: 'Código incorrecto. Quedan {n} intentos.',
    reenviar: 'Reenviar código', reenviar_em: 'Reenviar en {s}s', voltar: 'Corregir correo o código',
    h_ok: 'Licencia enviada',
    ok_texto: 'El archivo de la licencia fue enviado a <b>{email}</b>.',
    ok_p1: 'Abre ese correo en el dispositivo nuevo y descarga el archivo <b>.json</b>.',
    ok_p2: 'En el juego, ve a <b>Opciones → Activar versión Founder → Importar archivo de licencia</b>.',
    ok_p3: 'Elige el archivo descargado. Founder queda activo al instante.',
    ok_nota: '¿No llegó en 5 minutos? Revisa el spam antes de pedirlo de nuevo.',
    h_reenviado: 'Este dispositivo ya estaba activado',
    reenviado_texto: 'Enviamos otra vez la misma licencia a <b>{email}</b>. No se usó ningún cupo.',
    h_limite: 'Esta compra ya usa los 3 dispositivos',
    limite_texto: 'Para cambiar un dispositivo antiguo por este, habla con soporte en Discord e indica el correo de la compra.',
    h_bloqueado: 'Este código no se puede activar aquí',
    bloqueado_texto: 'Por seguridad, algunos códigos solo los libera el soporte. Escríbenos en Discord con el correo de la compra.',
    btn_discord: 'Hablar con soporte en Discord', btn_outro: 'Activar un dispositivo más',
    lado_h: 'Cómo funciona',
    regra1: 'Hasta <b>3 dispositivos</b> por compra Founder, contando el de la compra.',
    regra2: 'Usa el <b>mismo correo de la compra</b>: ahí llegan el código de confirmación y la licencia.',
    regra3: '¿Reinstalaste en el mismo aparato? Pídelo de nuevo: la misma licencia vuelve <b>sin gastar cupo</b>.',
    regra4: 'Vale para Windows, Linux y Android.',
    onde_h: 'Dónde está el código', onde_1: 'Opciones', onde_2: 'Activar versión Founder', onde_3: 'Copiar código',
    vagas_h: 'Dispositivos de esta compra', vagas_de: '{u} de 3 en uso',
    tag_compra: 'compra', tag_novo: 'nuevo',
    erro_rede: 'No se pudo conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.',
    erro_muitas: 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.',
    erro_dados: 'Revisa el correo y el código e inténtalo de nuevo.',
    otp_curto: 'Escribe los 6 números del código que llegó a tu correo.',
    otp_expirado: 'Este código venció o ya fue usado. Haz clic en <b>Reenviar código</b> para recibir otro.',
    erro_email: 'No pudimos enviar el correo ahora. Inténtalo en unos minutos: si la licencia ya se creó, se reenvía sin gastar cupo.',
    reenviado_msg: 'Enviamos un código nuevo. Usa solo el más reciente.'
  },
  vi: {
    eyebrow: '☥ Phiên bản Founder',
    titulo: 'Kích hoạt thiết bị khác',
    sub: 'Chơi cùng một lần mua trên PC và điện thoại. Mỗi lần mua Founder dùng được tối đa 3 thiết bị, miễn phí.<br><b>Dễ hơn:</b> ngay trong game, vào <b>Tùy Chọn → Kích hoạt Founder</b>, nhập email mua hàng và mã được gửi tới đó. Không cần tệp.',
    passo1: 'Thông tin', passo2: 'Xác nhận', passo3: 'Giấy phép',
    h_form: 'Thiết bị mới',
    lbl_email: 'Email đã dùng khi mua', ph_email: 'ban@email.com',
    lbl_idioma: 'Ngôn ngữ email',
    lbl_codigo: 'Mã Người Chơi của thiết bị mới', ph_codigo: 'FL-PLAYERPC-XXXX-XXXX-XXXX',
    dica_codigo: 'Mở game <b>trên thiết bị mới</b> và sao chép mã ở màn hình kích hoạt.',
    dica_idioma: 'Mã xác nhận và giấy phép sẽ được gửi bằng ngôn ngữ này.',
    erro_email: 'Nhập email hợp lệ.',
    erro_codigo: 'Đây không giống Mã Người Chơi. Mã bắt đầu bằng FL-PLAYER.',
    btn_enviar: 'Gửi mã xác nhận', enviando: 'Đang gửi…',
    h_otp: 'Xác nhận email là của bạn',
    otp_texto: 'Nếu <b>{email}</b> có lần mua Founder, chúng tôi đã gửi mã 6 chữ số. Mã có hiệu lực 10 phút. Hãy kiểm tra cả thư rác.',
    lbl_otp: 'Mã xác nhận', btn_confirmar: 'Xác nhận và kích hoạt',
    otp_errado: 'Sai mã. Còn {n} lần thử.',
    reenviar: 'Gửi lại mã', reenviar_em: 'Gửi lại sau {s}s', voltar: 'Sửa email hoặc mã',
    h_ok: 'Đã gửi giấy phép',
    ok_texto: 'Tệp giấy phép đã được gửi tới <b>{email}</b>.',
    ok_p1: 'Mở email đó trên thiết bị mới và tải tệp <b>.json</b>.',
    ok_p2: 'Trong game, vào <b>Tùy chọn → Kích hoạt phiên bản Founder → Nhập tệp giấy phép</b>.',
    ok_p3: 'Chọn tệp vừa tải. Founder được kích hoạt ngay.',
    ok_nota: 'Sau 5 phút chưa nhận được? Kiểm tra thư rác trước khi yêu cầu lại.',
    h_reenviado: 'Thiết bị này đã được kích hoạt',
    reenviado_texto: 'Chúng tôi đã gửi lại cùng giấy phép tới <b>{email}</b>. Không dùng thêm suất nào.',
    h_limite: 'Lần mua này đã dùng đủ 3 thiết bị',
    limite_texto: 'Để thay thiết bị cũ bằng thiết bị này, hãy liên hệ hỗ trợ trên Discord kèm email mua hàng.',
    h_bloqueado: 'Không thể kích hoạt mã này tại đây',
    bloqueado_texto: 'Vì lý do bảo mật, một số mã chỉ bộ phận hỗ trợ mới mở được. Liên hệ chúng tôi trên Discord kèm email mua hàng.',
    btn_discord: 'Liên hệ hỗ trợ trên Discord', btn_outro: 'Kích hoạt thêm thiết bị',
    lado_h: 'Cách hoạt động',
    regra1: 'Tối đa <b>3 thiết bị</b> cho mỗi lần mua Founder, tính cả thiết bị đã mua.',
    regra2: 'Dùng <b>đúng email đã mua</b>: mã xác nhận và giấy phép sẽ gửi tới email đó.',
    regra3: 'Cài lại trên cùng thiết bị? Yêu cầu lại: cùng giấy phép được gửi <b>mà không tốn suất</b>.',
    regra4: 'Áp dụng cho Windows, Linux và Android.',
    onde_h: 'Mã nằm ở đâu', onde_1: 'Tùy chọn', onde_2: 'Kích hoạt phiên bản Founder', onde_3: 'Sao chép mã',
    vagas_h: 'Thiết bị của lần mua này', vagas_de: 'Đang dùng {u}/3',
    tag_compra: 'đã mua', tag_novo: 'mới',
    erro_rede: 'Không thể kết nối máy chủ. Kiểm tra kết nối mạng và thử lại.',
    erro_muitas: 'Thử quá nhiều lần. Hãy đợi vài phút rồi thử lại.',
    erro_dados: 'Kiểm tra lại email và mã rồi thử lại.',
    otp_curto: 'Nhập đủ 6 chữ số của mã đã gửi tới email.',
    otp_expirado: 'Mã này đã hết hạn hoặc đã được dùng. Bấm <b>Gửi lại mã</b> để nhận mã mới.',
    erro_email: 'Hiện chưa gửi được email. Hãy thử lại sau vài phút: nếu giấy phép đã được tạo, nó sẽ được gửi lại mà không tốn suất.',
    reenviado_msg: 'Đã gửi mã mới. Chỉ dùng mã mới nhất.'
  }
};

/* 2026-12-24: textos novos, iguais aos nomes que o jogo mostra hoje. */
var AD_NOVO = {
  "pt": {
    "sub": "Cada compra Founder vale em até 3 aparelhos, no PC e no celular, sem custo.",
    "dica_codigo": "No aparelho novo, abra o jogo, vá em <b>Opções › Dados</b> e toque em <b>COPIAR</b>.",
    "limite_texto": "Libere uma vaga no jogo: <b>Opções › Dados › Meus dispositivos</b> e toque em <b>REMOVER</b> no aparelho que não usa mais. Dá para remover 2 aparelhos a cada 30 dias. Se não conseguir, fale com o suporte.",
    "bloqueado_texto": "Por segurança, alguns códigos só podem ser liberados pelo suporte. Escreva para a gente e informe o e-mail da compra.",
    "btn_discord": "Falar com o suporte",
    "onde_2": "Dados",
    "onde_3": "Copiar",
    "ok_p2": "No jogo, vá em <b>Opções › Dados</b>, toque em <b>ATIVAR</b> e escolha importar o arquivo de licença.",
    "facil_h": "O jeito mais fácil é pelo jogo",
    "facil_t": "No aparelho novo, abra <b>Opções › Dados</b>, toque em <b>ATIVAR</b> e digite o e-mail da compra. Chega um código de 6 números, e pronto: sem arquivo.",
    "facil_b": "Ver o passo a passo",
    "form_h": "Prefere receber o arquivo da licença?",
    "form_t": "Preencha abaixo e a licença chega no e-mail da compra."
  },
  "en": {
    "sub": "Each Founder purchase works on up to 3 devices, PC and phone, at no cost.",
    "dica_codigo": "On the new device, open the game, go to <b>Options › Data</b> and tap <b>COPY</b>.",
    "limite_texto": "Free a slot in the game: <b>Options › Data › My devices</b>, then tap <b>REMOVE</b> on the device you no longer use. You can remove 2 devices every 30 days. If you cannot, contact support.",
    "bloqueado_texto": "For security, some codes can only be released by support. Write to us with your purchase email.",
    "btn_discord": "Contact support",
    "onde_2": "Data",
    "onde_3": "Copy",
    "ok_p2": "In the game, go to <b>Options › Data</b>, tap <b>ACTIVATE</b> and choose to import the license file.",
    "facil_h": "The easiest way is in the game",
    "facil_t": "On the new device, open <b>Options › Data</b>, tap <b>ACTIVATE</b> and type your purchase email. You get a 6-digit code and that is it: no file.",
    "facil_b": "See the steps",
    "form_h": "Prefer to get the license file?",
    "form_t": "Fill in the form and the license arrives at the purchase email."
  },
  "es": {
    "sub": "Cada compra Founder vale en hasta 3 dispositivos, PC y celular, sin costo.",
    "dica_codigo": "En el dispositivo nuevo, abre el juego, ve a <b>Opciones › Datos</b> y toca <b>COPIAR</b>.",
    "limite_texto": "Libera un cupo en el juego: <b>Opciones › Datos › Mis dispositivos</b> y toca <b>QUITAR</b> en el dispositivo que ya no usas. Puedes quitar 2 dispositivos cada 30 días. Si no puedes, habla con soporte.",
    "bloqueado_texto": "Por seguridad, algunos códigos solo los libera el soporte. Escríbenos con el correo de la compra.",
    "btn_discord": "Hablar con soporte",
    "onde_2": "Datos",
    "onde_3": "Copiar",
    "ok_p2": "En el juego, ve a <b>Opciones › Datos</b>, toca <b>ACTIVAR</b> y elige importar el archivo de licencia.",
    "facil_h": "Lo más fácil es desde el juego",
    "facil_t": "En el dispositivo nuevo, abre <b>Opciones › Datos</b>, toca <b>ACTIVAR</b> y escribe el correo de la compra. Llega un código de 6 números y listo: sin archivo.",
    "facil_b": "Ver el paso a paso",
    "form_h": "¿Prefieres recibir el archivo de licencia?",
    "form_t": "Completa el formulario y la licencia llega al correo de la compra."
  },
  "vi": {
    "sub": "Mỗi lần mua Founder dùng được trên tối đa 3 thiết bị, PC và điện thoại, miễn phí.",
    "dica_codigo": "Trên thiết bị mới, mở trò chơi, vào <b>Tùy chọn › Dữ liệu</b> và chạm <b>SAO CHÉP</b>.",
    "limite_texto": "Giải phóng một suất trong trò chơi: <b>Tùy chọn › Dữ liệu › Thiết bị của tôi</b>, rồi chạm <b>GỠ</b> ở thiết bị không dùng nữa. Có thể gỡ 2 thiết bị mỗi 30 ngày. Nếu không được, hãy liên hệ hỗ trợ.",
    "bloqueado_texto": "Vì lý do bảo mật, một số mã chỉ bộ phận hỗ trợ mới mở được. Hãy viết cho chúng tôi kèm email mua hàng.",
    "btn_discord": "Liên hệ hỗ trợ",
    "onde_2": "Dữ liệu",
    "onde_3": "Sao chép",
    "ok_p2": "Trong trò chơi, vào <b>Tùy chọn › Dữ liệu</b>, chạm <b>KÍCH HOẠT</b> và chọn nhập tệp giấy phép.",
    "facil_h": "Cách dễ nhất là ngay trong trò chơi",
    "facil_t": "Trên thiết bị mới, mở <b>Tùy chọn › Dữ liệu</b>, chạm <b>KÍCH HOẠT</b> và nhập email mua hàng. Bạn nhận mã 6 chữ số là xong: không cần tệp.",
    "facil_b": "Xem từng bước",
    "form_h": "Muốn nhận tệp giấy phép?",
    "form_t": "Điền biểu mẫu và giấy phép sẽ đến email mua hàng."
  }
};
Object.keys(AD_NOVO).forEach(function (l) { Object.keys(AD_NOVO[l]).forEach(function (k) { AD_TXT[l][k] = AD_NOVO[l][k]; }); });

var AD = { etapa: 'form', email: '', codigo: '', idioma: '', tentativas: 5, erroOtp: false, erroEmail: false, erroCodigo: false,
           resultado: null, dispositivos: [], enviando: false, reenvioAte: 0, relogio: null, avisoChave: '', avisoOk: false };

var AD_IDIOMAS = [['pt', 'Português'], ['en', 'English'], ['es', 'Español'], ['vi', 'Tiếng Việt']];
/* O e-mail sai no idioma escolhido aqui; o padrao e o idioma em que a pessoa
   esta lendo a pagina. Mesmo campo que a loja ja tem no checkout. */
function adIdiomaEscolhido() {
  if (AD.idioma) return AD.idioma;
  var l = (typeof langAtual === 'function') ? langAtual() : 'pt';
  return AD_IDIOMAS.some(function (i) { return i[0] === l; }) ? l : 'pt';
}

var AD_RE_CODIGO = /^FL-PLAYER(?:(?:PC|AND|MAC|LNX|IOS)(?:-[0-9A-F]{4}){3}|(?:-[0-9A-F]{4}){4})$/;
var AD_RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function adTx(k, vars) {
  var l = (typeof langAtual === 'function') ? langAtual() : 'pt';
  var s = (AD_TXT[l] && AD_TXT[l][k]) || AD_TXT.en[k] || AD_TXT.pt[k] || k;
  if (vars) Object.keys(vars).forEach(function (a) { s = s.split('{' + a + '}').join(vars[a]); });
  return s;
}
function adEsc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function adMascararEmail(e) {
  var p = String(e).split('@');
  return adEsc((p[0] ? p[0].charAt(0) : '') + '•••' + (p[1] ? '@' + p[1] : ''));
}
function adNormalizarCodigo(v) { return String(v || '').toUpperCase().replace(/\s+/g, ''); }

/* ── servidor: pagar/dispositivo_iniciar.php e dispositivo_confirmar.php ── */
function adPost(url, corpo) {
  return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo), cache: 'no-store' })
    .then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        d = (d && typeof d === 'object') ? d : {};
        if (!r.ok && !d.erro) d.erro = 'erro_servidor';
        return d;
      });
    })
    .catch(function () { return { ok: false, erro: 'rede' }; });
}
var AD_API = {
  iniciar: function (email, codigo, idioma) { return adPost('/pagar/dispositivo_iniciar.php', { email: email, codigo: codigo, idioma: idioma }); },
  confirmar: function (email, codigo, otp) { return adPost('/pagar/dispositivo_confirmar.php', { email: email, codigo: codigo, otp: otp }); }
};
function adChaveErro(erro) {
  return { muitas_tentativas: 'erro_muitas', dados_invalidos: 'erro_dados', otp_expirado: 'otp_expirado', email_falhou: 'erro_email' }[erro] || 'erro_rede';
}
function adAviso() {
  if (!AD.avisoChave) return '';
  return '<div class="flp-aviso' + (AD.avisoOk ? ' ok' : '') + '" role="status">' + adTx(AD.avisoChave) + '</div>';
}

/* ── desenho ──────────────────────────────────────────────────────────── */
function adPassos() {
  var atual = AD.etapa === 'form' ? 1 : AD.etapa === 'otp' ? 2 : 3;
  var alerta = AD.etapa === 'resultado' && (AD.resultado === 'limite' || AD.resultado === 'bloqueado');
  document.querySelectorAll('#flp-passos .flp-passo').forEach(function (li) {
    var n = +li.dataset.passo;
    li.classList.toggle('feito', n < atual);
    li.classList.toggle('atual', n === atual && !alerta);
    li.classList.toggle('alerta', n === atual && alerta);
    if (n === atual) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
  });
}

function adTelaForm() {
  return '<h2 class="flp-h">' + adTx('h_form') + '</h2>' + adAviso() +
    '<form id="flp-form" novalidate>' +
      '<div class="field"><label for="flp-email">' + adTx('lbl_email') + '</label>' +
        '<input id="flp-email" type="email" autocomplete="email" inputmode="email" placeholder="' + adTx('ph_email') + '" value="' + adEsc(AD.email) + '"' + (AD.erroEmail ? ' class="invalido" aria-invalid="true"' : '') + '>' +
        (AD.erroEmail ? '<div class="flp-erro-campo">' + adTx('erro_email') + '</div>' : '') + '</div>' +
      '<div class="field"><label for="flp-idioma">' + adTx('lbl_idioma') + '</label>' +
        '<select id="flp-idioma" autocomplete="off">' + AD_IDIOMAS.map(function (i) {
          return '<option value="' + i[0] + '"' + (i[0] === adIdiomaEscolhido() ? ' selected' : '') + '>' + i[1] + '</option>';
        }).join('') + '</select>' +
        '<div class="flp-dica">' + adTx('dica_idioma') + '</div></div>' +
      '<div class="field flp-codigo"><label for="flp-codigo">' + adTx('lbl_codigo') + '</label>' +
        '<input id="flp-codigo" type="text" autocomplete="off" spellcheck="false" placeholder="' + adTx('ph_codigo') + '" value="' + adEsc(AD.codigo) + '"' + (AD.erroCodigo ? ' class="invalido" aria-invalid="true"' : '') + '>' +
        (AD.erroCodigo ? '<div class="flp-erro-campo">' + adTx('erro_codigo') + '</div>' : '<div class="flp-dica">' + adTx('dica_codigo') + '</div>') + '</div>' +
      '<button class="flp-btn bt bt-o" type="submit"' + (AD.enviando ? ' disabled' : '') + '>' + adTx(AD.enviando ? 'enviando' : 'btn_enviar') + '</button>' +
    '</form>';
}

function adTelaOtp() {
  var falta = Math.max(0, Math.ceil((AD.reenvioAte - Date.now()) / 1000));
  return '<h2 class="flp-h">' + adTx('h_otp') + '</h2>' + adAviso() +
    '<p class="flp-texto">' + adTx('otp_texto', { email: adMascararEmail(AD.email) }) + '</p>' +
    '<form id="flp-form-otp" novalidate>' +
      '<div class="field flp-otp"><label for="flp-otp">' + adTx('lbl_otp') + '</label>' +
        '<input id="flp-otp" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••"' + (AD.erroOtp ? ' class="invalido" aria-invalid="true"' : '') + '>' +
        (AD.erroOtp ? '<div class="flp-erro-campo">' + adTx('otp_errado', { n: AD.tentativas }) + '</div>' : '') + '</div>' +
      '<button class="flp-btn bt bt-o" type="submit"' + (AD.enviando ? ' disabled' : '') + '>' + adTx(AD.enviando ? 'enviando' : 'btn_confirmar') + '</button>' +
    '</form>' +
    '<div class="flp-acoes-sec">' +
      '<button class="flp-link" type="button" id="flp-voltar">' + adTx('voltar') + '</button>' +
      '<button class="flp-link" type="button" id="flp-reenviar"' + (falta > 0 ? ' disabled' : '') + '>' + (falta > 0 ? adTx('reenviar_em', { s: falta }) : adTx('reenviar')) + '</button>' +
    '</div>';
}

function adBotaoDiscord() {
  return '<a class="flp-btn-sec bt bt-o" href="suporte.html?assunto=dispositivos">' + ajI('mail') + adTx('btn_discord') + '</a>';
}

function adTelaResultado() {
  var email = adMascararEmail(AD.email);
  if (AD.resultado === 'enviada' || AD.resultado === 'reenviada') {
    var reenv = AD.resultado === 'reenviada';
    return '<div class="flp-selo">' + ajI('checkmark') + '</div>' +
      '<h2 class="flp-resultado-h">' + adTx(reenv ? 'h_reenviado' : 'h_ok') + '</h2>' +
      '<p class="flp-texto">' + adTx(reenv ? 'reenviado_texto' : 'ok_texto', { email: email }) + '</p>' +
      '<ol class="flp-ok-passos"><li>' + adTx('ok_p1') + '</li><li>' + adTx('ok_p2') + '</li><li>' + adTx('ok_p3') + '</li></ol>' +
      '<p class="flp-nota">' + adTx('ok_nota') + '</p>' +
      (AD.dispositivos.length < AD_LIMITE ? '<button class="flp-btn-sec bt bt-n" type="button" id="flp-outro">' + adTx('btn_outro') + '</button>' : '');
  }
  var limite = AD.resultado === 'limite';
  return '<div class="flp-selo alerta">' + ajI('warning') + '</div>' +
    '<h2 class="flp-resultado-h alerta">' + adTx(limite ? 'h_limite' : 'h_bloqueado') + '</h2>' +
    '<p class="flp-texto">' + adTx(limite ? 'limite_texto' : 'bloqueado_texto') + '</p>' +
    adBotaoDiscord() +
    '<div class="flp-acoes-sec"><button class="flp-link" type="button" id="flp-voltar">' + adTx('voltar') + '</button></div>';
}

function adLado() {
  if (AD.etapa === 'resultado' && AD.dispositivos.length) {
    var usados = AD.dispositivos.length;
    var barras = '';
    for (var i = 0; i < AD_LIMITE; i++) {
      var d = AD.dispositivos[i];
      barras += '<span class="flp-vaga' + (d ? (d.novo ? ' nova' : ' usada') : '') + '"></span>';
    }
    var lista = AD.dispositivos.map(function (d) {
      var tag = d.novo ? '<small class="novo">' + adTx('tag_novo') + '</small>' : d.compra ? '<small>' + adTx('tag_compra') + '</small>' : '';
      return '<div class="flp-disp"><span>' + adEsc(d.plataforma) + ' ···' + adEsc(d.final) + '</span>' + tag + '</div>';
    }).join('');
    return '<div class="flp-lado-h">' + adTx('vagas_h') + '</div>' +
      '<div class="flp-vagas" aria-hidden="true">' + barras + '</div>' +
      '<div class="flp-vagas-legenda">' + adTx('vagas_de', { u: usados }) + '</div>' + lista;
  }
  return '<div class="flp-lado-h">' + adTx('lado_h') + '</div>' +
    '<ul class="flp-regras"><li>' + adTx('regra1') + '</li><li>' + adTx('regra2') + '</li><li>' + adTx('regra3') + '</li><li>' + adTx('regra4') + '</li></ul>' +
    '<div class="flp-onde"><div class="flp-lado-h">' + adTx('onde_h') + '</div>' +
      '<div class="flp-caminho"><span>' + adTx('onde_1') + '</span><i>›</i><span>' + adTx('onde_2') + '</span><i>›</i><span>' + adTx('onde_3') + '</span></div></div>';
}

function adRender() {
  var principal = document.getElementById('flp-principal');
  var lado = document.getElementById('flp-lado');
  if (!principal || !lado) return;
  adPassos();
  principal.innerHTML = AD.etapa === 'form' ? adTelaForm() : AD.etapa === 'otp' ? adTelaOtp() : adTelaResultado();
  lado.innerHTML = adLado();
  adLigar();
}

/* Chamado pelo setLang do site: troca de idioma redesenha tudo. */
function flRedesenhar() {
  document.querySelectorAll('[data-t]').forEach(function (el) { el.innerHTML = adTx(el.dataset.t); });
  adRender();
}

function adLigar() {
  var f = document.getElementById('flp-form');
  if (f) f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    AD.email = document.getElementById('flp-email').value.trim();
    AD.codigo = adNormalizarCodigo(document.getElementById('flp-codigo').value);
    AD.idioma = document.getElementById('flp-idioma').value;
    AD.erroEmail = !AD_RE_EMAIL.test(AD.email);
    AD.erroCodigo = !AD_RE_CODIGO.test(AD.codigo);
    if (AD.erroEmail || AD.erroCodigo) { adRender(); return; }
    AD.enviando = true; AD.avisoChave = ''; adRender();
    AD_API.iniciar(AD.email, AD.codigo, AD.idioma).then(function (d) {
      AD.enviando = false;
      if (!d.ok) { AD.avisoChave = adChaveErro(d.erro); AD.avisoOk = false; adRender(); return; }
      AD.etapa = 'otp'; AD.erroOtp = false; AD.avisoChave = '';
      AD.reenvioAte = Date.now() + (d.reenvio_em || 60) * 1000;
      adRender(); adRelogio();
      var o = document.getElementById('flp-otp'); if (o) o.focus();
    });
  });
  var cod = document.getElementById('flp-codigo');
  if (cod) cod.addEventListener('input', function () { var p = cod.selectionStart; cod.value = cod.value.toUpperCase(); cod.setSelectionRange(p, p); AD.codigo = adNormalizarCodigo(cod.value); });
  /* Guarda o que foi digitado a cada tecla: trocar o idioma da pagina redesenha
     o formulario, e sem isto o e-mail, o codigo e o idioma escolhido sumiam. */
  var em = document.getElementById('flp-email');
  if (em) em.addEventListener('input', function () { AD.email = em.value.trim(); });
  var idi = document.getElementById('flp-idioma');
  if (idi) idi.addEventListener('change', function () { AD.idioma = idi.value; });

  var fo = document.getElementById('flp-form-otp');
  if (fo) fo.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var otp = document.getElementById('flp-otp').value.replace(/\D/g, '');
    if (otp.length !== 6) { AD.erroOtp = false; AD.avisoChave = 'otp_curto'; AD.avisoOk = false; adRender(); return; }
    AD.enviando = true; AD.avisoChave = ''; adRender();
    AD_API.confirmar(AD.email, AD.codigo, otp).then(function (r) {
      AD.enviando = false; AD.erroOtp = false;
      if (!r.ok) {
        if (r.erro === 'otp_invalido') { AD.erroOtp = true; AD.tentativas = r.tentativas_restantes; }
        else if (r.erro === 'otp_expirado') { AD.avisoChave = 'otp_expirado'; AD.reenvioAte = 0; }
        else if (r.erro === 'email_falhou') { AD.etapa = 'form'; AD.avisoChave = 'erro_email'; }
        else { AD.avisoChave = adChaveErro(r.erro); }
        AD.avisoOk = false; adRender(); adRelogio(); return;
      }
      AD.etapa = 'resultado'; AD.resultado = r.resultado; AD.dispositivos = r.dispositivos || []; AD.avisoChave = ''; adRender();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
  var otpIn = document.getElementById('flp-otp');
  if (otpIn) otpIn.addEventListener('input', function () { otpIn.value = otpIn.value.replace(/\D/g, '').slice(0, 6); });

  var v = document.getElementById('flp-voltar');
  if (v) v.addEventListener('click', function () { AD.etapa = 'form'; AD.resultado = null; AD.dispositivos = []; AD.avisoChave = ''; adRender(); });
  var r = document.getElementById('flp-reenviar');
  if (r) r.addEventListener('click', function () {
    AD.reenvioAte = Date.now() + 60000; AD.avisoChave = ''; adRender(); adRelogio();
    AD_API.iniciar(AD.email, AD.codigo, adIdiomaEscolhido()).then(function (d) {
      if (d.ok) { AD.avisoChave = 'reenviado_msg'; AD.avisoOk = true; AD.reenvioAte = Date.now() + (d.reenvio_em || 60) * 1000; }
      else { AD.avisoChave = adChaveErro(d.erro); AD.avisoOk = false; }
      if (AD.etapa === 'otp') { adRender(); adRelogio(); }
    });
  });
  var o = document.getElementById('flp-outro');
  if (o) o.addEventListener('click', function () { AD.etapa = 'form'; AD.codigo = ''; AD.resultado = null; AD.dispositivos = []; AD.avisoChave = ''; adRender(); });
}

function adRelogio() {
  clearInterval(AD.relogio);
  AD.relogio = setInterval(function () {
    var r = document.getElementById('flp-reenviar');
    if (AD.etapa !== 'otp' || !r) { clearInterval(AD.relogio); return; }
    var falta = Math.max(0, Math.ceil((AD.reenvioAte - Date.now()) / 1000));
    r.disabled = falta > 0;
    r.textContent = falta > 0 ? adTx('reenviar_em', { s: falta }) : adTx('reenviar');
    if (falta <= 0) clearInterval(AD.relogio);
  }, 1000);
}
flRedesenhar();
