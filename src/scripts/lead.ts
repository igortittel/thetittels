import { site } from '../data/site';

// Odoslanie formulára na /api/lead. Formulár označený data-lead, stav sa vypisuje do [data-status].
const fail = (code: string) => {
  // 429 vracia Vercel Firewall, keď z jednej IP príde priveľa odoslaní.
  if (code === '429') {
    return `Z vašej siete prišlo v krátkom čase priveľa správ. Skúste to prosím o 10 minút alebo nám napíšte na ${site.email}.`;
  }
  if (code === '503' || code === '502') {
    return 'Správu sa teraz nepodarilo odoslať na našej strane. Skúste to prosím o chvíľu znova.';
  }
  if (code === '422' || code === '413') {
    return 'Správu sa nepodarilo odoslať. Skontrolujte prosím e-mail a povinné polia, prípadne skráťte text.';
  }
  return 'Správu sa nepodarilo odoslať. Skontrolujte pripojenie a skúste to o chvíľu znova.';
};

export function wireLeadForm(form: HTMLFormElement, extra: () => Record<string, unknown> = () => ({})) {
  const status = form.querySelector<HTMLElement>('[data-status]');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const done = document.querySelector<HTMLElement>(form.dataset.done || '');

  const say = (msg: string, isError = false) => {
    if (!status) return;
    status.textContent = msg;
    status.classList.toggle('error', isError);
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    button?.setAttribute('disabled', '');
    say('Odosielam…');
    try {
      const res = await fetch('/api/lead/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...data, ...extra(), source: form.dataset.lead, page: location.pathname }),
      });
      if (!res.ok) throw new Error(String(res.status));
      // Meriame len skutočne odoslaný dopyt a bez osobných údajov. Pri vyplnenom skrytom poli server nič neposlal.
      if (!data.website) (window as any).dataLayer?.push({ event: 'generate_lead', lead_source: form.dataset.lead });
      form.hidden = true;
      if (done) {
        done.hidden = false;
        done.focus();
      }
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      say(fail(code), true);
      button?.removeAttribute('disabled');
    }
  });
}
