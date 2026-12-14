export default function AuthLayout({
    heroPanel,
    children,
}) {
    return (
        <main className="min-h-dvh w-full bg-slate-50 lg:grid lg:h-screen lg:min-h-0 lg:grid-cols-12 lg:overflow-hidden">
            {/* Left Hero Brand Panel */}
            {heroPanel}

            {/* Right Form Panel */}
            <section className="flex min-h-dvh w-full flex-col justify-center bg-white px-4 py-6 sm:px-10 lg:col-span-7 lg:h-screen lg:min-h-0 lg:overflow-y-auto lg:px-12 xl:col-span-7 xl:px-16">
                <div className="mx-auto w-full max-w-md">
                    {children}
                </div>
            </section>
        </main>
    );
}
