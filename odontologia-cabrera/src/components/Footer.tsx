import { clinica } from '../config/clinica';
import { whatsappLink } from '../lib/whatsapp';
import { Icon } from './ui/Icon';
import { Logo } from './Logo';

export function Footer() {
  const t = clinica.textos.rodape;
  const e = clinica.endereco;
  const ano = new Date().getFullYear();
  const linkCls = 'inline-flex min-h-11 items-center gap-2 hover:text-vinho';
  return (
    <footer className="bg-creme pt-16 pb-28 sm:pb-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 text-sm text-vinho-escuro/80">{e.logradouro} — {e.referencia}, {e.complemento}<br />{e.bairro}, {e.cidade}/{e.uf} · CEP {e.cep}</p>
        </div>
        <div>
          <h2 className="mb-2 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-vinho">{t.rotuloContato}</h2>
          <ul>
            <li><a className={linkCls} href={whatsappLink(clinica.textos.flutuante.mensagemWhatsApp)} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" className="size-5" />{clinica.agendamento.whatsapp.numeroExibicao}<span className="sr-only">{clinica.textos.geral.abreEmNovaAba}</span></a></li>
            <li><a className={linkCls} href={clinica.contato.instagram.url} target="_blank" rel="noopener noreferrer"><Icon name="instagram" className="size-5" />{clinica.contato.instagram.usuario}<span className="sr-only">{clinica.textos.geral.abreEmNovaAba}</span></a></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-2 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-vinho">{t.rotuloRegistros}</h2>
          <ul className="space-y-1 text-sm">
            {clinica.profissionais.map((p) => <li key={p.registro}>{p.nome} — {p.registro}</li>)}
          </ul>
          <p className="mt-1 text-sm text-vinho-escuro/75">{t.responsavelTecnico}</p>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl border-t border-rosa-pastel px-5 pt-6 text-xs text-vinho-escuro/75 sm:px-8">
        <p className="max-w-3xl">{t.avisoLegal}</p>
        <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row">
          <p>© {ano} {clinica.marca.nome}</p>
          <a href={t.credito.url} className="hover:text-vinho">{t.credito.texto}</a>
        </div>
      </div>
    </footer>
  );
}
