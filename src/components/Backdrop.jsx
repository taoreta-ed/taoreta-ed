import { useEffect, useRef } from 'react';
import { paintMilkyWay } from '../theme/milkyWay';
import { useTheme } from '../theme/ThemeContext';

// Fondo fijo del sitio. Mientras el canvas no está pintado se ve el degradado de .misty-backdrop.
const Backdrop = () => {
    const { theme } = useTheme();
    const hostRef = useRef(null);
    const canvasRef = useRef(null);
    const paintedRef = useRef('');

    useEffect(() => {
        const host = hostRef.current;
        const paint = () => {
            const { clientWidth: width, clientHeight: height } = host;
            const key = [theme, width, height, window.devicePixelRatio].join();
            if (!width || !height || key === paintedRef.current) return;
            paintMilkyWay(canvasRef.current, width, height, theme);
            paintedRef.current = key;
        };

        // La primera vez espera a que el contenido ya se vea; al cambiar de tema pinta enseguida
        // para que texto y fondo cambien juntos.
        let timer;
        if (paintedRef.current) paint();
        else timer = setTimeout(paint, 60);

        // .misty-backdrop mide 100lvh, así que la barra del navegador móvil no dispara repintados.
        const onResize = () => {
            clearTimeout(timer);
            timer = setTimeout(paint, 120);
        };
        window.addEventListener('resize', onResize);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('resize', onResize);
        };
    }, [theme]);

    return (
        <div ref={hostRef} className="misty-backdrop" aria-hidden="true">
            <canvas ref={canvasRef} />
        </div>
    );
};

export default Backdrop;
