<div align="center">

<img src="public/brand/logo.png" alt="Cozinhe Comigo" width="420" />

### 🍳 um joguinho de cozinha no navegador, com receitas de verdade 🍰

<sub>React · Vite · three.js · receitas da <a href="https://dummyjson.com/docs/recipes">DummyJSON</a></sub>

<br />

<img src="docs/readme/tela-inicial.jpg" alt="Tela inicial com os pedidos do dia" width="860" />

</div>

<br />

## 🧑‍🍳 Como é

Você escolhe um pedido do dia, folheia a receita no caderninho e vai para a cozinha.
Cada passo da receita vira um minijogo de gesto em 3D: passar o molho, regar o azeite, fatiar, despejar o shoyu, esperar o forno.
No fim, a avaliação sai em estrelinhas ⭐⭐⭐.

<div align="center">

<img src="docs/readme/caderno.jpg" alt="Caderno de receitas aberto na pizza margherita" width="620" />
<img src="docs/readme/pedido.jpg" alt="Cartão de novo pedido" width="230" />

</div>

## 🎮 Na cozinha

<table align="center">
  <tr>
    <td align="center"><img src="docs/readme/feira.jpg" width="260" /><br /><sub>🧺 escolher na feira</sub></td>
    <td align="center"><img src="docs/readme/molho.jpg" width="260" /><br /><sub>🍅 espalhar o molho</sub></td>
    <td align="center"><img src="docs/readme/cobertura.jpg" width="260" /><br /><sub>🫒 regar e cobrir</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/readme/forno.jpg" width="260" /><br /><sub>🔥 de olho no forno</sub></td>
    <td align="center"><img src="docs/readme/fatiar-pizza.jpg" width="260" /><br /><sub>🍕 fatiar a pizza</sub></td>
    <td align="center"><img src="docs/readme/fatiar-carne.jpg" width="260" /><br /><sub>🔪 cortar a carne</sub></td>
  </tr>
</table>

<div align="center">
<img src="docs/readme/shoyu.jpg" alt="Despejando shoyu na tigela" width="400" />
<br /><sub>🥢 um fio de shoyu, sem afogar</sub>
</div>

## 🌍 Cardápio

| | Receita | De onde vem |
|:-:|---|---|
| 🥦 | Carne com brócolis no wok | 🇨🇳 China |
| 🍕 | Pizza margherita | 🇮🇹 Itália |
| 🥭 | Frango com salsa de manga | 🇲🇽 México |
| 🥛 | Lassi de manga | 🇮🇳 Índia |
| ☕ | Tiramisù | 🇮🇹 Itália |
| 🍋 | Caipirinha | 🇧🇷 Brasil |

As outras receitas da API ficam na aba **Catálogo**; um botão troca tudo entre 🇧🇷 português e 🇺🇸 inglês e outro acende a cozinha noturna 🌙.

## 🧸 Modelinhos 3D

Tudo o que fica parado na cena (ingredientes, utensílios, pratos prontos) é modelado no Blender por script, com orçamento de triângulos pensado para rodar leve no navegador.
O que muda durante o minijogo (massa que abre, queijo que derrete, líquido que enche) é feito em código.

<div align="center">
<img src="docs/readme/modelos-prato.jpg" alt="Bife a cavalo com brócolis" width="760" />
</div>

<table align="center">
  <tr>
    <td align="center"><img src="docs/readme/modelos-ingredientes.jpg" width="380" /><br /><sub>🥩 ingredientes</sub></td>
    <td align="center"><img src="docs/readme/modelos-utensilios.jpg" width="380" /><br /><sub>🍳 utensílios</sub></td>
  </tr>
</table>

Com o jogo rodando, a vitrine completa fica em [`/modelos-3d.html`](public/modelos-3d.html).
O passo a passo da modelagem está em [docs/cozinha/pipeline-blender.md](docs/cozinha/pipeline-blender.md).

## 🥄 Para rodar

```bash
npm install
```

```bash
npm run dev
```

Abra o endereço que aparecer (normalmente http://localhost:5173). Coloque `?speed=4` no fim para as animações correrem mais rápido.

```bash
npm test
```

```bash
npm run build
```

## 📒 Cantinho dos docs

- [docs/ideia.md](docs/ideia.md): a ideia do projeto
- [docs/receitas.md](docs/receitas.md): as 50 receitas da API
- [docs/cozinha/](docs/cozinha/): estações, preparo, ingredientes e modelos
- [docs/inspiracao/](docs/inspiracao/): referências do gênero

<br />

<div align="center">
<sub>🍓 receitas da DummyJSON · logo desenhada com o Gemini · feito com carinho para a faculdade 🍓</sub>
</div>
