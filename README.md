# Wallancy Raniery — página artística

Página oficial de apresentação musical de Wallancy Raniery, publicada como site estático no GitHub Pages.

**Acesse:** [wallancyraniery.github.io/musica](https://wallancyraniery.github.io/musica/)

## Conceito

A página funciona como um palco: a luz acompanha as fotografias e as seções. A experiência preserva a identidade visual e os textos autorais do artista, sem depender de frameworks JavaScript ou serviços de backend.

A paleta utiliza carvão (`#242823`), creme (`#DDD4C2`) e laranja (`#F57A08`), este último inspirado na correia do violão. A tipografia Fraunces Black é carregada localmente. A iluminação da seção de shows utiliza o verde `#1CCD5B`, associado à fotografia do público.

## Funcionalidades

- Navegação por seções e abertura com fotografia e identidade tipográfica.
- Player próprio com prévia silenciosa, controle de reprodução, áudio e progresso.
- Frase autoral com iluminação associada à rolagem.
- Galeria horizontal interativa, com destaque da fotografia central e luz dinâmica.
- Formulário de contato para shows, que prepara uma mensagem para abertura no WhatsApp. Não efetua reserva, pagamento ou envio automático.
- Metadados Open Graph e Twitter Card, ícones e fonte local.
- Layout responsivo e estilos para a preferência `prefers-reduced-motion`.

## Estrutura

```text
musica/
├── index.html       # Estrutura, conteúdo, metadados e formulário
├── style.css        # Layout, identidade visual, luz e responsividade
├── script.js        # Player, galeria, iluminação e contato
├── fontes/          # Fonte local e respectiva licença
├── midia/           # Fotografias, vídeo, capa e ícones
├── .gitignore       # Arquivos locais excluídos do versionamento
└── README.md
```

## Executar localmente

Não há dependências de aplicação a instalar ou etapa de build. Para testar em um servidor HTTP local, utilize Python 3 na raiz do repositório:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

No Windows, se Python estiver disponível pelo launcher:

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Acesse `http://127.0.0.1:8000/`. Encerre o servidor com `Ctrl+C`.

## Publicação

A versão pública utiliza GitHub Pages. Alterações destinadas à publicação são versionadas na branch `main`, conforme a configuração de publicação do repositório. Consulte [GitHub Actions](https://github.com/wallancyraniery/musica/actions) para acompanhar a execução e valide a página após o deploy. Prévias de compartilhamento podem permanecer em cache em serviços externos.

## Validação

Antes de publicar uma alteração, conferir:

- layout em 360, 390 e 1366 pixels de largura, além de navegação e enquadramento das fotografias;
- controles do vídeo, navegação por teclado e preferência de movimento reduzido;
- carregamento das mídias, funcionamento da galeria e erros no console;
- campos de contratação e conteúdo da mensagem gerada, sem enviar mensagem de teste real;
- metadados e links da versão publicada.

A lista é um procedimento de revisão, não uma declaração de certificação de acessibilidade, cobertura automatizada ou auditoria de desempenho. Não há suíte automatizada versionada no estado inspecionado.

## Créditos fotográficos

| Fotografia | Crédito |
| --- | --- |
| Abertura, foto roxa e público | Bruna Mota |
| Sorriso | Nino Rezende |
| Afro Braz | Thiago Lima |
| Serra | Kaique Pereira |

Os créditos correspondem aos identificados na página. A fotografia anterior de palco permanece no diretório de mídia; a presença de um arquivo no repositório não significa que ele esteja exibido na interface.

## Direitos e licença

A fonte Fraunces possui sua própria licença SIL Open Font License, disponível em [`fontes/OFL.txt`](fontes/OFL.txt). Essa licença não se estende às fotografias, ao vídeo ou aos demais arquivos do site.

O repositório não contém uma licença geral de código. A disponibilização pública não representa autorização geral de reprodução, redistribuição ou exploração das mídias; os respectivos direitos permanecem com seus titulares.

## Responsável

Wallancy Raniery — [GitHub](https://github.com/wallancyraniery) · [Instagram](https://instagram.com/wallancy_raniery)
