<img src="logo/icone.png" alt="Logo do Zort: a letra Z em forma de fósforo aceso" width="120">

# Zort

Histórias interativas em português em que o site sente a história junto com você: a luz, as letras, o som e até o jeito de escolher mudam conforme a emoção.

**Jogue em https://kauazs.github.io/zort/** (use fone e deixe "Animações ligadas" no canto da tela)

| História | Emoção | Como se joga |
|---|---|---|
| Carta para Helena | Espera | Escutar a neve de um campo minado, censurar a própria carta, demorar para abrir uma porta |
| Correio elegante | Paixão | Montar um bilhete anônimo, dançar quadrilha no ritmo, correr atrás da frase certa |
| Sete fósforos | Medo | Ler só o que a chama alcança e prender a respiração |
| Canal dezesseis | Solidão | Sintonizar uma voz no rádio e guiar um barco com a luz do farol |
| O que Alba esqueceu | Saudade | Segurar uma palavra enquanto as outras caem |
| Almoço de domingo | Raiva | Segurar o ar: quanto mais você junta, mais forte sai |

## Poemas

Na aba **Poemas**, cada verso chega sozinho, com letras, cores, cena e som reagindo à intensidade das palavras. No fim, o poema inteiro aparece para reler.

| Poema | Poeta | A cena |
|---|---|---|
| Autopsicografia | Fernando Pessoa | Uma máscara que se parte e um trem de corda em volta do coração |
| Mar Português | Fernando Pessoa | Um azulejo azul e branco que vira noite |
| Tabacaria (trecho) | Álvaro de Campos | Um quarto cinza de onde saem todos os sonhos do mundo |
| Amor é um fogo | Luís de Camões | Uma chama quente e uma fria que se procuram |
| Fanatismo | Florbela Espanca | Um astro que cresce até ocupar o céu |
| Versos íntimos | Augusto dos Anjos | Uma pantera que segue o seu olhar |
| Ouvir estrelas | Olavo Bilac | Um céu que canta quando você passa a mão |

Todos estão em domínio público. Os textos foram conferidos no Wikisource, com a ortografia atualizada.

## Perguntas

Na aba **Perguntas**, quatro questionários sobre a vida, sem nota e sem resposta certa. A cena e o texto mudam com o que você responde, e no fim suas palavras voltam numa página só sua. As respostas não são salvas nem enviadas.

| Pergunta | Sobre | A cena |
|---|---|---|
| Quatro mil semanas | Tempo | Um dente-de-leão que perde sementes conforme a sua idade |
| O que você carrega | Peso | Uma subida com pedras na mochila, e a chance de soltar uma |
| Quando ninguém olha | Verdade | Um espelho que repara em quanto você demora para responder |
| A ligação que você não fez | Coragem | Um orelhão e uma única ficha |

## Desabafo

Na aba **Desabafo**, você escreve o que está pesando, e cada letra vai embora poucos segundos depois: queima em brasas, é levada pelo vento ou escorre como chuva. O texto não é salvo nem enviado, nem fica guardado no aparelho.

## Rodar no seu computador

Abra o `index.html` no navegador. Não há instalação nem dependências: é HTML, CSS e JavaScript puros, com cenas em canvas e todo o som sintetizado na hora. Só as fontes vêm da internet (Google Fonts).

## Criar uma história

O formato está explicado no topo de `js/historias.js`. `js/farol.js` é um bom exemplo completo: cena, som, texto e gestos próprios num arquivo só.

| Arquivo | O que faz |
|---|---|
| `js/motor.js` | Lê os nós da história, anima as letras e conduz os gestos |
| `js/som.js` | Sintetiza a trilha e os efeitos |
| `js/cenas.js` | Desenha as três primeiras cenas |
| `js/historias.js` | Três histórias e o guia do formato |
| `js/poemas.js` | Os poemas, suas cenas e trilhas, e o guia das marcas de emoção |
| `js/perguntas.js` | Os questionários, suas cenas e as formas de responder |
| `js/desabafo.js` | A página de desabafo e as três formas de as letras irem embora |
| `js/guerra.js`, `js/farol.js`, `js/baile.js` | Uma história completa em cada |
