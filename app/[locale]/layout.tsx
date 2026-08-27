import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { WhatsApp } from '@/components/industry/Site';
import type { Metadata } from 'next';
import './globals.css';

type Locale = (typeof routing.locales)[number];

export const metadata: Metadata = {
    title: { default: 'E.M.S.CO. SARL | Construction, forage, eau & énergie en RDC', template: '%s | E.M.S.CO. SARL' },
    description: "Entreprise congolaise de construction spécialisée dans le forage, le génie civil, l’adduction et le captage d’eau, ainsi que l’électricité industrielle et solaire.",
    keywords: ['forage RDC','génie civil RDC','adduction eau Congo','captage source','électricité industrielle RDC','énergie solaire RDC'],
    openGraph: { title: 'E.M.S.CO. SARL — Electro Meca System Congo', description: "20 ans d’expérience en construction, forage, eau et énergie en RDC.", images: ['/industry/hero-water-solar.jpg'] },
};

export default async function LocaleLayout({
                                               children,
                                               params,
                                           }: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    if (!routing.locales.includes(locale as Locale)) {
        notFound();
    }

    const messages = await getMessages();

    return (
        <html lang={locale}>
        <body>
        <NextIntlClientProvider messages={messages}>
            <Header />
            <main>{children}</main>
            <Footer />
            <WhatsApp />
        </NextIntlClientProvider>
        </body>
        </html>
    );
}
