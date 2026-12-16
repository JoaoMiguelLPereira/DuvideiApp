# Fokar Mobile (`apps/mobile`)

Casca nativa em **Capacitor** para **Android** e **iOS** que carrega o site de produção (`https://kfokar.com.br`).

Como o app aponta para a URL de produção (`server.url` em `capacitor.config.ts`), **qualquer deploy do site atualiza automaticamente a web, o app Android e o app iOS**, sem precisar gerar novo build nem esperar revisão das lojas.

---

## Quando é preciso gerar novo build e enviar às lojas

- Troca do ícone do app, splash screen, nome (`Fokar`) ou permissões nativas;
- Adição ou atualização de plugins do Capacitor (ex.: push notifications, câmera, biometria, compras in-app);
- Atualizações anuais exigidas por Google e Apple para compilar com versões mais recentes do Android SDK / Xcode.

---

## Pré-requisitos

- **Node.js 24** e **pnpm** (gerenciados no monorepo);
- **Android:** JDK 21 e Android Studio / Android SDK com `ANDROID_HOME` configurado (ex.: `export ANDROID_HOME=$HOME/Android/Sdk`);
- **iOS:** Mac com Xcode instalado (ou serviço de build em nuvem como Codemagic / EAS / GitHub Actions `macos-*`).

---

## Fluxo de desenvolvimento

Para testar apontando para o servidor Next.js local no mesmo Wi-Fi:

```bash
# 1. Suba o site na raiz do monorepo
pnpm dev

# 2. Sincronize o projeto nativo apontando para o IP da sua máquina
cd apps/mobile
CAP_SERVER_URL=http://192.168.x.x:3000 pnpm sync

# 3. Rode no celular (USB) ou emulador Android
pnpm run:android
```

> **Importante:** o `cap sync` grava o `CAP_SERVER_URL` dentro dos projetos nativos (`android/` e `ios/`). Antes de gerar qualquer build de produção/release, rode `pnpm sync` **sem** a variável `CAP_SERVER_URL` para voltar a apontar para `https://kfokar.com.br`.

---

## Ícones e Splash Screen

Os arquivos-fonte ficam em `apps/mobile/assets/` e são gerados a partir do símbolo oficial do Fokar:

```bash
cd apps/mobile
pnpm assets
pnpm sync
```

---

## Release Android (Google Play)

1. Garanta que o `cap sync` foi rodado em modo produção (sem `CAP_SERVER_URL`).
2. Gere uma keystore de assinatura (guarde o arquivo e as senhas em local seguro, fora do Git):
   ```bash
   keytool -genkey -v -keystore fokar-release.jks -keyalg RSA -keysize 2048 -validity 10000 -alias fokar
   ```
3. Configure a assinatura no `android/app/build.gradle` (ou via variáveis de ambiente) e gere o Android App Bundle (`.aab`):
   ```bash
   cd apps/mobile/android
   ./gradlew bundleRelease
   ```
   O arquivo gerado fica em `android/app/build/outputs/bundle/release/app-release.aab`.
4. No **Google Play Console**, ative o **Play App Signing** e envie o `.aab`.
5. **Atenção:** contas pessoais novas da Google Play exigem um **teste fechado com pelo menos 12 testadores por 14 dias contínuos** antes de liberar o app para produção.

---

## Release iOS (App Store)

1. Conta no **Apple Developer Program** (US$ 99/ano).
2. Abra o projeto no Xcode (em um Mac):
   ```bash
   cd apps/mobile
   pnpm ios
   ```
3. Selecione o seu **Team** em *Signing & Capabilities* e configure o Bundle Identifier (`br.com.kfokar.app`).
4. Faça *Product → Archive* e envie para o **App Store Connect / TestFlight**.
5. Sem Mac local, é possível automatizar o `xcodebuild` / archive em nuvem (Codemagic, GitHub Actions `macos` etc.).

---

## Recursos Nativos Integrados

- **Push Notifications (`@capacitor/push-notifications`):** registro automático do aparelho autenticado, controle em *Editar perfil → Notificações no celular*, navegação direta ao tocar na notificação e envio pelo servidor via **FCM HTTP v1** (Android) e **APNs HTTP/2** (iOS) para curtidas, comentários, novos seguidores, mensagens diretas e desafios de duelo.
- **Feedback Háptico (`@capacitor/haptics`):** vibrações nativas sutis no cronômetro (iniciar, pausar, finalizar e virada do Pomodoro), flashcards, curtidas, seguir, conclusão de aula e navegação na barra inferior.
- **Compartilhamento Nativo (`@capacitor/share` + `@capacitor/filesystem`):** *Share Sheet* nativo para imagens/vídeos dos cartões de story, convites de grupos de estudo, publicações do feed e perfis públicos.

