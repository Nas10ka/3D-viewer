import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { HeartModel } from './HeartModel';

interface CameraConfig {
    fov: number;
    near: number;
    far: number;
}

export class HeartViewer {
    private readonly container: HTMLElement;
    private readonly scene: THREE.Scene;
    private readonly camera: THREE.PerspectiveCamera;
    private readonly renderer: THREE.WebGLRenderer;
    private readonly controls: OrbitControls;
    private readonly resizeObserver: ResizeObserver;
    private model: HeartModel | null = null;
    private isDisposed = false;
    private frameId: number | null = null;

    constructor(
        container: HTMLElement, 
        cameraConfig: CameraConfig,
    ) {
        this.container = container;
        this.scene = new THREE.Scene();
        const aspect = container.clientWidth > 0 && container.clientHeight > 0
            ? container.clientWidth / container.clientHeight
            : 1;
        this.camera = new THREE.PerspectiveCamera(cameraConfig.fov, aspect, cameraConfig.near, cameraConfig.far);

        this.camera.position.z = 2;

        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.setupLighting();
        const devicePixelRatio = window.devicePixelRatio;
        const pixelRatio = Math.min(devicePixelRatio, 2);

        this.renderer.setPixelRatio(pixelRatio);
        this.renderer.setSize(container.clientWidth, container.clientHeight);

        container.appendChild(this.renderer.domElement);

        this.controls = this.createControls();

        this.resizeObserver = this.createResizeObserver();
    }

    private setupLighting = (): void => {
        const light = new THREE.HemisphereLight(
            0xffffff,
            0x000000,
            1.0
        );
        this.scene.add(light);
    }

    private createResizeObserver = (): ResizeObserver => {
        const observer = new ResizeObserver((entries) => {
            for (const entry of entries) {
                const { width, height } = entry.contentRect;
                if (width <= 0 || height <= 0) continue;

                this.camera.aspect = width / height;
                this.camera.updateProjectionMatrix();
                this.renderer.setSize(width, height);
                this.renderer.render(this.scene, this.camera);
            }
        })
        observer.observe(this.container);
        return observer;
    }

    private createControls = (): OrbitControls => {
        const controls = new OrbitControls(this.camera, this.renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.03;

        return controls;
    }

    public start = (): void => {
        if (this.isDisposed || this.frameId !== null) return;
        this.animate();
    }

    public stop = (): void => {
        if (this.frameId !== null) {
            cancelAnimationFrame(this.frameId);
            this.frameId = null;
        }   
    }

    public setModel =(geometry: THREE.BufferGeometry): void => {
        if(this.isDisposed) {
            geometry.dispose();
            return;
        }
        if (this.model) {
            this.scene.remove(this.model.object);
            this.model.dispose();
            this.model = null;
        }
        this.model = new HeartModel(geometry);
        this.scene.add(this.model.object);
    }

    private animate = () : void => {
        this.frameId = requestAnimationFrame(this.animate);
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }

    public dispose = (): void => {
        if(this.isDisposed) return;
        this.isDisposed = true;

        this.stop();
        this.controls.dispose();
        this.resizeObserver.disconnect();
        this.model?.dispose();
        
        this.scene.clear();
        this.renderer.dispose();
        this.renderer.domElement.remove();
    }
}