# Portfólio de Rodrigo Pedroso

Site pessoal com meus projetos, experiência e formação: https://r0drigo-pedroso.github.io/Portfolio/

HTML, CSS e JavaScript puros, sem etapa de build e sem dependências externas em tempo de execução.

## Rodar localmente

Abra o `index.html` no navegador ou sirva a pasta:

```bash
python -m http.server 8000
```

## Estrutura

| Arquivo | Função |
| --- | --- |
| `index.html` | Todo o conteúdo do site |
| `404.html` | Página de erro do GitHub Pages |
| `assets/style.css` | Tokens de cor e tipografia (tema claro e escuro) e layout |
| `assets/theme.js` | Aplica o tema salvo antes da primeira pintura |
| `assets/main.js` | Troca de tema, menu no celular e seção atual |
| `assets/fonts/` | Archivo e IBM Plex Sans, com as licenças OFL |

O diagrama de cada projeto usa a classe `on` nas partes em que trabalhei. Ao alterá-lo, atualize também o texto `.sr` logo acima, lido por leitores de tela.

## Publicação

O GitHub Pages publica a raiz da branch `main`.
