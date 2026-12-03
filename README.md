# PhiComp — Filosofia & Computação · UFMS

Site institucional (página de chamariz) do **PhiComp**, grupo de pesquisa e estudos que une
Filosofia e Computação na Universidade Federal de Mato Grosso do Sul — FACOM / FACH,
Campo Grande — MS.

> Feito em **HTML, CSS e JavaScript puro**, sem dependências nem build.
> Basta abrir `index.html` ou servir a pasta com qualquer servidor estático.

---

## Estrutura

```
PhiComp_site/
├── index.html          Página única: hero, manifesto, sobre, encontros,
│                       XIV Semana, bibliografia, leituras e como participar
├── css/
│   ├── fonts.css       @font-face das fontes auto-hospedadas
│   └── style.css       sistema de design completo
├── js/main.js          menu, link ativo por seção, revelação ao rolar
└── assets/
    ├── marca-branca.webp / marca-escura.webp   logo (φ + circuitos + nome) com fundo transparente
    ├── marca-simbolo.webp                      só o símbolo, recortado p/ a marca da navegação
    ├── logo-1..4.webp                          versões originais do Drive
    ├── encontro-1..3.webp                      pôsteres dos encontros
    ├── banner-facom.webp / og-banner.jpg       banner com citações (+ imagem p/ redes)
    ├── favicon.svg                             φ minúsculo branco sobre roxo
    ├── logos/                                  logos institucionais (seção "Quem somos", todos em branco):
    │   ├── ufms.webp       UFMS — marca "vazada" oficial (Drive público da UFMS), branqueada
    │   ├── facom.webp      FACOM — Grafo de Petersen em branco
    │   └── ppgfil.webp     PPgFil — logo do site do programa, branqueada
    ├── original/*.png                          PNGs de alta qualidade (fonte, não usados na página)
    ├── fonts/*.woff2                           Space Grotesk, Inter, Newsreader, JetBrains Mono
    └── icons/*.svg                             Instagram, WhatsApp, Discord, Drive, Notion
```

## Rodando localmente

```bash
# opção 1 — servidor estático
python3 -m http.server 8765
# depois abra http://localhost:8765/

# opção 2 — simplesmente abrir o arquivo
xdg-open index.html
```

## Publicando (GitHub Pages)

1. Crie um repositório e envie a pasta:

   ```bash
   git init
   git add .
   git commit -m "Site PhiComp"
   git branch -M main
   git remote add origin https://github.com/USUARIO/phicomp-site.git
   git push -u origin main
   ```

2. Em **Settings → Pages**, escolha `Deploy from a branch` → `main` / `(root)`.
3. O site fica em `https://USUARIO.github.io/phicomp-site/`.

Alternativas: Netlify, Vercel, Cloudflare Pages — todos gratuitos e sem configuração.

## Identidade visual

Extraída do material do próprio grupo (pasta *Identidade Visual* no Drive):

| Elemento | Valor |
| --- | --- |
| Marca | φ (phi) mesclado a trilhas de circuito |
| Roxo principal | `#7B2CBF` · `#6A1B9A` |
| Lavanda | `#C77DFF` |
| Periwinkle (fim do gradiente) | `#A9B8E8` |
| Fundo | `#0A0611` (quase preto arroxeado) |
| Gradiente | `linear-gradient(100deg, #7B2CBF, #C77DFF, #A9B8E8)` |
| Display / texto | Space Grotesk / Inter |
| Citações (filosofia) | Newsreader *itálico* |
| Código (hero) | JetBrains Mono |

## Links oficiais usados no site

- Instagram: <https://www.instagram.com/phicomp_ufms/>
- WhatsApp: <https://gqr.sh/RXbR>
- Discord: <https://discord.gg/EBhRKHYx>
- Google Drive: <https://drive.google.com/drive/folders/13mE6DJsuRCo8AhXj7Nbv9KXm-p5EXtr4>
- Notion / Apresentação: <https://phicomp.notion.site/PhiComp-29dfc79e2ac9804c831ddb591c4e9251>

## Créditos

Textos do manifesto, dos encontros e da bibliografia retirados do material do PhiComp
(Notion “Boas-Vindas”, Drive e publicações no Instagram). Imagens: identidade visual
do próprio grupo. A marca da UFMS é a versão oficial “vazada” da pasta pública de logos
(<https://www.ufms.br/logos-ufms/>); a da FACOM (Grafo de Petersen) vem da arte oficial do
2º Encontro, na mesma versão monocromática usada pelos cartazes; a do PPgFil é o logo
oficial do site do programa. Os três aparecem na seção “Quem somos”, recortados das
margens transparentes para que o espaçamento entre eles seja uniforme. Links oficiais:
`ufms.br`, `facom.ufms.br` e `ppgfil-fach.ufms.br`. Fontes sob licença SIL Open Font
License.
