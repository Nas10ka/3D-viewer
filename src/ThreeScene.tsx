import { useEffect, useRef } from 'react'; 
import { HeartViewer } from './HeartViewer';

const FOV = 75;// вертикальний кут огляду в градусах
const NEAR = 0.1; // найближча видима відстань 
const FAR = 1000; // найдальша видима відстань

const ThreeScene = () => {
    const containerRef = useRef<HTMLDivElement>(null);
 
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        const viewer = new HeartViewer(container, { fov: FOV, near: NEAR, far: FAR });
        viewer.start();

        return () => {
            viewer.dispose();
        }

    }, [])

    return (<div style={{ 
        margin: 'auto',
        width: '100vh', 
        height: '100vh' }} ref={containerRef}>
    </div>)
}

export default ThreeScene;
