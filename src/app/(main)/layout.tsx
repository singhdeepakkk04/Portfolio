import Navbar from "@/components/navbar";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="mx-auto w-full px-0 pt-24 sm:pt-28 overflow-x-hidden">
            {children}
            <Navbar />
        </div>
    );
}
