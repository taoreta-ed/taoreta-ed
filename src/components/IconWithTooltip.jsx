// Ícono con tooltip en cristal Misty; accesible por teclado y lector de pantalla.
function IconWithTooltip({ IconComponent, title, size = 22 }) {
    if (!IconComponent) return null;

    return (
        <span className="group relative inline-flex" tabIndex={0} role="img" aria-label={title}>
            <IconComponent size={size} aria-hidden="true" />
            <span
                role="tooltip"
                className="glass-3 pointer-events-none absolute -bottom-8 left-1/2 z-10 -translate-x-1/2 scale-95 whitespace-nowrap px-2 py-1 text-xs font-medium opacity-0 transition duration-150 ease-misty group-hover:scale-100 group-hover:opacity-100 group-focus:scale-100 group-focus:opacity-100"
                style={{ color: 'var(--misty-text-primary)' }}
            >
                {title}
            </span>
        </span>
    );
}

export default IconWithTooltip;
