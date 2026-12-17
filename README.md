# Arquivo de Lore de AQW (site para o GitHub Pages)

Site estático, em português, com os e-books de lore de **AdventureQuest Worlds**: uma estante de livros na página inicial, leitura online de cada volume e os PDFs.

Toda a lore vem dos arquivos dos volumes em `/workspace/ebooks/`, que por sua vez vêm da **AQW Wiki (aqwwiki.wikidot.com)** e das **Design Notes do aq.com**. O gerador não escreve lore: ele só converte o `content.md` de cada volume em páginas web.

## O que tem no site

| Página | O que é |
|---|---|
| `index.html` | Início: a estante. Prateleira *Crônicas do Caos* (Vol. 1 Escherion, Vol. 2 Xing & Xang e as lombadas seladas dos próximos Lordes, na ordem oficial) e prateleira *Volumes avulsos* (Nulgath). Cada livro aparece pela lombada; ao passar o mouse (ou tocar, no celular) ele sai da estante e mostra a capa; clicar abre o livro |
| `volumes/<volume>/index.html` | O livro inteiro para ler online, com sumário fixo, cores do volume e botões para abrir/baixar o PDF |
| `pdf/` | Os PDFs dos volumes |

Pense no site como uma biblioteca: a página inicial é a estante, e cada livro, quando aberto, vira a página de leitura (com as fontes e créditos no fim, como no PDF). O rodapé de todas as páginas credita a AQW Wiki e as Design Notes do aq.com.

## Estrutura das pastas

```
/workspace/aqw-lore-site-src/     <- "a cozinha": onde o site é preparado
  gerar_site.py                   <- gera o site inteiro
  validar_site.py                 <- confere links, imagens, PDFs e tamanhos
  site.json                       <- lista de volumes, séries e "próximos volumes"
  assets/                         <- CSS, JavaScript, ícone e fontes (woff2)
  README.md                       <- este arquivo (também é copiado para o site)

/workspace/aqw-lore-site/         <- "o prato pronto": é isto que vai para o GitHub
  index.html  .nojekyll  README.md
  assets/  pdf/  volumes/escherion/  volumes/xing-xang/  volumes/nulgath/
```

Todos os caminhos são **relativos**, então o site funciona tanto em `https://<usuario>.github.io/` quanto em `https://<usuario>.github.io/<repositorio>/`. O arquivo `.nojekyll` avisa o GitHub para publicar os arquivos como estão.

## Gerar de novo (depois de mudar um volume)

```bash
cd /workspace/aqw-lore-site-src
# só na primeira vez, ou se a pasta .venv sumir:
python3 -m venv .venv && .venv/bin/pip install markdown pillow pypdf fonttools brotli
.venv/bin/python gerar_site.py      # recria /workspace/aqw-lore-site (preserva uma pasta .git, se existir)
.venv/bin/python validar_site.py    # tem que terminar com "Links quebrados: 0"
```

Para ver no seu computador antes de publicar: `cd /workspace/aqw-lore-site && python3 -m http.server 8000` e abra http://localhost:8000.

## Adicionar um volume novo (ex.: Vol. 3, Vath)

1. Faça o volume como de costume em `/workspace/ebooks/lords-of-chaos/vol03-vath/` (`volume.json`, `content.md`, `img/raw/`, `img/cover.png`) e gere o PDF com o template.
2. Em `site.json`, acrescente uma linha em `"volumes"`:
   ```json
   {"slug": "vath", "series": "cronicas-do-caos", "folder": "lords-of-chaos/vol03-vath", "pdf": "lords-of-chaos/vol03-vath.pdf", "pdf_name": "cronicas-do-caos-vol03-vath.pdf"}
   ```
3. Ainda em `site.json`, apague o Vath da lista `"upcoming"` da série (é ela que desenha as lombadas seladas "Em breve").
4. Rode `gerar_site.py` e `validar_site.py`. Pronto: o volume entra na estante com a lombada nas cores do seu `volume.json` e ganha a página de leitura.

Para um volume avulso novo, use `"series": "avulsos"`. Uma série nova pode ser criada em `"series"`.

O que o gerador entende no `content.md` (as mesmas diretivas do template do PDF): `@chapter`, `@figure`, `@break`, `:::callout`, `:::dialogue`, `:::guide`, `:::sources` e `:::front` (do qual usa só o texto "Sobre este livro"). As ilustrações abrem ampliadas ao clicar.

## Publicar no GitHub Pages

**Opção A: pelo site do GitHub (sem instalar nada)**
1. Em github.com, crie um repositório novo (ex.: `aqw-lore`), público.
2. Clique em **Add file > Upload files** e arraste o **conteúdo** da pasta `aqw-lore-site` (ou descompacte o `aqw-lore-site.zip` e arraste o que tem dentro). O `index.html` precisa ficar na raiz do repositório. Dica: o arquivo `.nojekyll` começa com ponto e pode ficar escondido; se ele não subir, crie pelo botão **Add file > Create new file** com o nome `.nojekyll` e conteúdo vazio.
3. Vá em **Settings > Pages**, em *Build and deployment* escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**, e salve.
4. Em um ou dois minutos o site fica em `https://<seu-usuario>.github.io/aqw-lore/`.

**Opção B: pelo terminal (git)**
```bash
cd /workspace/aqw-lore-site
git init -b main
git add -A && git commit -m "Arquivo de Lore de AQW"
git remote add origin https://github.com/<seu-usuario>/aqw-lore.git
git push -u origin main
```
Depois ative o Pages como no passo 3 acima. Para atualizar: gere de novo, `git add -A && git commit -m "atualiza" && git push`.

## Tamanho

Cerca de 14,5 MB no total; o maior arquivo é um PDF de ~3,5 MB. Bem abaixo dos limites do GitHub (100 MB por arquivo) e do GitHub Pages (1 GB por site).

## Direitos

Obra de fã, pessoal e sem fins comerciais. *AdventureQuest Worlds*, personagens, mapas, itens, falas e imagens pertencem à Artix Entertainment, LLC. Imagens obtidas na comunidade AQW Wiki. Fontes tipográficas sob a SIL Open Font License.
