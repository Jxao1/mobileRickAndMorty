# Rick and Morty Mobile

## Identificação do aluno

- **Nome:** João Victor Oliveira de Vasconcelos
- **Matrícula:** 01714549
- **Disciplina:** Códigos de Alta Performace - Mobile
- **Atividade:** Atividade Extra – Substituir Menor Nota

## Sobre o projeto

O mobileRickAndMorty é uma aplicação móvel híbrida desenvolvida com Ionic, Angular e Capacitor, que permite consultar personagens e episódios da série Rick and Morty.

O aplicativo utiliza dados reais obtidos por meio de requisições HTTP à Rick and Morty API, sem necessidade de um backend próprio ou banco de dados.

## Funcionalidades

### Personagens

- Listagem de personagens com imagens.
- Exibição de nome, status, espécie e gênero.
- Exibição de origem e localização atual.
- Busca por nome.
- Filtros por status.
- Paginação com carregamento de mais personagens.
- Tratamento de carregamento, ausência de resultados e erros de comunicação.

### Episódios

- Listagem de episódios.
- Exibição do nome e código do episódio.
- Data de exibição em português.
- Identificação da temporada e número do episódio.
- Quantidade de personagens presentes.
- Busca por nome.
- Filtro por temporada.
- Paginação.
- Tratamento de carregamento, ausência de resultados e erros de comunicação.

## Tecnologias utilizadas

| Tecnologia        | Versão              |
| ----------------- | ------------------- |
| Node.js           | 22.23.5             |
| npm               | 10.9.9              |
| Angular           | 22.3.2              |
| Ionic Angular     | 9.1.0               |
| Ionic CLI         | 7.2.1               |
| TypeScript        | 6.0.3               |
| Capacitor Core    | 8.7.1               |
| Capacitor CLI     | 8.7.1               |
| Capacitor Android | 8.7.1               |
| RxJS              | 7.8.2               |
| Gradle            | 8.14.3              |
| Java (JDK)        | 21                  |
| Git               | 2.56.1              |
| Android Studio    | Rabbit 3 – 2026.2.3 |

Também foram utilizados HTML e SCSS para a construção e estilização das interfaces.

As versões completas das dependências estão registradas nos arquivos package.json e package-lock.json.

## API utilizada

A aplicação consome a API pública Rick and Morty API.

- Site oficial: [https://rickandmortyapi.com/](https://rickandmortyapi.com/)
- Documentação: [https://rickandmortyapi.com/documentation](https://rickandmortyapi.com/documentation)
- Personagens: [https://rickandmortyapi.com/api/character](https://rickandmortyapi.com/api/character)
- Episódios: [https://rickandmortyapi.com/api/episode](https://rickandmortyapi.com/api/episode)

As consultas são realizadas em tempo de execução, utilizando respostas no formato JSON.

**É necessário possuir conexão com a internet para consultar a API e carregar as imagens dos personagens.**

## Requisitos para execução

O ambiente utilizado no desenvolvimento e nos testes foi o Windows 11 de 64 bits.

Para executar o projeto no navegador, é necessário instalar:

- Git.
- Node.js 22.23.5.
- npm 10.9.9.
- Ionic CLI 7.2.1.
- Navegador atualizado.

Para executar a aplicação no Android, também será necessário:

- Android Studio.
- JDK 21.
- Android SDK Platform 36.
- Android SDK Build-Tools 36.
- Android SDK Platform-Tools.
- Android Emulator ou dispositivo Android físico.
- Virtualização habilitada, caso seja utilizado um emulador.

A versão mínima do Android configurada no projeto corresponde à API 24 (Android 7.0). A versão de compilação e destino corresponde à API 36.

O aplicativo foi testado em um emulador com API 37.

## Instalação do projeto

### 1. Obter o código-fonte

Abra o terminal PowerShell em uma pasta sem espaços ou caracteres acentuados.

Execute:

```powershell
git clone https://github.com/Jxao1/mobileRickAndMorty.git
cd mobileRickAndMorty
```

### 2. Instalar as dependências

```powershell
npm.cmd ci
```

### 3. Instalar o Ionic CLI

```powershell
npm.cmd install -g @ionic/cli@7.2.1
```

## Executar no navegador

Na raiz do projeto, execute:

```powershell
ionic.cmd serve
```

Acesse:

[http://localhost:8100](http://localhost:8100)

A aplicação disponibiliza as telas de personagens e episódios por meio da barra de navegação inferior.

## Executar no Android

### 1. Compilar a aplicação

Na raiz do projeto, execute:

```powershell
npm.cmd run build
```

### 2. Sincronizar com o Capacitor

```powershell
npx.cmd cap sync android
```

### 3. Abrir o Android Studio

```powershell
npx.cmd cap open android
```

### 4. Configurar o ambiente Android

No Android Studio:

1. Abra as configurações do Gradle e selecione o JDK 21 como Gradle JVM.
2. Verifique no SDK Manager se a plataforma Android API 36 está instalada.
3. Conclua a sincronização do Gradle.
4. Abra o Device Manager.
5. Crie ou selecione um dispositivo virtual Android.
6. Selecione a configuração app.
7. Clique no botão Run para compilar, instalar e executar o aplicativo.

Não é necessário manter o servidor Ionic em execução para utilizar o aplicativo Android.

### Executar em dispositivo físico

1. Utilize um dispositivo Android compatível.
2. Habilite as opções do desenvolvedor e a depuração USB.
3. Conecte o dispositivo ao computador utilizando um cabo USB.
4. Autorize a conexão de depuração no dispositivo.
5. Selecione o dispositivo no Android Studio.
6. Clique em Run.

### Gerar o APK

Com o JDK 21 configurado na variável JAVA_HOME e o SDK Android instalado, execute na raiz do projeto:

```powershell
npm.cmd run build
npx.cmd cap sync android
cd android
.\gradlew.bat assembleDebug
```

O APK de depuração será gerado em:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

## Solução de problemas

### PowerShell bloqueando scripts

No Windows, utilize os comandos npm.cmd, npx.cmd e ionic.cmd para evitar problemas relacionados à política de execução de scripts do PowerShell.

### Incompatibilidade com o Java

Utilize o JDK 21 para executar o Gradle. O Java 25 não é compatível com a versão do Gradle utilizada neste projeto.

### Caminho contendo caracteres especiais

Recomenda-se armazenar o projeto em uma pasta sem espaços ou caracteres acentuados.

Exemplo:

```text
C:\Projetos\mobileRickAndMorty
```

### Falha de comunicação com a API

Verifique a conexão com a internet e utilize o botão Tentar novamente apresentado pelo aplicativo.

## Testes realizados

Durante o desenvolvimento, foram realizados testes de:

- Carregamento de personagens e episódios.
- Busca e filtragem.
- Paginação.
- Navegação entre telas.
- Ausência de resultados.
- Falhas de comunicação com a API.
- Recuperação da conexão.
- Adaptação da interface para dispositivos móveis.
- Compilação e execução em emulador Android.

## Licença

Este projeto está disponibilizado sob a licença MIT. Consulte o arquivo LICENSE para mais informações.

## Finalidade acadêmica

Projeto desenvolvido para fins acadêmicos na disciplina de Mobile, utilizando a Rick and Morty API como fonte de dados.
