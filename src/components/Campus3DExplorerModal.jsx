import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  X,
  Box,
  Sun,
  Moon,
  RotateCw,
  BedDouble,
  Building2,
  Fan,
  Lightbulb,
  ArrowRight,
  Compass,
  MapPin,
  Utensils,
  Bus,
  Users,
  Radio,
} from 'lucide-react';
import { WEEKLY_MESS_MENU } from '../data/artifactsData';

const BUILDING_INFO = {
  academic: {
    name: 'NMIET Main Academic Building',
    artifactId: 'academic-training',
    summary: 'Houses Computer, IT, CSE(AI), AI&DS, E&TC, Mechanical depts, Lab 321, Smart Class 317 & Central Library.',
    badge: 'OPEN ₹1.37L • Girls EBC ₹17,870',
  },
  boysHostel: {
    name: 'NMIET Boys Hostel Block',
    artifactId: 'hostel-management',
    summary: '4-storey residential wing inside NMVPM Samarth Vidya Sankul. 3-sharing rooms with Wi-Fi, study desks & CCTV.',
    badge: 'Old ₹1.14L/yr • New ₹1.26L/yr (incl. Mess)',
  },
  girlsHostel: {
    name: 'NMIET Girls Hostel Block',
    artifactId: 'hostel-management',
    summary: 'Dedicated fenced Girls Hostel with lady wardens, biometric/register gate security, hot water & nearby canteen.',
    badge: '24x7 Warden & CCTV Protected',
  },
  mess: {
    name: "Hosteller's Mess & Canteen",
    artifactId: 'hostel-management',
    summary: 'Compulsory 3-meal dining hall serving breakfast, lunch, and dinner inside the hostel compound.',
    badge: '₹55,000 / yr Compulsory Mess',
  },
  sports: {
    name: 'Sports Ground & Badminton Courts',
    artifactId: 'campus-safety-life',
    summary: 'Outdoor badminton, football/cricket field, and adjacent indoor Gymkhana wing.',
    badge: 'Included in Development Fee',
  },
  shuttle: {
    name: 'Vishnupuri Gate & Campus Transit',
    artifactId: 'transport-city',
    summary: 'Main NMVPM entrance gate with college bus bay and 10-min connectivity to Talegaon Railway Station.',
    badge: '3.5 km from Talegaon Station',
  },
};

const ROOM_SPECS = [
  { id: 'beds', label: '3 Steel Beds + Mattresses', detail: 'Individual single beds arranged for cross-ventilation & walking space.' },
  { id: 'desks', label: '3 Study Desks + Chairs', detail: 'Dedicated laminate study table, chair & individual wall power socket per student.' },
  { id: 'wardrobes', label: '3 Lockable Wardrobes', detail: 'Personal storage almirahs for luggage, books, and clothing.' },
  { id: 'fan', label: 'Ceiling Fan + Tube Lights', detail: 'Talegaon stays cool 9 months/yr; ceiling fan + LED lighting included.' },
  { id: 'wifi', label: 'Campus Wi-Fi + RO Water', detail: '24/7 campus Wi-Fi, floor RO drinking water & solar hot water.' },
];

