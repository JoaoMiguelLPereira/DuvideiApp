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
  title: "Termos de Uso",
  description: `Regras de uso da plataforma ${APP_NAME}, do plano premium e dos materiais compartilhados.`,
};

export default function TermosPage() {
  return (
    <LegalPage
      title="Termos de Uso"
      current="termos"
      intro={
        <p>
          Estes Termos explicam as regras para usar o {APP_NAME}. Ao criar uma
          conta ou usar a plataforma, você concorda com eles e com a{" "}
          <InlineLink href="/privacidade">Política de Privacidade</InlineLink>.
          Se não concordar, não use o serviço.
        </p>
      }
    >
      <LegalSection title="1. Quem somos">
        <p>
          O {APP_NAME} é uma plataforma de apoio ao estudo universitário, com
          aulas interativas, provas e exercícios resolvidos, flashcards,
          cronômetro de estudo, organização de matérias e cronograma, feed,
          mensagens, grupos de estudo e uma biblioteca colaborativa de PDFs.
        </p>
        <p>
          O serviço é oferecido por <strong className="text-ink-900">{LEGAL_CONTROLLER}</strong>{" "}
          (“nós”). Para falar conosco sobre estes Termos, escreva para{" "}
          <ContactEmail />.
        </p>
        <p>
          O {APP_NAME} é um projeto independente e{" "}
          <strong className="text-ink-900">
            não tem vínculo com nenhuma universidade
          </strong>
          . Os nomes de instituições, cursos e disciplinas aparecem só para
          organizar o conteúdo.
        </p>
      </LegalSection>

      <LegalSection title="2. Sua conta">
        <LegalList>
          <li>
            Para usar o {APP_NAME} você precisa ter pelo menos 16 anos. Quem
            tem menos de 18 anos só pode contratar o premium com autorização de
            um responsável legal.
          </li>
          <li>
            Você deve informar dados verdadeiros, confirmar seu e-mail e não se
            passar por outra pessoa ou instituição.
          </li>
          <li>
            A conta é pessoal: não compartilhe, venda ou empreste o seu acesso.
            Você é responsável pelo que acontece nela e deve manter sua senha
            em segredo. Se suspeitar de uso indevido, redefina a senha e nos
            avise.
          </li>
          <li>
            Você pode parar de usar o serviço quando quiser e excluir a conta
            na página Perfil, ou pedir a exclusão pelo contato acima (veja a{" "}
            <InlineLink href="/privacidade#direitos">Política de Privacidade</InlineLink>
            ).
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection id="premium" title="3. Plano gratuito e premium">
        <p>
          A maior parte do {APP_NAME} é gratuita. O plano premium libera
          recursos pagos, descritos na página{" "}
          <strong className="text-ink-900">Premium</strong> (disponível
          depois de entrar). Os recursos de cada
          plano podem mudar com o tempo; o que você já pagou continua valendo
          até o fim do período contratado.
        </p>

        <h3 className="pt-1 font-semibold text-ink-900">Teste grátis</h3>
        <p>
          Quem nunca teve o premium pode ativar um teste grátis de 7 dias, uma
          única vez por pessoa. O teste não pede pagamento e{" "}
          <strong className="text-ink-900">não vira cobrança automática</strong>
          : ao fim dele, a conta volta para o plano gratuito. Criar contas
          extras para repetir o teste é proibido e pode levar à suspensão
          dessas contas.
        </p>

        <h3 className="pt-1 font-semibold text-ink-900">Planos e pagamento</h3>
        <LegalList>
          <li>
            Os planos e preços em vigor são os mostrados na página Premium no
            momento da compra.
          </li>
          <li>
            Os pagamentos são processados pelo <strong>Asaas</strong>, que
            recebe por Pix, boleto ou cartão de crédito. Nós não recebemos nem
            guardamos dados do seu cartão.
          </li>
          <li>
            O premium é liberado quando o Asaas confirma o pagamento. Boleto
            pode levar até 3 dias úteis para ser confirmado.
          </li>
          <li>
            Nos planos de pagamento único (1 mês e anual), o premium vale pelo
            período pago e não é renovado automaticamente.
          </li>
          <li>
            Nos planos por assinatura (mensal e semestral), uma cobrança é
            gerada a cada mês, até o número de mensalidades indicado no plano.
            Cada mensalidade paga libera mais um mês de premium. Se uma
            mensalidade não for paga, o premium não é estendido.
          </li>
          <li>
            No aplicativo, as assinaturas são cobradas e renovadas
            automaticamente pela App Store (Apple) ou pelo Google Play, nos
            valores e prazos exibidos na loja no momento da compra.
          </li>
        </LegalList>

        <h3 className="pt-1 font-semibold text-ink-900">Cancelamento</h3>
        <p>
          Você pode cancelar a assinatura a qualquer momento escrevendo para{" "}
          <ContactEmail /> a partir do e-mail da sua conta. O cancelamento
          impede as próximas cobranças, sem multa, e o premium continua ativo
          até o fim do período já pago. Assinaturas feitas pelo aplicativo devem
          ser canceladas diretamente nas configurações da sua conta na App Store
          ou no Google Play, com pelo menos 24 horas de antecedência da
          renovação.
        </p>

        <h3 className="pt-1 font-semibold text-ink-900">
          Direito de arrependimento e reembolso
        </h3>
        <p>
          Como a compra é feita pela internet, você pode desistir em até{" "}
          <strong className="text-ink-900">7 dias corridos</strong> a partir do
          pagamento e receber o valor integral de volta, conforme o art. 49 do
          Código de Defesa do Consumidor. Basta pedir pelo e-mail{" "}
          <ContactEmail />. Na assinatura, esse prazo vale para a primeira
          mensalidade.
        </p>
        <p>
          Depois desse prazo, os valores já pagos não são reembolsados,
          inclusive se você cancelar antes do fim do período, salvo falha nossa
          que impeça o uso do premium ou outra hipótese prevista em lei. O
          reembolso volta pelo mesmo meio de pagamento, pelo Asaas. Quando um
          pagamento é reembolsado ou contestado (chargeback), o período de
          premium correspondente é retirado. Em compras feitas pelo aplicativo,
          pedidos de reembolso seguem as regras e o processo da App Store
          (Apple) ou do Google Play.
        </p>
      </LegalSection>

      <LegalSection title="4. Conteúdo que você publica">
        <p>
          Você continua dono do que publica no {APP_NAME}: PDFs, publicações no
          feed, comentários, mensagens, fotos e respostas. Ao publicar, você nos
          dá uma licença gratuita e não exclusiva para guardar, exibir,
          adaptar ao formato da plataforma (por exemplo, gerar a miniatura de
          um PDF) e distribuir esse conteúdo dentro do {APP_NAME}, só para
          fazer o serviço funcionar. A licença termina quando o conteúdo é
          apagado, exceto pelas cópias que outras pessoas já salvaram ou baixaram.
        </p>
        <p>Ao enviar um material, você declara que:</p>
        <LegalList>
          <li>
            é o autor ou tem autorização para compartilhá-lo (por exemplo,
            resumos e listas feitos por você, ou provas já divulgadas
            publicamente pelos professores ou pela instituição);
          </li>
          <li>
            ele não traz livros, apostilas ou cursos comerciais, nem outros
            materiais protegidos por direitos autorais sem autorização;
          </li>
          <li>
            ele não expõe dados pessoais de outras pessoas, como notas, número
            de matrícula, CPF ou telefone.
          </li>
        </LegalList>
        <p>
          Os materiais da biblioteca passam por moderação e podem ser
          recusados, ocultados ou removidos se descumprirem estes Termos.
        </p>
      </LegalSection>

      <LegalSection id="direitos-autorais" title="5. Direitos autorais e pedidos de remoção">
        <p>
          Respeitamos os direitos autorais. Se você é titular de um conteúdo
          publicado no {APP_NAME} sem a sua autorização, ou o representa, envie
          um pedido de remoção para <ContactEmail /> com:
        </p>
        <LegalList>
          <li>seu nome e uma forma de contato;</li>
          <li>o link da página ou do material no {APP_NAME};</li>
          <li>qual obra foi usada e por que você tem direitos sobre ela;</li>
          <li>
            uma declaração de que as informações são verdadeiras.
          </li>
        </LegalList>
        <p>
          Analisamos cada pedido e, quando procedente, removemos ou bloqueamos
          o conteúdo. Contas que publicam material de terceiros sem autorização
          de forma repetida podem ser suspensas. Qualquer pessoa também pode
          usar o botão <em>Denunciar</em> nos materiais.
        </p>
      </LegalSection>

      <LegalSection title={`6. Conteúdo do ${APP_NAME}`}>
        <p>
          As aulas, resoluções, flashcards, textos, design e código do{" "}
          {APP_NAME} são nossos ou usados com autorização. Você pode usá-los
          para o seu estudo pessoal. Não é permitido copiar, reproduzir em
          massa, revender, republicar em outros sites ou distribuir esse
          conteúdo, inclusive o conteúdo premium, sem autorização por escrito.
        </p>
        <p>
          Os enunciados de provas antigas pertencem aos seus autores e são
          usados com finalidade educacional. Se você for o autor e preferir que
          um enunciado seja retirado, siga o procedimento da seção 5.
        </p>
      </LegalSection>

      <LegalSection title="7. Regras de convivência e uso aceitável">
        <p>No {APP_NAME}, não é permitido:</p>
        <LegalList>
          <li>
            assediar, ameaçar, discriminar ou expor outras pessoas, no feed, nos
            comentários, nas mensagens ou nos grupos;
          </li>
          <li>publicar conteúdo ilegal, sexual, violento, enganoso ou spam;</li>
          <li>
            usar a plataforma para fraude acadêmica durante provas ou
            avaliações em andamento;
          </li>
          <li>
            coletar dados ou conteúdo de forma automatizada (<em>scraping</em>),
            contornar limites de uso, testar ou explorar falhas de segurança, ou
            sobrecarregar os servidores;
          </li>
          <li>
            criar contas falsas ou em série, inclusive para repetir o teste
            grátis.
          </li>
        </LegalList>
        <p>
          Se você encontrar uma falha de segurança, avise-nos em{" "}
          <ContactEmail /> em vez de explorá-la.
        </p>
      </LegalSection>

      <LegalSection title="8. Moderação, suspensão e encerramento">
        <p>
          Podemos remover conteúdo, limitar recursos ou suspender e encerrar
          contas que descumpram estes Termos ou a lei, de forma proporcional à
          gravidade. Sempre que possível, avisaremos o motivo. Se a conta de
          um assinante for encerrada por descumprimento grave destes Termos,
          os valores já pagos não serão reembolsados, salvo nos casos
          previstos em lei. Você pode contestar uma decisão pelo e-mail{" "}
          <ContactEmail />.
        </p>
      </LegalSection>

      <LegalSection title="9. Caráter educacional e limitações">
        <p>
          O {APP_NAME} é uma ferramenta de apoio e não substitui as aulas, os
          professores nem o material oficial da sua instituição. Revisamos o
          conteúdo com cuidado, mas pode haver erros: se encontrar algum, use{" "}
          a página <strong className="text-ink-900">Avaliar</strong> (depois
          de entrar) ou escreva para <ContactEmail /> para nos avisar. Não
          garantimos resultado em provas.
        </p>
        <p>
          Trabalhamos para manter o serviço no ar, mas ele pode passar por
          interrupções, manutenções ou mudanças. Não respondemos por conteúdo
          publicado por outros usuários, mas o removemos quando ele violar
          estes Termos ou a lei. Nada nestes Termos limita os direitos que você
          tem como consumidor pela lei brasileira.
        </p>
      </LegalSection>

      <LegalSection title="10. Mudanças nestes Termos">
        <p>
          Podemos atualizar estes Termos. A data no topo da página indica a
          versão em vigor. Mudanças importantes, especialmente as que afetam o
          premium, serão avisadas no site ou por e-mail com antecedência
          razoável. Mudanças de preço não afetam períodos já pagos.
        </p>
      </LegalSection>

      <LegalSection title="11. Lei aplicável e foro">
        <p>
          Estes Termos seguem as leis do Brasil, incluindo o Código de Defesa
          do Consumidor, o Marco Civil da Internet e a Lei Geral de Proteção de
          Dados. Eventuais disputas serão resolvidas no foro do domicílio do
          consumidor. Antes de recorrer à Justiça, tente falar com a gente
          pelo e-mail <ContactEmail />: a maioria dos problemas se resolve
          por lá.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
