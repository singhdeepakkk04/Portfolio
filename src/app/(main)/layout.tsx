import Navbar from "@/components/navbar";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="mx-auto w-full px-0 pt-[5.5rem] sm:pt-[5.25rem] overflow-x-hidden">
            {children}
            <Navbar />
        </div>
    );
}
