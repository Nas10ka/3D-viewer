import { useEffect, useRef } from 'react'; 
import { HeartViewer } from './HeartViewer';
import * as THREE from 'three';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';

const FOV = 75;// вертикальний кут огляду в градусах
const NEAR = 0.1; // найближча видима відстань 
const FAR = 1000; // найдальша видима відстань

const ThreeScene = () => {
    const containerRef = useRef<HTMLDivElement>(null);
 
    useEffect(() => {
        const loadModel = async(viewer: HeartViewer) => {
            let geometry: THREE.BufferGeometry | null = null;
            try {
                const loader = new STLLoader();
                geometry = await loader.loadAsync('/models/heart.stl');
                geometry.computeBoundingBox();
                const size = new THREE.Vector3();
                geometry.boundingBox?.getSize(size);
                const positions = geometry.getAttribute('position');

                console.log({
                    vertexCount: positions.count,
                    triangleCount: positions.count / 3,
                    itemSize: positions.itemSize,
                    indexed: geometry.index !== null,
                });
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
        const viewer = new HeartViewer(container, { fov: FOV, near: NEAR, far: FAR });
        loadModel(viewer);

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
