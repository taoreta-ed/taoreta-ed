// Ícono con tooltip en cristal "popup" de Misty; accesible por teclado y lector de pantalla.
function IconWithTooltip({ IconComponent, title, size = 22 }) {
    if (!IconComponent) return null;

    return (
        <span className="group relative inline-flex" tabIndex={0} role="img" aria-label={title}>
            <IconComponent size={size} aria-hidden="true" />
            <span
                role="tooltip"
                className="pointer-events-none absolute -bottom-8 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-misty-sm px-2 py-1 text-xs font-medium text-ink-1 opacity-0 transition-opacity duration-150 ease-misty group-hover:opacity-100 group-focus:opacity-100"
                style={{
                    background: 'var(--misty-surface-popup)',
                    WebkitBackdropFilter: 'var(--misty-glass-effect-filter)',
                    backdropFilter: 'var(--misty-glass-effect-filter)',
                    boxShadow: '0 0 0 1px var(--misty-border-2)',
                }}
            >
                {title}
            </span>
        </span>
    );
}

export default IconWithTooltip;
