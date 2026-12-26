# UM CLICK POR DIA

Calendário visual e álbum digital de memórias para 2027. A proposta é simples: registrar livremente, com uma fotografia e uma legenda, algo que tenha marcado cada dia do ano.

## Experiência

- Capa com a identidade **UM CLICK POR DIA**.
- Calendário de mesa: um mês por página, com animação de virar folha.
- Cada dia abre uma página individual para fotografia e legenda. Não há desafios diários obrigatórios.
- Fotografias apresentadas em moldura de selo postal com bordas perfuradas.
- Progresso anual e mensal dos dias registrados.
- Feriados nacionais e feriados estaduais/municipais do Rio de Janeiro/RJ, com pontos facultativos identificados separadamente.
- Duas páginas temáticas opcionais: **Pessoas e afetos** e **Lugares e descobertas**.
- Coleções extras antigas preservadas.
- Compartilhamento de imagem do calendário mensal, mosaico de lembranças, Story vertical e retrospectiva anual. No mês de dezembro, o botão **Meu ano em imagens** reúne os 12 mini-calendários.
- Exportação do álbum completo em PDF A5: capa, 12 calendários mensais, 365 páginas diárias, duas páginas temáticas e coleções extras.
- Backup e restauração em JSON. Backups antigos do nome “Um Recorte por Dia” continuam aceitos.
- Importação de JPEG, PNG e outros formatos compatíveis com o navegador. Fotos HEIC/HEIF são convertidas localmente no navegador quando necessário.

## Publicar no GitHub Pages

1. Mantenha todos os arquivos na raiz do repositório.
2. Em **Settings → Pages**, selecione a branch `main` e a pasta `/(root)`.
3. Abra o endereço HTTPS publicado.
4. No celular, use **Adicionar à Tela de Início** (iPhone/Safari) ou **Instalar app** (Android/Chrome).

## Instalação após a mudança de nome

O nome do PWA foi alterado para **Um Click**. Alguns sistemas mantêm o nome da instalação anterior. Depois que a versão nova estiver publicada, atualize o aplicativo instalado; se o nome antigo continuar no ícone, remova apenas o atalho da tela inicial e adicione novamente pelo navegador. Isso não apaga os dados do IndexedDB, mas faça um backup por segurança antes de qualquer manutenção.

## Testar no computador

Com Python 3, dentro da pasta:

```bash
python3 -m http.server 8000
```

Abra `http://localhost:8000`. Para testar instalação PWA e Service Worker, use HTTPS ou localhost.

## Armazenamento e privacidade

Fotografias, legendas, páginas temáticas e coleções ficam no IndexedDB do navegador e neste dispositivo/perfil. Não existe sincronização em nuvem nem envio automático das fotografias. A conversão HEIC/HEIF ocorre no navegador; a biblioteca conversora pode ser baixada do jsDelivr, mas os arquivos de imagem não são enviados para um serviço de conversão. Faça backups periódicos em JSON.

**Importante:** não limpe os dados do navegador nem desinstale os dados do site sem antes exportar um backup.

## Compartilhamento

O botão **Compartilhar mês** oferece:
- Calendário mensal (4:5), com as fotografias posicionadas nos dias.
- Mosaico de lembranças (1:1).
- Story vertical (9:16).
- Retrospectiva do ano (12 mini-calendários), disponível também pelo botão especial de dezembro.

Em aparelhos e navegadores compatíveis, o app abre o menu nativo de compartilhamento. Caso o compartilhamento de arquivos não esteja disponível, é possível baixar o PNG e anexá-lo manualmente no WhatsApp, Instagram ou outro aplicativo.

## Estrutura de dados

O app mantém o mesmo banco IndexedDB e os mesmos object stores (`days` e `freePages`) da versão anterior. Os registros diários existentes não são apagados. As duas páginas temáticas são adicionadas como registros especiais no object store `freePages`, sem migração destrutiva.

## Calendário

Ano fixo: 2027, com 365 dias. O calendário apresenta feriados nacionais e os feriados locais aplicáveis ao Rio de Janeiro/RJ. Pontos facultativos ficam em categoria separada e podem depender de decreto anual.
