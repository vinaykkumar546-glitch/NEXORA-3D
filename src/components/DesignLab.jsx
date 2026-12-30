import { useEffect, useRef, useState } from "react";

import * as THREE from "three";

import { OrbitControls } from "three/addons/controls/OrbitControls.js";

import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

import "./DesignLab.css";

const colors = [
  { name: "Electric Blue", value: "#2448ff" },
  { name: "Graphite", value: "#111827" },
  { name: "Silver", value: "#c4c9d4" },
  { name: "Orange", value: "#f97316" },
  { name: "Emerald", value: "#10b981" },
];

const shapes = ["Orb", "Halo", "Crystal"];

const materials = ["Glossy", "Satin", "Wireframe"];

export default function DesignLab() {

  const stageRef = useRef(null);
  const sceneRef = useRef(null);

  const [color, setColor] = useState("#2448ff");
  const [shape, setShape] = useState("Halo");
  const [material, setMaterial] = useState("Glossy");
  const [autoRotate, setAutoRotate] = useState(false);
  const [failed, setFailed] = useState(false);

  // Initialize Three.js

  useEffect(() => {

    const container = stageRef.current;

    if (!container) return;

    let renderer;

    try {

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
      });

    } catch {
      setFailed(true);
      return;
    }

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      40,
      1,
      0.1,
      100
    );

    camera.position.set(3, 2, 6);

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.75)
    );

    renderer.setClearColor(0xffffff, 0);

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    renderer.toneMappingExposure = 1.3;

    container.appendChild(renderer.domElement);

    // Studio environment

    const pmrem = new THREE.PMREMGenerator(renderer);

    const room = new RoomEnvironment();

    const environment = pmrem.fromScene(room, 0.04);

    scene.environment = environment.texture;

    room.dispose();

    pmrem.dispose();

    // Lighting

    const ambient = new THREE.AmbientLight(
      0xffffff,
      1.5
    );

    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(
      0xffffff,
      3
    );

    keyLight.position.set(3, 5, 4);

    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(
      0xb5c8ff,
      2
    );

    fillLight.position.set(-4, 2, -3);

    scene.add(fillLight);

    // Geometry collection

    const geometries = {

      Orb: new THREE.SphereGeometry(
        1.35,
        64,
        64
      ),

      Halo: new THREE.TorusGeometry(
        1.15,
        0.43,
        64,
        160
      ),

      Crystal: new THREE.IcosahedronGeometry(
        1.6,
        0
      ),

    };

    const sculptureMaterial =
      new THREE.MeshPhysicalMaterial({

        color: "#2448ff",

        metalness: 0.8,

        roughness: 0.15,

        clearcoat: 1,

        clearcoatRoughness: 0.12,

        envMapIntensity: 1.5,

      });

    const sculpture = new THREE.Mesh(
      geometries.Halo,
      sculptureMaterial
    );

    sculpture.rotation.set(0.3, 0.4, 0.15);

    scene.add(sculpture);

    // Mouse and touch controls

    const controls = new OrbitControls(
      camera,
      renderer.domElement
    );

    controls.enableDamping = true;

    controls.dampingFactor = 0.07;

    controls.enablePan = false;

    controls.enableZoom = false;

    controls.autoRotate = false;

    controls.autoRotateSpeed = 1.5;

    controls.update();

    // Responsive canvas

    const resize = () => {

      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;

      camera.updateProjectionMatrix();

      renderer.setSize(width, height, false);

    };

    const resizeObserver = new ResizeObserver(resize);

    resizeObserver.observe(container);

    resize();

    // Pause rendering when outside viewport

    let visible = true;

    const visibilityObserver =
      new IntersectionObserver(([entry]) => {

        visible = entry.isIntersecting;

      });

    visibilityObserver.observe(container);

    // Store scene references

    sceneRef.current = {

      sculpture,

      geometries,

      sculptureMaterial,

      controls,

    };

    // Animation loop

    let animationFrame;

    const animate = () => {

      animationFrame = requestAnimationFrame(animate);

      if (!visible || document.hidden) return;

      controls.update();

      renderer.render(scene, camera);

    };

    animate();

    // Cleanup

    return () => {

      cancelAnimationFrame(animationFrame);

      resizeObserver.disconnect();

      visibilityObserver.disconnect();

      controls.dispose();

      Object.values(geometries).forEach(
        geometry => geometry.dispose()
      );

      sculptureMaterial.dispose();

      environment.dispose();

      renderer.dispose();

      renderer.domElement.remove();

      sceneRef.current = null;

    };

  }, []);

  // Change geometry

  useEffect(() => {

    const current = sceneRef.current;

    if (!current) return;

    current.sculpture.geometry =
      current.geometries[shape];

  }, [shape]);

  // Change colour

  useEffect(() => {

    const current = sceneRef.current;

    if (!current) return;

    current.sculptureMaterial.color.set(color);

  }, [color]);

  // Change material

  useEffect(() => {

    const current = sceneRef.current;

    if (!current) return;

    const surface = current.sculptureMaterial;

    surface.wireframe = material === "Wireframe";

    if (material === "Glossy") {

      surface.metalness = 0.85;

      surface.roughness = 0.12;

      surface.clearcoat = 1;

    } else if (material === "Satin") {

      surface.metalness = 0.3;

      surface.roughness = 0.6;

      surface.clearcoat = 0.1;

    } else {

      surface.metalness = 0;

      surface.roughness = 0.8;

      surface.clearcoat = 0;

    }

    surface.needsUpdate = true;

  }, [material]);

  // Automatic rotation

  useEffect(() => {

    const current = sceneRef.current;

    if (!current) return;

    current.controls.autoRotate = autoRotate;

  }, [autoRotate]);

  // Manual rotation

  const rotate = () => {

    const current = sceneRef.current;

    if (!current) return;

    current.sculpture.rotation.y += Math.PI / 6;

  };

  // Reset configuration

  const resetDesign = () => {

    setShape("Halo");

    setColor("#2448ff");

    setMaterial("Glossy");

    setAutoRotate(false);

    if (sceneRef.current) {

      sceneRef.current.controls.reset();

      sceneRef.current.sculpture.rotation.set(
        0.3, 0.4, 0.15
      );

    }

  };

  return (

    <section
      className="design-lab"
      id="design-lab"
      aria-labelledby="design-lab-heading"
    >

      <div className="lab-heading">

        <p className="lab-label">INTERACTIVE EXPERIENCE</p>

        <h2 id="design-lab-heading">

          DESIGN<span> LAB.</span>

        </h2>

        <p>

          Explore form, colour and material.
          Make the experience your own.

        </p>

      </div>

      <div className="lab-layout">

        {/* 3D VIEWPORT */}

        <div className="lab-viewport">

          <div className="lab-live">

            <span></span>

            REAL-TIME 3D

          </div>

          <div
            ref={stageRef}
            className="lab-stage"
          >

            {failed && (

              <p className="lab-fallback">

                Interactive 3D is unavailable
                on this device.

              </p>

            )}

          </div>

          {!failed && (

            <div className="lab-instructions">

              Drag to rotate · Touch enabled

            </div>

          )}

        </div>

        {/* CUSTOMIZATION PANEL */}

        <div className="lab-controls">

          <fieldset disabled={failed}>

            <legend>Geometry</legend>

            <div className="lab-options">

              {shapes.map(item => (

                <button
                  type="button"
                  key={item}
                  className={
                    shape === item ? "selected" : ""
                  }
                  aria-pressed={shape === item}
                  onClick={() => setShape(item)}
                >

                  {item}

                </button>

              ))}

            </div>

          </fieldset>

          <fieldset disabled={failed}>

            <legend>Colour</legend>

            <div className="lab-colors">

              {colors.map(item => (

                <button
                  type="button"
                  key={item.value}
                  className={
                    color === item.value ? "selected" : ""
                  }
                  style={{
                    backgroundColor: item.value,
                  }}
                  aria-label={item.name}
                  aria-pressed={color === item.value}
                  title={item.name}
                  onClick={() => setColor(item.value)}
                />

              ))}

            </div>

            <p className="lab-color-name">

              {colors.find(
                item => item.value === color
              )?.name}

            </p>

          </fieldset>

          <fieldset disabled={failed}>

            <legend>Material</legend>

            <div className="lab-options">

              {materials.map(item => (

                <button
                  type="button"
                  key={item}
                  className={
                    material === item ? "selected" : ""
                  }
                  aria-pressed={material === item}
                  onClick={() => setMaterial(item)}
                >

                  {item}

                </button>

              ))}

            </div>

          </fieldset>

          <label className="lab-toggle">

            <span>Auto rotate</span>

            <input
              type="checkbox"
              checked={autoRotate}
              disabled={failed}
              onChange={
                e => setAutoRotate(e.target.checked)
              }
            />

          </label>

          <button
            className="lab-rotate"
            type="button"
            disabled={failed}
            onClick={rotate}
          >

            Rotate sculpture ↗

          </button>

          <button
            className="lab-reset"
            type="button"
            disabled={failed}
            onClick={resetDesign}
          >

            Reset Design ↻

          </button>

        </div>

      </div>

    </section>

  );

}