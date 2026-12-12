export const metadata = {
    title: "Administracija",
    robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return children;
}
