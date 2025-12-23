'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';

export default function LayoutClient({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isFarmerPage = pathname?.startsWith('/farmer');

    return (
        <>
            {!isFarmerPage && <Navbar />}
            <main className={!isFarmerPage ? "min-h-[calc(100vh-64px)] bg-gray-50" : "h-screen"}>
                {children}
            </main>
        </>
    );
}
