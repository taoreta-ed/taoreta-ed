// Contenedor común de sección: título con "kicker" y ancho máximo consistente.
const Section = ({ id, kicker, title, children, className = '' }) => (
    <section id={id} className={`px-4 py-12 sm:py-16 ${className}`}>
        <div className="mx-auto w-full max-w-5xl">
            {(kicker || title) && (
                <header className="on-sky mb-8">
                    {kicker && <p className="section-kicker mb-2">{kicker}</p>}
                    {title && <h2 className="section-title">{title}</h2>}
                </header>
            )}
            {children}
        </div>
    </section>
);

export default Section;
