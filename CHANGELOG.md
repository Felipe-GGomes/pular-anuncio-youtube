# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/), versionamento [SemVer](https://semver.org/lang/pt-BR/).

## [1.1.0] - 2026-12-23
### Adicionado
- Ícones da extensão (16, 32, 48 e 128 px) e imagem para o README.
- Versão exibida no popup, lida direto do manifest.
- README, CHANGELOG, LICENSE e .gitignore para publicação no GitHub.

## [1.0.1] - 2026-12-11
### Corrigido
- Checagem de visibilidade do botão de pular, que falhava em botões com posição fixa.
- Clique agora simula eventos de mouse completos, pois o YouTube às vezes ignora o `.click()` simples.
- Detecção de anúncio mais ampla e mais seletores para o botão de pular.

## [1.0.0] - 2026-12-11
### Adicionado
- Clique automático em "Pular anúncio".
- Aceleração e mute de anúncios sem botão.
- Popup com liga/desliga e contador.
