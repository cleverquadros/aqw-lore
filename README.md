# Arquivo de Lore de AQW (site para o GitHub Pages)

Site estático, em português, com os e-books de lore de **AdventureQuest Worlds**: leitura online, PDFs, curiosidades, galeria e fontes.

Toda a lore vem dos arquivos dos volumes em `/workspace/ebooks/`, que por sua vez vêm da **AQW Wiki (aqwwiki.wikidot.com)** e das **Design Notes do aq.com**. O gerador não escreve lore: ele só converte o `content.md` de cada volume em páginas web.

## O que tem no site

| Página | O que é |
|---|---|
| `index.html` | Início: a série *Crônicas do Caos* (Vol. 1 Escherion, Vol. 2 Xing & Xang e os próximos Lordes na ordem oficial) e o volume avulso *Nulgath* |
| `volumes/<volume>/index.html` | O livro inteiro para ler online, com sumário fixo, cores do volume e botões para abrir/baixar o PDF |
| `curiosidades.html` | Todas as caixas *Nota do Cronista* e as *Lacunas e conflitos* das Notas de Pesquisa, com filtro por volume, tema e busca |
| `galeria.html` | Todas as imagens dos livros com as legendas originais; clique para ampliar (setas do teclado navegam) |
| `fontes.html` | A lista de fontes e créditos de cada volume, como consta nos livros |
| `pdf/` | Os PDFs dos volumes |

Pense no site como uma "estante": cada volume é uma prateleira com o livro (página de leitura), o PDF, as fotos (galeria) e as notas de rodapé (curiosidades).

## Estrutura das pastas

```
/workspace/aqw-lore-site-src/     <- "a cozinha": onde o site é preparado
  gerar_site.py                   <- gera o site inteiro
  validar_site.py                 <- confere links, imagens, PDFs e tamanhos
  site.json                       <- lista de volumes, séries e "próximos volumes"
  assets/                         <- CSS, JavaScript, ícone e fontes (woff2)
  README.md                       <- este arquivo (também é copiado para o site)

/workspace/aqw-lore-site/         <- "o prato pronto": é isto que vai para o GitHub
  index.html  curiosidades.html  galeria.html  fontes.html  .nojekyll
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
3. Ainda em `site.json`, apague o Vath da lista `"upcoming"` da série.
4. Rode `gerar_site.py` e `validar_site.py`. Pronto: o volume aparece no início, ganha página de leitura, entra na galeria, nas curiosidades e nas fontes.

Para um volume avulso novo, use `"series": "avulsos"`. Uma série nova pode ser criada em `"series"`.

O que o gerador entende no `content.md` (as mesmas diretivas do template do PDF): `@chapter`, `@figure`, `@break`, `:::callout`, `:::dialogue`, `:::guide`, `:::sources` e `:::front` (do qual usa só o texto "Sobre este livro"). As caixas `:::callout` viram cartões em Curiosidades; os itens da seção **"## Lacunas e conflitos encontrados"** do Apêndice B também. As figuras e as imagens de abertura de capítulo vão para a Galeria com a legenda do livro.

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

Cerca de 17 MB no total; o maior arquivo é um PDF de ~3,5 MB. Bem abaixo dos limites do GitHub (100 MB por arquivo) e do GitHub Pages (1 GB por site).

## Direitos

Obra de fã, pessoal e sem fins comerciais. *AdventureQuest Worlds*, personagens, mapas, itens, falas e imagens pertencem à Artix Entertainment, LLC. Imagens obtidas na comunidade AQW Wiki. Fontes tipográficas sob a SIL Open Font License.
