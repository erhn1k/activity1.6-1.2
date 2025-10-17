import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import * as dat from 'lil-gui'
import gsap from 'gsap'
import './style.css'

/**
 * Texture Loader
 */
const textureLoader = new THREE.TextureLoader()
const matcaps = {
    1: textureLoader.load('textures/matcaps/1.png'),
    2: textureLoader.load('textures/matcaps/2.png'),
    3: textureLoader.load('textures/matcaps/3.png'),
}



/**
 * Material
 */
const material = new THREE.MeshMatcapMaterial({
    matcap: matcaps[1],
    side: THREE.DoubleSide
})

/**
 * GUI Setup
 */
const gui = new dat.GUI()

const parameters = {
    matcap: '1',
    spin: () => {
        const objects = [box, sphere, heart, torusKnot]
        objects.forEach(obj => {
            gsap.to(obj.rotation, { duration: 1, y: obj.rotation.y + Math.PI * 2 })
        })
    }
}

gui.add(parameters, 'matcap', ['1', '2', '3'])
    .name('Matcap Texture')
    .onChange(value => {
        material.matcap = matcaps[value]
        material.needsUpdate = true
    })

/**
 * Scene & Canvas
 */
const canvas = document.querySelector('canvas.webgl')
const scene = new THREE.Scene()

/**
 * Objects
 */

//box
const box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), material)
box.position.x = -3


//sphere
const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 16), material)
sphere.position.x = -1.5

// Heart shape
const x = 0, y = 0
const heartShape = new THREE.Shape()
    heartShape.moveTo(x + 5, y + 5)
    heartShape.bezierCurveTo(x + 5, y + 5, x + 4, y, x, y)
    heartShape.bezierCurveTo(x - 6, y, x - 6, y + 7, x - 6, y + 7)
    heartShape.bezierCurveTo(x - 6, y + 11, x - 3, y + 15.4, x + 5, y + 19)
    heartShape.bezierCurveTo(x + 12, y + 15.4, x + 16, y + 11, x + 16, y + 7)
    heartShape.bezierCurveTo(x + 16, y + 7, x + 16, y, x + 10, y)
    heartShape.bezierCurveTo(x + 7, y, x + 5, y + 5, x + 5, y + 5)

const heartGeometry = new THREE.ShapeGeometry(heartShape)
heartGeometry.center()
const heart = new THREE.Mesh(heartGeometry, material)
heart.scale.set(0.05, 0.05, 0.05)
heart.rotation.x = Math.PI
heart.position.y = 0
heart.position.x = 0


//torusknot
const torusKnot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.3, 0.2, 16, 32),
    material
)
torusKnot.position.x = 1.5

scene.add(box, sphere, heart, torusKnot)

/**
 * GUI 
 */
const boxFolder = gui.addFolder('Box')
    boxFolder.add(box.position, 'x', -6, 6, 0.01)
    boxFolder.add(box.position, 'y', -6, 6, 0.01)
    boxFolder.add(box.position, 'z', -6, 6, 0.01)
    boxFolder.add(box, 'visible')

const sphereFolder = gui.addFolder('Sphere')
    sphereFolder.add(sphere.position, 'x', -6, 6, 0.01)
    sphereFolder.add(sphere.position, 'y', -6, 6, 0.01)
    sphereFolder.add(sphere.position, 'z', -6, 6, 0.01)
    sphereFolder.add(sphere, 'visible')

const heartFolder = gui.addFolder('Heart')
    heartFolder.add(heart.position, 'x', -6, 6, 0.01)
    heartFolder.add(heart.position, 'y', -6, 6, 0.01)
    heartFolder.add(heart.position, 'z', -6, 6, 0.01)
    heartFolder.add(heart, 'visible')

const torusKnotFolder = gui.addFolder('TorusKnot')
    torusKnotFolder.add(torusKnot.position, 'x', -6, 6, 0.01)
    torusKnotFolder.add(torusKnot.position, 'y', -6, 6, 0.01)
    torusKnotFolder.add(torusKnot.position, 'z', -6, 6, 0.01)
    torusKnotFolder.add(torusKnot, 'visible')

gui.add(parameters, 'spin').name('Spin All')

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.set(1, 1, 2)
scene.add(camera)

/**
 * Controls
 */
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({ canvas })
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Handle resize
 */
window.addEventListener('resize', () => {
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Animate
 */
const clock = new THREE.Clock()

function tick() {
    controls.update()
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}

tick()
