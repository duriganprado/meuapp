# 🚀 App Template com Firebase - Guia Completo

Este é um template educativo de React Native com Expo que inclui autenticação Firebase e estrutura de navegação completa. Foi criado especificamente para facilitar o aprendizado e personalização.

## 📱 Funcionalidades Implementadas

✅ **Autenticação Firebase**
- Login com email/senha
- Cadastro de novos usuários
- Logout seguro
- Contexto de autenticação global
# meuapp

Este repositório contém um template de aplicativo Expo + React Native (compatível com web) com um provedor de autenticação Firebase (email/senha) implementado de forma defensiva. O objetivo é servir como ponto de partida seguro e simples para projetos que queiram integrar autenticação com Firebase.

---

## Sumário

- Pré-requisitos
- Instalação
- Configuração do Firebase
- Rodando em desenvolvimento (web)
- Fluxo de autenticação (comportamento)
- Estrutura importante de arquivos
- Commit & Push para o repositório remoto
- Dicas e resolução de problemas

---

## Pré-requisitos

- Node.js (recomendo LTS >= 16)
- npm ou yarn
- Expo CLI (opcional globalmente: `npm install -g expo-cli`)
- Conta e projeto no Firebase (para autenticação)

Observação: este projeto foi testado para rodar no ambiente Windows com PowerShell. Ajustes mínimos podem ser necessários em outros sistemas.

---

## Instalação

1. Clone o repositório (ou sincronize o fork):

  git clone <URL_DO_REPOSITORIO>

2. Entre na pasta do projeto:

  cd meuapp

3. Instale dependências usando npm. Se o npm reclamar sobre peer dependencies (comuns em pacotes React/Expo), use a flag `--legacy-peer-deps` para permitir a instalação sem bloqueios:

  npm install --legacy-peer-deps

  Ou, se preferir yarn:

  yarn install

4. (Opcional) Caso use yarn ou um gerenciador diferente, adapte os comandos seguintes conforme necessário.

---

## Configuração do Firebase

Este template usa um arquivo local opcional `contexts/firebaseConfig.ts` para facilitar testes locais. Em produção você deve mover essas chaves para variáveis de ambiente.

1. Crie um projeto no Firebase Console e habilite Authentication → Email/Password.

2. No painel do projeto, copie as configurações do app web (apiKey, authDomain, projectId, etc.).

3. Crie o arquivo `contexts/firebaseConfig.ts` (opcional — existe um exemplo `.env.example`) com o seguinte conteúdo (substitua pelos seus valores):

```ts
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: 'SUA_API_KEY',
  authDomain: 'SEU_AUTH_DOMAIN',
  projectId: 'SEU_PROJECT_ID',
  storageBucket: 'SEU_STORAGE_BUCKET',
  messagingSenderId: 'SEU_MESSAGING_SENDER_ID',
  appId: 'SEU_APP_ID',
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export default app
```

4. Alternativa com variáveis de ambiente: você pode exportar as chaves com o prefixo `EXPO_PUBLIC_` (por exemplo `EXPO_PUBLIC_FIREBASE_API_KEY`) e o provedor tentará inicializar o Firebase a partir das variáveis de ambiente se `contexts/firebaseConfig.ts` não for encontrado.

Importante: nunca comite chaves sensíveis em repositórios públicos — use `.gitignore` e variáveis de ambiente em produção.

---

## Rodando em desenvolvimento (Web)

1. Inicie o servidor de desenvolvimento do Expo (web):

```powershell
npx expo start --web --clear
```

2. Abra o endereço que o Expo mostrar (normalmente `http://localhost:19006` ou similar) no navegador.

3. Teste o fluxo de autenticação:

- Na tela de cadastro, o app cria o usuário no Firebase e, propositalmente, NÃO realiza login automático. Após o cadastro, você será redirecionado para a tela de login.
- Faça login com as credenciais cadastradas; ao autenticar com sucesso, você será redirecionado para a tela principal.
- Na tela de perfil, o botão "Sair" desconecta o usuário e retorna para a tela de entrada.

---

## Fluxo de autenticação (comportamento específico)

- Cadastro (Sign Up): cria o usuário no Firebase, salva o primeiro nome no campo `displayName`, em seguida faz sign out automático para evitar logon persistente. O usuário é então redirecionado à tela de login.
- Login (Sign In): realiza a autenticação com email e senha; após sucesso o usuário é setado no contexto e navegado para a área principal.
- Logout: executa `signOut` no Firebase e redireciona para a tela inicial.

Estas decisões foram tomadas para que o template seja seguro e forçe um login explícito após cadastro (ideal para aplicativos que exigem email verification ou passos adicionais após registro).

---

## Estrutura importante de arquivos

- `app/` — telas e rotas do aplicativo (landing, login, signup, tabs, profile, etc.)
- `contexts/AuthContextFirebase.tsx` — provedor de autenticação com Firebase (defensivo)
- `contexts/firebaseConfig.ts` — arquivo de configuração local do Firebase (opcional e prático para desenvolvimento)
- `components/` — componentes UI reutilizáveis

---

## Commit & Push (sincronizando com o fork remoto)

Depois de fazer alterações locais (ex: atualizar README), você pode commitar e enviar para o repositório remoto. Um exemplo de fluxo Git no PowerShell:

```powershell
git add .
git commit -m "docs: atualizar README com instruções de instalação e Firebase"
git push origin master
```

Se você estiver trabalhando com um fork e quiser criar um branch e enviar apenas suas mudanças:

```powershell
git checkout -b feat/firebase-auth-readme
git add README.md
git commit -m "docs: adicionar README com setup Firebase e instruções"
git push origin feat/firebase-auth-readme
```

Observação: o push pode falhar se você não tiver permissões no repositório remoto. Nesse caso, crie um branch e abra um pull request no repositório original.

---

## Dicas e resolução de problemas

- Erros de CORS / domínio não autorizado ao usar Firebase Web: verifique em Firebase Console → Authentication → Sign-in method → Authorized domains e adicione `localhost` e `localhost:19006` (ou a porta que o Expo mostrar).
- Se o app não iniciar após alterações de dependências, tente limpar cache do Expo/Metro:

```powershell
npx expo start --web --clear
```

- Se houver conflitos de peer dependencies, instale com `npm install --legacy-peer-deps`.

- Para mover a configuração do `contexts/firebaseConfig.ts` para variáveis de ambiente, crie um `.env` local com as chaves `EXPO_PUBLIC_FIREBASE_API_KEY`, etc., e remova o arquivo local (ou mantenha-o no `.gitignore`). Veja `.env.example` como referência.

---

## Licença

Este repositório serve como template; verifique as licenças das dependências utilizadas.

---

Se quiser, eu também posso criar um arquivo `.env` de exemplo atualizado a partir do `.env.example` existente ou ajudar a abrir um Pull Request com essas mudanças no repositório remoto.
