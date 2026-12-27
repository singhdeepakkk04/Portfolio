import Navbar from "@/components/navbar";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="mx-auto w-full px-0 pt-20 sm:pt-32 overflow-x-hidden">
            {children}
            <Navbar />
        </div>
    );
}
