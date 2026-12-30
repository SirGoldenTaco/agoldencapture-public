<!-- source-sha256: 9c4f0a62793081786f3f9a848f2dee94fd544ee220d5734231cb7138d6b802ca -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCapture" width="100%"></p>

# aGoldenCapture

Capturas de tela, gravações de tela e um editor, no estilo do ShareX. Para Windows e Linux. Tudo fica no seu
computador: nada é enviado para a nuvem.

- **Capturar:** uma região (arraste uma área; no Windows, clique em uma janela e a seleção se ajusta a ela), uma região definida (a mesma área toda vez), a janela ativa (Windows), a tela cheia ou da área de transferência. Uma lupa mostra o pixel exato.
- **Gravar** a tela ou uma área como um vídeo MP4 (com o som do computador, se você ativar), pausar e retomar, ou **Gravar GIF**: a gravação é convertida em um GIF no seu computador.
- **Manter o aGoldenCapture fora das capturas** (Configurações → Gravando, desativado inicialmente): assim como no OBS, a janela permanece aberta, mas nunca aparece em capturas de tela ou gravações, nem em capturas ou compartilhamentos de tela de outros aplicativos. Esta versão desativa essa opção uma vez quando o aplicativo é aberto pela primeira vez, mesmo que você a tivesse ativado.
- **Ferramentas:** escolher uma cor (copia seu código), ler um código QR, texto da tela (reconhecimento de texto próprio do Windows, apenas no Windows).
- **O editor:** recortar, setas, linhas, caixas, círculos, caneta, marca-texto, texto, etapas numeradas, desfocar e pixelar, com camadas, desfazer e refazer. Depois, Salvar, Salvar como, Copiar ou Fixar (mantém a imagem no topo de tudo).
- **O editor de vídeo / GIF:** cortar uma gravação em partes, remover ou reordená-las, recortar, redimensionar, velocidade, inverter, com ou sem som, e depois salvar uma cópia em MP4 ou GIF (o original nunca é alterado).
- **Histórico** lista tudo o que foi capturado neste computador, com Rascunhos para edições que você salvou para terminar depois. **Buscar palavras nas minhas capturas de tela** (Windows, desativado): o reconhecimento de texto próprio do Windows lê cada imagem uma vez, neste computador, para que a busca no Histórico as encontre pelo que elas mostram.
- **Captura por rolagem (Windows):** escolha uma área, pressione Iniciar e o aplicativo gira a roda do mouse sobre ela automaticamente, juntando as visões em uma única imagem alta (ele nunca envia teclas ou cliques).
- **Tela cheia:** todas as telas em uma única imagem, ou o monitor que você escolher (ou aquele onde o mouse está).
- **Gravações:** seu microfone (misturado com o som do computador) e sua webcam em uma bolha circular, ambos desativados; mova e redimensione a zona de gravação.
- **Deixar bonito** (um fundo, espaço ao redor, cantos arredondados, uma sombra, uma moldura) e **Destacar** (um holofote, uma lupa) no editor.
- **Página inteira (Brave e outros navegadores Chromium, desativado):** uma extensão do navegador desenha uma página web inteira e a entrega ao aplicativo. Configurações → Extensão do navegador (Página inteira) → **Permitir que a extensão do navegador entregue páginas ao aplicativo** começa desativado; quando ativado, o aplicativo escreve a extensão em `C:\Users\<you>\aGolden\aGoldenCapture\extension` e escuta apenas neste computador (`127.0.0.1`, portas 47613–47616 ou uma porta livre), tirando uma foto apenas da extensão com a chave que o aplicativo forneceu. Você a carrega manualmente (brave://extensions → Modo desenvolvedor → Carregar sem compactar).
- **Backup (opcional, desativado):** cópias das configurações deste aplicativo nos locais que você escolher: uma pasta (pastas do OneDrive, Google Drive e Dropbox também funcionam), uma chave USB ou WebDAV / Nextcloud (um endereço que você digita). Suas chaves ficam em uma cópia apenas quando você a bloqueia com uma senha (AES-256-GCM).
- **Configurações → Logs:** o aplicativo mantém uma lista curta de seus próprios erros apenas neste computador (`Settings\logs\errors.txt`, no máximo 512 KB); nada é enviado. **Exportar meus logs** salva uma cópia com seu nome de usuário, o nome deste computador, sua pasta inicial, e com e-mails e endereços de internet e chaves removidos, e a mostra antes de você salvá-la.
- **✨ IA (opcional, desativado: Configurações → IA/Internet começa em Desativado).** No editor: copiar o texto em uma imagem, traduzi-lo, explicá-lo, nomeá-lo ou **Ocultar informações pessoais** (desfoca nomes, e-mails, números e rostos que encontra). Quem responde é sua escolha: **Claude** (sua própria chave, `api.anthropic.com`), **OpenRouter** (sua própria chave, `openrouter.ai`; modelos gratuitos são executados por provedores que podem reter o que você envia, e o cartão diz isso), **Outro serviço** (qualquer endereço e chave compatíveis com OpenAI que você digitar) ou **Neste PC** (Ollama em `127.0.0.1:11434`: nada sai do seu computador). Cada cartão diz para onde vai e o que é enviado.
- **A IA fica invisível até você querer.** Configurações → **Mostrar recursos de IA** começa desativado: até você ativá-lo, nada sobre IA aparece em lugar nenhum do aplicativo, todas as configurações de IA estão desativadas e nada é enviado para uma IA.
- **Nada é ativado inicialmente.** Todas as chaves em Configurações começam desativadas e nenhum atalho é definido: escolha os seus em
  Configurações → Atalhos (por exemplo `Ctrl+PrintScreen` para uma região).
- **Para onde vai uma captura de tela:** com todas as opções "Após uma captura de tela" desativadas, a janela do aplicativo aparece e a nova
  captura de tela fica em **Mais recente** e em **Histórico**, marcada como "não salva", com um botão **Salvar**. Uma que você não salva é
  excluída quando o aplicativo fecha; ative **Manter na pasta de capturas** para manter todas (na pasta de capturas: C:\Users\<you>\aGolden\aGoldenCapture\Files).

No Windows 11, se um atalho `PrintScreen` abrir a própria Ferramenta de Captura de Tela do Windows, as Configurações oferecem a opção de transferir a tecla para o aGoldenCapture (isso desativa Configurações → Acessibilidade → Teclado → "Usar a tecla Print screen para abrir a captura de tela").
**Configurações → Atalhos → Capturar a tecla Print Screen** (Windows 11, desativado inicialmente) faz isso de forma permanente: ele desativa a mesma configuração do Windows (com `reg.exe`, nas configurações da sua própria conta) e a tecla Print screen simples faz o que você escolher (uma região por padrão). O que a configuração era é mantido e restaurado quando você desativa o interruptor, e pela Restauração e Desinstalação. Cada vez que ele altera essa configuração, o Windows é informado de que as configurações do teclado mudaram (a mesma mensagem que a própria página de Configurações do Windows envia, do programa auxiliar do aplicativo), para que a tecla Print screen siga imediatamente; se a ferramenta do Windows ainda abrir (ou não voltar), faça logout do Windows e entre novamente uma vez. Enquanto o aGoldenCapture não estiver em execução, a tecla Print screen não faz nada. **Abrir a configuração do Windows** abaixo disso abre essa página das Configurações do Windows, para você alternar ou verificar por conta própria.
**Configurações → Atalhos → Restaurar as teclas de captura** é para quando uma tecla de captura não faz mais nada: ele interrompe uma captura que ficou travada (nunca uma gravação em andamento) e retoma as teclas, sem fechar o aplicativo. O aplicativo também faz isso por conta própria: quando uma tecla de captura é pressionada e uma captura ficou travada por 20 segundos (nenhum seletor na tela, nenhuma gravação), a travada é descartada e a nova captura começa; uma tecla que ele não conseguiu assumir é solicitada novamente a cada 15 segundos. Um seletor aberto ou uma gravação nunca é interrompido por isso. Nada é salvo ou enviado por nenhum dos dois.
No Linux, alguns desktops (a maioria dos Wayland) não permitem que aplicativos tenham atalhos ou capturem a tela sem pedir: use os botões no aplicativo, ou o ícone da bandeja.

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Todos, exceto o English, foram traduzidos com um modelo de IA local e
depois verificados: algumas linhas podem permanecer em English ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo, se disponível, ou em inglês caso contrário. **Configurações → Idioma** altera isso a qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, cada idioma escrito em seu próprio nome. Todo o texto está no próprio app (`web/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Pré-visualização

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Capturar"></a><br><b>Capturar</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Configurações (tudo desligado, sem atalhos, caminhos fictícios)"></a><br><b>Configurações (tudo desligado, sem atalhos, caminhos fictícios)</b></td></tr>
</table>

<sub>As capturas de tela são a própria interface do aplicativo criada a partir deste código, tiradas em modo de pré-visualização. Os caminhos e arquivos exibidos são fictícios (`C:\Users\You\…`).</sub>

## Primeira inicialização

Na primeira vez que você abrir o aplicativo (e uma vez após uma atualização), um breve **Iniciar configuração** percorre cada configuração, uma tela de cada vez. Nada muda a menos que você mude; **Pular a configuração inicial** deixa tudo como está, e Configurações → Iniciar configuração → **Executar a configuração inicial novamente** exibe novamente. **Perguntar antes de sair** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

## As ferramentas

Capturas de tela não precisam de mais nada. **Gravar GIF** e o **editor de vídeo / GIF** usam duas ferramentas gratuitas, listadas em
**Configurações → Ferramentas**, indicando se foram encontradas e para que servem:

- **ffmpeg** (necessário para esses dois). No Windows, **Obter** baixa a build do ffmpeg da BtbN
  ([BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)). No Linux, instale com `sudo apt install ffmpeg`.
- **gifski** (opcional, os GIFs com melhor aparência; sem ele, o ffmpeg os cria). **Obter** (Windows e Linux) baixa
  a partir das [gifski's GitHub releases](https://github.com/ImageOptim/gifski).

Obter funciona apenas quando você o pressiona e apenas depois de indicar qual arquivo, qual o tamanho e de onde. O arquivo é verificado
contra o SHA-256 fornecido pelo GitHub antes de ser colocado na pasta compartilhada de ferramentas do aGolden (nada é instalado no sistema).
Os downloads vão para uma pasta .downloads dentro da pasta compartilhada de ferramentas do aGolden, esvaziada após cada download. Cada ferramenta também tem um botão **Site oficial**.

As ferramentas obtidas com **Obter** são mantidas em uma única pasta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Outros aplicativos aGolden usam a mesma pasta, então uma ferramenta obtida em um deles é encontrada pelos outros: obtenha-a uma vez. Essa pasta é verificada primeiro, seguida pela pasta do arquivo que você escolheu, as pastas de instalação habituais e o PATH.

Já tem uma ferramenta em outro lugar? O aplicativo também a encontra nas pastas de instalação habituais (versão mais recente primeiro), nas pastas do winget, Chocolatey e Scoop, e no seu PATH. Ou pressione **Escolher um arquivo…** para apontar para sua cópia (lembrado apenas neste dispositivo; **Esquecer minha escolha** desfaz isso). Ele nunca procura nas pastas próprias de outros aplicativos. Se uma ferramenta estiver ausente, Gravar GIF e o editor indicam qual é, em vez de falhar.

## Não execute como administrador

aGoldenCapture não precisa de permissões de administrador, e o [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) não oferece mais a opção de abri-lo como administrador. Se você abrir dessa forma por conta própria (clique com o botão direito → Executar como administrador), **a gravação de um vídeo ou GIF não funciona**: o Windows se recusa a entregar a tela ao gravador de um programa que é executado como administrador (uma limitação do mecanismo no qual o aplicativo é construído; as capturas de tela não são afetadas). O aplicativo informa isso quando ocorre: feche-o, abra-o da maneira normal e grave novamente. Quando as capturas são organizadas por programa, um programa que é executado como administrador é identificado pelo nome do seu arquivo.

## Instalação

Baixe o arquivo mais recente de [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases):

- **Windows:** `aGoldenCapture.exe` (nada a instalar).
- **Linux:** `aGoldenCapture.AppImage`: permita que ele seja executado como um programa (`chmod +x`), depois inicie-o.

O aplicativo verifica atualizações apenas quando você solicita (Configurações → Verificar atualizações) ou sempre que ele é aberto, se você ativar essa opção. Uma nova versão encontrada é instalada apenas quando você pressiona Atualizar, a menos que você ative **Instalar imediatamente quando eu pressionar Verificar atualizações** (Configurações → Atualizações, desativado inicialmente).

O .exe e o AppImage são executados de qualquer pasta em que você os colocar, e você pode movê-los a qualquer momento: o que o aplicativo mantém está em sua própria pasta (veja [Onde ele guarda as coisas](#where-it-keeps-things)), nunca ao lado dela.

## O que ele envia pela internet

Por si só: nada. Nada é carregado da internet quando ele abre (o verificador ortográfico está desligado). Suas capturas de tela e
gravações nunca saem do seu computador. **Texto da tela** usa o próprio reconhecimento de texto do Windows e **Ler um código QR**
usa um leitor de QR dentro do aplicativo: ambos funcionam apenas no seu computador e nunca vão online (um código QR contendo um link só
o abre se você clicar na notificação dele).

- **✨ IA** (apenas se você escolher uma, adicionar sua chave e usá-la no editor): a imagem no editor (reduzida) e o que você pediu vão para a IA que você escolheu: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), o endereço que você digitou (Outro serviço) ou para nenhum lugar fora deste computador (Neste PC, `127.0.0.1:11434`). **Testar** e **Atualizar** pedem a esse serviço sua lista de modelos.
- **Backup para WebDAV / Nextcloud (apenas se você adicionar esse local):** a cópia das configurações vai para o endereço que você digitou, com o nome de usuário e a senha do aplicativo que você forneceu.
- **Página completa:** não é a internet: com seu interruptor ligado, o aplicativo escuta em `127.0.0.1` pela extensão no seu próprio navegador, apenas neste computador.
- **Obter** (apenas quando você pressioná-lo e disser sim): pede à página de lançamentos do GitHub dessa ferramenta (api.github.com) pela versão mais recente, então baixa aquele arquivo.
- **Verificar atualizações:** pede à página de Lançamentos deste repositório pela versão mais recente.
- **Site oficial:** abre o site da ferramenta no seu navegador, apenas quando você clicar nele.
- **O cartão e a barra do aGoldenHub** (Configurações → aGoldenHub): o cartão mostra um dos outros aplicativos públicos do aGolden, com um link para
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra do aGoldenHub na parte inferior do aplicativo** (desligada inicialmente) adiciona uma barra que percorre eles. Ambos são
  links simples: nada é carregado ou enviado até você clicar em um.

## Onde ele guarda as coisas

- **Windows:** tudo que o app guarda fica em uma única pasta da sua conta do Windows, `C:\Users\<you>\aGolden\aGoldenCapture`:
  `Settings` (suas configurações, a lista de histórico, rascunhos de edições inacabadas, suas chaves de IA, se você adicionar alguma, sua lista de erros em `logs`, cópias de backup mantidas neste computador), `extension` (apenas com a alternância da página Full ativada), `Files` (suas capturas, a menos que você escolha outra pasta em Configurações → Arquivos) e, se o app precisar de um programa auxiliar, `bin` (verificado contra seu
  SHA-256 antes de cada inicialização; nada é executado a partir de uma pasta temporária). Apenas a sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenCapture`.
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** suas configurações são movidas para cá uma vez a partir de `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`);
  a pasta antiga é removida apenas após a cópia ser verificada. Uma pasta de arquivos usada por uma versão anterior que ainda contém
  arquivos continua sendo usada (nada se move sozinho). **Configurações → Arquivos** então mostra essa pasta como *(padrão anterior, ainda
  em uso)* com um botão **Mover para a pasta aGolden**: ele pergunta se deseja mover as capturas que o app salvou lá
  (**Mover** / **Deixar onde estão**; qualquer outra coisa nessa pasta permanece), e novas capturas então vão para `Files`.
- **Chaves (suas chaves de IA) são mantidas criptografadas:** no Windows com a própria proteção do Windows para a sua conta (DPAPI), no Linux no
  cofre de chaves do sistema (sem um cofre de chaves: apenas enquanto o app está em execução, então você insere novamente na próxima vez).
  Uma que uma versão anterior mantinha em texto puro é criptografada na primeira vez que é lida.

**Configurações → Arquivos → Alterar…** escolhe outra pasta; **Usar o padrão** volta. Quando você altera, o app pergunta se deseja mover o que já está salvo: apenas as capturas que ele salvou lá (as que estão no seu Histórico) são movidas; qualquer outra coisa nessa pasta permanece, e se não houver nada dele próprio, nada é perguntado. Configurações → **Pasta deste app** → **Abrir** mostra onde o próprio app está.

## O que ele grava no seu computador

Enquanto o app está em execução, ele procura, aproximadamente duas vezes por segundo, por dois pequenos arquivos de nota na própria pasta `Configurações`: `quit.txt`, deixado pelo [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o app, ou por uma segunda cópia deste app quando você escolher **Force close** (a cópia aberta então sai da maneira normal), e `raise.txt`, deixado pelo aGoldenHub quando você clica no app lá enquanto ele já está aberto (ele vem para a frente). O app apaga a nota e não lê nada dela; ele também apaga uma nota restante quando inicia. Nada vai para a internet.

Suas capturas em C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux: ~/aGolden/aGoldenCapture/Files; ou a pasta que você escolher; capturas de tela apenas quando **Keep it in the captures
folder** está ligado); na sua pasta `Configurações`: suas configurações, a lista de histórico, rascunhos de edições inacabadas, suas chaves de IA (apenas se você adicionar alguma), sua lista de erros (`logs\errors.txt`) e onde estão as ferramentas que você escolheu com Escolher um arquivo…; enquanto um GIF ou uma edição está sendo feito, uma pasta temporária própria, apagada quando terminar; downloads de ferramentas em uma pasta .downloads dentro da pasta compartilhada de ferramentas aGolden (esvaziada após cada uma).

**Alterações no Windows (Windows 11, apenas com Configurações → Atalhos → Capturar a tecla Print Screen ligado):** um valor nas configurações da sua própria conta, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, definido como 0 com o próprio `reg.exe` do Windows. O que era antes é mantido e restaurado quando você desliga o interruptor, e pelo Reset e pela Desinstalação. Se você apagar o app manualmente enquanto o interruptor está ligado, desligue-o primeiro ou defina esse valor de volta você mesmo (Configurações do Windows → Acessibilidade → Teclado → *Use the Print screen key to open screen capture*).

**Programas que ele inicia (novos):** `reg.exe` (apenas para esse interruptor: lê, define ou remove esse único valor). Seu próprio auxiliar também informa ao Windows que a configuração mudou, para que a tecla Print screen siga imediatamente.

## Janelas de pop-up e janelas de comando

Cada pergunta e mensagem é um pop-up próprio do aplicativo, com sua própria aparência. Uma janela de comando aparece apenas em dois casos, e um pop-up dentro do aplicativo avisa isso primeiro, explicando o que ela faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização** ou **Instalar imediatamente quando eu pressionar Verificar atualizações**: o próprio prompt de comando do Windows aguarda o fechamento do aplicativo, substitui o antigo .exe pela nova versão, abre o aplicativo novamente e fecha-se) e para **Redefinir o aplicativo** / **Desinstalar** na Zona de Perigo (ela conclui a tarefa após o fechamento do aplicativo).

