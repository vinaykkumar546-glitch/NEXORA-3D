
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

export default function Sculpture() {

  const mountRef = useRef(null)

  useEffect(() => {

    const mount = mountRef.current

    let renderer
    let animationFrame
    let resizeObserver
    let environmentMap
    let pmrem
    let room

    const resources = []

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    try {

      // CREATE SCENE

      const scene = new THREE.Scene()

      const camera = new THREE.PerspectiveCamera(
        38, 1, 0.1, 100
      )

      camera.position.set(0, 0, 7)

      // CREATE RENDERER

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true
      })

      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
      )

      renderer.setClearColor(0xF5F7FC, 0)

      renderer.outputColorSpace =
        THREE.SRGBColorSpace

      renderer.toneMapping =
        THREE.ACESFilmicToneMapping

      renderer.toneMappingExposure = 1.3

      mount.appendChild(renderer.domElement)

      // REALISTIC ENVIRONMENT REFLECTIONS

      room = new RoomEnvironment()

      pmrem = new THREE.PMREMGenerator(renderer)

      environmentMap = pmrem.fromScene(room)

      scene.environment = environmentMap.texture

      // CREATE TWISTED RIBBON GEOMETRY

      function createRibbon(radius, width, depth) {

        const positions = []
        const indices = []

        const segments = 240
        const sides = 32

        for (let i = 0; i <= segments; i++) {

          const u = i / segments * Math.PI * 2

          const twist = u * 0.5

          for (let j = 0; j <= sides; j++) {

            const v = j / sides * Math.PI * 2

            const w = Math.cos(v) * width

            const d = Math.sin(v) * depth

            const radial =
              w * Math.cos(twist) -
              d * Math.sin(twist)

            const z =
              w * Math.sin(twist) +
              d * Math.cos(twist)

            positions.push(

              (radius + radial) * Math.cos(u),

              (radius + radial) * Math.sin(u),

              z

            )
          }
        }

        for (let i = 0; i < segments; i++) {

          for (let j = 0; j < sides; j++) {

            const a = i * (sides + 1) + j

            const b = a + sides + 1

            indices.push(
              a, b, a + 1,
              b, b + 1, a + 1
            )

          }
        }

        const geometry =
          new THREE.BufferGeometry()

        geometry.setAttribute(

          'position',

          new THREE.Float32BufferAttribute(
            positions, 3
          )

        )

        geometry.setIndex(indices)

        geometry.computeVertexNormals()

        resources.push(geometry)

        return geometry

      }


      // BLUE GLASS MATERIAL

      const glassMaterial =
        new THREE.MeshPhysicalMaterial({

          color: 0x1647FF,

          metalness: 0.15,

          roughness: 0.08,

          transmission: 0.55,

          thickness: 0.5,

          ior: 1.45,

          clearcoat: 1,

          clearcoatRoughness: 0.05,

          envMapIntensity: 2,

          side: THREE.DoubleSide

        })


      // SILVER CHROME MATERIAL

      const chromeMaterial =
        new THREE.MeshPhysicalMaterial({

          color: 0xE6EEFF,

          metalness: 1,

          roughness: 0.13,

          clearcoat: 1,

          envMapIntensity: 2

        })

      resources.push(
        glassMaterial,
        chromeMaterial
      )


      // MAIN SCULPTURE

      const sculpture = new THREE.Group()

      scene.add(sculpture)

      const glassRibbon = new THREE.Mesh(

        createRibbon(1.55, 0.58, 0.10),

        glassMaterial

      )

      sculpture.add(glassRibbon)


      // CHROME RIBBON

      const chromeRibbon = new THREE.Mesh(

        createRibbon(1.75, 0.22, 0.08),

        chromeMaterial

      )

      chromeRibbon.rotation.z = 0.8

      chromeRibbon.rotation.x = 0.35

      chromeRibbon.position.z = 0.12

      sculpture.add(chromeRibbon)

      sculpture.rotation.set(
        0.4, 0.35, -0.4
      )


      // STUDIO LIGHTING

      const light =
        new THREE.DirectionalLight(0xFFFFFF, 4)

      light.position.set(4, 6, 4)

      scene.add(light)

      const blueLight =
        new THREE.PointLight(0x376DFF, 15, 15)

      blueLight.position.set(-3, 2, 3)

      scene.add(blueLight)

      const ambientLight =
        new THREE.AmbientLight(0xFFFFFF, 0.8)

      scene.add(ambientLight)


      // MOUSE INTERACTION

      let mouseX = 0
      let mouseY = 0

      const handlePointer = (event) => {

        const rect = mount.getBoundingClientRect()

        mouseX =
          (event.clientX - rect.left) /
          rect.width * 2 - 1

        mouseY =
          (event.clientY - rect.top) /
          rect.height * 2 - 1

      }

      const resetPointer = () => {
        mouseX = 0
        mouseY = 0
      }

      mount.addEventListener(
        'pointermove',
        handlePointer
      )

      mount.addEventListener(
        'pointerleave',
        resetPointer
      )


      // RESPONSIVE CAMERA

      function resize() {

        const width = mount.clientWidth || 1
        const height = mount.clientHeight || 1

        camera.aspect = width / height

        camera.position.z = Math.max(
          6.2,
          5 / camera.aspect
        )

        camera.updateProjectionMatrix()

        renderer.setSize(width, height)

        renderer.render(scene, camera)

      }

      resizeObserver =
        new ResizeObserver(resize)

      resizeObserver.observe(mount)

      resize()


      // FLOATING 3D ANIMATION

      const startTime = performance.now()

      function animate(now) {

        const t = (now - startTime) / 1000

        sculpture.rotation.y +=

          (
            0.35 + t * 0.16 +
            mouseX * 0.55 -
            sculpture.rotation.y
          ) * 0.04

        sculpture.rotation.x +=

          (
            0.4 -
            mouseY * 0.4 -
            sculpture.rotation.x
          ) * 0.04

        sculpture.position.y =
          Math.sin(t * 0.9) * 0.13

        renderer.render(scene, camera)

        animationFrame =
          requestAnimationFrame(animate)

      }

      mount.classList.add('sculpture-ready')

      if (!reducedMotion) {

        animationFrame =
          requestAnimationFrame(animate)

      }

      return () => {

        cancelAnimationFrame(animationFrame)

        resizeObserver?.disconnect()

        mount.removeEventListener(
          'pointermove',
          handlePointer
        )

        mount.removeEventListener(
          'pointerleave',
          resetPointer
        )

        resources.forEach(
          resource => resource.dispose()
        )

        scene.environment = null

        environmentMap?.dispose()

        pmrem?.dispose()

        room?.dispose()

        renderer?.dispose()

        renderer?.domElement.remove()

        mount.classList.remove(
          'sculpture-ready'
        )

      }

    } catch (error) {

      console.warn(
        '3D sculpture unavailable:',
        error
      )

      cancelAnimationFrame(animationFrame)

      resizeObserver?.disconnect()

      resources.forEach(
        resource => resource.dispose()
      )

      environmentMap?.dispose()
      pmrem?.dispose()
      room?.dispose()
      renderer?.dispose()
      renderer?.domElement.remove()

      mount.classList.remove(
        'sculpture-ready'
      )

    }

  }, [])

  return (

    <div
      className="sculpture-stage"
      ref={mountRef}
      aria-hidden="true"
    >

      <div className="sculpture-fallback">

        <div></div>

        <div></div>

      </div>

    </div>

  )
}
