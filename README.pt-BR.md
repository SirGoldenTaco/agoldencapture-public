<!-- source-sha256: 4652ab602d19bf42b8f23ee36101dcc3a56f16f9e0b5f3689e1a5c722e642231 -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

# aGoldenCapture

Capturas de tela, gravações de tela e um editor, no estilo do ShareX. Para Windows e Linux. Tudo permanece no seu
computador: nada é enviado.

- **Capturar:** uma região (arraste uma área; no Windows, clique em uma janela e a seleção se ajusta a ela), uma região definida (a mesma área sempre), a janela ativa (Windows), a tela inteira ou da área de transferência. Uma lupa mostra o pixel exato.
- **Gravar** a tela ou uma área como um vídeo MP4 (com o som do computador se você ativar), pausar e retomar ou **Gravar GIF**: a gravação é transformada em um GIF no seu computador.
- **Mantenha o aGoldenCapture fora das capturas** (Configurações → Gravação, desativado por padrão): como o OBS, a janela permanece aberta, mas nunca aparece em capturas de tela ou gravações, também não em capturas ou compartilhamentos de tela de outros aplicativos. Esta versão desativa uma vez quando abre pela primeira vez, mesmo que estivesse ativado.
- **Ferramentas:** escolher uma cor (copia seu código), ler um código QR, texto da tela (reconhecimento de texto próprio do Windows, apenas Windows).
- **O editor:** cortar, setas, linhas, caixas, círculos, caneta, marca-texto, texto, etapas numeradas, desfoque e pixelização, com camadas, desfazer e refazer. Em seguida, Salvar, Salvar como, Copiar ou Fixar (mantém na frente de tudo).
- **O editor de vídeo / GIF:** cortar uma gravação em partes, remover ou reorganizar, cortar, redimensionar, velocidade, inverter, com ou sem som, depois salvar uma cópia MP4 ou GIF (o original nunca é alterado).
- **Histórico** lista tudo o que foi capturado neste computador, com Rascunhos para edições que você salvou para terminar mais tarde.
- **✨ Claude** (opcional, desativado: Configurações → Claude, com sua própria chave de API Claude): no editor, copiar o texto em uma imagem, traduzir, explicar, nomear ou **Ocultar informações pessoais** (desfoca nomes, e-mails, números e rostos que encontrar). Você paga à Anthropic por isso, por solicitação.
- **A IA permanece fora de vista até que você queira.** Configurações → **Mostrar recursos de IA** começa desativado: até que você o ative, nada sobre IA aparece em nenhum lugar no aplicativo, todas as configurações de IA estão desativadas e nada é enviado para uma IA.
- **Nada é ativado por padrão.** Cada interruptor em Configurações começa desativado e nenhum atalho de teclado é definido: escolha o seu em Configurações → Atalhos (por exemplo, `Ctrl+PrintScreen` para uma região).
- **Para onde vai a captura de tela:** com cada interruptor "Após uma captura de tela" desativado, a janela do aplicativo aparece e a nova captura de tela fica em **Recentes** e em **Histórico**, marcada como "não salva", com um botão **Salvar**. Uma que você não salvar é excluída quando o aplicativo é fechado; ative **Mantê-la na pasta de capturas** para manter todas (na pasta de capturas: C:\Users\<você>\aGolden\aGoldenCapture\Files).

