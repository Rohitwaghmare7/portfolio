import { useEffect, useState } from 'react';

const SplineBackground = () => {
    const [shouldLoad, setShouldLoad] = useState(false);

    useEffect(() => {
        // Delay loading the iframe to prioritize initial content
        const timer = setTimeout(() => setShouldLoad(true), 1000);
        return () => clearTimeout(timer);
    }, []);

    if (!shouldLoad) {
        return <div className="fixed inset-0 z-0 w-full h-full bg-gradient-to-br from-background to-muted/20" />;
    }

    return (
        <div className="fixed inset-0 z-0 w-full h-full">
            <iframe
                src="https://my.spline.design/particles-BzEh87Im38XoBcS1ACxeJqlV/"
                frameBorder="0"
                width="100%"
                height="100%"
                className="w-full h-full border-none"
                loading="lazy"
                title="Background animation"
            />
        </div>
    );
};

export default SplineBackground;
