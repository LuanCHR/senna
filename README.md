<p align="center">
  <img src="docs/capa-A.png" alt="SENNA, em amarelo, com as listras verde e azul" width="100%">
</p>

<p align="center">Uma homenagem contada em resultados, 1984 a 1994</p>

# Senna: uma homenagem em dados

Site de portfólio, estático e sem dependências de build, que conta a carreira de Ayrton Senna (1984 a 1994) pelos resultados das corridas. A parte visual é de homenagem: tipografia grande, scroll que conta uma volta e um rastro de cursor nas cores do capacete. A parte de dados é Python: um script baixa as corridas, confere os totais e gera o arquivo que o site lê.

## O que tem no site

- **Abertura** com o retrato dele e uma cena criada no Unicorn Studio, em que o cursor revela o capacete.
- **Títulos mundiais** (1988, 1990 e 1991), com a foto da época aparecendo ao passar o cursor.
- **Capacetes** de cada temporada.
- **Assinatura** desenhada com o scroll.
- **A volta da pole em Mônaco, 1988**: o scroll percorre o traçado, o velocímetro acompanha e o nome SENNA entra no final.
- **Quatro análises com seletor de ano**: Rain Master, Senna vs. Prost, The Qualifying King e O Rei de Mônaco.
- Versão em português e em inglês.

| | |
|---|---|
| ![Títulos mundiais](docs/screenshots/01-titulos.png) | ![Capacetes](docs/screenshots/02-capacetes.png) |
| ![Assinatura](docs/screenshots/03-assinatura.png) | ![Volta da pole](docs/screenshots/04-volta-da-pole.png) |
| ![SENNA no final da volta](docs/screenshots/05-senna-final.png) | ![Senna vs. Prost](docs/screenshots/06-senna-vs-prost.png) |
| ![The Qualifying King](docs/screenshots/07-qualifying-king.png) | ![O Rei de Mônaco](docs/screenshots/08-rei-de-monaco.png) |

## Como rodar

Não precisa instalar nada. Na pasta do projeto:

```bash
python -m http.server 8000
```

e abra http://localhost:8000. Abrir o `index.html` direto no navegador não funciona, porque o site usa módulos e máscaras que exigem um servidor local.

## Os dados

Os resultados vêm do banco aberto [f1db](https://github.com/f1db/f1db) (CC BY 4.0). A pasta `dados/` tem os scripts:

```bash
pip install requests pyyaml
python dados/fetch.py   # baixa as 176 corridas de 1984 a 1994
python dados/build.py   # gera senna.json, que vira data/senna.js
```

Os totais batem com os números conhecidos: 41 vitórias, 65 poles e 80 pódios.

**Limites que vale conhecer**

- A seção Rain Master usa os totais e o critério do site [ayrton-senna.com](https://ayrton-senna.com/records/): 21 corridas molhadas ou parcialmente molhadas, 13 vitórias e 15 pódios. O f1db não tem dados de clima. A tabela lista as 18 corridas que consegui identificar uma a uma; as outras 3 dessa contagem não têm lista pública.
- A velocidade do velocímetro e o traçado de Mônaco são ilustrativos. O traçado é um desenho esquemático, e a velocidade é simulada a partir das curvas dele.
- Na comparação com o Prost entram só os anos em que os dois correram (1984 a 1991 e 1993).

## Tecnologias

HTML, CSS e JavaScript puros; Python (requests e PyYAML) para os dados; [Unicorn Studio](https://www.unicorn.studio/) para a cena da abertura (SDK oficial, em `js/unicorn/`, licença MIT). Fontes: Archivo e Instrument Serif (SIL Open Font License, em `fonts/`).

## Créditos e aviso

Projeto independente, feito como homenagem e sem fins comerciais. As fotografias, o capacete e a assinatura pertencem aos seus titulares; não há ligação com a família Senna, o Instituto Ayrton Senna ou a Fórmula 1. Se você é titular de alguma imagem e quer que ela seja retirada, abra uma issue.

Feito por Luan Christian ([GitHub](https://github.com/LuanCHR) · [LinkedIn](https://www.linkedin.com/in/luan-christian-silva/)).