On Windows 11, se a tecla de atalho `PrintScreen` abrir a Ferramenta de Captura do Windows, as Configurações oferecem a opção de transferir a tecla para o
aGoldenCapture (desative Configurações → Acessibilidade → Teclado → "Usar a tecla Print Screen para abrir a captura de tela").
**Configurações → Atalhos → Assumir a tecla Print Screen** (Windows 11, desativado por padrão) faz isso de forma definitiva: desativa a mesma
configuração do Windows (com `reg.exe`, nas configurações da sua conta) e a tecla Print Screen faz o que você escolher
(uma região por padrão). O valor original da configuração é mantido e restaurado quando você desativar a opção, e também ao Resetar e
Desinstalar. Cada vez que essa configuração é alterada, o Windows é notificado sobre a mudança nas configurações do teclado (a mesma mensagem que a página de Configurações do
próprio Windows envia, através do programa auxiliar do app), para que a tecla Print Screen funcione imediatamente; se a ferramenta do Windows ainda
abrir (ou não retornar), saia e entre novamente no Windows. Enquanto o aGoldenCapture não estiver em execução, a tecla Print Screen
não faz nada. **Abrir a configuração do Windows** abaixo dela abre essa página das Configurações do Windows, para que você possa alternar ou verificar a configuração manualmente.
**Configurações → Atalhos → Redefinir as teclas de captura** serve para quando uma tecla de captura não responder mais: interrompe uma captura
que ficou travada (nunca uma gravação em andamento) e retoma o controle das teclas, sem fechar o app. O app também faz
isso sozinho: quando uma tecla de captura é pressionada e uma captura ficou travada por 20 segundos (sem o seletor na tela, sem
gravação), a captura travada é descartada e a nova captura é iniciada; uma tecla que não pôde ser assumida é
solicitada novamente a cada 15 segundos. Um seletor aberto ou uma gravação em andamento nunca são interrompidos por isso. Nada é salvo ou enviado por nenhuma das opções.
No Linux, algumas áreas de trabalho (a maioria das Wayland) não permitem que os apps tenham atalhos ou capturem a tela sem permissão: use os
botões no app ou o ícone da bandeja do sistema.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Todos, exceto o inglês, foram traduzidos com um modelo de IA local e depois verificados: algumas linhas podem permanecer em inglês ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app é aberto no idioma do seu dispositivo, se disponível, ou em inglês, caso contrário. **Configurações → Idioma** altera o idioma a
qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, cada idioma escrito em seu próprio nome. Todo o texto está dentro do próprio app
(`web/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Capture"></a><br><b>Capture</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Configurações (tudo desligado, sem atalhos, caminhos inventados)"></a><br><b>Configurações (tudo desligado, sem atalhos, caminhos inventados)</b></td></tr>
</table>

<sub>As capturas de tela são a própria interface do aplicativo, criadas a partir deste código, tiradas em modo de visualização. Os caminhos e arquivos mostrados são inventados (`C:\Users\You\…`).</sub>

## Primeira inicialização

Na primeira vez que você o abrir (e uma vez após uma atualização), uma breve **Configuração inicial** percorre cada configuração, uma tela de cada vez. Nada muda a menos que você o mude; **Pular a configuração inicial** deixa tudo como está, e Configurações → Configuração inicial → **Executar a configuração inicial novamente** a mostra novamente. **Perguntar antes de sair** (Configurações, desligado) faz com que o X e Sair perguntem primeiro.

## As ferramentas

Capturas de tela não precisam de mais nada. **Gravar GIF** e o **editor de vídeo / GIF** usam duas ferramentas gratuitas, listadas em
**Configurações → Ferramentas** com se foram encontradas e para que servem:

- **ffmpeg** (necessário para os dois). No Windows, **Obter** baixa a compilação do ffmpeg do BtbN
  ([Compilações do FFmpeg do BtbN](https://github.com/BtbN/FFmpeg-Builds)). No Linux, instale-o com `sudo apt install ffmpeg`.
- **gifski** (opcional, os GIFs com melhor aparência; sem ele, o ffmpeg os cria). **Obter** (Windows e Linux) baixa
  de [lançamentos do GitHub do gifski](https://github.com/ImageOptim/gifski).

Obter funciona apenas quando você o pressiona, e apenas depois de dizer qual arquivo, quão grande e de onde. O arquivo é verificado
em relação ao SHA-256 que o GitHub fornece para ele primeiro, e então colocado na pasta de ferramentas aGolden compartilhada (nada é instalado no sistema).
Os downloads vão para uma pasta .downloads dentro da pasta de ferramentas aGolden compartilhada, esvaziada após cada um. Cada ferramenta também tem um botão **Seu site**.

Ferramentas que você obtém com **Obtenha-o** são mantidas em uma única pasta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Outros aplicativos aGolden usam a mesma pasta, então uma ferramenta que você obteve em um deles é encontrada pelos outros: obtenha-a uma vez. Ela é procurada primeiro, depois o arquivo que você escolheu, as pastas de instalação usuais e o PATH.

Já tem uma ferramenta em outro lugar? O aplicativo também a encontra em suas pastas de instalação usuais (versão mais recente primeiro), nas pastas do winget, Chocolatey e Scoop, e no seu PATH. Ou pressione **Escolher arquivo…** para apontar para sua cópia (lembrado apenas neste dispositivo; **Esquecer minha escolha** desfaz isso). Ele nunca procura nas pastas de outros aplicativos. Se uma ferramenta estiver faltando, Record GIF e o editor dizem qual, em vez de falhar.

## Não execute como administrador

aGoldenCapture não precisa de direitos de administrador, e [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) não oferece mais abri-lo como administrador. Se você o abrir
dessa forma (clique com o botão direito → Executar como administrador), **gravar um vídeo ou um GIF não funciona**: o Windows se recusa
a entregar a tela para o gravador de um programa que é executado como administrador (uma limitação do mecanismo em que o aplicativo é construído; capturas de tela não são afetadas). O aplicativo diz isso quando acontece: feche-o, abra-o da maneira normal e grave novamente.
Quando as capturas são classificadas por programa, um programa que é executado como administrador é nomeado pelo seu nome de arquivo.

## Instale

Baixe o arquivo mais recente de [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases):

- **Windows:** `aGoldenCapture.exe` (nada para instalar).
- **Linux:** `aGoldenCapture.AppImage`: permita que ele seja executado como um programa (`chmod +x`), então inicie-o.

O aplicativo verifica se há atualizações apenas quando você pede (Configurações → Verificar atualizações) ou cada vez que ele é aberto se você ativar isso. Uma nova versão que ele encontra é instalada apenas quando você pressiona Atualizar, a menos que você ative **Instalar imediatamente quando eu pressionar Verificar atualizações** (Configurações → Atualizações, desativado por padrão).

O .exe e o AppImage são executados de qualquer pasta que você os coloque e você pode movê-los a qualquer momento: o que o aplicativo mantém está em
sua própria pasta (veja [Onde ele guarda as coisas](#where-it-keeps-things)), nunca ao lado dele.

## O que ele envia pela internet

Por si só: nada. Nada é carregado da internet quando ele abre (o corretor ortográfico está desligado). Suas capturas de tela e gravações nunca saem do seu computador. **Texto da tela** usa o reconhecimento de texto do próprio Windows e **Ler um código QR** usa um leitor de QR dentro do app: ambos funcionam somente no seu computador e nunca ficam online (um código QR que contém um link só o abre se você clicar na notificação).

- **✨ Claude** (somente se você ativar, adicionar sua chave e usar no editor): a imagem no editor (reduzida) e o que você pediu vão para a API da Anthropic com a sua chave.
- **Obter** (somente quando você pressiona e diz sim): pergunta à página de versões da ferramenta no GitHub (api.github.com) qual é a versão mais recente e depois baixa esse único arquivo.
- **Verificar atualizações:** pergunta à página Releases deste repositório qual é a versão mais recente.
- **Seu site:** abre o site da ferramenta no seu navegador, somente quando você clica.
- **O cartão e a barra aGoldenHub** (Settings → aGoldenHub): o cartão mostra um dos outros apps públicos aGolden, com um link para [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra aGoldenHub na parte inferior do app** (desligada no início) adiciona uma barra que passa por eles. Ambos são links simples: nada é carregado nem enviado até você clicar em um.

## Onde ele guarda as coisas

- **Windows:** tudo que o app guarda fica em uma pasta da sua conta Windows, `C:\Users\<you>\aGolden\aGoldenCapture`:
  `Settings` (suas configurações, a lista de histórico, rascunhos de edições incompletas, sua chave de API do Claude, se você adicionar uma), `Files` (suas capturas, a menos que você escolha outra pasta em Configurações → Files) e, se o app precisar de um programa auxiliar, `bin` (verificado com seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Somente sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenCapture`.
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** suas configurações são movidas para cá uma vez de `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`);
  a pasta antiga é removida somente após a cópia ser verificada. Uma pasta de arquivos que uma versão anterior usava e que ainda contém
  arquivos continua sendo usada (nada se move sozinho). **Configurações → Files** então mostra essa pasta como *(padrão antigo, ainda
  em uso)* com um botão **Mover para a pasta aGolden**: ele pergunta se você deseja mover as capturas que o app salvou lá
  (**Mover** / **Deixar onde estão**; qualquer outra coisa nessa pasta permanece), e novas capturas então vão para `Files`.
