import * as THREE from 'three';

export class HeartModel {
    private readonly geometry: THREE.BufferGeometry;
    private readonly material: THREE.MeshStandardMaterial;
    private readonly wireMaterial: THREE.MeshBasicMaterial;
    private readonly group: THREE.Group;
    private isDisposed: boolean = false;

    constructor(geometry: THREE.BufferGeometry) {
        this.geometry = geometry;
        this.material = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            flatShading: true,
        });
        this.wireMaterial = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            wireframe: true,
        });
        const mesh = new THREE.Mesh(this.geometry, this.material);
        const wireMesh = new THREE.Mesh(this.geometry, this.wireMaterial);
        wireMesh.scale.multiplyScalar(1.0001);
        this.group = new THREE.Group();
        this.group.add(mesh, wireMesh);
    }

    public get object(): THREE.Object3D {
        return this.group;
    }

    public dispose = (): void => {
        if (this.isDisposed) return;
        this.isDisposed = true;
        this.group.clear();
        this.geometry.dispose();
        this.material.dispose();
        this.wireMaterial.dispose();
    }
}
