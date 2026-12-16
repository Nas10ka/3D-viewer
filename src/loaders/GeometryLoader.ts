import * as THREE from 'three';

export interface GeometryLoader {
    load: (url: string) => Promise<THREE.BufferGeometry>;
}