import Link from 'next/link';
import { CalendarCheck, CalendarX, ShieldCheck, Unplug } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';

const ITEMS = [
  {
    icon: CalendarCheck,
    title: 'Consulta marcada, consulta na agenda',
    text: 'Quando a secretária virtual marca, remarca ou cancela uma consulta pelo WhatsApp, o evento entra, muda ou sai do Google Agenda da clínica na hora.',
  },
  {
    icon: CalendarX,
    title: 'Sem horário duplicado',
    text: 'A KOMMUchat consulta os horários já ocupados na agenda para nunca oferecer ao paciente um horário em que o profissional não pode atender.',
  },
  {
    icon: ShieldCheck,
    title: 'Só o necessário',
    text: 'Usamos os dados da agenda apenas para manter os agendamentos da clínica em dia. Não usamos para publicidade, não vendemos e não treinamos IA com eles.',
  },
  {
    icon: Unplug,
    title: 'A clínica decide',
    text: 'A conexão é feita pela própria clínica no CRM (Ajustes → Google Agenda) e pode ser desligada a qualquer momento, no CRM ou na conta Google.',
  },
] as const;

export function GoogleAgenda() {
  return (
    <section
      id="google-agenda"
      className="bg-white py-[var(--section-padding-y)] px-[var(--section-padding-x)]"
    >
      <div className="mx-auto max-w-[var(--content-max-width)]">
        <div className="mx-auto max-w-[680px] text-center">
          <SectionTitle
            badge="Integração com Google Agenda"
            title={
              <>
                KOMMUchat CRM + <span className="text-brand-red">Google Agenda</span>
              </>
            }
            subtitle="A KOMMUchat é uma secretária virtual com inteligência artificial para clínicas e consultórios: atende pacientes no WhatsApp, marca consultas e organiza tudo num CRM. A integração com o Google Agenda serve para uma coisa só: deixar a agenda da clínica sempre igual aos agendamentos feitos pela plataforma."
            variant="light"
            centered
            subtitleMaxWidth={false}
          />
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {ITEMS.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex gap-4 rounded-2xl border border-[#EAEAEA] bg-[#F9F9F9] p-6"
            >
              <Icon className="mt-0.5 h-6 w-6 shrink-0 text-brand-red" aria-hidden />
              <div>
                <h3 className="text-base font-semibold text-[#111111]">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#555555]">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-10 max-w-[760px] space-y-3 text-center text-sm leading-relaxed text-[#666666]">
          <p>
            A KOMMUchat não usa as APIs do Google para criar, guardar ou divulgar imagens íntimas
            ou conteúdo sexual de nenhuma pessoa. Os dados recebidos do Google seguem a Política de
            Dados do Usuário dos Serviços de API do Google, incluindo os requisitos de Uso Limitado.
            Detalhes na nossa{' '}
            <Link href="/privacidade" className="font-medium text-brand-red hover:underline">
              Política de Privacidade
            </Link>{' '}
            e nos{' '}
            <Link href="/termos" className="font-medium text-brand-red hover:underline">
              Termos de Uso
            </Link>
            .
          </p>
          <p lang="en" className="text-[#888888]">
            KOMMUchat is an AI virtual receptionist and CRM for health clinics. It uses Google
            Calendar only to create, update and cancel the clinic&apos;s own appointments and to
            check busy times, so patients are never booked twice. KOMMUchat does not use Google APIs
            to create, store or share non-consensual intimate imagery or any sexual content.
          </p>
        </div>
      </div>
    </section>
  );
}
