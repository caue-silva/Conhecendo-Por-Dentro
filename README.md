# Conhecendo Por Dentro

Site interativo para crianças descobrirem o que existe **dentro** de lugares e máquinas.

## Como abrir

Rode um servidorzinho na pasta e abra http://localhost:8642 no navegador:

```bash
python3 -m http.server 8642
```

(Também dá para abrir o `index.html` direto com dois cliques.)

## O que tem em cada lugar

- **Lupa mágica**: passe o mouse (ou arraste o dedo) para ver através das paredes.
- **Segredos numerados**: clique para ler curiosidades.
- **Objetos escondidos**: um jogo de caça ao tesouro.
- **Quem vive aqui?**: personagens e suas profissões.
- **Quiz**: perguntas com estrelas e medalhas.
- **Ação especial**: levantar a ponte, disparar o canhão, lançar o foguete, mergulhar o submarino.

O progresso (segredos vistos, objetos achados e medalhas) fica salvo no próprio navegador.

## Fases

São 17 aventuras divididas em 6 fases. A Fase 1 já começa aberta. Cada fase seguinte abre quando **todas** as aventuras da fase anterior forem concluídas: achar os objetos escondidos (pode faltar 1) e acertar pelo menos 70% do quiz (4 de 5).

| Fase | Aventuras |
| --- | --- |
| 1 · Primeiros passos | Castelo, Fazenda, Carro |
| 2 · Rodas e velas | Navio Pirata, Trem a Vapor, Caminhão |
| 3 · Bichos e telas | Colmeia, Formigueiro, Televisão |
| 4 · Máquinas espertas | Computador, Guindaste, Estação de Metrô |
| 5 · Grandes mistérios | Pirâmide, Estúdio de TV, Submarino |
| 6 · Rumo ao espaço | Foguete, Estação Espacial |

No celular a cena fica pequena para procurar objetos, então lá a caça aos objetos escondidos é desligada: a aventura é concluída só com o quiz (e a medalha Detetive não aparece). Em tablets e computadores a caça continua.

Para mudar a ordem ou as fases, edite a lista `FASES` no começo de `js/app.js`.
