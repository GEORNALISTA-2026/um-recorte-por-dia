# Um Recorte por Dia

Primeiro protótipo de um livro digital de memórias com 365 desafios diários.

## O que já funciona

- Capa ilustrada e navegação para o livro.
- Calendário mensal com seleção dos dias e miniaturas dos recortes já colados.
- 365 desafios diários em português. Os primeiros 24 preservam as propostas do material de referência.
- Editor de recorte: escolha uma foto, arraste para enquadrar, ajuste o zoom e gere um selo postal com meias-luas semicirculares recortadas nas quatro bordas e janela retangular central para a foto.
- Legenda pessoal em cada dia.
- 12 desafios especiais.
- Páginas livres com título, legenda e várias imagens, adicionadas uma de cada vez.
- Calendário fixo de 2027, de 1º de janeiro a 31 de dezembro (365 dias).
- Feriados nacionais e feriados locais do Rio de Janeiro/RJ destacados por categoria; pontos facultativos aparecem em cor separada.
- Backup e restauração dos dados em arquivo JSON.
- PWA instalável e cache básico para uso offline após a primeira visita.

## Como testar no computador

O app usa IndexedDB e Service Worker. Para testar como PWA, sirva esta pasta por HTTPS ou em `localhost`.

Com Python 3, dentro desta pasta:

```bash
python3 -m http.server 8000
```

Abra `http://localhost:8000` no navegador.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie todos os arquivos desta pasta para a raiz do repositório.
3. Em **Settings → Pages**, escolha a branch principal e a pasta `/ (root)`.
4. Acesse a URL publicada em HTTPS.
5. No celular, use **Adicionar à Tela de Início** (iOS/Safari) ou **Instalar app** (Android/Chrome), conforme o navegador.

## Importação de fotografias\n\nO editor tenta abrir imagens comuns diretamente e converte arquivos HEIC/HEIF para JPEG no próprio navegador. O conversor HEIC é carregado do jsDelivr na primeira utilização; quando o navegador está offline e o conversor ainda não foi armazenado no cache, a conversão pode não estar disponível. As fotografias não são enviadas ao serviço de conversão.\n\n## Armazenamento e privacidade

As fotos e os textos ficam no IndexedDB do navegador, neste dispositivo e neste perfil do navegador. Não existe conta, sincronização em nuvem ou envio automático das imagens. Limpar os dados do navegador pode apagar o livro, por isso o botão de backup deve ser usado periodicamente.

## Limitações conhecidas desta primeira versão

- A página livre recebe as fotos uma a uma, para que cada uma possa ser recortada individualmente.
- A edição permite arrastar e ajustar zoom; controles de rotação, filtros e colagem com várias fotos numa mesma página podem entrar numa próxima etapa.
- Exportação do álbum completo para PDF via janela de impressão do navegador. Escolha “Salvar como PDF”, papel A5, margens nenhuma e gráficos de plano de fundo ativados.
- Este protótipo não sincroniza o conteúdo entre aparelhos.


## Álbum 2027 e calendário

O livro abre em 1º de janeiro de 2027 e não permite trocar de ano. O calendário considera feriados nacionais e os feriados municipais/estaduais aplicáveis ao Rio de Janeiro/RJ. Os pontos facultativos previstos no calendário consultado ficam marcados separadamente e podem depender de decreto anual.

A navegação entre dias e meses usa uma animação de folha virando. A exportação organiza a capa, as 365 páginas diárias, os 12 desafios especiais e todas as páginas livres criadas pelo usuário em formato A5.

### Referências de calendário consultadas

- Governo do Estado do Rio de Janeiro / Rioprevidência, Plano de Trabalho Anual 2027, quadro “Feriados e pontos facultativos de 2027”: https://www.rj.gov.br/rioprevidencia/sites/default/files/arquivos_pagina_basica/CONAD%202027%20-%20Plano%20de%20Trabalho%20Anual.pdf
- INPI, Portaria INPI/PR nº 570, de 15 de dezembro de 2026, anexo de feriados regionais de 2027: https://www.gov.br/inpi/pt-br/central-de-conteudo/noticias/inpi-divulga-calendario-de-feriados-e-pontos-facultativos-regionais-de-2027/2026pr_570_divulga_os_dias_de_feriados_e_estabelece_os_dias_de_ponto_facultativo_regionais_no_ano_de_2027.pdf/@@download/file


## Moldura postal

As fotografias usam uma moldura branca em formato de selo, com perfurações semicirculares côncavas nas quatro bordas. A imagem fica em uma janela retangular central, deixando a margem de papel aparente. O padrão é compartilhado entre a página diária, miniaturas do calendário, páginas livres e PDF.

A moldura do selo também aparece na capa e nas miniaturas. A borda é formada por entalhes semicirculares transparentes; a foto ocupa a janela central, com margem de papel visível.
