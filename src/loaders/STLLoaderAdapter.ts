import * as THREE from 'three';
import type { GeometryLoader } from './GeometryLoader';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';

export class STLLoaderAdapter implements GeometryLoader {
    private readonly loader: STLLoader;

    constructor() {
        this.loader = new STLLoader();
    }

    public load = (url: string): Promise<THREE.BufferGeometry> => {
        return this.loader.loadAsync(url);
    }
    

}