import { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({
    children,
    direction = 'up',
    delay = 0,
    threshold = 0.15,
    className = '',
}) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(el);
                }
            },
            { threshold, rootMargin: '0px 0px -40px 0px' }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold]);

    const dirClass = direction === 'left'
        ? 'reveal-left'
        : direction === 'right'
            ? 'reveal-right'
            : 'reveal';

    return (
        <div
            ref={ref}
            className={`${dirClass} ${visible ? 'reveal-visible' : ''} ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}