**Forçar fechamento** (oferecido quando você abre uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver executando como administrador e o Windows se recusar a fechá-la, um pop-up informa isso e pergunta primeiro. Somente após **Sim** o aplicativo inicia o Windows PowerShell uma vez, sem janela, para solicitar ao Windows direitos de administrador (o Windows exibe sua própria pergunta) e fechar aquela cópia; nada mais é executado. **Não** mantém tudo como está.

A pergunta **Sair …?** (exibida quando **Perguntar antes de sair** está ativado) tem uma caixa **Não perguntar novamente**: marcá-la e pressionar **Sair** desativa **Perguntar antes de sair**, e as Configurações o reativam. Nenhum outro pop-up possui tal caixa; a Zona de Perigo e qualquer ação que mova ou exclua arquivos perguntam sempre.

## Verifique você mesmo

- **O código:** tudo o que o app executa está neste repositório (`desktop/` e `web/`).
- **Construído pelo GitHub:** cada release é gerada pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub (Windows e Linux); nada é enviado manualmente. Cada release identifica o commit e faz link para o build exato.
- **Atestações assinadas:** o GitHub assina um registro de qual build gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 e VirusTotal:** cada release lista o SHA-256 de cada arquivo e vincula sua varredura no VirusTotal (cerca de 70 motores de antivírus).
- **Sem servidor de logs:** o aplicativo não possui nenhum endereço para enviar logs ou relatórios.

## Removendo-o

> ⚠️ **Reset the app** and **Uninstall** não podem ser desfeitos: eles apagam seu histórico de capturas, rascunhos de edições inacabadas e suas configurações, incluindo sua chave de API do Claude. **Os arquivos que você salvou permanecem**, a menos que você marque a caixa abaixo.

**Pelo aplicativo:** Configurações → **Danger zone** (vermelho escuro, recolhido até você abri-lo). Pressione um botão 3 vezes, então o aplicativo
pergunta mais uma vez e mostra exatamente o que vai e o que fica; nada acontece a menos que você diga Sim.

- **Reset the app** esvazia sua pasta `Settings` e a abre novamente.
- **Uninstall** remove suas pastas `Settings` e `bin`, seus atalhos e a inicialização com o Windows (Linux: ao fazer login), então informa
  onde o .exe está (ele também é apagado apenas quando está dentro da pasta do aplicativo; caso contrário, apague-o você mesmo).
  **As capturas que você salvou permanecem**, a menos que você marque **Also delete my saved files (N files, X MB)** (desmarcado inicialmente). Uma pasta que
  você escolheu você mesmo sempre permanece. A pasta do aplicativo é removida apenas se nada ficar nela.
- Ambos primeiro restauram a configuração do Windows *Use the Print screen key to open screen capture* se o aplicativo a alterou.

**Manualmente:**

**Windows:** Feche-o (também da bandeja) e apague `aGoldenCapture.exe` onde você o colocou, depois `C:\Users\<you>\aGolden\aGoldenCapture`
(sua pasta `Files` contém o que você salvou: mantenha-a se quiser). Se você ativou *Start with Windows*, desative-o primeiro. Se você ativou *Capturar a tecla Print Screen*, desative-o primeiro também. As ferramentas que você obteve com *Obter* estão em `%LOCALAPPDATA%\aGolden tools` (outros aplicativos aGolden também as usam: apague apenas se nenhum precisar delas).

**Linux:** Feche-o (também da bandeja) e apague `aGoldenCapture.AppImage`, depois `~/aGolden/aGoldenCapture`. Se você ativou *Start when I sign in*,
desative-o primeiro (ou apague seu arquivo em `~/.config/autostart`). Uma chave mantida em seu chaveiro do sistema permanece lá até você removê-la
com o aplicativo de chaveiro do seu desktop. As ferramentas estão em `~/.local/share/aGolden tools`.

## Licenças

ffmpeg e gifski não fazem parte do app: você os obtém por conta própria, dos seus próprios criadores, sob suas próprias licenças
(ffmpeg: GPL nas builds da BtbN; gifski: AGPL-3.0). O arquivo de licença de uma ferramenta é mantido ao lado dela na pasta do app quando seu
download inclui um.

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md). No app: **Configurações → Sugerir uma ideia ou relatar um bug** (abre esta página; o app em si não envia nada).

## Licença

MIT, veja [LICENSE](LICENSE) (ffmpeg e gifski têm as suas próprias, acima). Um projeto de hobby, fornecido como está, sem garantia.
