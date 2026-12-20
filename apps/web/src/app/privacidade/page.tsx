import type { Metadata } from "next";

import {
  ContactEmail,
  InlineLink,
  LegalList,
  LegalPage,
  LegalSection,
} from "@/components/legal-page";
import { APP_NAME, LEGAL_CONTROLLER } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Como o ${APP_NAME} coleta, usa, compartilha e protege seus dados pessoais, e como exercer seus direitos pela LGPD.`,
};

export default function PrivacidadePage() {
  return (
    <LegalPage
      title="Política de Privacidade"
      current="privacidade"
      intro={
        <p>
          Esta Política explica quais dados pessoais o {APP_NAME} trata, por
          quê, com quem eles são compartilhados e como você exerce seus
          direitos pela Lei Geral de Proteção de Dados (Lei nº 13.709/2018,
          “LGPD”). Ela complementa os{" "}
          <InlineLink href="/termos">Termos de Uso</InlineLink>.
        </p>
      }
    >
      <LegalSection title="1. Quem são os responsáveis pelos seus dados">
        <p>
          Os controladores dos dados pessoais tratados no {APP_NAME} são{" "}
          <strong className="text-ink-900">{LEGAL_CONTROLLER}</strong>. O canal
          para qualquer assunto de privacidade, incluindo pedidos de titulares
          e contato com o encarregado de dados, é <ContactEmail />.
        </p>
      </LegalSection>

      <LegalSection title="2. Quais dados coletamos">
        <LegalList>
          <li>
            <strong>Cadastro e login:</strong> nome, e-mail, nome de usuário (
            <code>@handle</code>) e, se você cria uma senha, só o hash dela
            (nunca a senha em texto). Guardamos também a data de confirmação do
            e-mail.
          </li>
          <li>
            <strong>Login com Google:</strong> se você usa “Continuar com
            Google”, recebemos apenas seu nome, e-mail e a confirmação de que o
            e-mail foi verificado (escopos <code>openid</code>,{" "}
            <code>email</code> e <code>profile</code>). Não acessamos Gmail,
            Drive, agenda ou contatos.
          </li>
          <li>
            <strong>Perfil (opcional):</strong> foto, bio, Instagram, faculdade e
            curso.
          </li>
          <li>
            <strong>Estudo:</strong> matérias, grade de horários, cronograma,
            agenda, metas, sessões do cronômetro, progresso nas aulas e revisões
            de flashcards.
          </li>
          <li>
            <strong>Comunidade:</strong> publicações e fotos no feed,
            comentários, curtidas, quem você segue, grupos de estudo e suas
            mensagens, mensagens privadas e convites para estudar.
          </li>
          <li>
            <strong>Materiais e retornos:</strong> PDFs e miniaturas que você
            envia, materiais salvos, denúncias e as avaliações que você manda
            pelo site.
          </li>
          <li>
            <strong>Premium e pagamentos:</strong> plano, valores, datas e
            situação de cada cobrança, uso do teste grátis e o identificador da
            sua conta de cliente no Asaas. O{" "}
            <strong>CPF ou CNPJ</strong> que você informa no pagamento é
            enviado direto ao Asaas, que o exige para emitir a cobrança; nós
            não o guardamos no nosso banco. Dados de cartão são digitados na
            página do Asaas e nunca passam por nós. No aplicativo, as assinaturas
            são processadas pela App Store (Apple) ou pelo Google Play e
            confirmadas pelo RevenueCat a partir do identificador da sua conta no{" "}
            {APP_NAME}, sem que recebamos dados do seu cartão.
          </li>
          <li>
            <strong>Dados técnicos:</strong> o endereço IP é usado na hora, em
            memória, para limitar tentativas de login e acessos abusivos, sem
            ser gravado no banco. Nossos provedores de hospedagem podem
            registrar IP, data e hora dos acessos em logs, como exige o Marco
            Civil da Internet.
          </li>
        </LegalList>
        <p>
          Não pedimos dados sensíveis (como saúde, religião ou origem racial).
          Evite incluí-los em publicações, mensagens ou materiais.
        </p>
      </LegalSection>

      <LegalSection title="3. Para que usamos e com qual base legal">
        <LegalList>
          <li>
            <strong>Prestar o serviço que você contratou</strong> (execução de
            contrato): criar e manter sua conta, autenticar o login, salvar seu
            estudo, mostrar conteúdo da sua faculdade e curso, fazer funcionar
            feed, mensagens, grupos e biblioteca, e liberar o premium.
          </li>
          <li>
            <strong>Comunicações sobre a conta</strong> (execução de contrato):
            código de confirmação, redefinição de senha e avisos sobre
            pagamentos ou mudanças importantes. Não enviamos e-mails de
            marketing.
          </li>
          <li>
            <strong>Segurança e prevenção de fraude</strong> (legítimo
            interesse): limitar tentativas de acesso, impedir contas em série e
            abuso do teste grátis, moderar conteúdo e apurar denúncias.
          </li>
          <li>
            <strong>Melhorar o produto</strong> (legítimo interesse): números
            agregados de uso para entender o que funciona e corrigir problemas.
          </li>
          <li>
            <strong>Obrigações legais</strong>: guardar registros de pagamento e
            de acesso pelos prazos da lei e atender ordens de autoridades.
          </li>
        </LegalList>
        <p>
          Não vendemos dados pessoais, não os usamos para publicidade e não os
          compartilhamos com anunciantes.
        </p>
        <p>
          <strong className="text-ink-900">Dados recebidos do Google.</strong>{" "}
          Quando você entra com “Continuar com Google”, o {APP_NAME} recebe
          apenas seu nome, seu e-mail e a confirmação de que o e-mail foi
          verificado. Esses dados servem só para criar sua conta, identificar
          você nos próximos logins e enviar as comunicações da conta. Eles não
          são vendidos, não são usados para publicidade, não são repassados a
          terceiros (exceto quando a lei exigir) e não são usados para treinar
          modelos de inteligência artificial. O uso e a transferência de
          informações recebidas das APIs do Google seguem a{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            className="font-medium text-link-700 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Política de Dados do Usuário dos Serviços de API do Google
          </a>
          , incluindo os requisitos de Uso Limitado. Você pode desvincular o{" "}
          {APP_NAME} da sua Conta do Google a qualquer momento em{" "}
          <a
            href="https://myaccount.google.com/connections"
            className="font-medium text-link-700 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            myaccount.google.com/connections
          </a>{" "}
          e excluir sua conta na página Perfil (ou pedir pelo canal da seção 1).
        </p>
      </LegalSection>

      <LegalSection title="4. O que fica visível para outras pessoas">
        <LegalList>
          <li>
            <strong>Perfil público</strong> (<code>/u/seu-handle</code>, aberto
            inclusive a quem não tem conta): nome, <code>@handle</code>, foto,
            bio, Instagram, faculdade, curso, data de entrada, reputação,
            materiais aprovados e as estatísticas das sessões de estudo que
            você marcar como públicas ou compartilhar no feed.
          </li>
          <li>
            <strong>Para quem tem conta:</strong> suas publicações, fotos e
            comentários no feed, curtidas e materiais aprovados da biblioteca.
          </li>
          <li>
            <strong>Grupos de estudo:</strong> mensagens e participantes ficam
            visíveis para os membros do grupo; seu tempo de estudo só aparece
            se você ativar o compartilhamento.
          </li>
          <li>
            <strong>Mensagens privadas:</strong> só você e a outra pessoa veem.
            Não acessamos esse conteúdo, salvo quando necessário para apurar
            uma denúncia, garantir a segurança da plataforma ou cumprir
            obrigação legal ou ordem judicial.
          </li>
        </LegalList>
        <p>
          Seu e-mail, sessões de estudo privadas (o padrão), agenda, metas e
          dados de pagamento nunca aparecem para outras pessoas.
        </p>
      </LegalSection>

      <LegalSection title="5. Com quem compartilhamos">
        <p>
          Usamos fornecedores que tratam dados em nosso nome, apenas para fazer
          o serviço funcionar:
        </p>
        <LegalList>
          <li>
            <strong>Hospedagem e banco de dados:</strong> servidores onde o site
            roda e onde ficam os dados da conta.
          </li>
          <li>
            <strong>Armazenamento de arquivos (Cloudflare R2):</strong> PDFs e
            miniaturas enviados à biblioteca.
          </li>
          <li>
            <strong>Envio de e-mails:</strong> serviço que entrega os códigos de
            confirmação e os links de redefinição de senha.
          </li>
          <li>
            <strong>Asaas:</strong> processa os pagamentos do premium no site e recebe
            nome, e-mail e CPF/CNPJ de quem compra. O Asaas também é
            controlador desses dados para cumprir as próprias obrigações legais
            e segue a política de privacidade dele.
          </li>
          <li>
            <strong>Apple, Google e RevenueCat:</strong> no aplicativo, as
            assinaturas são cobradas pela App Store ou pelo Google Play. O
            RevenueCat recebe o identificador da conta no {APP_NAME} e os dados
            da compra enviados pelas lojas para confirmar a assinatura; o{" "}
            {APP_NAME} não recebe dados do cartão. Quando você ativa as
            notificações no celular, guardamos o identificador de envio do
            aparelho (token push) e usamos o Firebase Cloud Messaging (Google)
            no Android e o Apple Push Notification service (APNs) no iOS para
            entregar os avisos.
          </li>
          <li>
            <strong>Sightengine:</strong> analisa automaticamente as fotos
            enviadas ao feed, a foto de perfil e as fotos fixadas, para barrar
            conteúdo sexual, violento ou ofensivo antes de ele aparecer. Ela
            recebe só a imagem, sem nome nem e-mail.
          </li>
          <li>
            <strong>Google:</strong> autentica quem escolhe “Continuar com
            Google”.
          </li>
          <li>
            <strong>YouTube e Vimeo:</strong> as aulas gravadas do premium são
            vídeos incorporados desses serviços. Ao assistir, eles podem
            coletar dados de acordo com as políticas deles; no YouTube usamos o
            modo de privacidade aprimorada quando disponível.
          </li>
        </LegalList>
        <p>
          Também podemos compartilhar dados quando a lei exigir, por ordem
          judicial ou para defender direitos em processo.
        </p>
        <p>
          Alguns desses fornecedores guardam dados em servidores fora do Brasil
          (por exemplo, nos Estados Unidos). Nesses casos, a transferência
          segue o art. 33 da LGPD, com fornecedores que adotam cláusulas
          contratuais e medidas de segurança adequadas.
        </p>
      </LegalSection>

      <LegalSection title="6. Cookies e armazenamento no navegador">
        <p>
          Usamos só o necessário para o site funcionar, sem cookies de
          publicidade ou de rastreamento de terceiros:
        </p>
        <LegalList>
          <li>
            <strong>Cookie de sessão:</strong> mantém você conectado por até 30
            dias e protege o login.
          </li>
          <li>
            <strong>Armazenamento local:</strong> lembra o tema (claro ou
            escuro), o cronômetro em andamento, a meta de estudo e se você já
            viu o tutorial.
          </li>
          <li>
            <strong>Funcionamento offline:</strong> um <em>service worker</em>{" "}
            guarda arquivos do site para ele abrir mais rápido e mostrar uma
            página quando você estiver sem internet.
          </li>
        </LegalList>
        <p>
          Se você bloquear esses recursos no navegador, o login e o cronômetro
          podem não funcionar.
        </p>
      </LegalSection>

      <LegalSection title="7. Por quanto tempo guardamos">
        <LegalList>
          <li>
            <strong>Dados da conta e de uso:</strong> enquanto a conta existir.
          </li>
          <li>
            <strong>Códigos de confirmação e links de senha:</strong> valem 15 e
            30 minutos e são apagados ao serem usados ou substituídos.
          </li>
          <li>
            <strong>Arquivos enviados e não publicados:</strong> apagados em até
            1 dia.
          </li>
          <li>
            <strong>Registros de acesso dos provedores:</strong> pelo menos 6
            meses, como exige o Marco Civil da Internet.
          </li>
          <li>
            <strong>Registros de pagamento:</strong> pelo prazo exigido pela
            legislação fiscal e de consumo (em geral, 5 anos), inclusive no
            Asaas.
          </li>
        </LegalList>
        <p>
          Quando a conta é excluída, apagamos seus dados de perfil, estudo,
          publicações, mensagens e os materiais que você enviou, com os
          arquivos. Ficam apenas os registros que a lei nos obriga a manter,
          pelo tempo exigido, e cópias de segurança, que são substituídas
          periodicamente.
        </p>
      </LegalSection>

      <LegalSection id="direitos" title="8. Seus direitos">
        <p>Pela LGPD (art. 18), você pode pedir a qualquer momento:</p>
        <LegalList>
          <li>confirmação de que tratamos seus dados e acesso a eles;</li>
          <li>correção de dados incompletos, errados ou desatualizados;</li>
          <li>
            uma cópia dos seus dados em formato legível (portabilidade);
          </li>
          <li>
            anonimização, bloqueio ou eliminação de dados desnecessários ou
            tratados em desacordo com a lei;
          </li>
          <li>a exclusão da sua conta e dos seus dados;</li>
          <li>
            informação sobre com quem compartilhamos seus dados;
          </li>
          <li>
            revisão de decisões tomadas só por meios automatizados, e oposição
            a tratamentos baseados em legítimo interesse.
          </li>
        </LegalList>
        <p>
          Boa parte você já faz sozinho, depois de entrar, na página{" "}
          <strong className="text-ink-900">Editar perfil</strong>: editar ou apagar foto,
          bio, faculdade e curso; baixar uma cópia dos seus dados (arquivo
          JSON); e excluir a conta, com tudo o que é dela. Suas publicações no
          feed e sessões de estudo você apaga direto nelas. Para o resto,
          inclusive retirar um material
          da biblioteca, escreva para <ContactEmail /> a partir do
          e-mail da sua conta (para confirmarmos que é você). Respondemos em até
          15 dias.
        </p>
        <p>
          Se achar que não atendemos bem o seu pedido, você também pode
          reclamar na Autoridade Nacional de Proteção de Dados (ANPD), em{" "}
          <a
            href="https://www.gov.br/anpd"
            className="font-medium text-link-700 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            gov.br/anpd
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="9. Como protegemos seus dados">
        <LegalList>
          <li>conexão sempre criptografada (HTTPS);</li>
          <li>
            senhas guardadas só como hash bcrypt, e códigos e links de acesso
            guardados só como hash;
          </li>
          <li>
            limite de tentativas no login, no cadastro e na confirmação de
            e-mail;
          </li>
          <li>
            sessões derrubadas em todos os aparelhos quando a senha é
            redefinida;
          </li>
          <li>
            PDFs e imagens verificados pelo conteúdo do arquivo antes de serem
            aceitos;
          </li>
          <li>
            acesso administrativo restrito a poucas pessoas e só quando
            necessário.
          </li>
        </LegalList>
        <p>
          Nenhum sistema é totalmente imune a falhas. Se ocorrer um incidente de
          segurança que possa causar risco ou dano relevante a você, avisaremos
          você e a ANPD, como manda a lei.
        </p>
      </LegalSection>

      <LegalSection title="10. Menores de idade">
        <p>
          O {APP_NAME} é voltado a estudantes universitários e exige pelo menos
          16 anos. Não coletamos de propósito dados de menores de 16 anos. Se
          você souber de uma conta nessa situação, avise-nos em{" "}
          <ContactEmail /> e ela será removida.
        </p>
      </LegalSection>

      <LegalSection title="11. Mudanças nesta Política">
        <p>
          Podemos atualizar esta Política quando o serviço mudar. A data no
          topo da página indica a versão em vigor, e mudanças importantes serão
          avisadas no site ou por e-mail.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
