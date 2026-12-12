# Zort

Histórias interativas em português em que o site sente a história junto com você: a luz, as letras, o som e até o jeito de escolher mudam conforme a emoção.

**Jogue em https://kauazs.github.io/zort/** (use fone e deixe "Movimento ligado" no canto da tela)

| História | Emoção | Como se joga |
|---|---|---|
| Carta para Helena | Espera | Escutar a neve de um campo minado, censurar a própria carta, demorar para abrir uma porta |
| Correio elegante | Paixão | Montar um bilhete anônimo, dançar quadrilha no ritmo, correr atrás da frase certa |
| Sete fósforos | Medo | Ler só o que a chama alcança e prender a respiração |
| Canal dezesseis | Solidão | Sintonizar uma voz no rádio e guiar um barco com a luz do farol |
| O que Alba esqueceu | Saudade | Segurar uma palavra enquanto as outras caem |
| Almoço de domingo | Raiva | Segurar o ar: quanto mais você junta, mais forte sai |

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
| `js/guerra.js`, `js/farol.js`, `js/baile.js` | Uma história completa em cada |