- **Chaves (sua chave de API do Claude) são mantidas criptografadas:** no Windows com a proteção própria do Windows para sua conta (DPAPI), no Linux no
  anel de chaves do sistema (sem um anel de chaves: apenas enquanto o app estiver em execução, então você a insere novamente na próxima vez).
  Uma chave de uma versão anterior mantida em texto simples é criptografada na primeira vez que é lida.

**Configurações → Files → Alterar…** escolhe outra pasta; **Usar o padrão** volta. Quando você a altera, o app pergunta se você deseja mover o que já foi salvo: apenas as capturas que ele salvou lá (as que estão em seu Histórico) se movem; qualquer outra coisa nessa pasta permanece, e se não houver nada próprio, nada é perguntado. Configurações → **Pasta deste app** → **Abrir** mostra onde o app está.

## O que ele escreve no seu computador

Enquanto o app está rodando, ele verifica cerca de duas vezes por segundo por dois pequenos arquivos de nota em sua própria pasta `Settings`: `quit.txt`, deixado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o app, ou por uma segunda cópia deste app quando você escolhe **Forçar fechamento** (a cópia aberta então fecha da forma normal), e `raise.txt`, deixado por aGoldenHub quando você clica no app lá enquanto ele já está aberto (ele vem para a frente). O app exclui a nota e não lê nada dela; ele também exclui um arquivo restante quando inicia. Nada é enviado online.

