/* AS HISTÓRIAS
   Para criar outra: copie um bloco, dê um id, desenhe a cena em cenas.js e as cores em estilo.css.
   Nó = {linhas, entra(s), ferir, gesto, vai}. linhas: texto, {t,c} (c = classe) ou função(s) que devolve a lista.
   Letras com emoção: {treme|...} {frio|...} {cresce|...} {sussurra|...} {grita|...} {cai|...} {apaga|...} {lenta|...} {aperta|...} {crianca|...}
   Gestos: riscar, procurar, respirar, nome, palavras, opcoes, falar, fim. Sem gesto, o leitor só continua.
   Uma história também pode trazer os próprios gestos e dores: veja js/farol.js e js/baile.js.
   ferir: o que acontece quando a escolha dói. s.a = alvos da cena, s.v = memória da história. */
const numeros=['nenhum','um','dois','três','quatro','cinco','seis','sete'];
const HISTORIAS={

medo:{titulo:'Sete fósforos',emocao:'Medo',tempo:'4 minutos',finais:3,
  frase:'Faltou luz. Você só consegue ler o que a chama alcança.',
  estado:()=>({fosforos:7}),inicia:s=>{s.a.on=s.c.on=0;s.a.perto=s.c.perto=0;s.a.lx=s.a.ly=s.c.lx=s.c.ly=.5},
  nos:{
    inicio:{linhas:['Faltou luz às {frio|2h17.}','Você conta os fósforos com a ponta do dedo. {sussurra|Sete.}'],gesto:{tipo:'riscar',vai:'quarto'}},
    quarto:{linhas:['O quarto da sua infância continua montado. Duas camas. {frio|Uma nunca foi desfeita.}','Você veio buscar os documentos do seu pai. Era para ser uma noite só.','No corredor, uma tábua {treme|estala.}','Depois outra. {cresce|Mais perto.}'],
      gesto:{tipo:'procurar',dica:'Leve a chama pelo quarto. Três coisas esperam no escuro.',ops:[
        {t:'debaixo da cama',x:.2,y:.8,vai:'cama',tensao:.25},{t:'a fresta da porta',x:.77,y:.5,vai:'porta',tensao:1},{t:'a janela',x:.47,y:.29,vai:'janela',tensao:.1}]}},
    cama:{linhas:['Sob a cama há um desenho a giz de cera, preso com fita.','Duas crianças. Uma casa sem janelas. E a letra torta do Davi:',{t:'{crianca|só saio quando você asender}',c:'grande'},'Davi era seu irmão. {frio|Faz vinte e oito anos que ninguém diz esse nome aqui.}'],vai:'passos'},
    janela:{linhas:['Lá fora, a rua inteira está acesa.','Os postes. As varandas. A televisão azul do vizinho.','{frio|Só faltou luz aqui dentro.}'],vai:'passos'},
    porta:{ferir:'chama',entra:s=>{s.fosforos-=3;s.a.perto=.75},linhas:s=>['Pés. Descalços. {treme|Pequenos.} Parados bem onde a luz acabava.','Você risca outro, e ele morre. {apaga|Risca outro, e ele morre.}',`No escuro, alguém conta junto com você os que sobraram: {crianca|${numeros[s.fosforos]}…}`],vai:'passos'},
    passos:{entra:s=>{s.a.tensao=.55},linhas:['A maçaneta começa a girar. {lenta|Devagar.} Do jeito de quem aprendeu a não acordar ninguém.',{t:'{treme|Não respire.}',c:'grande'}],gesto:{tipo:'respirar',seg:6,sim:'prendeu',nao:'soltou'}},
    prendeu:{entra:s=>{s.a.tensao=.1},linhas:['O peito arde. {cresce|Você aguenta.}','A maçaneta para. Os passos voltam pelo corredor, leves, {crianca|de meia.}'],vai:'memoria'},
    soltou:{ferir:'chama',entra:s=>{s.fosforos-=3;s.a.tensao=.4;s.a.perto=.85},linhas:['Você soltou o ar.','{sussurra|Do outro lado da porta, alguém soltou também.}','Três fósforos caem da sua mão. {apaga|Você ouve eles rolarem para debaixo da porta.}'],vai:'memoria'},
    memoria:{linhas:['Você lembra antes de querer lembrar.','Também tinha faltado luz. Você tinha nove anos, o Davi tinha seis. Vocês brincavam de esconder.','Você disse: {crianca|fica bem quietinho. Só sai quando eu acender a luz.}','Mas o jantar ficou pronto. E veio o desenho na TV. E veio o sono.','{frio|Você esqueceu de procurar.}'],vai:'voz'},
    voz:{entra:s=>{s.a.perto=1;s.a.tensao=.6},linhas:['Do corredor vem uma voz que não cresceu:',{t:'{crianca|já posso sair?}',c:'grande'}],
      gesto:{tipo:'procurar',dica:'Ele está esperando a resposta.',ops:[
        {t:'correr para a rua',x:.2,y:.74,vai:'rua',tensao:.8},{t:'apagar e ficar em silêncio',x:.74,y:.78,vai:'escuro',tensao:1},
        {t:'acender tudo e dizer: achei você',x:.5,y:.34,vai:'achei',tensao:0,pode:s=>s.fosforos>0,nao:'não sobrou nenhum fósforo'}]}},
    achei:{entra:s=>{s.fosforos=0;s.a.tensao=0},linhas:['Você acende todos de uma vez e não protege a chama.','Vai até o armário do corredor, a porta de baixo, onde só ele cabia.','Sua voz sai com nove anos de idade:'],vai:'achei2'},
    achei2:{entra:s=>{s.a.aurora=1;s.a.perto=0;document.body.classList.add('aurora');Som.sino(523)},linhas:[{t:'{crianca|Achei você, Davi.}',c:'grande'},'Ninguém responde. Mas alguma coisa pequena solta a sua mão, {lenta|depois de tanto tempo segurando.}','A luz volta na casa inteira.'],gesto:{tipo:'fim',id:'achei',titulo:'Achei você',texto:'O medo era só alguém esperando.'}},
    rua:{ferir:'chama',linhas:['Você dirige quarenta quilômetros sem olhar o retrovisor.','Para num posto. Procura as chaves no bolso e encontra a caixa.','Você sacode. {frio|Cheia. Sete.}','Do banco de trás, bem baixinho:',{t:'{crianca|já posso sair?}',c:'grande'}],gesto:{tipo:'fim',id:'rua',titulo:'Quarenta quilômetros',texto:'Dá para fugir de uma casa. Você levou o escuro junto.'}},
    escuro:{ferir:'chama',entra:s=>{s.a.on=.6},linhas:['Um peso pequeno senta ao seu lado na cama.','Encosta o ombro no seu. {frio|Está gelado.}','{crianca|agora a gente espera.}','Amanhece lá fora. {apaga|Aqui dentro, não.}'],gesto:{tipo:'fim',id:'escuro',titulo:'Sua vez de esconder',texto:'Alguém precisa acender a luz para você poder sair.'}}
  }},

saudade:{titulo:'O que Alba esqueceu',emocao:'Saudade',tempo:'5 minutos',finais:3,
  frase:'Sua avó está perdendo as palavras. Dá tempo de segurar três.',
  estado:()=>({guardou:{}}),inicia:()=>{},
  nos:{
    inicio:{linhas:['Como a sua avó chama você?'],gesto:{tipo:'nome',vai:'jardim'}},
    jardim:{linhas:['Todo domingo, @nome, você senta com a sua avó debaixo do ipê.','Ela se chama Alba. Tem oitenta e três anos e as mãos sempre quentes.','Os médicos têm um nome para o que está acontecendo. Você prefere pensar que são {cai|pétalas.}','Hoje ela quer contar do dia mais bonito da vida dela.'],vai:'p1'},
    p1:{linhas:[],gesto:{tipo:'palavras',dica:'As palavras estão se soltando dela. Segure uma, sem largar. Só dá tempo de uma.',frase:'O [Vicente] dirigiu a noite inteira. Eu fui de vestido [amarelo]. Quando clareou, lá estava o [mar].',vai:'d1'}},
    d1:{entra:s=>{s.a.vida=.74;Som.p.perda=.3},linhas:s=>[s.guardou.mar?'Ela fecha os olhos e ainda ouve as ondas. {apaga|Só não sabe mais quem dirigia.}':s.guardou.amarelo?'Ela alisa a saia amarela. Depois olha as próprias mãos, {apaga|procurando o resto.}':'{cresce|Vicente,} ela repete, sorrindo. Vicente, Vicente. {apaga|Do que a gente estava falando mesmo?}'],vai:'pergunta'},
    pergunta:{linhas:s=>['O vento passa. Alba olha para o portão.',{t:s.guardou.Vicente?'“Cadê o Vicente? Ele disse que vinha.”':'“Cadê aquele moço? O que ria. Ele disse que vinha.”',c:'fala'},'Seu avô morreu {frio|há onze anos.}'],gesto:{tipo:'opcoes',ops:[{t:'Vó, ele morreu.',vai:'morreu',tensao:1},{t:'Foi comprar pão. Já volta.',vai:'pao',tensao:.3},{t:'Me conta como ele era.',vai:'conta',tensao:0}]}},
    morreu:{ferir:'petalas',entra:s=>{s.v.morreu=1;Som.p.perda=.6},linhas:['Você diz a verdade. Com cuidado, com a mão na mão dela.','Ela não lembra do velório. {frio|Então é agora.}','Ela chora onze anos {cai|em um minuto.}','Depois passa. Ela olha o ipê, sorri, e enxuga o rosto sem entender:',{t:'“Ué. Por que eu estou chorando?”',c:'fala'}],vai:'denovo'},
    denovo:{linhas:['E vira para o portão.',{t:'“Cadê ele?”',c:'fala'}],gesto:{tipo:'opcoes',ops:[{t:'Vó, ele morreu.',vai:'',pode:()=>false,nao:'Vó, ele…'},{t:'Foi comprar pão. Já volta.',vai:'pao',tensao:.3},{t:'Me conta como ele era.',vai:'conta',tensao:0}]}},
    pao:{linhas:['Ela sossega. Ajeita o cabelo com as duas mãos.',{t:'“Então vou esperar bonita.”',c:'fala'},'Ela espera a tarde inteira, virada para o portão, {frio|de costas para você.}'],vai:'anoitece'},
    conta:{entra:s=>{s.a.vida=Math.min(.85,s.a.vida+.15);Som.sino(440);document.body.classList.remove('perda')},linhas:['O rosto dela acende.',{t:'“Ria antes da piada. Dançava mal. Tinha cheiro de canela e de chuva.”',c:'fala'},'Por um minuto inteiro, {cresce|ele está aqui.}'],vai:'anoitece'},
    anoitece:{entra:s=>{s.a.noite=1;document.body.classList.add('noite')},linhas:['Escurece. Alba cantarola e para no meio, como quem procura um degrau {cai|que não existe.}'],vai:'p2'},
    p2:{linhas:[],gesto:{tipo:'palavras',dica:'Mais três. Segure uma.',frase:'O café levava [canela]. A [cantiga] era da minha mãe. E tinha uma criança que lambia a [colher].',vai:'d2'}},
    d2:{entra:s=>{s.a.vida=Math.min(s.a.vida,.45);Som.p.perda=.6},linhas:s=>[s.guardou.canela?'Ela cheira o ar e sorri para a porta vazia. {sussurra|Alguém chegou em casa.}':s.guardou.cantiga?'Ela canta até o fim. {lenta|Sem letra nenhuma.} A melodia ficou.':'Ela ri, de repente. Uma criança, uma colher. {frio|Tem quase certeza de que amava essa criança.}','As luzes da varanda acendem. É hora de você ir.','Ela segura o seu rosto com as duas mãos quentes. E você vê que ela está {lenta|procurando.}'],vai:'p3'},
    p3:{linhas:[],gesto:{tipo:'palavras',dica:'As últimas.',frase:'Eu sou a [Alba]. Você é [@nome]. Eu fui [feliz].',vai:'bilhete'}},
    bilhete:{entra:s=>{s.a.vida=.14;Som.p.perda=.85},linhas:s=>[...(s.v.morreu?['Ela tem os olhos inchados desde a tarde. {frio|Só você sabe por quê.}']:[]),'No portão, ela põe um bilhete no seu bolso. É a letra dela:',{t:'Fui ver o [mar] com [Vicente], de vestido [amarelo]. O café tinha [canela], a [cantiga] era da mamãe, e uma criança lambia a [colher]. Eu sou [Alba]. Você é [@nome]. Eu fui [feliz].',c:'fala',bilhete:1}],vai:s=>s.guardou.Alba?'fAlba':s.guardou.feliz?'fFeliz':'fNome'},
    fNome:{linhas:[{t:'“@nome.”',c:'grande'},'Ela diz inteiro, como quem põe a chave no lugar certo.','Depois olha a casa atrás dela e pergunta {apaga|quem mora ali.}'],gesto:{tipo:'fim',id:'nome',titulo:'A última palavra',texto:'De tudo o que havia no mundo, ela ficou com o seu nome.'}},
    fAlba:{linhas:['Ela se olha no vidro da janela e se reconhece. Depois se vira para você, {frio|educada:}',{t:'“Obrigada pela visita. Você tem olhos bons. Tem família?”',c:'fala'},'Tenho, você diz.',{t:'“Que sorte a deles.”',c:'fala'}],gesto:{tipo:'fim',id:'visita',titulo:'Visita',texto:'Ela ainda sabe quem é. Você sabe pelos dois.'}},
    fFeliz:{linhas:['Ela não sabe quem é você. Não sabe quem é ela.','Encosta a cabeça no seu ombro mesmo assim.',{t:'“Não sei quem você é. Mas é bom quando você vem.”',c:'fala'}],gesto:{tipo:'fim',id:'bom',titulo:'É bom quando você vem',texto:'O amor não precisa de legenda.'}}
  }},

raiva:{titulo:'Almoço de domingo',emocao:'Raiva',tempo:'3 minutos',finais:4,
  frase:'Seu pai disse aquilo de novo. Quanto ar você junta antes de responder?',
  estado:()=>({}),inicia:()=>{},
  nos:{
    inicio:{linhas:['Domingo. {cresce|Mesa posta.} Quatro pratos.','Seu pai serve primeiro o dele.',{t:'E você? Ainda naquele empreguinho?',c:'pai'},'A palavra atravessa a mesa e para {aperta|na sua garganta.}'],
      gesto:{tipo:'falar',dica:'Segure para juntar ar. Solte para falar. Quanto mais ar, mais forte sai.',ops:[{t:'Tá tudo bem lá, pai.',vai:'a1'},{t:'Eu gosto do que faço. Não fala assim.',vai:'b1'},{t:'Pelo menos eu não odeio todo mundo!',vai:'c1'}]}},
    a1:{ferir:'mudo',linhas:['Você engole. {frio|Tem gosto de moeda.}','Sua mãe sorri, aliviada. Ela também engole. {sussurra|Engole há trinta anos.}'],vai:'ju'},
    b1:{linhas:['O garfo dele para no ar. Um segundo só. {cresce|Mas para.}','Do outro lado, sua irmã Júlia endireita as costas.'],vai:'ju'},
    c1:{ferir:'grito',linhas:['O garfo da sua mãe cai. {frio|Ela pede desculpa ao garfo.}','Seu pai sorri. Era o que ele queria. {treme|Agora o problema é você.}'],vai:'ju'},
    ju:{linhas:['Júlia tem dezesseis anos e um papel dobrado oito vezes no colo.','Ela desdobra.',{t:'Eu passei. No conservatório. Violoncelo.',c:'ju'},{t:'E vai comer o quê? Partitura?',c:'pai'},'O papel começa a se dobrar de novo.'],
      gesto:{tipo:'falar',dica:'Todo mundo olha para você.',ops:[{t:'Deixa, Ju. Depois a gente conversa.',vai:'a2'},{t:'Ela passou, pai. Dá parabéns pra ela.',vai:'b2'},{t:'Cala essa boca!',vai:'c2'}]}},
    a2:{ferir:'mudo',linhas:['{sussurra|Depois.} A Júlia conhece essa palavra.','Ela guarda o papel. {frio|E guarda você junto.}'],vai:'mao'},
    b2:{linhas:['Dá para ouvir o gelo derretendo no copo.','Júlia para de dobrar. O papel fica {cresce|aberto} em cima da mesa.'],vai:'mao'},
    c2:{ferir:'grito',entra:s=>{s.v.copo=1;s.a.copo=s.c.copo=1;Som.estilhaco()},linhas:['Sua mão acerta a mesa. O copo vira, rola, {cai|estilhaça.}','Júlia se encolhe.','{frio|Não por causa dele.}',{t:'Por sua causa.',c:'pai'}],vai:'mao'},
    mao:{linhas:['Seu pai se levanta. A cadeira arranha o chão.',{t:'Nesta casa…',c:'pai'},'Você também já está de pé. Olha para baixo e vê a sua mão fechada.','{frio|É a mão dele.} Os mesmos dedos. A mesma veia.'],
      gesto:{tipo:'falar',dica:'É agora.',ops:[{t:'Desculpa, pai.',vai:'fA'},{t:'Eu aprendi isso com você. E paro aqui.',vai:s=>s.v.copo?'fB2':'fB'},{t:'Nesta casa quem fala agora sou eu!',vai:'fC'}]}},
    fA:{ferir:'mudo',linhas:['Você senta. Ele senta. A sobremesa é pudim.','No carro, com os vidros fechados, você abre a boca para gritar.','{sussurra|Não sai nada. Faz anos que não sai nada.}'],gesto:{tipo:'fim',id:'caroco',titulo:'Caroço',texto:'Tudo o que você engoliu continua aí.'}},
    fB:{linhas:['Você abre a mão. {lenta|Dedo por dedo.}','Júlia pega o papel. Depois pega o seu braço.','Na calçada, o ar é {cresce|enorme.}','Vocês sentam no meio-fio e ela assobia Bach inteiro, desafinado, rindo.'],gesto:{tipo:'fim',id:'mao',titulo:'Mão aberta',texto:'Alguém na família precisava ser o último.'}},
    fB2:{linhas:['Você abre a mão. {lenta|Dedo por dedo.}','Júlia olha para ela por muito tempo, com vidro ao redor dos sapatos.','Por fim, segura. {frio|Pela pontinha dos dedos.}'],gesto:{tipo:'fim',id:'ponta',titulo:'Pela ponta dos dedos',texto:'Dá para consertar. Não dá para não ter quebrado.'}},
    fC:{ferir:'grito',linhas:['A frase sai inteira. {frio|Com a voz dele.}','Vinte anos depois. Domingo. Mesa posta.','Você serve primeiro o seu prato.','{sussurra|Na outra ponta, uma criança dobra um papel no colo.}'],gesto:{tipo:'fim',id:'heranca',titulo:'Herança',texto:'Você prometeu que nunca seria assim. Ele também prometeu.'}}
  }}
};
