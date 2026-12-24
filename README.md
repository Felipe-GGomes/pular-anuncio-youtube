<p align="center">
  <img src="docs/icon.png" width="120" alt="Ícone do Pular Anúncio">
</p>

# Pular Anúncio

Extensão para navegadores Chromium (Opera, Chrome, Edge, Brave) que pula anúncios do YouTube automaticamente, inclusive quando o vídeo está no popup/Picture-in-Picture.

## O que faz

- Clica sozinha no botão "Pular anúncio" assim que ele aparece.
- Fecha os banners de anúncio que ficam por cima do vídeo.
- Em anúncios sem botão de pular, muta e acelera até o fim, depois devolve o áudio e a velocidade normais.
- Popup da extensão com interruptor de liga/desliga, opção de acelerar anúncios sem botão e contador de anúncios pulados.

## Demonstração

<img src="docs/demo.png" width="288" alt="Popup da extensão com os interruptores e o contador de anúncios pulados">

## Instalação (modo desenvolvedor)

1. Baixe ou clone este repositório.
2. Abra `opera://extensions` (ou `chrome://extensions`, `edge://extensions`).
3. Ative o **Modo desenvolvedor**.
4. Clique em **Carregar sem pacote** e escolha a pasta do projeto.
5. Recarregue (F5) as abas do YouTube que já estavam abertas.

## Estrutura

```
manifest.json   configuração da extensão (Manifest V3)
content.js      lógica que roda nas páginas do YouTube
popup.html/js   popup com os controles e o contador
icons/          ícones da extensão
docs/           imagem usada neste README
```

## Versionamento

O projeto segue [SemVer](https://semver.org/lang/pt-BR/). O histórico está no [CHANGELOG](CHANGELOG.md). Para lançar uma nova versão, atualize o campo `version` do `manifest.json`, registre no CHANGELOG e crie a tag `vX.Y.Z`.

## Observações

O YouTube muda os nomes das classes dos botões de vez em quando. Se a extensão parar de pular, ajuste a lista `SKIP_SELECTORS` em `content.js`.

## Licença

MIT. Veja o arquivo [LICENSE](LICENSE).
