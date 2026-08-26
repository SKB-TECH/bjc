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
    title: { default: 'BJ-CONSULTING | Forage & énergie solaire en RDC', template: '%s | BJ-CONSULTING' },
    description: "Forage d’eau, études hydrogéologiques, pompage solaire et installations photovoltaïques en RDC et en Afrique centrale.",
    keywords: ['forage RDC','forage Kinshasa','énergie solaire RDC','pompe solaire','irrigation solaire'],
    openGraph: { title: 'BJ-CONSULTING — Eau & Énergie', description: "Solutions de forage et d’énergie solaire en RDC.", images: ['/industry/hero-water-solar.jpg'] },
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
