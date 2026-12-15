import { Link } from '@inertiajs/react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import Logo from '@/assets/logo/logo';
import CallbackForm from '@/components/site/callback-form';
import { Separator } from '@/components/ui/separator';
import { company, pageLinks, serviceLinks } from '@/data/site';

type FooterData = {
    title: string;
    links: {
        title: string;
        href: string;
    }[];
};

const footerSections: FooterData[] = [
    {
        title: 'Szolgáltatások',
        links: serviceLinks,
    },
    {
        title: 'Oldalak',
        links: pageLinks,
    },
];

const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.8, delay, ease: 'easeInOut' as const },
});

const Footer = () => {
    return (
        <footer className="py-10">
            <div className="mx-auto max-w-7xl px-4 lg:px-8 xl:px-16">
                <div className="flex flex-col gap-6 sm:gap-12">
                    <div className="grid grid-cols-1 gap-x-8 gap-y-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-12 xl:px-0">
                        {/* Logo, brand, contact details */}
                        <motion.div
                            {...fadeUp(0.1)}
                            className="flex flex-col gap-6 lg:col-span-4"
                        >
                            <Link href="/" className="w-fit">
                                <Logo />
                            </Link>

                            <p className="text-base leading-relaxed font-normal text-muted-foreground">
                                Több mint 20 év tapasztalattal megbízható
                                partner a vállalati IT rendszerek tervezésében,
                                üzemeltetésében és karbantartásában.
                            </p>

                            <ul className="flex flex-col gap-3">
                                <li className="flex items-start gap-3 text-muted-foreground">
                                    <MapPin className="mt-0.5 size-5 shrink-0 text-[#0d6efd]" />
                                    <span>{company.address}</span>
                                </li>
                                <li className="flex flex-wrap items-center gap-x-6 gap-y-3">
                                    <span className="flex items-center gap-3">
                                        <Mail className="size-5 shrink-0 text-[#0d6efd]" />
                                        <a
                                            href={`mailto:${company.email}`}
                                            className="text-muted-foreground transition-colors duration-200 hover:text-foreground"
                                        >
                                            {company.email}
                                        </a>
                                    </span>
                                    <span className="flex items-center gap-3">
                                        <Phone className="size-5 shrink-0 text-[#0d6efd]" />
                                        <a
                                            href={company.phoneHref}
                                            className="text-muted-foreground transition-colors duration-200 hover:text-foreground"
                                        >
                                            {company.phone}
                                        </a>
                                    </span>
                                </li>
                            </ul>
                        </motion.div>

                        {/* Navigation Sections */}
                        {footerSections.map(({ title, links }, index) => (
                            <motion.div
                                key={title}
                                {...fadeUp(0.2 + index * 0.1)}
                                className={
                                    index === 0
                                        ? 'lg:col-span-3'
                                        : 'lg:col-span-2'
                                }
                            >
                                <div className="flex flex-col gap-4">
                                    <p className="text-base font-medium text-foreground">
                                        {title}
                                    </p>
                                    <ul className="flex flex-col gap-3">
                                        {links.map(
                                            ({ title: linkTitle, href }) => (
                                                <li key={href}>
                                                    <Link
                                                        href={href}
                                                        className="inline-block text-base font-normal text-muted-foreground transition-all duration-200 hover:translate-x-1 hover:text-foreground"
                                                    >
                                                        {linkTitle}
                                                    </Link>
                                                </li>
                                            ),
                                        )}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}

                        {/* Callback request */}
                        <motion.div
                            {...fadeUp(0.4)}
                            className="sm:col-span-2 lg:col-span-3"
                        >
                            <div className="flex flex-col gap-4">
                                <p className="text-base font-medium text-foreground">
                                    Visszahívás kérése
                                </p>
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    Adja meg telefonszámát, és szakértőnk
                                    mihamarabb felveszi Önnel a kapcsolatot!
                                </p>
                                <CallbackForm />
                            </div>
                        </motion.div>
                    </div>

                    {/* Bottom Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{
                            duration: 0.8,
                            delay: 0.5,
                            ease: 'easeInOut',
                        }}
                        className="flex flex-col gap-6 sm:gap-12"
                    >
                        <Separator orientation="horizontal" />
                        <p className="text-center text-sm font-normal text-muted-foreground">
                            © {new Date().getFullYear()} Paksi Informatika.
                            Minden jog fenntartva.
                        </p>
                    </motion.div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