### Configuração das Notificações Push

1. **Android (Firebase Cloud Messaging):**
   - Crie um projeto no **Firebase Console** e adicione o app Android com o pacote `br.com.kfokar.app`;
   - Baixe o `google-services.json` e coloque em `apps/mobile/android/app/google-services.json`;
   - Em *Project Settings → Service accounts*, gere uma chave privada JSON e preencha no servidor: `FCM_PROJECT_ID`, `FCM_CLIENT_EMAIL` e `FCM_PRIVATE_KEY`.
2. **iOS (Apple Push Notification service — APNs):**
   - No Xcode (`apps/mobile/ios`), adicione a capability **Push Notifications** no target `App`;
   - No portal **Apple Developer → Keys**, crie uma chave com **Apple Push Notifications service (APNs)** habilitado, baixe o `.p8` e preencha no servidor: `APNS_KEY_ID`, `APNS_TEAM_ID`, `APNS_PRIVATE_KEY` e `APNS_BUNDLE_ID="br.com.kfokar.app"`.
3. **Banco de dados:** rode `pnpm db:deploy` para aplicar a migration `20261216140000_push_devices`.

---

## Próximos passos recomendados

- **Deep Links (Universal Links / App Links):** publicar `/.well-known/assetlinks.json` (com o SHA-256 do certificado de assinatura do Android) e `/.well-known/apple-app-site-association` (com o Team ID da Apple) no `apps/web` para abrir links `https://kfokar.com.br/...` direto no app.

---

## Compras no app (RevenueCat)

O app usa `@revenuecat/purchases-capacitor` para vender as assinaturas auto-renováveis via **App Store** e **Google Play** (o plano avulso de 1 mês e pagamentos por Pix/boleto ficam apenas no site via Asaas).

IDs dos produtos nas duas lojas:
- `fokar_premium_monthly`
- `fokar_premium_semiannual`
- `fokar_premium_annual`

### Passo a passo de configuração

1. **RevenueCat:** crie um projeto no painel do RevenueCat.
2. **Google Play Console:**
   - Publique ao menos uma versão do app na faixa de **teste interno**;
   - Em *Monetização → Produtos → Assinaturas*, crie as 3 assinaturas acima;
   - Crie uma conta de serviço no Google Cloud com permissão de acesso financeiro/pedidos e envie o JSON no RevenueCat;
   - Cadastre sua conta em *Teste de licença* para testar compras sem cobrança real.
3. **App Store Connect:**
   - Aceite o *Paid Apps Agreement* e preencha dados bancários e fiscais;
   - Crie o grupo de assinaturas **"Fokar Premium"** com os 3 IDs acima;
   - Gere uma chave de **In-App Purchase (`.p8`)** e configure no RevenueCat;
   - Use *Sandbox Testers* / TestFlight para validar compras no iOS;
   - No Xcode (`apps/mobile/ios`), adicione a capability **In-App Purchase** no target `App`.
4. **Offerings e Entitlement no RevenueCat:**
   - Crie o entitlement `premium` e vincule os 3 produtos (iOS e Android);
   - Crie a offering `default` (marcada como *current*) com os pacotes *Monthly*, *Six Month* e *Annual*.
5. **Webhook e variáveis de ambiente:**
   - No RevenueCat (*Integrations → Webhooks*), aponte para `https://kfokar.com.br/api/webhooks/revenuecat` com o cabeçalho `Authorization` igual a `REVENUECAT_WEBHOOK_AUTH`;
   - Preencha em produção: `REVENUECAT_IOS_API_KEY`, `REVENUECAT_ANDROID_API_KEY`, `REVENUECAT_SECRET_KEY`, `REVENUECAT_WEBHOOK_AUTH` e `REVENUECAT_ENTITLEMENT_ID="premium"`.
6. **Banco de dados:** aplique a migration no deploy com `pnpm db:deploy`.

> **Taxa das lojas:** Apple e Google cobram 15% nas assinaturas (ou no programa *Small Business*, se elegível). Os preços exibidos no app vêm diretamente das lojas, não do `.env`.