export default function Campus3DExplorerModal({
  isOpen,
  onClose,
  initialMode = 'campus',
  onOpenArtifact,
  campusPins = {},
  onSaveCampusPin,
  lang = 'en',
}) {
  const mountRef = useRef(null);
  const [mode, setMode] = useState(initialMode); // 'campus' | 'room'
  const [isNight, setIsNight] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [fanRunning, setFanRunning] = useState(true);
  const [roomLightOn, setRoomLightOn] = useState(true);
  const [selectedBuildingKey, setSelectedBuildingKey] = useState('academic');
  const [cameraPreset, setCameraPreset] = useState('overview');
  const [selectedRoomSpec, setSelectedRoomSpec] = useState(ROOM_SPECS[0].id);
  const [showLiveTwin, setShowLiveTwin] = useState(true);
  const [pinDraft, setPinDraft] = useState('');

  const controlsRef = useRef(null);
  const cameraRef = useRef(null);
  const nightStateRef = useRef(isNight);
  const fanStateRef = useRef(fanRunning);
  const roomLightRef = useRef(roomLightOn);
  const autoRotateRef = useRef(autoRotate);

  useEffect(() => {
    setMode(initialMode);
    setCameraPreset('overview');
  }, [initialMode]);

  useEffect(() => {
    nightStateRef.current = isNight;
  }, [isNight]);

  useEffect(() => {
    fanStateRef.current = fanRunning;
  }, [fanRunning]);

  useEffect(() => {
    roomLightRef.current = roomLightOn;
  }, [roomLightOn]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const moveCameraToPreset = (preset) => {
    setCameraPreset(preset);
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;

    if (mode === 'campus') {
      const presets = {
        overview: { pos: [28, 21, 30], target: [0, 1, 0] },
        academic: { pos: [14, 10, 16], target: [-4, 2.5, -5] },
        hostels: { pos: [-16, 11, 20], target: [8, 2.5, 4] },
        sports: { pos: [18, 12, -16], target: [-9, 0.5, 9] },
      };
      const p = presets[preset] || presets.overview;
      cam.position.set(...p.pos);
      ctrl.target.set(...p.target);
    } else {
      const presets = {
        overview: { pos: [7.5, 6.2, 8.2], target: [0, 1.2, 0] },
        desks: { pos: [-4.5, 3.6, 5.2], target: [-1.2, 1.1, -2.5] },
        topdown: { pos: [0.1, 10.5, 0.1], target: [0, 0, 0] },
      };
      const p = presets[preset] || presets.overview;
      cam.position.set(...p.pos);
      ctrl.target.set(...p.target);
    }
    ctrl.update();
  };

  useEffect(() => {
    if (!isOpen || !mountRef.current) return undefined;
    const container = mountRef.current;
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(nightStateRef.current ? 0x0b1220 : 0xdbeafe);
    scene.fog = new THREE.FogExp2(nightStateRef.current ? 0x0b1220 : 0xdbeafe, 0.008);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 200);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minDistance = 5;
    controls.maxDistance = 65;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 0.7;
    controlsRef.current = controls;

    // Shared lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff5e4, 1.35);
    sunLight.position.set(24, 34, 20);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 90;
    sunLight.shadow.camera.left = -28;
    sunLight.shadow.camera.right = 28;
    sunLight.shadow.camera.top = 28;
    sunLight.shadow.camera.bottom = -28;
    scene.add(sunLight);

    const clickableMeshes = [];
    const windowMaterials = [];
    const lampLights = [];
    let shuttleBus = null;
    let fanGroup = null;
    let roomPointLight = null;

    if (mode === 'campus') {
      camera.position.set(28, 21, 30);
      controls.target.set(0, 1, 0);

      // Campus Ground
      const groundGeo = new THREE.PlaneGeometry(80, 80);
      const groundMat = new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.95 });
      const ground = new THREE.Mesh(groundGeo, groundMat);
      ground.rotation.x = -Math.PI / 2;
      ground.receiveShadow = true;
      scene.add(ground);

      // Approach Road (Vishnupuri Road)
      const road = new THREE.Mesh(
        new THREE.BoxGeometry(70, 0.06, 4.2),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.9 })
      );
      road.position.set(0, 0.03, 17);
      road.receiveShadow = true;
      scene.add(road);

      // Central Green Courtyard Lawn
      const lawn = new THREE.Mesh(
        new THREE.BoxGeometry(16, 0.08, 12),
        new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.85 })
      );
      lawn.position.set(-4, 0.04, 2);
      lawn.receiveShadow = true;
      scene.add(lawn);

      // Helper to build NMIET Cream/Orange/Blue Multi-Storey Buildings
      const buildNmietBlock = ({ x, z, w, h, d, floors, key, roofColor = 0xf97316 }) => {
        const group = new THREE.Group();
        group.position.set(x, 0, z);

        // Core structure
        const core = new THREE.Mesh(
          new THREE.BoxGeometry(w, h, d),
          new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.7 })
        );
        core.position.y = h / 2;
        core.castShadow = true;
        core.receiveShadow = true;
        core.userData = { buildingKey: key };
        group.add(core);
        clickableMeshes.push(core);

        // Signature NMIET orange bands per floor + blue pillars
        const bandMat = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.6 });
        for (let f = 1; f <= floors; f++) {
          const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.25, 0.35, d + 0.25), bandMat);
          band.position.y = (h / floors) * f;
          band.userData = { buildingKey: key };
          group.add(band);
        }

        const pillarMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.6 });
        const pillarCount = Math.max(3, Math.floor(w / 2.2));
        for (let i = 0; i < pillarCount; i++) {
          const px = -w / 2 + 0.4 + (i * (w - 0.8)) / (pillarCount - 1);
          const pFront = new THREE.Mesh(new THREE.BoxGeometry(0.28, h, 0.22), pillarMat);
          pFront.position.set(px, h / 2, d / 2 + 0.06);
          group.add(pFront);
        }

        // Glowing Window Strips
        const winMat = new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x000000,
          roughness: 0.2,
          metalness: 0.2,
        });
        windowMaterials.push(winMat);
        for (let f = 0; f < floors; f++) {
          const win = new THREE.Mesh(new THREE.BoxGeometry(w - 1.2, 0.65, d + 0.14), winMat);
          win.position.y = (h / floors) * f + h / (floors * 2);
          group.add(win);
        }

        scene.add(group);
        return group;
      };

      // 1. Main Academic Building (Back-Left Wing + Library Wing)
      buildNmietBlock({ x: -4, z: -7, w: 16, h: 6.2, d: 4.5, floors: 3, key: 'academic' });
      buildNmietBlock({ x: -13, z: -1, w: 4.2, h: 5.5, d: 11, floors: 3, key: 'academic' });

      // 2. Boys Hostel & Girls Hostel (Right Compound, matching NMIET's orange/blue blocks)
      buildNmietBlock({ x: 10.5, z: -3, w: 8.5, h: 7.4, d: 4.2, floors: 4, key: 'boysHostel' });
      buildNmietBlock({ x: 10.5, z: 6.5, w: 8.5, h: 7.4, d: 4.2, floors: 4, key: 'girlsHostel' });

      // 3. Hosteller's Mess & Canteen Wing
      buildNmietBlock({
        x: 16.5,
        z: 1.8,
        w: 4.5,
        h: 3.2,
        d: 6.0,
        floors: 2,
        key: 'mess',
        roofColor: 0xea580c,
      });

      // 4. NMVPM Hostel Gate Archway
      const archGroup = new THREE.Group();
      archGroup.position.set(5.2, 0, 12.2);
      const pillarGeo = new THREE.BoxGeometry(0.45, 3.2, 0.45);
      const archMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a });
      const leftP = new THREE.Mesh(pillarGeo, archMat);
      leftP.position.set(-1.8, 1.6, 0);
      const rightP = new THREE.Mesh(pillarGeo, archMat);
      rightP.position.set(1.8, 1.6, 0);
      const topBeam = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.7, 0.6), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
      topBeam.position.set(0, 3.3, 0);
      topBeam.userData = { buildingKey: 'boysHostel' };
      clickableMeshes.push(topBeam);
      archGroup.add(leftP, rightP, topBeam);
      scene.add(archGroup);

      // 5. Outdoor Sports & Badminton Complex
      const court = new THREE.Mesh(
        new THREE.BoxGeometry(11, 0.1, 8.5),
        new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.9 })
      );
      court.position.set(-10, 0.05, 10);
      court.receiveShadow = true;
      court.userData = { buildingKey: 'sports' };
      clickableMeshes.push(court);
      scene.add(court);

      // Badminton Net
      const net = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 1.0, 7.2),
        new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })
      );
      net.position.set(-10, 0.55, 10);
      scene.add(net);

      // 6. Trees around Vishnupuri Campus
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f });
      const leafMat = new THREE.MeshStandardMaterial({ color: 0x16a34a });
      const treeCoords = [
        [-17, 13], [-14, 13], [1, 12], [17, 12], [-18, -8], [5, -9], [17, -9], [-1, 2],
      ];
      treeCoords.forEach(([tx, tz]) => {
        const tree = new THREE.Group();
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.6, 8), trunkMat);
        trunk.position.y = 0.8;
        const crown = new THREE.Mesh(new THREE.SphereGeometry(1.15, 10, 10), leafMat);
        crown.position.y = 2.2;
        crown.castShadow = true;
        tree.add(trunk, crown);
        tree.position.set(tx, 0, tz);
        scene.add(tree);
      });

      // 7. Animated NMIET College Bus on Approach Road
      shuttleBus = new THREE.Group();
      const busBody = new THREE.Mesh(
        new THREE.BoxGeometry(3.6, 1.5, 1.4),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 })
      );
      busBody.position.y = 0.95;
      busBody.castShadow = true;
      busBody.userData = { buildingKey: 'shuttle' };
      clickableMeshes.push(busBody);
      const busWin = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.5, 1.44),
        new THREE.MeshStandardMaterial({ color: 0x0f172a })
      );
      busWin.position.y = 1.2;
      shuttleBus.add(busBody, busWin);
      shuttleBus.position.set(-12, 0, 17);
      scene.add(shuttleBus);

      // Campus Streetlamps for Night Mode
      [[-2, 13], [5, 7], [-11, 5]].forEach(([lx, lz]) => {
        const pole = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.08, 3.2, 8),
          new THREE.MeshStandardMaterial({ color: 0x475569 })
        );
        pole.position.set(lx, 1.6, lz);
        scene.add(pole);
        const pt = new THREE.PointLight(0xfde68a, 0, 14);
        pt.position.set(lx, 3.2, lz);
        scene.add(pt);
        lampLights.push(pt);
      });
    } else {
      // 3D HOSTEL ROOM CUTAWAY MODEL
      camera.position.set(7.5, 6.2, 8.2);
      controls.target.set(0, 1.2, 0);

      // Room Floor (white vitrified tiles)
      const floor = new THREE.Mesh(
        new THREE.BoxGeometry(8, 0.2, 7),
        new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.4 })
      );
      floor.position.y = -0.1;
      floor.receiveShadow = true;
      scene.add(floor);

      // Two Cutaway Back & Left Walls (matching NMIET yellow + grey walls!)
      const wallMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.8 });
      const lowerWallMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.8 });

      const backWallUpper = new THREE.Mesh(new THREE.BoxGeometry(8, 2.1, 0.18), wallMat);
      backWallUpper.position.set(0, 2.35, -3.5);
      const backWallLower = new THREE.Mesh(new THREE.BoxGeometry(8, 1.3, 0.2), lowerWallMat);
      backWallLower.position.set(0, 0.65, -3.5);

      const leftWallUpper = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.1, 7), wallMat);
      leftWallUpper.position.set(-4, 2.35, 0);
      const leftWallLower = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.3, 7), lowerWallMat);
      leftWallLower.position.set(-4, 0.65, 0);

      scene.add(backWallUpper, backWallLower, leftWallUpper, leftWallLower);

      // Two Windows on Back Wall
      const glassMat = new THREE.MeshStandardMaterial({
        color: 0x7dd3fc,
        emissive: 0x0284c7,
        emissiveIntensity: 0.25,
      });
      [-2.1, 1.9].forEach((wx) => {
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.2, 0.24), glassMat);
        win.position.set(wx, 2.15, -3.48);
        scene.add(win);
      });

      // Helper: Steel Bed + Mattress + Pillow
      const createBed = (bx, bz, rotY = 0) => {
        const g = new THREE.Group();
        const frame = new THREE.Mesh(
          new THREE.BoxGeometry(1.15, 0.35, 2.2),
          new THREE.MeshStandardMaterial({ color: 0x334155 })
        );
        frame.position.y = 0.25;
        frame.castShadow = true;
        const mattress = new THREE.Mesh(
          new THREE.BoxGeometry(1.08, 0.16, 2.12),
          new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.8 })
        );
        mattress.position.y = 0.48;
        const pillow = new THREE.Mesh(
          new THREE.BoxGeometry(0.7, 0.12, 0.38),
          new THREE.MeshStandardMaterial({ color: 0xffffff })
        );
        pillow.position.set(0, 0.58, -0.78);
        g.add(frame, mattress, pillow);
        g.position.set(bx, 0, bz);
        g.rotation.y = rotY;
        scene.add(g);
      };

      // 3 Single Beds matching NMIET 3-sharing layout
      createBed(-2.9, -1.8, 0);
      createBed(0.1, -1.8, 0);
      createBed(2.9, -1.8, 0);

      // 3 Study Tables + Chairs
      const createDeskSet = (dx, dz) => {
        const g = new THREE.Group();
        const top = new THREE.Mesh(
          new THREE.BoxGeometry(1.2, 0.08, 0.72),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc })
        );
        top.position.y = 0.85;
        top.castShadow = true;
        const legs = new THREE.Mesh(
          new THREE.BoxGeometry(1.12, 0.82, 0.64),
          new THREE.MeshStandardMaterial({ color: 0x1e293b })
        );
        legs.position.y = 0.41;
        // Laptop on desk
        const laptop = new THREE.Mesh(
          new THREE.BoxGeometry(0.42, 0.04, 0.3),
          new THREE.MeshStandardMaterial({ color: 0x475569 })
        );
        laptop.position.set(0, 0.91, 0);
        // Red Chair
        const chair = new THREE.Mesh(
          new THREE.BoxGeometry(0.46, 0.48, 0.46),
          new THREE.MeshStandardMaterial({ color: 0xdc2626 })
        );
        chair.position.set(0, 0.28, -0.58);
        g.add(top, legs, laptop, chair);
        g.position.set(dx, 0, dz);
        scene.add(g);
      };

      createDeskSet(-2.7, 1.8);
      createDeskSet(0.0, 1.8);
      createDeskSet(2.7, 1.8);

      // 3 Wardrobes along left wall
      const wardMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.3, roughness: 0.5 });
      [0.3, 1.4, 2.5].forEach((wz) => {
        const w = new THREE.Mesh(new THREE.BoxGeometry(0.7, 2.0, 0.9), wardMat);
        w.position.set(-3.5, 1.0, wz);
        w.castShadow = true;
        scene.add(w);
      });

      // Animated Ceiling Fan
      fanGroup = new THREE.Group();
      fanGroup.position.set(0, 3.25, 0);
      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.16, 16),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc })
      );
      fanGroup.add(hub);
      for (let b = 0; b < 3; b++) {
        const blade = new THREE.Mesh(
          new THREE.BoxGeometry(1.4, 0.04, 0.2),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0 })
        );
        const angle = (b * Math.PI * 2) / 3;
        blade.position.set(Math.cos(angle) * 0.75, 0, Math.sin(angle) * 0.75);
        blade.rotation.y = -angle;
        fanGroup.add(blade);
      }
      scene.add(fanGroup);

      roomPointLight = new THREE.PointLight(0xfffbeb, 1.6, 16);
      roomPointLight.position.set(0, 3.0, 0);
      scene.add(roomPointLight);
    }

    // Raycaster for clicking 3D buildings in Campus mode
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    const onPointerDown = (e) => {
      downPos = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = (e) => {
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      if (dist > 6 || mode !== 'campus') return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0 && hits[0].object.userData?.buildingKey) {
        setSelectedBuildingKey(hits[0].object.userData.buildingKey);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      if (mode === 'campus') {
        const night = nightStateRef.current;
        const targetBg = new THREE.Color(night ? 0x0b1220 : 0xdbeafe);
        scene.background.lerp(targetBg, 0.08);
        scene.fog.color.copy(scene.background);
        ambientLight.intensity = THREE.MathUtils.lerp(ambientLight.intensity, night ? 0.28 : 0.72, 0.08);
        sunLight.intensity = THREE.MathUtils.lerp(sunLight.intensity, night ? 0.2 : 1.35, 0.08);

        windowMaterials.forEach((m) => {
          m.emissive.setHex(night ? 0xfbbf24 : 0x000000);
          m.emissiveIntensity = night ? 0.85 : 0;
        });
        lampLights.forEach((pt) => {
          pt.intensity = night ? 1.8 : 0;
        });

        if (shuttleBus) {
          shuttleBus.position.x = Math.sin(elapsed * 0.45) * 18;
          shuttleBus.rotation.y = Math.cos(elapsed * 0.45) >= 0 ? 0 : Math.PI;
        }
      } else {
        if (fanGroup && fanStateRef.current) {
          fanGroup.rotation.y += dt * 11;
        }
        if (roomPointLight) {
          roomPointLight.intensity = roomLightRef.current ? 1.8 : 0.15;
          ambientLight.intensity = roomLightRef.current ? 0.65 : 0.25;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      renderer.dispose();
    };
  }, [isOpen, mode]);

  if (!isOpen) return null;

  const building = BUILDING_INFO[selectedBuildingKey] || BUILDING_INFO.academic;
  const activeSpec = ROOM_SPECS.find((s) => s.id === selectedRoomSpec) || ROOM_SPECS[0];

  const titleText =
    lang === 'mr'
      ? 'NMIET तळेगाव 3D कॅम्पस आणि हॉस्टेल रूम मॉडेल'
      : lang === 'hi'
      ? 'NMIET तलेगांव 3D कैंपस और हॉस्टल रूम मॉडल'
      : 'NMIET Talegaon Interactive 3D Campus & Hostel Room Explorer';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#0F172A] text-white rounded-2xl max-w-5xl w-full max-h-[94vh] overflow-hidden shadow-2xl border border-white/15 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="px-4 py-3 bg-[#1E293B] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FF4500] flex items-center justify-center">
              <Box className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base">{titleText}</h3>
              <p className="text-[11px] text-slate-300">
                Drag to rotate 360° • Scroll to zoom • Click buildings to inspect photos &amp; fees
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Switch between 3D Campus & 3D Hostel Room */}
            <div className="inline-flex bg-[#0F172A] p-0.5 rounded-full border border-white/15 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setMode('campus');
                  setCameraPreset('overview');
                }}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                  mode === 'campus' ? 'bg-[#0079D3] text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                3D Campus Twin
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('room');
                  setCameraPreset('overview');
                }}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                  mode === 'room' ? 'bg-[#FF4500] text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                <BedDouble className="w-3.5 h-3.5" />
                3D Hostel Room
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/15 text-slate-300 cursor-pointer"
              aria-label="Close 3D Explorer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 3D Viewport + Floating Controls */}
        <div className="relative flex-1 min-h-[360px] sm:min-h-[450px]">
          <div ref={mountRef} className="w-full h-[380px] sm:h-[460px] cursor-grab active:cursor-grabbing" />

          {/* Top-Left Camera Presets */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {mode === 'campus'
              ? [
                  { id: 'overview', label: 'Overview' },
                  { id: 'academic', label: 'Academic Block' },
                  { id: 'hostels', label: 'Hostels & Gate' },
                  { id: 'sports', label: 'Sports Ground' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => moveCameraToPreset(p.id)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold backdrop-blur-md border transition-colors cursor-pointer ${
                      cameraPreset === p.id
                        ? 'bg-[#FF4500] border-[#FF4500] text-white'
                        : 'bg-black/55 border-white/20 text-white hover:bg-black/75'
                    }`}
                  >
                    {p.label}
                  </button>
                ))
              : [
                  { id: 'overview', label: '3-Bed Angle' },
                  { id: 'desks', label: 'Study Desks' },
                  { id: 'topdown', label: 'Floor Plan' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => moveCameraToPreset(p.id)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold backdrop-blur-md border transition-colors cursor-pointer ${
                      cameraPreset === p.id
                        ? 'bg-[#FF4500] border-[#FF4500] text-white'
                        : 'bg-black/55 border-white/20 text-white hover:bg-black/75'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
          </div>

          {/* Top-Right Scene Controls */}
          <div className="absolute top-3 right-3 flex flex-wrap gap-1.5">
            {mode === 'campus' && (
              <button
                type="button"
                onClick={() => setShowLiveTwin(!showLiveTwin)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold backdrop-blur-md border cursor-pointer ${
                  showLiveTwin
                    ? 'bg-emerald-600/90 border-emerald-400 text-white'
                    : 'bg-black/55 border-white/20 text-slate-200'
                }`}
              >
                <Radio className="w-3 h-3 animate-pulse" />
                Live Twin Telemetry
              </button>
            )}
            <button
              type="button"
              onClick={() => setAutoRotate(!autoRotate)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold backdrop-blur-md border cursor-pointer ${
                autoRotate
                  ? 'bg-emerald-600/85 border-emerald-400 text-white'
                  : 'bg-black/55 border-white/20 text-slate-200'
              }`}
            >
              <RotateCw className={`w-3 h-3 ${autoRotate ? 'animate-spin' : ''}`} />
              Auto-Orbit
            </button>

            {mode === 'campus' ? (
              <button
                type="button"
                onClick={() => setIsNight(!isNight)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-black/60 hover:bg-black/80 border border-white/20 text-amber-300 cursor-pointer"
              >
                {isNight ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                {isNight ? 'Day View' : 'Night Campus'}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setFanRunning(!fanRunning)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border cursor-pointer ${
                    fanRunning
                      ? 'bg-[#0079D3]/85 border-sky-400 text-white'
                      : 'bg-black/60 border-white/20 text-slate-300'
                  }`}
                >
                  <Fan className="w-3.5 h-3.5" /> {fanRunning ? 'Fan ON' : 'Fan OFF'}
                </button>
                <button
                  type="button"
                  onClick={() => setRoomLightOn(!roomLightOn)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-black/60 border border-white/20 text-amber-300 cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" /> {roomLightOn ? 'Lights ON' : 'Dim'}
                </button>
              </>
            )}
          </div>

          {/* Live Campus Twin Telemetry Overlay (Illustrative Real-Time Campus Pulse) */}
          {mode === 'campus' && showLiveTwin && (
            <div className="hidden md:block absolute bottom-3 left-3 w-72 bg-slate-950/85 backdrop-blur-md border border-white/15 rounded-xl p-3 text-xs space-y-2 shadow-xl">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                <span className="flex items-center gap-1">
                  <Radio className="w-3 h-3 animate-pulse" /> Live Campus Twin Feed
                </span>
                <span className="text-slate-400">Simulated Pulse</span>
              </div>

              <div className="space-y-1 text-[11px]">
                <div className="flex items-center justify-between text-slate-200">
                  <span className="flex items-center gap-1"><Users className="w-3 h-3 text-sky-400" /> New Hostel</span>
                  <span className="font-bold text-amber-300">94% Full • 8 beds</span>
                </div>
                <div className="flex items-center justify-between text-slate-200">
                  <span className="flex items-center gap-1"><Users className="w-3 h-3 text-pink-400" /> Girls Hostel</span>
                  <span className="font-bold text-emerald-300">88% Full • 16 beds</span>
                </div>
                <div className="flex items-center justify-between text-slate-200">
                  <span className="flex items-center gap-1"><Utensils className="w-3 h-3 text-orange-400" /> Mess Today</span>
                  <span className="font-bold text-white truncate max-w-[165px]">
                    {(() => {
                      const d = new Date().getDay();
                      const m = WEEKLY_MESS_MENU[d === 0 ? 6 : d - 1];
                      return `${m.short}: ${m.breakfast[0]} / ${m.lunch[1]}`;
                    })()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-200">
                  <span className="flex items-center gap-1"><Bus className="w-3 h-3 text-yellow-400" /> Bus / PMPML 305</span>
                  <span className="font-bold text-sky-300">College 4:25 PM • 305 15m</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Info & Artifact Jump Bar */}
        <div className="p-4 bg-[#1E293B] border-t border-white/10">
          {mode === 'campus' ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1 flex-1 min-w-[240px]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#38BDF8]">
                      <Compass className="w-3.5 h-3.5" /> Selected 3D Building:
                    </span>
                    <span className="text-sm font-extrabold text-white">{building.name}</span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                      {building.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">{building.summary}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {Object.entries(BUILDING_INFO).map(([k, info]) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setSelectedBuildingKey(k)}
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold cursor-pointer ${
                          selectedBuildingKey === k
                            ? 'bg-white text-slate-900'
                            : 'bg-white/10 text-slate-300 hover:bg-white/20'
                        }`}
                      >
                        {info.name.replace('NMIET ', '')}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenArtifact(building.artifactId);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FF4500] hover:bg-[#E03D00] text-white text-xs font-bold cursor-pointer shrink-0"
                >
                  Open Real Photos &amp; Fees <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Drop a Parent Pin on Selected 3D Building */}
              {onSaveCampusPin && (
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10 text-xs">
                  <span className="inline-flex items-center gap-1 text-amber-300 font-bold">
                    <MapPin className="w-3.5 h-3.5" /> Drop Parent Pin on {building.name.replace('NMIET ', '')}:
                  </span>
                  <input
                    type="text"
                    value={pinDraft}
                    onChange={(e) => setPinDraft(e.target.value)}
                    placeholder={
                      campusPins[selectedBuildingKey]
                        ? `Pinned: "${campusPins[selectedBuildingKey]}"`
                        : 'e.g. Leave winter blanket with warden or check room #204...'
                    }
                    className="flex-1 min-w-[200px] bg-slate-900 border border-white/20 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-[#38BDF8]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!pinDraft.trim()) return;
                      onSaveCampusPin(selectedBuildingKey, pinDraft.trim());
                      setPinDraft('');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#0079D3] hover:bg-[#0062AA] text-white font-bold cursor-pointer"
                  >
                    Save Pin
                  </button>
                  {campusPins[selectedBuildingKey] && (
                    <span className="text-[11px] text-emerald-300 font-semibold">
                      Pinned: “{campusPins[selectedBuildingKey]}”
                    </span>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1.5 flex-1">
                <div className="flex flex-wrap gap-1.5">
                  {ROOM_SPECS.map((spec) => (
                    <button
                      key={spec.id}
                      type="button"
                      onClick={() => setSelectedRoomSpec(spec.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                        selectedRoomSpec === spec.id
                          ? 'bg-[#FF4500] text-white'
                          : 'bg-white/10 text-slate-200 hover:bg-white/20'
                      }`}
                    >
                      {spec.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-300">
                  <strong className="text-white">{activeSpec.label}:</strong> {activeSpec.detail}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenArtifact('hostel-management');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0079D3] hover:bg-[#0062AA] text-white text-xs font-bold cursor-pointer shrink-0"
              >
                View Real Hostel Photos &amp; ₹1.14L–₹1.26L Fees <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
