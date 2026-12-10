import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description:
    'Saiba como a KOMMUchat coleta, usa e protege seus dados pessoais em conformidade com a LGPD.',
  alternates: { canonical: 'https://kommuchat.com.br/privacidade' },
};

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen bg-[#F9F9F9] px-[var(--section-padding-x)] py-16 sm:py-24">
      <div className="mx-auto max-w-[860px]">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[#888888] hover:text-[#111111] transition-colors mb-10"
        >
          ← Voltar para o início
        </Link>

        <h1 className="text-[#111111] text-3xl sm:text-4xl font-bold tracking-[-0.02em] mb-2">
          Política de Privacidade
        </h1>
        <p className="text-[#888888] text-sm mb-10">Última atualização: dezembro de 2026</p>

        <div className="prose prose-neutral max-w-none text-[#444444] leading-relaxed space-y-8">
          <section>
            <h2 className="text-[#111111] text-xl font-semibold mb-3">1. Quem somos</h2>
            <p>
              A <strong>KOMMUchat</strong> é uma plataforma de atendimento e agendamento automático
              para clínicas de saúde. Esta política descreve como coletamos, usamos e protegemos
              suas informações em conformidade com a Lei Geral de Proteção de Dados (LGPD —
              Lei nº 13.709/2018).
            </p>
          </section>

          <section>
            <h2 className="text-[#111111] text-xl font-semibold mb-3">2. Dados que coletamos</h2>
            <p>Podemos coletar as seguintes categorias de dados:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Dados de contato: nome, e-mail, número de telefone e WhatsApp.</li>
              <li>Dados da clínica: nome, especialidade, horários de atendimento.</li>
              <li>Dados de uso: conversas e agendamentos processados pela plataforma.</li>
              <li>Dados técnicos: endereço IP, tipo de dispositivo e logs de acesso.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[#111111] text-xl font-semibold mb-3">3. Como usamos seus dados</h2>
            <p>Os dados são usados para:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Prestar e melhorar os serviços contratados.</li>
              <li>Enviar comunicações operacionais e de suporte.</li>
              <li>Cumprir obrigações legais e regulatórias.</li>
              <li>Prevenir fraudes e garantir a segurança da plataforma.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[#111111] text-xl font-semibold mb-3">4. Compartilhamento de dados</h2>
            <p>
              Não vendemos nem alugamos seus dados. Compartilhamos informações apenas com
              fornecedores necessários para a operação do serviço (ex.: WhatsApp Business API,
              Google Agenda) sob acordos de confidencialidade, ou quando exigido por lei.
            </p>
          </section>

          <section>
            <h2 className="text-[#111111] text-xl font-semibold mb-3">5. Dados do Google (Google Agenda)</h2>
            <p>
              Quando a clínica conecta a própria conta Google no CRM da KOMMUchat (Ajustes → Google
              Agenda), pedimos permissão, pelo login oficial do Google, para:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>
                <strong>Eventos da agenda</strong> (<code>calendar.events</code>): criar, remarcar e
                cancelar as consultas e reuniões marcadas pela plataforma, com sala do Google Meet
                quando a clínica pede, e ler os horários já ocupados para não marcar duas coisas ao
                mesmo tempo.
              </li>
              <li>
                <strong>Lista de agendas</strong> (<code>calendar.calendarlist.readonly</code>): mostrar
                em quais agendas da conta a clínica pode gravar, para ela escolher onde as consultas
                entram.
              </li>
              <li>
                <strong>E-mail da conta</strong>: identificar qual conta Google está conectada.
              </li>
            </ul>
            <p className="mt-3">
              Usamos esses dados <strong>somente</strong> para manter a agenda da clínica em dia
              dentro do serviço contratado. Não usamos dados do Google para publicidade, não os
              vendemos, não os repassamos a terceiros (exceto quando exigido por lei) e não os usamos
              para treinar modelos de inteligência artificial. Pessoas da nossa equipe só acessam
              esses dados com autorização da clínica, para suporte, ou quando exigido por lei.
            </p>
            <p className="mt-3">
              O acesso fica guardado de forma criptografada. A clínica pode desconectar a conta a
              qualquer momento no CRM ou em{' '}
              <a
                href="https://myaccount.google.com/permissions"
                className="text-[#e63030] hover:underline"
              >
                myaccount.google.com/permissions
              </a>
              ; ao desconectar, apagamos o acesso guardado. Os eventos já criados continuam na agenda
              da clínica, que é dona deles.
            </p>
            <p className="mt-3">
              O uso e a transferência, para qualquer outro aplicativo, de informações recebidas das
              APIs do Google seguem a{' '}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                className="text-[#e63030] hover:underline"
              >
                Política de Dados do Usuário dos Serviços de API do Google
              </a>
              , incluindo os requisitos de Uso Limitado.
            </p>
            <p className="mt-3 text-sm text-[#888888]" lang="en">
              KOMMUchat&apos;s use and transfer to any other app of information received from Google
              APIs will adhere to the Google API Services User Data Policy, including the Limited Use
              requirements.
            </p>
          </section>

          <section>
            <h2 className="text-[#111111] text-xl font-semibold mb-3">6. Seus direitos (LGPD)</h2>
            <p>
              Você tem direito a acessar, corrigir, excluir ou solicitar a portabilidade dos seus
              dados. Para exercer esses direitos, entre em contato pelo e-mail abaixo.
            </p>
          </section>

          <section>
            <h2 className="text-[#111111] text-xl font-semibold mb-3">7. Retenção de dados</h2>
            <p>
              Mantemos seus dados pelo período necessário à prestação dos serviços ou conforme
              exigido por lei. Após o cancelamento, os dados são excluídos em até 90 dias.
            </p>
          </section>

          <section>
            <h2 className="text-[#111111] text-xl font-semibold mb-3">8. Segurança</h2>
            <p>
              Aplicamos medidas técnicas e organizacionais para proteger seus dados contra acesso
              não autorizado, perda ou destruição, incluindo criptografia em trânsito (TLS) e em
              repouso.
            </p>
          </section>

          <section>
            <h2 className="text-[#111111] text-xl font-semibold mb-3">9. Contato do encarregado (DPO)</h2>
            <p>
              Dúvidas sobre privacidade e proteção de dados podem ser enviadas para{' '}
              <a
                href="mailto:privacidade@kommuchat.com.br"
                className="text-[#e63030] hover:underline"
              >
                privacidade@kommuchat.com.br
              </a>
              . Pedidos de acesso, correção ou exclusão de dados são respondidos em até 15 dias.
            </p>
          </section>

          <section>
            <h2 className="text-[#111111] text-xl font-semibold mb-3">10. Como excluir seus dados</h2>
            <p>
              A clínica pode pedir a exclusão completa da conta e dos dados pelo e-mail acima. Os
              dados do Google Agenda podem ser apagados a qualquer momento desconectando a agenda no
              CRM (Ajustes → Google Agenda → Desconectar) ou removendo o acesso em{' '}
              <a
                href="https://myaccount.google.com/permissions"
                className="text-[#e63030] hover:underline"
              >
                myaccount.google.com/permissions
              </a>
              . Quando a agenda é ligada por compartilhamento com a conta do sistema KOMMUchat, basta
              remover esse compartilhamento nas configurações da agenda no Google.
            </p>
          </section>

          <section>
            <h2 className="text-[#111111] text-xl font-semibold mb-3">11. Cookies</h2>
            <p>
              Este site e o CRM usam apenas cookies e armazenamento local necessários para manter
              você conectado e lembrar preferências. Não usamos cookies de publicidade de terceiros.
            </p>
          </section>

          <section>
            <h2 className="text-[#111111] text-xl font-semibold mb-3">12. Crianças</h2>
            <p>
              A plataforma é destinada a clínicas e profissionais de saúde. Não é oferecida a menores
              de 18 anos como usuários. Dados de pacientes menores são tratados pela clínica, com o
              consentimento do responsável legal, conforme a LGPD.
            </p>
          </section>

          <section>
            <h2 className="text-[#111111] text-xl font-semibold mb-3">13. Alterações desta política</h2>
            <p>
              Podemos atualizar esta política. A data da última atualização fica no topo da página e
              mudanças relevantes são avisadas às clínicas clientes por e-mail ou dentro do CRM.
            </p>
          </section>

          <section lang="en" className="border-t border-[#E5E5E5] pt-8">
            <h2 className="text-[#111111] text-xl font-semibold mb-3">
              Privacy Policy — English summary
            </h2>
            <p>
              <strong>KOMMUchat</strong> (kommuchat.com.br) is an AI virtual receptionist and CRM for
              health clinics in Brazil. It answers patients on WhatsApp, books appointments and keeps
              them organized in the clinic&apos;s CRM.
            </p>
            <h3 className="text-[#111111] text-base font-semibold mt-5 mb-2">
              Google user data we access
            </h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Calendar events</strong> (<code>calendar.events</code>): to create, update and
                cancel the appointments booked through KOMMUchat in the clinic&apos;s Google Calendar
                (with a Google Meet link when the clinic asks for one), and to read busy times so the
                same slot is never booked twice.
              </li>
              <li>
                <strong>Calendar list</strong> (<code>calendar.calendarlist.readonly</code>): to show
                which calendars the clinic can write to, so it can choose where appointments go.
              </li>
              <li>
                <strong>Account e-mail</strong> (<code>userinfo.email</code>): to show which Google
                account is connected.
              </li>
            </ul>
            <h3 className="text-[#111111] text-base font-semibold mt-5 mb-2">How we use it</h3>
            <p>
              Google user data is used only to keep the clinic&apos;s calendar in sync with the
              appointments booked in KOMMUchat. We do not use it for advertising, we do not sell it,
              we do not share it with third parties (except when required by law), and we do not use
              it to train artificial intelligence models. KOMMUchat does not use Google APIs to
              create, store or share non-consensual intimate imagery or any sexual content. Our staff
              only accesses this data with the clinic&apos;s permission for support, for security
              reasons, or when required by law.
            </p>
            <h3 className="text-[#111111] text-base font-semibold mt-5 mb-2">
              Storage, retention and deletion
            </h3>
            <p>
              Access tokens are stored encrypted and data is protected by TLS in transit. The clinic
              can disconnect Google Calendar at any time in the CRM (Settings → Google Calendar →
              Disconnect) or at myaccount.google.com/permissions; the stored access is deleted
              immediately. Account data is deleted within 90 days after cancellation, or earlier on
              request to privacidade@kommuchat.com.br.
            </p>
            <p className="mt-3">
              KOMMUchat&apos;s use and transfer to any other app of information received from Google
              APIs will adhere to the{' '}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                className="text-[#e63030] hover:underline"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
            <p className="mt-3">
              Contact: <a href="mailto:privacidade@kommuchat.com.br" className="text-[#e63030] hover:underline">privacidade@kommuchat.com.br</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
