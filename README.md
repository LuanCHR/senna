<p align="center">
  <img src="docs/capa.png" alt="SENNA, em amarelo, com as listras verde e azul" width="100%">
</p>

<p align="center">Uma homenagem contada em resultados, 1984 a 1994</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML-5-e34f26?style=flat-square" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS-3-1572b6?style=flat-square" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-ES%20modules-f7df1e?style=flat-square&labelColor=222" alt="JavaScript">
  <img src="https://img.shields.io/badge/Python-3-3776ab?style=flat-square" alt="Python 3">
  <img src="https://img.shields.io/badge/dados-f1db-009c3b?style=flat-square" alt="Dados f1db">
  <img src="https://img.shields.io/badge/GitHub%20Pages-publicado-222?style=flat-square" alt="GitHub Pages">
</p>

# Senna: uma homenagem em dados

Site estático, sem build e sem framework, que conta a carreira de Ayrton Senna pelos resultados das corridas. A parte visual é de homenagem: tipografia grande, scroll que conta uma volta de Mônaco e um rastro de cursor nas cores do capacete. A parte de dados é Python: scripts baixam as 176 corridas de 1984 a 1994, conferem os totais e geram o arquivo que o site lê.

**Site:** https://luanchr.github.io/senna/

## Sumário

- [O que tem no site](#o-que-tem-no-site)
- [Telas](#telas)
- [Tecnologias](#tecnologias)
- [Como rodar](#como-rodar)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como os dados chegam ao site](#como-os-dados-chegam-ao-site)
- [Decisões e limites](#decisões-e-limites)
- [Publicar no GitHub Pages](#publicar-no-github-pages)
- [Créditos e aviso](#créditos-e-aviso)

## O que tem no site

- **Abertura** com o retrato dele e uma cena criada no Unicorn Studio, em que o cursor revela o capacete. Se a cena não carregar, aparece uma imagem estática no lugar.
- **Títulos mundiais** (1988, 1990 e 1991), com a foto da época aparecendo ao passar o cursor.
- **Capacetes** de cada temporada.
- **Assinatura** desenhada conforme o scroll.
- **A volta da pole em Mônaco, 1988** (1:23.998): o scroll percorre o traçado, o velocímetro e o cronômetro acompanham, e o nome SENNA entra no final, na mesma seção.
- **Quatro análises com seletor de ano**, em formato de sanfona:
  - *Soberania na chuva*: o desempenho dele na chuva (21 corridas, 13 vitórias, 15 pódios).
  - *Senna vs. Prost*: pontos, vitórias e poles lado a lado, só nos anos em que os dois correram.
  - *A arte da pole*: 65 poles por temporada e quantas viraram vitória (29, ou 45%).
  - *O Rei de Mônaco*: as edições de 1984 a 1993, com as seis vitórias.
- **Rastro do cursor** em três linhas (amarelo, verde e azul) que seguem o mouse com suavização. Só aparece em dispositivos com mouse e é desligado para quem pede menos movimento no sistema.
- **Português e inglês**, com botão de troca; a escolha fica salva no navegador.

## Telas

| | |
|---|---|
| ![Títulos mundiais](docs/screenshots/01-titulos.png) | ![Capacetes](docs/screenshots/02-capacetes.png) |
| ![Assinatura](docs/screenshots/03-assinatura.png) | ![Volta da pole](docs/screenshots/04-volta-da-pole.png) |
| ![SENNA no final da volta](docs/screenshots/05-senna-final.png) | ![Senna vs. Prost](docs/screenshots/06-senna-vs-prost.png) |
| ![A arte da pole](docs/screenshots/07-qualifying-king.png) | ![O Rei de Mônaco](docs/screenshots/08-rei-de-monaco.png) |

## Tecnologias

| Área | O que usei | Para quê |
|---|---|---|
| Interface | HTML, CSS e JavaScript puros | Todo o site, sem dependências de build |
| Animação | CSS (`position: sticky`, máscaras, `mix-blend-mode`) e JavaScript guiado pelo scroll | Seção da volta de Mônaco, assinatura e entradas |
| Gráficos | SVG gerado por JavaScript e canvas 2D | Velocímetro, traçado, gráficos de barras e rastro do cursor |
| Cena 3D da abertura | [Unicorn Studio](https://www.unicorn.studio/), SDK oficial `unicornstudio` 2.6.6 (MIT), em `js/unicorn/` | Efeito do capacete que reage ao cursor |
| Dados | Python 3 com `requests` e `PyYAML` | Baixar, ler e consolidar as corridas |
| Fonte dos dados | [f1db](https://github.com/f1db/f1db) (CC BY 4.0) | Resultados oficiais de 1984 a 1994 |
| Tipografia | Archivo (variável, larguras 62 a 125) e Instrument Serif itálico, ambas SIL OFL, em `fonts/` | Títulos grandes e textos de apoio |
| Idiomas | Dicionário PT/EN no `main.js`, atributos `data-i18n` | Troca de idioma sem recarregar |
| Hospedagem | GitHub Pages | Publicação |
| Ferramentas | Git e GitHub; Playwright para gerar os prints | Versionamento e capturas |

## Como rodar

Não precisa instalar nada. Na pasta do projeto:

```bash
python -m http.server 8000
```

Abra http://localhost:8000. Abrir o `index.html` direto no navegador (`file://`) não funciona, porque o site usa módulos JavaScript e máscaras de imagem, que exigem um servidor.

## Estrutura do projeto

```
senna/
├── index.html          # página única, todas as seções
├── style.css           # estilos
├── main.js             # idiomas, volta de Mônaco, análises, rastro do cursor
├── data/senna.js       # dados já consolidados (window.SENNA)
├── dados/              # scripts Python que geram os dados
│   ├── fetch.py        # baixa as corridas do f1db
│   ├── load.py         # lê e normaliza os arquivos
│   └── build.py        # calcula os totais e gera senna.json
├── js/unicorn/         # SDK do Unicorn Studio (MIT)
├── fonts/              # Archivo e Instrument Serif, com as licenças
├── img/                # fotos, capacetes e assinatura
└── docs/               # capa e prints do README
```

## Como os dados chegam ao site

1. `fetch.py` baixa, do repositório do f1db, os resultados de cada Grande Prêmio de 1984 a 1994 (176 corridas).
2. `load.py` lê os arquivos YAML e padroniza grid, chegada, abandono e equipe.
3. `build.py` calcula por temporada vitórias, poles, pódios e largadas dele e do Prost, o confronto direto e as edições de Mônaco, e grava o `senna.json`.
4. O conteúdo do `senna.json` é colocado em `data/senna.js` como `window.SENNA = {...}`, que o site carrega sem precisar de servidor de dados.

Para refazer (os scripts usam caminhos relativos, então rode de dentro de `dados/`):

```bash
pip install requests pyyaml
cd dados
python fetch.py
python build.py
```

Os totais batem com os números conhecidos: 162 largadas, 41 vitórias, 65 poles e 80 pódios.

## Decisões e limites

- **Soberania na chuva.** O f1db não tem dados de clima. Usei os totais e o critério do site [ayrton-senna.com](https://ayrton-senna.com/records/): 21 corridas molhadas ou parcialmente molhadas, 13 vitórias e 15 pódios. A tabela lista as 18 corridas que consegui identificar uma a uma (as 13 vitórias, mais Adelaide 1989, Barcelona 1992, Ímola 1993, Mônaco 1984 e Canadá 1989). As outras 3 da contagem não têm lista pública. As 13 vitórias foram conferidas contra o f1db.
- **Velocímetro.** A velocidade é simulada a partir da curvatura do traçado, e o próprio site avisa isso ("vel. simulada"). Não é telemetria real.
- **Traçado de Mônaco.** É um desenho esquemático, feito a partir do contorno de um mapa do circuito. Serve para contar a volta, não para medir distâncias.
- **Volta da pole de 1988.** O tempo (1:23.998) e a diferença para o Prost (1:25.425, 1,427 s) são reais. Os cinco trechos de texto acompanham o que ele mesmo contou sobre aquela volta.
- **Senna vs. Prost.** Só entram os anos em que os dois correram. Em 1988 e 1989 eram companheiros de equipe; em 1992 e 1994 o Prost não correu.
- **Mônaco 1994.** Fica de fora das análises de Mônaco: ele não largou naquela edição.
- **Marca d'água.** A cena da abertura está no plano gratuito do Unicorn Studio, que exibe a marca do serviço.
- **Capacetes de 1990 e 1991.** Ainda são provisórios.

## Publicar no GitHub Pages

1. No repositório, abra Settings, Pages.
2. Em *Build and deployment*, escolha *Deploy from a branch*.
3. Selecione a branch `main` e a pasta `/ (root)`, e salve.
4. Em alguns minutos o site fica em `https://luanchr.github.io/senna/`.

## Créditos e aviso

- Resultados: [f1db](https://github.com/f1db/f1db), licença CC BY 4.0.
- Totais da chuva: [ayrton-senna.com](https://ayrton-senna.com/records/); Mônaco 1984 e Canadá 1989 confirmados na Wikipédia.
- Fontes: Archivo e Instrument Serif, SIL Open Font License (licenças em `fonts/`).
- SDK da cena de abertura: Unicorn Studio, licença MIT.

Projeto independente, feito como homenagem e sem fins comerciais. As fotografias, o capacete e a assinatura pertencem aos seus titulares. Não há ligação com a família Senna, o Instituto Ayrton Senna ou a Fórmula 1. Se você é titular de alguma imagem e quer que ela seja retirada, abra uma issue.

Feito por Luan Christian ([GitHub](https://github.com/LuanCHR) · [LinkedIn](https://www.linkedin.com/in/luan-christian-silva/)).
