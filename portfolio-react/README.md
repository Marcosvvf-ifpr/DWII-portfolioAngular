### Aula 29: o Portfolio publicado
​
Site: https://seu-usuario.github.io/2026-DWII-portfolio-angular/
​
O front publicado mora no GitHub Pages, que serve a pasta `docs/` deste repositorio. A API e o banco continuam
no Codespace: com o Codespace desligado, o site abre e avisa que nao conseguiu carregar os projetos.
​
Para publicar de novo depois de mudar o front:
​
    cd portfolio-react
    npm run publicar
    cd ..
    git add docs portfolio-react
    git commit -m "Publica o Portfolio"
    git push
​
Antes de mostrar o site para alguem: abrir o Codespace, subir o banco e a API, e por a porta 3000 em Public
(ela volta para Private quando o Codespace reinicia).