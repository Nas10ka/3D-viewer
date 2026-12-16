import { useEffect, useRef } from 'react'; 
import { HeartViewer } from './HeartViewer';
import * as THREE from 'three';
import { STLLoaderAdapter } from './loaders/STLLoaderAdapter';
import type { GeometryLoader } from './loaders/GeometryLoader';

const FOV = 75;// вертикальний кут огляду в градусах
const NEAR = 0.1; // найближча видима відстань 
const FAR = 1000; // найдальша видима відстань

const ThreeScene = () => {
    const containerRef = useRef<HTMLDivElement>(null);
 
    useEffect(() => {
        const loadModel = async(loader: GeometryLoader, viewer: HeartViewer, url: string) => {
            let geometry: THREE.BufferGeometry | null = null;
            try {
                geometry = await loader.load(url);
                geometry.computeBoundingBox();
                const size = new THREE.Vector3();
                geometry.boundingBox?.getSize(size);
                const maxDimension = Math.max(size.x, size.y, size.z);
                if (!Number.isFinite(maxDimension) || maxDimension <= 0) {
                    throw new Error('Invalid model dimensions');
                }
                const scale = 2 / maxDimension;
                geometry.center();
                geometry.scale(scale, scale, scale);
                viewer.setModel(geometry);
                geometry = null;
                viewer.start();
            } catch (error) {
                console.error('Error loading model:', error);
                geometry?.dispose();
            }
        }

        const container = containerRef.current;
        if (!container) return;

        const loader = new STLLoaderAdapter();
        const viewer = new HeartViewer(container, { fov: FOV, near: NEAR, far: FAR });
        void loadModel(loader, viewer,  `${import.meta.env.BASE_URL}/models/heart.stl`);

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
