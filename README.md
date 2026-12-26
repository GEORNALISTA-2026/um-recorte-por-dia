# UM CLICK POR DIA

Álbum digital de memórias para 2027, em formato de calendário de mesa.

## Conceito

O calendário é o índice principal do álbum. Os registros diários são livres: não há desafios obrigatórios nem tema definido para cada data. O usuário escolhe o que merece ser lembrado, adiciona uma fotografia em formato de selo postal e escreve uma legenda.

## Funcionalidades

- Calendário mensal de janeiro a dezembro de 2027, um mês por página.
- Toque em qualquer dia para abrir a página individual e registrar uma fotografia e uma legenda.
- Fotos com moldura de selo postal perfurada.
- Suporte a JPEG, PNG e conversão local de HEIC/HEIF quando o conversor puder ser carregado.
- Duas páginas temáticas opcionais: Pessoas e afetos; Lugares e descobertas. Cada uma tem seis espaços para fotografias.
- Páginas extras livres. Páginas já criadas na versão anterior continuam guardadas.
- Compartilhamento de calendário mensal, mosaico de lembranças e Story/Status vertical.
- Em dezembro, compartilhamento de uma retrospectiva visual de todo o ano.
- PDF Calendário (12 páginas mensais) e PDF Álbum de Memórias (capa, calendário, dias registrados, temas e páginas extras).
- Backup e restauração em JSON.
- PWA instalável, com cache offline básico.

## Publicar no GitHub Pages

O repositório deve publicar a branch principal e a pasta `/(root)` em **Settings → Pages**. Acesse a URL HTTPS no celular e use a opção do navegador para instalar/adicionar à tela inicial.

## Armazenamento e privacidade

Fotografias e legendas ficam no IndexedDB do navegador no próprio dispositivo. Não existe conta nem sincronização automática. Faça backups periódicos; limpar os dados do navegador pode apagar o conteúdo local.

A conversão HEIC/HEIF é executada no próprio navegador. A biblioteca de conversão é carregada do jsDelivr quando necessário; as fotos selecionadas não são enviadas ao serviço.

## Atualização da versão anterior

A versão nova mantém o mesmo nome e versão do banco IndexedDB e os mesmos armazenamentos (`days` e `freePages`). Portanto, as fotografias e legendas diárias existentes continuam disponíveis. Páginas livres antigas também permanecem na seção **Páginas extras**.
