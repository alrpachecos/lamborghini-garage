# 🚗 Lamborghini Garage

<div align="center">

![Lamborghini Logo](https://img.shields.io/badge/Lamborghini-Garage-01a6b3?style=for-the-badge&logo=car&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.79.6-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-53.0.22-000000?style=for-the-badge&logo=expo&logoColor=white)

</div>

## 📱 Sobre o Projeto

**Lamborghini Garage** é um aplicativo móvel desenvolvido em React Native que oferece uma experiência premium para explorar e visualizar carros da lendária marca italiana. O app apresenta uma interface elegante e intuitiva para navegar entre diferentes modelos Lamborghini, exibindo informações detalhadas, imagens de alta qualidade e preços.

## ✨ Funcionalidades

- 🖼️ **Visualização de Carros**: Interface elegante para exibir modelos Lamborghini
- 🔄 **Navegação Intuitiva**: Navegue facilmente entre diferentes carros com botões de anterior/próximo
- 💰 **Informações de Preço**: Visualize preços atualizados dos veículos
- 🎨 **Design Responsivo**: Interface adaptável para diferentes tamanhos de tela
- 📱 **Multiplataforma**: Funciona em iOS, Android e Web
- ⚡ **Performance Otimizada**: Carregamento rápido e navegação fluida

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React Native 0.79.6** - Framework para desenvolvimento mobile
- **TypeScript 5.8.3** - Linguagem com tipagem estática
- **Expo 53.0.22** - Plataforma para desenvolvimento React Native

### Bibliotecas
- **Axios 1.11.0** - Cliente HTTP para requisições à API
- **React 19.0.0** - Biblioteca para interfaces de usuário

### Desenvolvimento
- **@babel/core** - Transpilador JavaScript
- **@types/react** - Tipos TypeScript para React

## 🏗️ Arquitetura do Projeto

```
lamborghini-garage/
├── 📁 src/
│   ├── 📁 api/
│   │   └── getCars.ts          # Serviços de API
│   ├── 📁 components/
│   │   ├── BuyButton/          # Botão de compra
│   │   ├── CardView/           # Visualização principal do carro
│   │   ├── Logo/               # Componente de logo
│   │   └── Separator/          # Separador visual
│   ├── 📁 constants/
│   │   └── car.ts              # Constantes da aplicação
│   ├── 📁 screens/
│   │   └── GarageScreen/       # Tela principal da garagem
│   └── 📁 types/
│       └── globals.d.ts        # Tipos globais
├── 📁 assets/                  # Recursos visuais
├── 📁 node_modules/            # Dependências
├── package.json                 # Configurações do projeto
├── tsconfig.json               # Configurações TypeScript
└── app.json                    # Configurações Expo
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou yarn
- Expo CLI instalado globalmente

### Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/lamborghini-garage.git
cd lamborghini-garage
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
```

3. **Execute o projeto**
```bash
# Iniciar o servidor de desenvolvimento
npm start
# ou
yarn start

# Executar no Android
npm run android
# ou
yarn android

# Executar no iOS
npm run ios
# ou
yarn ios

# Executar na Web
npm run web
# ou
yarn web
```

## 📱 Estrutura dos Componentes

### CardView
Componente principal que exibe as informações do carro:
- **Imagem do veículo** com URL dinâmica
- **Informações do carro** (marca, nome, ano)
- **Controles de navegação** (anterior/próximo)
- **Botão de compra** integrado

### BuyButton
Botão estilizado para ações de compra com design premium.

### Logo
Componente de logo da aplicação com estilização personalizada.

### Separator
Separador visual para organizar o layout da interface.

## 🔌 API e Dados

O aplicativo consome dados de uma API externa que fornece informações sobre carros Lamborghini:

- **Base URL da API**: `https://digitalinnovationone.github.io/fake-data-api-lamborghini/api/lamborghini.json`
- **Base URL dos Assets**: `https://digitalinnovationone.github.io/fake-data-api-lamborghini/assets`

### Estrutura dos Dados
```typescript
interface ICar {
  id: number;           // Identificador único
  carName: string;      // Nome do modelo
  releaseYear: number;  // Ano de lançamento
  price: string;        // Preço formatado
}
```

## 🎨 Design e UX

- **Paleta de Cores**: Utiliza as cores oficiais da Lamborghini (#01a6b3)
- **Tipografia**: Hierarquia clara e legível
- **Layout**: Design responsivo e adaptável
- **Navegação**: Controles intuitivos para navegar entre carros
- **Imagens**: Visualização em alta qualidade dos veículos

## 📱 Compatibilidade

- **iOS**: 12.0+
- **Android**: 5.0+ (API 21+)
- **Web**: Navegadores modernos
- **Tablets**: Suporte completo para iPad e Android tablets

## 🔧 Scripts Disponíveis

```json
{
  "start": "expo start",           # Inicia o servidor de desenvolvimento
  "android": "expo start --android", # Executa no emulador/dispositivo Android
  "ios": "expo start --ios",       # Executa no simulador/dispositivo iOS
  "web": "expo start --web"        # Executa no navegador web
}
```
## 👨‍💻 Desenvolvedor

**André Silva** - Desenvolvedor Front-End - Mobile

---

<div align="center">

**Desenvolvido com ❤️ e ☕**

![Made with Love](https://img.shields.io/badge/Made%20with-Love-red?style=for-the-badge)
![Coffee](https://img.shields.io/badge/Coffee-☕-orange?style=for-the-badge)

</div>
