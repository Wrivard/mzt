import { Link } from "wouter";
import { Facebook } from "lucide-react";
import { PRIVACY_PATH } from "@/data/site";

export function Footer() {
  const linkCls = "text-white/65 hover:text-white transition-colors text-sm font-medium";
  return (
    <footer className="bg-[#1B1B1B] text-white pt-16 md:pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[1.4fr_0.8fr_1fr_minmax(17.5rem,1.2fr)] gap-10 xl:gap-12 mb-12 md:mb-16">
          <div className="flex flex-col items-start">
            <img
              src="/images/optimized/logo-mzt-512.webp"
              alt="MZT Construction"
              width={512}
              height={365}
              className="h-[120px] md:h-[136px] w-auto object-contain object-left mb-5 -ml-2 mix-blend-screen"
              loading="lazy"
            />
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Fondée en 2018, MZT Construction réalise des projets de construction résidentielle et commerciale, de rénovation, de toiture et de revêtement extérieur.
            </p>
            <a
              href="https://www.facebook.com/mztconstruction"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MZT Construction sur Facebook (nouvel onglet)"
              className="mt-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/75 transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Facebook className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>

          <div>
            <h3 className="text-xs font-bold mb-6 uppercase tracking-[0.18em] text-white/60">Navigation</h3>
            <ul className="flex flex-col gap-3.5">
              <li><Link href="/" className={linkCls}>Accueil</Link></li>
              <li><a href="/#a-propos" className={linkCls}>À propos</a></li>
              <li><a href="/#services" className={linkCls}>Services</a></li>
              <li><a href="/#certifications" className={linkCls}>Certifications</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold mb-6 uppercase tracking-[0.18em] text-white/60">Contact</h3>
            <ul className="flex flex-col gap-3.5 text-sm text-white/65">
              <li className="flex items-start gap-3">
                <span className="font-bold text-primary w-4">T.</span>
                <div className="min-w-0">
                  <p className="text-xs text-white/60 mb-1">Jean-Sébastien Tanguay</p>
                  <a href="tel:+14188836242" className="hover:text-white">(418) 883-6242</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-primary w-4 shrink-0">T.</span>
                <div className="min-w-0">
                  <p className="text-xs text-white/60 mb-1">Sébastien Morin</p>
                  <a href="tel:+14185706620" className="hover:text-white">(418) 570-6620</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-primary w-4 shrink-0">C.</span>
                <a href="mailto:mztconstruction2018@hotmail.com" className="min-w-0 hover:text-white break-all">mztconstruction2018@hotmail.com</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold mb-6 uppercase tracking-[0.18em] text-white/60">Votre projet</h3>
            <Link
              href="/soumission"
              className="flex h-12 w-full items-center justify-center rounded-md bg-primary px-6 text-xs font-bold uppercase tracking-[0.12em] lg:whitespace-nowrap text-primary-foreground hover:bg-[hsl(80_91%_40%)] transition-colors"
            >
              Demander une soumission
            </Link>
          </div>
        </div>

        <div className="border-t border-white/[0.08] pt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 lg:gap-6 text-center text-xs text-white/55">
          <p className="min-w-0 lg:text-left">© {new Date().getFullYear()} MZT Construction inc. Tous droits réservés.</p>
          <a
            href="https://kua.quebec"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Fait localement par KUA (nouvel onglet)"
            className="inline-flex min-h-8 items-center justify-center gap-2 justify-self-center rounded-sm text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#1B1B1B]"
          >
            <span>Fait localement par</span>
            <img
              src={`${import.meta.env.BASE_URL}images/kua-logo.png`}
              alt="KUA"
              width={1024}
              height={352}
              className="h-4 w-auto shrink-0"
              loading="lazy"
            />
          </a>
          <div className="flex min-w-0 flex-wrap justify-center lg:justify-end gap-x-6 gap-y-3 lg:text-right">
            <Link href={PRIVACY_PATH} className="hover:text-white transition-colors">Politique de confidentialité</Link>
            <a href="mailto:mztconstruction2018@hotmail.com?subject=Confidentialit%C3%A9" className="hover:text-white transition-colors">Questions sur la confidentialité</a>
            <a href="mailto:mztconstruction2018@hotmail.com" className="hover:text-white transition-colors">Nous écrire</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