Suas capturas em C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux: ~/aGolden/aGoldenCapture/Files; ou a pasta que você escolher; screenshots apenas quando **Manter na pasta de capturas** estiver ativado); em sua pasta `Settings`: suas configurações, a lista de histórico, rascunhos de edições inacabadas, sua
chave de API Claude (somente se você adicionar uma) e onde as ferramentas que você escolheu com Escolher um arquivo… estão; enquanto um GIF ou uma edição está sendo feita, uma
pasta temporária própria, excluída quando terminar; downloads de ferramentas em uma pasta .downloads dentro da pasta de ferramentas aGolden compartilhada (esvaziada após cada um).

**Alterações no Windows (Windows 11, apenas com Configurações → Atalhos → Assumir a tecla Print Screen):** um valor nas configurações da sua própria conta, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, definido como 0 com o próprio `reg.exe` do Windows. O que era antes é mantido e restaurado quando você desliga a chave, e por Redefinir e Desinstalar. Se você excluir o app manualmente enquanto a chave estiver ligada, desligue-a primeiro ou defina esse valor de volta manualmente (Configurações do Windows → Acessibilidade → Teclado → *Usar a tecla Print Screen para abrir a captura de tela*).

**Programas que ele inicia (novos):** `reg.exe` (apenas para essa chave: lê, define ou remove esse único valor). Seu próprio helper também informa ao Windows que a configuração foi alterada, para que Print Screen siga imediatamente.

## Pop-ups e janelas de comando

Toda pergunta e mensagem é um pop-up próprio do app, com sua própria aparência. Uma janela de comando aparece apenas em dois casos, e um pop-up dentro do app avisa antes, explicando o que faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização** ou **Instalar agora ao pressionar Verificar atualizações**: o prompt de comando do Windows espera o app fechar, coloca a nova versão no lugar do .exe antigo, abre o app novamente e se fecha), e para **Restaurar o app** / **Desinstalar** na Zona de Perigo (ele finaliza o trabalho assim que o app for fechado).

