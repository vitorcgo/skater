# Low Sun

Jogo de longboard downhill numa estrada costeira ao pôr do sol. Desça, jogue slides com a mão no chão nas curvas, desvie dos carros e chegue lá embaixo antes do Nico.

Roda direto no navegador com **WebGPU**, em JavaScript puro: sem bibliotecas, sem build e sem dependências externas.

## Como jogar

| Tecla | Ação |
|---|---|
| `←` `→` ou `A` `D` | virar |
| `↑` ou `W` (segurar) | agachar para ganhar velocidade |
| `espaço`, `↓`, `S` ou `Shift` | slide: toque para fechar a linha, segure para frear |
| `R` | recomeçar |
| `P` ou `Esc` | pausar |
| `C` | gravar um clipe (aperte de novo para parar) |
| `M` | ligar/desligar o som |
| `H` | esconder a interface |
| `Q` | alternar entre imagem mais nítida e mais fluida |
| `X` | ligar/desligar HDR, em telas compatíveis |
| `F` | mostrar os dados de desempenho |
| `Enter` | tela cheia |

**No toque:** terço esquerdo e direito da tela viram, o centro faz o slide; sem dedos na tela, o skatista agacha. Controles (gamepad) também funcionam.

### Pistas

1. **A costa**: a estrada da costa, onde todos começam.
2. **O cânion**: três hairpins e um desfiladeiro. Abre depois de vencer o Nico na costa.

Com as duas abertas, escolha na tela inicial com `1` ou `2`, ou clicando no nome. A página recarrega para trocar de pista.

Para abrir uma pista direto, use `?run=coast` ou `?run=canyon` no fim do endereço. Recordes e pistas abertas ficam no `localStorage` do navegador.

## Requisitos

- Navegador com WebGPU, como um Chrome ou Edge atual, e uma placa de vídeo razoável.
- HTTPS ou `localhost`: o navegador só libera WebGPU em endereço seguro. O GitHub Pages já usa HTTPS.
- Cerca de 80 MB de download na primeira visita.

## Rodar localmente

Abrir o `index.html` com dois cliques não funciona, porque módulos JavaScript precisam de um servidor. Na pasta do projeto:

```bash
python3 -m http.server 8000
```

Depois acesse <http://localhost:8000>.

## Publicar no GitHub Pages

Não há etapa de build: o site é a raiz do repositório.

1. Abra **Settings → Pages**.
2. Em **Source**, escolha **Deploy from a branch**.
3. Selecione a branch com estes arquivos e a pasta **/ (root)**, e clique em **Save**.
4. Em alguns minutos o jogo estará em `https://vitorcgo.github.io/skater/`.

Observações:

- No plano gratuito do GitHub, o Pages só funciona em repositório **público**. Para manter o repositório privado é preciso um plano pago; ainda assim, o site em si costuma ficar público.
- O Pages tem limite flexível de 100 GB de tráfego por mês, o que dá por volta de 1.200 primeiras visitas.
- O arquivo `.nojekyll` faz o Pages servir os arquivos como estão. Não o apague.

## Como é feito

| Arquivo | Papel |
|---|---|
| `index.html` | página, estilos e interface (velocidade, pontos, mapa, placar) |
| `main.js` | carrega os arquivos e desenha cada quadro com WebGPU |
| `loading.js` | tela de carregamento: o skatista desce a encosta conforme o progresso |
| `shaders.js` | shaders WGSL: skatista, mundo, partículas e pós-processamento |
| `play.js` | teclado, toque, gamepad, ritmo dos quadros, textos e gravação |
| `game.js` | física do skate, câmera, carros, pontos e o rival |
| `world.js` | traçado da estrada e forma do terreno |
| `roads.js` | lista das pistas e o que já foi desbloqueado |
| `run-coast.js`, `run-canyon.js`, `run-canyon-rocks.js` | tudo o que é próprio de cada pista |
| `motion.js`, `skeleton.js` | animação do corpo e mistura dos movimentos |
| `body.js`, `fall.js` | física das quedas (`fall.js` é a versão antiga, com `?fall=old`) |
| `cloth.js` | simulação do tecido da camiseta |
| `rocks.js`, `loose.js` | pedras que rolam, cones e objetos soltos |
| `car.js` | modelo da perua, gerado por código |
| `light.js`, `noise.js`, `fx.js` | luz suave, granulação, poeira e marcas de roda |
| `see.js` | descarta o que está fora da câmera |
| `lee.js`, `lee-canyon.js` | terreno que só aparece em quedas barranco abaixo |
| `sound.js` | mixagem do som |
| `clip.js` | grava vídeo MP4 direto do canvas |
| `map.js` | minimapa |
| `cost.js` | medição de desempenho (abra com `#cost` e aperte `K`) |
| `unpack.js` | reconstrói os dados 3D compactados |
| `assets/` | texturas, sons e dados 3D; `assets-canyon/` tem os dados do cânion |

Os arquivos `rider_*.png`, `world_*.png` e `props_0.png` **não são imagens comuns**: os pixels guardam geometria e animação. Não os otimize nem recomprima, ou o jogo deixa de carregar.

Alguns comentários do código citam pastas `build/` e `test/` e um `sources.txt`. São ferramentas e notas do projeto original que não vieram com a versão publicada; o jogo não precisa delas para rodar.

## Créditos e licença

Este repositório ainda não define uma licença, e a origem das texturas e dos sons não veio documentada. Confirme autoria e direitos de uso antes de redistribuir ou usar comercialmente.
