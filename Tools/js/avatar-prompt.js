/* Avatar personalizado (loja.html): aviso do padrao visual e prompt editavel para
   a pessoa transformar a propria foto em desenho numa IA de imagens (Trager, 2026-12-24).
   Nada e' enviado daqui: so' monta o texto, copia e abre o site da IA escolhida.
   Textos sempre na ordem [pt, en, es, vi]. */
(function(){
  'use strict';
  var IC={
    brush:'<path fill="currentColor" d="M233.15 360.11a15.7 15.7 0 01-4.92-.77 16 16 0 01-10.92-13c-2.15-15-19.95-32.46-36.62-35.85a16 16 0 01-8.69-26.33l211.09-235.1c.19-.22.39-.43.59-.63a56.57 56.57 0 0179.89 0 56.51 56.51 0 01.11 79.78l-219 227a16 16 0 01-11.53 4.9zM119.89 480.11c-32.14 0-65.45-16.89-84.85-43a16 16 0 0112.85-25.54c5.34 0 20-4.87 20-20.57 0-39.07 31.4-70.86 70-70.86s70 31.79 70 70.86c0 49.12-39.48 89.11-88 89.11z"/>',
    shuffle:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M400 304l48 48-48 48M400 112l48 48-48 48M64 352h85.19a80 80 0 0066.56-35.62L256 256M64 160h85.19a80 80 0 0166.56 35.62l80.5 120.76A80 80 0 00362.81 352H416M416 160h-53.19a80 80 0 00-66.56 35.62L288 208"/>',
    copy:'<path fill="currentColor" d="M408 480H184a72 72 0 01-72-72V184a72 72 0 0172-72h224a72 72 0 0172 72v224a72 72 0 01-72 72z"/><path fill="currentColor" d="M160 80h235.88A72.12 72.12 0 00328 32H104a72 72 0 00-72 72v224a72.12 72.12 0 0048 67.88V160a80 80 0 0180-80z"/>',
    seta:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="48" d="M112 184l144 144 144-144"/>'
  };
  function I(n){ return '<svg class="i" viewBox="0 0 512 512" aria-hidden="true">'+IC[n]+'</svg>'; }

  var T={
    tit:['Vai usar uma foto sua?','Using a photo of yourself?','¿Vas a usar una foto tuya?','Bạn dùng ảnh của mình?'],
    aviso:['Para manter o padrão visual do jogo, foto de pessoa real precisa virar desenho, com traços de anime, antes do envio.','To match the look of the game, a photo of a real person must be turned into an anime-style drawing before you send it.','Para mantener el estilo visual del juego, la foto de una persona real debe convertirse en dibujo, con trazos de anime, antes de enviarla.','Để giữ phong cách của game, ảnh người thật cần được chuyển thành tranh vẽ nét anime trước khi gửi.'],
    abrir:['Transformar minha foto com IA','Turn my photo into art with AI','Transformar mi foto con IA','Chuyển ảnh của tôi bằng AI'],
    fechar:['Fechar o prompt','Close the prompt','Cerrar el prompt','Đóng prompt'],
    passo1:['1. Monte o seu avatar','1. Build your avatar','1. Arma tu avatar','1. Tạo avatar của bạn'],
    passo2:['2. Confira e copie o prompt','2. Check and copy the prompt','2. Revisa y copia el prompt','2. Kiểm tra và sao chép prompt'],
    passo3:['3. Gere a imagem e volte aqui','3. Create the image and come back','3. Genera la imagen y vuelve aquí','3. Tạo ảnh rồi quay lại đây'],
    peca:['Roupa','Outfit','Ropa','Trang phục'], cor:['Cores','Colors','Colores','Màu sắc'], fundo:['Fundo','Background','Fondo','Nền'], expr:['Expressão','Expression','Expresión','Biểu cảm'],
    det:['O que não pode mudar em você','What must not change about you','Lo que no puede cambiar en ti','Điều không được thay đổi ở bạn'],
    detph:['Ex.: óculos, barba, tatuagem no rosto, corrente','E.g. glasses, beard, face tattoo, necklace','Ej.: lentes, barba, tatuaje en la cara, cadena','VD: kính, râu, hình xăm trên mặt, dây chuyền'],
    opc:['opcional','optional','opcional','không bắt buộc'],
    meu:['Escrever o meu...','Write my own...','Escribir el mío...','Tự viết...'],
    meuph:['Escreva do seu jeito','Write it your way','Escríbelo a tu manera','Viết theo ý bạn'],
    sortear:['Sortear','Shuffle','Al azar','Ngẫu nhiên'],
    editar:['Pode mudar qualquer parte do texto. As escolhas acima trocam só a linha delas.','You can change any part of the text. The choices above only replace their own line.','Puedes cambiar cualquier parte del texto. Las opciones de arriba solo cambian su propia línea.','Bạn có thể sửa bất kỳ phần nào. Các lựa chọn ở trên chỉ thay dòng tương ứng.'],
    refazer:['Voltar ao texto original','Restore the original text','Volver al texto original','Khôi phục văn bản gốc'],
    copiar:['Copiar prompt','Copy prompt','Copiar prompt','Sao chép prompt'],
    copiado:['Prompt copiado','Prompt copied','Prompt copiado','Đã sao chép prompt'],
    naocop:['Não consegui copiar sozinho. O texto está selecionado: copie por ele.','Could not copy automatically. The text is selected: copy it from there.','No pude copiarlo solo. El texto está seleccionado: cópialo desde ahí.','Không tự sao chép được. Văn bản đã được chọn, hãy sao chép từ đó.'],
    sumiu:['Essa linha não está mais no texto. Toque em "Voltar ao texto original" para usar as opções.','That line is no longer in the text. Tap "Restore the original text" to use the options.','Esa línea ya no está en el texto. Toca "Volver al texto original" para usar las opciones.','Dòng đó không còn trong văn bản. Chạm "Khôi phục văn bản gốc" để dùng các lựa chọn.'],
    como:['Abra uma IA que edita imagens, anexe a sua foto e cole o prompt. Depois baixe a imagem e escolha ela no campo "Sua imagem", aqui embaixo.','Open an AI that edits images, attach your photo and paste the prompt. Then download the image and pick it in the "Your image" field below.','Abre una IA que edite imágenes, adjunta tu foto y pega el prompt. Luego descarga la imagen y elígela en el campo "Tu imagen", aquí abajo.','Mở một AI chỉnh sửa ảnh, đính kèm ảnh của bạn và dán prompt. Sau đó tải ảnh về và chọn nó ở ô "Ảnh của bạn" bên dưới.'],
    priv:['Use só foto sua ou de quem autorizou. A foto vai para a IA que você escolher, não para nós.','Only use your own photo or one you have permission to use. The photo goes to the AI you choose, not to us.','Usa solo una foto tuya o de alguien que lo autorizó. La foto va a la IA que elijas, no a nosotros.','Chỉ dùng ảnh của bạn hoặc của người đã cho phép. Ảnh được gửi đến AI bạn chọn, không phải cho chúng tôi.'],
    regra:['Foto de pessoa real só é aceita em estilo de desenho, com traços de anime.','Photos of real people are only accepted as anime-style drawings.','La foto de una persona real solo se acepta como dibujo, con trazos de anime.','Ảnh người thật chỉ được chấp nhận dưới dạng tranh vẽ nét anime.']
  };

  /* A primeira opcao de cada lista e' a do prompt base do Trager. */
  var OP={
    peca:[
      ['jaqueta bomber aberta, com camiseta lisa por baixo','open bomber jacket over a plain T-shirt','chaqueta bomber abierta sobre una camiseta lisa','áo khoác bomber mở, bên trong là áo thun trơn'],
      ['casaco longo de duelista, com gola alta','long duelist coat with a high collar','abrigo largo de duelista con cuello alto','áo choàng dài của duelist, cổ cao'],
      ['moletom com capuz, capuz abaixado','hoodie with the hood down','sudadera con la capucha abajo','áo hoodie, mũ để xuống'],
      ['jaqueta de couro com zíperes de metal','leather jacket with metal zippers','chaqueta de cuero con cierres de metal','áo da có khóa kéo kim loại'],
      ['armadura leve de fantasia, com ombreiras','light fantasy armor with shoulder plates','armadura ligera de fantasía con hombreras','giáp nhẹ kiểu giả tưởng có giáp vai'],
      ['manto de mago com bordados discretos','mage robe with subtle embroidery','túnica de mago con bordados discretos','áo choàng pháp sư thêu họa tiết nhẹ'],
      ['terno moderno, com a camisa aberta no colarinho','modern suit with an open collar','traje moderno con el cuello de la camisa abierto','vest hiện đại, cổ áo sơ mi mở']],
    cor:[
      ['vinho escuro com detalhes prateados','dark burgundy with silver details','vino oscuro con detalles plateados','đỏ rượu đậm với chi tiết bạc'],
      ['azul-marinho com detalhes ciano','navy blue with cyan details','azul marino con detalles cian','xanh navy với chi tiết xanh lơ'],
      ['preto com detalhes vermelhos','black with red details','negro con detalles rojos','đen với chi tiết đỏ'],
      ['branco com detalhes dourados','white with gold details','blanco con detalles dorados','trắng với chi tiết vàng kim'],
      ['roxo profundo com detalhes lilás','deep purple with lilac details','púrpura profundo con detalles lila','tím đậm với chi tiết tím nhạt'],
      ['verde-esmeralda com detalhes em bronze','emerald green with bronze details','verde esmeralda con detalles de bronce','xanh ngọc lục bảo với chi tiết đồng'],
      ['cinza grafite com detalhes laranja','graphite gray with orange details','gris grafito con detalles naranjas','xám than chì với chi tiết cam']],
    fundo:[
      ['arena de duelo em ruínas à noite, com chamas vermelhas e laranja, a silhueta translúcida de um dragão de energia, lua cheia e faíscas no ar','ruined duel arena at night, with red and orange flames, the translucent silhouette of an energy dragon, a full moon and sparks in the air','arena de duelo en ruinas de noche, con llamas rojas y naranjas, la silueta translúcida de un dragón de energía, luna llena y chispas en el aire','đấu trường đổ nát ban đêm, lửa đỏ và cam, bóng mờ của một con rồng năng lượng, trăng tròn và tia lửa trong không khí'],
      ['cidade futurista à noite, com neon azul e rosa, chuva fina e reflexos','futuristic city at night, with blue and pink neon, light rain and reflections','ciudad futurista de noche, con neón azul y rosa, lluvia fina y reflejos','thành phố tương lai ban đêm, đèn neon xanh và hồng, mưa nhẹ và ánh phản chiếu'],
      ['templo antigo iluminado por tochas, com símbolos brilhando nas pedras e poeira dourada','ancient temple lit by torches, with glowing symbols on the stones and golden dust','templo antiguo iluminado por antorchas, con símbolos brillando en las piedras y polvo dorado','đền cổ thắp đuốc, ký hiệu phát sáng trên đá và bụi vàng'],
      ['castelo sombrio sob tempestade, com raios roxos e nuvens pesadas','dark castle under a storm, with purple lightning and heavy clouds','castillo sombrío bajo una tormenta, con rayos morados y nubes densas','lâu đài u tối giữa cơn bão, sét tím và mây dày'],
      ['floresta mística ao luar, com névoa verde e pequenas luzes flutuando','mystic forest under moonlight, with green mist and small floating lights','bosque místico a la luz de la luna, con niebla verde y pequeñas luces flotando','khu rừng huyền bí dưới ánh trăng, sương xanh và những đốm sáng lơ lửng'],
      ['pico nevado ao amanhecer, com aurora boreal e cristais de gelo no ar','snowy peak at dawn, with northern lights and ice crystals in the air','cima nevada al amanecer, con aurora boreal y cristales de hielo en el aire','đỉnh núi tuyết lúc bình minh, cực quang và tinh thể băng trong không khí'],
      ['portal mágico aberto no espaço, com estrelas, runas e energia azul em espiral','magic portal open in space, with stars, runes and spiraling blue energy','portal mágico abierto en el espacio, con estrellas, runas y energía azul en espiral','cổng phép thuật mở giữa không gian, có sao, cổ ngữ và năng lượng xanh xoắn ốc'],
      ['deserto ao pôr do sol, com ruínas ao longe e areia brilhando ao vento','desert at sunset, with distant ruins and glittering sand in the wind','desierto al atardecer, con ruinas a lo lejos y arena brillando en el viento','sa mạc lúc hoàng hôn, tàn tích xa xa và cát lấp lánh trong gió']],
    expr:[
      ['confiante, com leve sorriso de canto','confident, with a slight smirk','confiada, con una leve sonrisa de lado','tự tin, hơi nhếch môi cười'],
      ['séria e concentrada','serious and focused','seria y concentrada','nghiêm túc và tập trung'],
      ['desafiadora, com olhar intenso','defiant, with an intense look','desafiante, con mirada intensa','thách thức, ánh mắt mãnh liệt'],
      ['alegre, com sorriso aberto','cheerful, with a wide smile','alegre, con una sonrisa abierta','vui vẻ, cười tươi'],
      ['calma e misteriosa','calm and mysterious','tranquila y misteriosa','điềm tĩnh và bí ẩn']]
  };
  /* Rotulos curtos da lista: o texto inteiro vai so' no prompt. */
  var CURTO={
    peca:[['Jaqueta bomber','Bomber jacket','Chaqueta bomber','Áo bomber'],['Casaco de duelista','Duelist coat','Abrigo de duelista','Áo choàng duelist'],['Moletom','Hoodie','Sudadera','Áo hoodie'],['Jaqueta de couro','Leather jacket','Chaqueta de cuero','Áo da'],['Armadura leve','Light armor','Armadura ligera','Giáp nhẹ'],['Manto de mago','Mage robe','Túnica de mago','Áo pháp sư'],['Terno moderno','Modern suit','Traje moderno','Vest hiện đại']],
    cor:[['Vinho e prata','Burgundy and silver','Vino y plata','Đỏ rượu và bạc'],['Azul e ciano','Navy and cyan','Azul y cian','Xanh navy và xanh lơ'],['Preto e vermelho','Black and red','Negro y rojo','Đen và đỏ'],['Branco e dourado','White and gold','Blanco y dorado','Trắng và vàng kim'],['Roxo e lilás','Purple and lilac','Púrpura y lila','Tím và tím nhạt'],['Esmeralda e bronze','Emerald and bronze','Esmeralda y bronce','Ngọc lục bảo và đồng'],['Grafite e laranja','Graphite and orange','Grafito y naranja','Than chì và cam']],
    fundo:[['Arena em ruínas','Ruined arena','Arena en ruinas','Đấu trường đổ nát'],['Cidade neon','Neon city','Ciudad neón','Thành phố neon'],['Templo antigo','Ancient temple','Templo antiguo','Đền cổ'],['Castelo na tempestade','Castle in a storm','Castillo en la tormenta','Lâu đài trong bão'],['Floresta mística','Mystic forest','Bosque místico','Rừng huyền bí'],['Pico nevado','Snowy peak','Cima nevada','Đỉnh núi tuyết'],['Portal mágico','Magic portal','Portal mágico','Cổng phép thuật'],['Deserto ao pôr do sol','Desert at sunset','Desierto al atardecer','Sa mạc hoàng hôn']],
    expr:[['Confiante','Confident','Confiada','Tự tin'],['Séria','Serious','Seria','Nghiêm túc'],['Desafiadora','Defiant','Desafiante','Thách thức'],['Alegre','Cheerful','Alegre','Vui vẻ'],['Misteriosa','Mysterious','Misteriosa','Bí ẩn']]
  };
  /* Comeco da linha de cada campo dentro do prompt: e' por ele que a escolha acha a linha. */
  var PRE={
    peca:['- Peça: ','- Outfit: ','- Prenda: ','- Trang phục: '], cor:['- Cores: ','- Colors: ','- Colores: ','- Màu sắc: '],
    fundo:['- Cenário: ','- Scene: ','- Escenario: ','- Bối cảnh: '], expr:['- Expressão: ','- Expression: ','- Expresión: ','- Biểu cảm: '],
    det:['- Detalhes que não podem mudar: ','- Details that must not change: ','- Detalles que no pueden cambiar: ','- Chi tiết không được thay đổi: ']
  };
  var SEM=['nenhum em especial','nothing in particular','ninguno en especial','không có gì đặc biệt'];
  var BASE=[
'Crie um avatar de jogo a partir da pessoa da foto anexada.\n\nESTILO (o mais importante):\nIlustração digital semi-realista com traços de anime, estilo cartoon premium, como um retrato pintado para streamer. NÃO é chibi e NÃO é foto. O rosto deve ser fiel à foto e reconhecível na hora: mesmo formato de rosto, tom de pele, olhos, sobrancelhas, nariz, boca, cabelo e barba (se houver). Contorno preto grosso em volta da figura, linhas internas finas, pintura digital com sombras suaves e brilho nas bordas, cores saturadas, acabamento limpo e nítido.\n\nPESSOA:\n{det}\n{expr}\n\nROUPA:\n{peca}\n{cor}\n\nPOSE:\nRetrato de busto, cabeça e ombros, corpo levemente virado, olhando para a câmera. Braços fora do quadro e mãos vazias, sem cartas e sem acessórios que não estejam na foto.\n\nFUNDO:\n{fundo}\n- O fundo é mais escuro e desfocado que a pessoa, para a figura se destacar.\n\nFORMATO:\nImagem quadrada 1:1, alta resolução. Rosto centralizado, ocupando cerca de 40% da altura, com margem acima da cabeça. A imagem será cortada em círculo, então deixe os cantos sem nada importante. Sem texto, sem moldura, sem logotipo, sem marca d\'água.',
'Create a game avatar from the person in the attached photo.\n\nSTYLE (most important):\nSemi-realistic digital illustration with anime linework, premium cartoon style, like a painted portrait for a streamer. NOT chibi and NOT a photo. The face must be faithful to the photo and instantly recognizable: same face shape, skin tone, eyes, eyebrows, nose, mouth, hair and beard (if any). Thick black outline around the figure, thin inner lines, digital painting with soft shadows and rim light, saturated colors, clean and sharp finish.\n\nPERSON:\n{det}\n{expr}\n\nOUTFIT:\n{peca}\n{cor}\n\nPOSE:\nBust portrait, head and shoulders, body slightly turned, looking at the camera. Arms out of frame and empty hands, no cards and no accessories that are not in the photo.\n\nBACKGROUND:\n{fundo}\n- The background is darker and blurrier than the person, so the figure stands out.\n\nFORMAT:\nSquare 1:1 image, high resolution. Face centered, taking about 40% of the height, with some space above the head. The image will be cropped to a circle, so keep the corners free of anything important. No text, no frame, no logo, no watermark.',
'Crea un avatar de juego a partir de la persona de la foto adjunta.\n\nESTILO (lo más importante):\nIlustración digital semirrealista con trazos de anime, estilo cartoon premium, como un retrato pintado para streamer. NO es chibi y NO es una foto. El rostro debe ser fiel a la foto y reconocible al instante: misma forma de la cara, tono de piel, ojos, cejas, nariz, boca, cabello y barba (si tiene). Contorno negro grueso alrededor de la figura, líneas internas finas, pintura digital con sombras suaves y brillo en los bordes, colores saturados, acabado limpio y nítido.\n\nPERSONA:\n{det}\n{expr}\n\nROPA:\n{peca}\n{cor}\n\nPOSE:\nRetrato de busto, cabeza y hombros, cuerpo ligeramente girado, mirando a la cámara. Brazos fuera del cuadro y manos vacías, sin cartas y sin accesorios que no estén en la foto.\n\nFONDO:\n{fundo}\n- El fondo es más oscuro y desenfocado que la persona, para que la figura destaque.\n\nFORMATO:\nImagen cuadrada 1:1, alta resolución. Rostro centrado, ocupando cerca del 40% de la altura, con margen sobre la cabeza. La imagen se recortará en círculo, así que deja las esquinas sin nada importante. Sin texto, sin marco, sin logotipo, sin marca de agua.',
'Tạo một avatar game từ người trong ảnh đính kèm.\n\nPHONG CÁCH (quan trọng nhất):\nTranh minh họa kỹ thuật số bán tả thực với nét vẽ anime, phong cách cartoon cao cấp, như chân dung vẽ cho streamer. KHÔNG phải chibi và KHÔNG phải ảnh chụp. Khuôn mặt phải giống ảnh và nhận ra ngay: cùng dáng mặt, màu da, mắt, lông mày, mũi, miệng, tóc và râu (nếu có). Viền đen dày quanh nhân vật, nét bên trong mảnh, tô màu kỹ thuật số với bóng mềm và ánh sáng viền, màu sắc đậm, hoàn thiện sạch và sắc nét.\n\nNHÂN VẬT:\n{det}\n{expr}\n\nTRANG PHỤC:\n{peca}\n{cor}\n\nTƯ THẾ:\nChân dung bán thân, đầu và vai, người hơi nghiêng, nhìn vào ống kính. Tay ở ngoài khung hình và không cầm gì, không có lá bài và không có phụ kiện nào ngoài những gì có trong ảnh.\n\nNỀN:\n{fundo}\n- Nền tối và mờ hơn nhân vật để nhân vật nổi bật.\n\nĐỊNH DẠNG:\nẢnh vuông 1:1, độ phân giải cao. Khuôn mặt ở giữa, chiếm khoảng 40% chiều cao, có khoảng trống phía trên đầu. Ảnh sẽ được cắt thành hình tròn, vì vậy đừng đặt gì quan trọng ở các góc. Không chữ, không khung, không logo, không watermark.'];

  var CAMPOS=['peca','cor','fundo','expr'];
  /* e[campo] = indice da opcao, ou -1 para o texto proprio (e.meu[campo]). */
  var E={aberto:false, peca:0, cor:0, fundo:0, expr:0, meu:{peca:'',cor:'',fundo:'',expr:''}, det:'', texto:'', lang:-1};
  var L=0;
  function t(k){ return T[k][L]; }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function umaLinha(s){ return String(s).replace(/\s+/g,' ').trim(); }
  function valor(c){ if(c==='det') return umaLinha(E.det)||SEM[L]; return E[c]<0 ? (umaLinha(E.meu[c])||OP[c][0][L]) : OP[c][E[c]][L]; }
  function linha(c){ return PRE[c][L]+valor(c).replace(/[.\s]+$/,'')+'.'; }
  function montar(){ return BASE[L].replace(/\{(det|expr|peca|cor|fundo)\}/g,function(_,c){ return linha(c); }); }
  /* Troca so' a linha do campo, para nao perder o que a pessoa editou. */
  function trocar(c){
    var ls=E.texto.split('\n'), p=PRE[c][L].trim();
    for(var i=0;i<ls.length;i++) if(ls[i].trim().indexOf(p)===0){ ls[i]=linha(c); E.texto=ls.join('\n'); return true; }
    return false;
  }
  function campo(c){
    var o=CURTO[c].map(function(x,i){ return '<option value="'+i+'"'+(E[c]===i?' selected':'')+'>'+esc(x[L])+'</option>'; }).join('');
    return '<div class="field"><label for="ap-'+c+'">'+esc(t(c))+'</label><span class="ap-s"><select id="ap-'+c+'" data-ap="'+c+'">'+o+'<option value="-1"'+(E[c]<0?' selected':'')+'>'+esc(t('meu'))+'</option></select>'+I('seta')+'</span>'+
      '<input type="text" id="ap-meu-'+c+'" data-apm="'+c+'" maxlength="160" autocomplete="off" aria-label="'+esc(t(c)+': '+t('meuph'))+'" placeholder="'+esc(t('meuph'))+'" value="'+esc(E.meu[c])+'"'+(E[c]<0?'':' hidden')+'></div>';
  }
  function html(idx){
    if(E.lang!==idx){ L=idx; E.lang=idx; E.texto=montar(); }
    return '<div class="ap" id="ap" role="group" aria-labelledby="ap-t"><div class="ap-c"><span class="ap-q">'+I('brush')+'</span><div><h3 id="ap-t">'+esc(t('tit'))+'</h3><p>'+esc(t('aviso'))+'</p></div></div>'+
      '<button type="button" class="bt s ap-ab" id="ap-ab" aria-expanded="'+E.aberto+'" aria-controls="ap-cx"><span>'+esc(t(E.aberto?'fechar':'abrir'))+'</span>'+I('seta')+'</button>'+
      '<div id="ap-cx"'+(E.aberto?'':' hidden')+'><div class="ap-h"><h4>'+esc(t('passo1'))+'</h4><button type="button" class="ap-l" id="ap-so">'+I('shuffle')+esc(t('sortear'))+'</button></div>'+
      '<div class="ap-g">'+CAMPOS.map(campo).join('')+'</div>'+
      '<div class="field"><label for="ap-det">'+esc(t('det'))+' <span class="op">('+esc(t('opc'))+')</span></label><input type="text" id="ap-det" maxlength="200" autocomplete="off" placeholder="'+esc(t('detph'))+'" value="'+esc(E.det)+'"></div>'+
      '<h4>'+esc(t('passo2'))+'</h4><div class="field"><textarea id="ap-tx" rows="9" spellcheck="false" aria-label="Prompt">'+esc(E.texto)+'</textarea><small>'+esc(t('editar'))+'</small></div>'+
      '<div class="ap-b"><button type="button" class="bt" id="ap-cp">'+I('copy')+esc(t('copiar'))+'</button><button type="button" class="ap-l" id="ap-rf">'+esc(t('refazer'))+'</button></div>'+
      '<h4>'+esc(t('passo3'))+'</h4><p>'+esc(t('como'))+'</p><div class="ap-b"><a class="bt s" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">ChatGPT</a><a class="bt s" href="https://gemini.google.com/app" target="_blank" rel="noopener noreferrer">Gemini</a></div><p class="ap-m">'+esc(t('priv'))+'</p></div></div>';
  }
  function ligar(aviso){
    var $=function(i){ return document.getElementById(i); }, cx=$('ap'); if(!cx) return;
    var tx=$('ap-tx');
    function aplicar(c){ if(trocar(c)) tx.value=E.texto; else aviso(t('sumiu')); }
    $('ap-ab').addEventListener('click',function(){
      E.aberto=!E.aberto; $('ap-cx').hidden=!E.aberto; this.setAttribute('aria-expanded',E.aberto); this.firstChild.textContent=t(E.aberto?'fechar':'abrir');
    });
    cx.addEventListener('change',function(ev){
      var c=ev.target.getAttribute('data-ap'); if(!c) return;
      E[c]=+ev.target.value; var m=$('ap-meu-'+c); m.hidden=E[c]>=0; if(E[c]<0) m.focus();
      if(E[c]>=0||E.meu[c]) aplicar(c);
    });
    cx.addEventListener('input',function(ev){
      var el=ev.target, c=el.getAttribute('data-apm');
      if(c){ E.meu[c]=el.value; if(trocar(c)) tx.value=E.texto; }
      else if(el===tx) E.texto=tx.value;
      else if(el.id==='ap-det'){ E.det=el.value; if(trocar('det')) tx.value=E.texto; }
    });
    /* Enter num campo daqui nao pode enviar o formulario do avatar. */
    cx.addEventListener('keydown',function(ev){ if(ev.key==='Enter'&&ev.target.tagName==='INPUT') ev.preventDefault(); });
    $('ap-so').addEventListener('click',function(){
      var falta=false;
      CAMPOS.forEach(function(c){
        var n=OP[c].length, i; do{ i=Math.floor(Math.random()*n); }while(i===E[c]);
        E[c]=i; $('ap-'+c).value=i; $('ap-meu-'+c).hidden=true; if(!trocar(c)) falta=true;
      });
      tx.value=E.texto; if(falta) aviso(t('sumiu'));
    });
    $('ap-rf').addEventListener('click',function(){ E.texto=montar(); tx.value=E.texto; });
    $('ap-cp').addEventListener('click',function(){
      function manual(){ var ok=false; tx.focus(); tx.select(); try{ ok=document.execCommand('copy'); }catch(e){} aviso(t(ok?'copiado':'naocop')); }
      if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(tx.value).then(function(){ aviso(t('copiado')); },manual); else manual();
    });
  }
  window.FLAvatarPrompt={ html:html, ligar:ligar, regra:function(idx){ return T.regra[idx]; } };
})();