**Forçar fechamento** (oferecido quando você abre uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver rodando como administrador e o Windows se recusar a fechá-la, um pop-up informa isso e pergunta primeiro. Somente após **Sim** o app inicia o Windows PowerShell uma vez, sem janela, para pedir ao Windows direitos de administrador (o Windows mostra sua própria pergunta) e fecha essa cópia; nada mais é executado. **Não** deixa tudo como está.

A pergunta **Sair…?** (mostrada quando **Perguntar antes de sair** está ativada) tem uma caixa **Não perguntar novamente**: marcar essa caixa e pressionar **Sair** desativa **Perguntar antes de sair**, e as Configurações a reativam. Nenhum outro pop-up tem essa caixa; a Zona de Perigo e qualquer coisa que mova ou exclua arquivos perguntam a cada vez.

## Verificando por conta própria

- **O código:** tudo que o app executa está neste repositório (`desktop/` e `web/`).
- **Construído pelo GitHub:** cada lançamento é feito pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub (Windows e Linux); nada é enviado manualmente. Cada lançamento nomeia o commit e vincula ao build exato.
- **Atestações assinadas:** o GitHub assina um registro de qual build criou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 e VirusTotal:** cada lançamento lista o SHA-256 de cada arquivo e vincula a sua análise no VirusTotal (cerca de 70 mecanismos antivírus).
- **Sem servidor de logs:** o aplicativo não tem endereço para enviar logs ou relatórios.

## Removendo-o

> ⚠️ **Restaurar o aplicativo** e **Desinstalar** não podem ser desfeitos: eles excluem seu histórico de capturas, rascunhos de edições inacabadas e suas configurações, incluindo sua chave de API do Claude. **Arquivos que você salvou permanecem** a menos que você marque a caixa abaixo.

**Pelo aplicativo:** Configurações → **Zona de Perigo** (vermelho escuro, recolhido até que você o abra). Pressione um botão 3 vezes, então o aplicativo
pergunta mais uma vez e mostra exatamente o que vai e o que permanece; nada acontece a menos que você diga Sim.

- **Restaurar o aplicativo** esvazia sua pasta `Settings` e a abre novamente.
- **Desinstalar** remove suas pastas `Settings` e `bin`, seus atalhos e a inicialização com o Windows (Linux: ao fazer login), então informa
  onde o .exe está (ele também é excluído apenas quando estiver dentro da pasta do aplicativo; caso contrário, exclua-o você mesmo).
  **Capturas que você salvou permanecem**, a menos que você marque **Também excluir meus arquivos salvos (N arquivos, X MB)** (desmarcado por padrão). Uma pasta que
  você escolheu sempre permanece. A pasta do aplicativo só é excluída se não houver nada nela.
- Ambos primeiro restauram a configuração do Windows *Usar a tecla Print Screen para abrir a captura de tela* se o aplicativo a tiver alterado.

**Manualmente:**

**Windows:** Feche-o (também da bandeja) e exclua `aGoldenCapture.exe` onde quer que você o tenha colocado, então `C:\Users\<você>\aGolden\aGoldenCapture`
(sua pasta `Files` contém o que você salvou: mantenha-a se quiser). Se você ativou *Iniciar com o Windows*, desative-o primeiro. Se você ativou *Assumir a tecla Print Screen*, desative-o primeiro também. Ferramentas que você obteve com *Obtenha-o* estão em `%LOCALAPPDATA%\aGolden tools` (outros aplicativos aGolden também os usam: exclua-o apenas se nenhum precisar deles).

**Linux:** Feche-o (também da bandeja) e exclua `aGoldenCapture.AppImage`, então `~/aGolden/aGoldenCapture`. Se você ativou *Iniciar quando eu fizer login*,
desative-o primeiro (ou exclua seu arquivo em `~/.config/autostart`). Uma chave mantida em seu sistema de gerenciamento de chaves permanece lá até que você a remova
com o aplicativo de gerenciamento de chaves da sua área de trabalho. Ferramentas estão em `~/.local/share/aGolden tools`.

## Licenças

ffmpeg e gifski não fazem parte do aplicativo: você os obtém por conta própria, de seus próprios criadores, sob suas próprias licenças
(ffmpeg: GPL nas compilações da BtbN; gifski: AGPL-3.0). Um arquivo de licença de ferramenta é mantido ao lado dele na pasta do aplicativo quando seu
download tiver um.

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md).

## Licença

MIT, veja [LICENSE](LICENSE) (ffmpeg e gifski têm as suas próprias, acima). Um projeto pessoal, fornecido como está, sem garantia.
