import { Server, Network, ShieldCheck, Cctv, Cpu, Code } from 'lucide-react';

export type NavigationItem = {
    title: string;
    href?: string;
    description?: string;
    icon?: React.ComponentType<{ className?: string }>;
};

export type NavigationSection = {
    title: string;
    href?: string;
    isActive?: boolean;
    children?: NavigationItem[];
};

export const defaultNavigationData: NavigationSection[] = [
    {
        title: 'Főoldal',
        href: '/',
    },
    {
        title: 'DIMOP Plusz 1.2.6/C',
        href: '/dimop-jelentkezes-gyorsitasa',
    },
    {
        title: 'OKM Business',
        href: '/okm-business',
    },
    {
        title: 'Szolgáltatások',
        children: [
            {
                title: 'Szerver üzemeltetés',
                description:
                    'Fizikai és felhőszerverek üzemeltetése, 24/7 felügyelet és mentés.',
                icon: Server,
                href: '/services/server-maintenance',
            },
            {
                title: 'Gyengeáramú hálózatok',
                description:
                    'Strukturált számítógépes hálózatok, optikai és réz kábelezés.',
                icon: Network,
                href: '/services/network-infrastructure',
            },
            {
                title: 'Beléptető rendszerek',
                description:
                    'Korszerű kártyás és biometrikus beléptetés, munkaidő-nyilvántartás.',
                icon: ShieldCheck,
                href: '/services/access-control-systems',
            },
            {
                title: 'Videómegfigyelő rendszerek',
                description:
                    'Professzionális IP kamerarendszerek, távoli elérés és rögzítés.',
                icon: Cctv,
                href: '/services/surveillance-systems',
            },
            {
                title: 'Rendszergazdai megoldások',
                description:
                    'Teljes körű vállalati IT infrastruktúra támogatás és hibaelhárítás.',
                icon: Cpu,
                href: '/services/computer-services',
            },
            {
                title: 'Webfejlesztés',
                description:
                    'Modern, gyors és reszponzív weboldalak, egyedi webes alkalmazások.',
                icon: Code,
                href: '/services/web-development',
            },
        ],
    },
    {
        title: 'Ügyfeleink',
        href: '/references',
    },
];
