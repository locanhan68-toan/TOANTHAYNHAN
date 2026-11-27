// ==========================================================================
// HỆ THỐNG HÌNH HỌC KHÔNG GIAN 3D ĐỘNG (SPATIAL GEOMETRY 3D ENGINE)
// PHỤC VỤ GIẢNG DẠY & HỌC TẬP HÌNH HỌC KHÔNG GIAN LỚP 11, 12, 9, 8
// TƯƠNG TÁC XOAY 360 ĐỘ, PHÓNG TO, NÉT ĐỨT/LIỀN, THIẾT DIỆN & HỆ TRỤC OXYZ
// THUẦN HTML5 CANVAS - HOẠT ĐỘNG 100% OFFLINE VÀ ONLINE
// ==========================================================================

(function() {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. TOÁN HỌC VECTOR 3D & PHÉP CHIẾU PHỐI CẢNH (3D MATH ENGINE)
  // ------------------------------------------------------------------------
  const Math3D = {
    rotY(p, angle) {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x: p.x * cos + p.z * sin,
        y: p.y,
        z: -p.x * sin + p.z * cos
      };
    },

    rotX(p, angle) {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x: p.x,
        y: p.y * cos - p.z * sin,
        z: p.y * sin + p.z * cos
      };
    },

    rotZ(p, angle) {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x: p.x * cos - p.y * sin,
        y: p.x * sin + p.y * cos,
        z: p.z
      };
    },

    project(p, width, height, cameraDist, fovScale, panX, panY) {
      const camZ = p.z + cameraDist;
      const safeZ = camZ > 20 ? camZ : 20;
      const factor = (cameraDist * fovScale) / safeZ;
      return {
        x: width / 2 + (p.x + (panX || 0)) * factor,
        y: height / 2 - (p.y + (panY || 0)) * factor,
        depth: safeZ,
        scale: factor
      };
    },

    normal(a, b, c) {
      const v1 = { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z };
      const v2 = { x: c.x - a.x, y: c.y - a.y, z: c.z - a.z };
      return {
        x: v1.y * v2.z - v1.z * v2.y,
        y: v1.z * v2.x - v1.x * v2.z,
        z: v1.x * v2.y - v1.y * v2.x
      };
    },

    dot(u, v) {
      return u.x * v.x + u.y * v.y + u.z * v.z;
    }
  };

  // ------------------------------------------------------------------------
  // 2. KHO MÔ HÌNH HÌNH HỌC KHÔNG GIAN 3D ĐỘNG TOÀN DIỆN (32+ MÔ HÌNH CHUẨN XÁC)
  // ------------------------------------------------------------------------
  const MODELS = {
    // ----------------------------------------------------------------------
    // 1. GIAO ĐIỂM MN VÀ MẶT ĐÁY (ABCD) TRONG HÌNH CHÓP S.ABCD
    // ----------------------------------------------------------------------
    'pyramid_line_plane_intersection': {
      id: 'pyramid_line_plane_intersection',
      title: 'Giao điểm đường thẳng MN và mặt phẳng đáy (ABCD)',
      subtitle: 'M ∈ SA, N ∈ SB, kéo dài MN ∩ AB = I ⇒ I = MN ∩ (ABCD)',
      formula: 'I \\in MN \\subset (SAB), \\quad I \\in AB \\subset (ABCD) \\implies MN \\cap (ABCD) = \\{I\\}',
      desc: 'Tìm giao điểm của đường thẳng MN và mặt phẳng đáy (ABCD): Chọn mặt phẳng phụ (SAB) chứa MN. Tìm giao tuyến (SAB) ∩ (ABCD) = AB. Kéo dài MN cắt AB tại I, khi đó I chính là giao điểm cần tìm.',
      camera: { yaw: -0.7, pitch: 0.32, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'S', x: -60, y: 110, z: -40, label: 'S', color: '#4f46e5', badge: 'Đỉnh chóp' },
        { id: 'A', x: -60, y: -60, z: -40, label: 'A', color: '#64748b' },
        { id: 'B', x: 60,  y: -60, z: -40, label: 'B', color: '#64748b' },
        { id: 'C', x: 100, y: -60, z: 60,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -30, y: -60, z: 60,  label: 'D', color: '#1e293b' },
        { id: 'M', x: -60, y: 25,  z: -40, label: 'M', color: '#059669', badge: 'M ∈ SA' },
        { id: 'N', x: 20,  y: -5,  z: -40, label: 'N', color: '#059669', badge: 'N ∈ SB' },
        { id: 'I', x: 120, y: -60, z: -40, label: 'I', color: '#dc2626', badge: 'Giao điểm I' }
      ],
      edges: [
        // Đáy ABCD
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'D', to: 'A', style: 'dashed', color: '#64748b', width: 2 },
        // Cạnh bên
        { from: 'S', to: 'A', style: 'dashed', color: '#4f46e5', width: 2 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'D', style: 'solid',  color: '#4f46e5', width: 2 },
        // Đoạn MN và phần kéo dài tới I
        { from: 'M', to: 'N', style: 'solid',  color: '#059669', width: 2.5 },
        { from: 'N', to: 'I', style: 'solid',  color: '#dc2626', width: 2.5 },
        { from: 'B', to: 'I', style: 'dashed', color: '#ea580c', width: 2 }
      ],
      faces: [
        { v: ['S', 'B', 'C'], color: '#818cf8', opacity: 0.18 },
        { v: ['S', 'C', 'D'], color: '#a78bfa', opacity: 0.18 },
        { v: ['A', 'B', 'C', 'D'], color: '#cbd5e1', opacity: 0.25 }
      ]
    },

    // ----------------------------------------------------------------------
    // 2. GIAO TUYẾN (SAC) ∩ (SBD) = SO TRONG HÌNH CHÓP S.ABCD
    // ----------------------------------------------------------------------
    'pyramid_intersection_so': {
      id: 'pyramid_intersection_so',
      title: 'Giao tuyến hai mặt phẳng (SAC) ∩ (SBD) = SO',
      subtitle: 'S là đỉnh chung, O = AC ∩ BD là tâm đáy ⇒ Giao tuyến là SO',
      formula: '(SAC) \\cap (SBD) = SO, \\quad O = AC \\cap BD',
      desc: 'Điểm chung thứ nhất là đỉnh S. Trong mặt phẳng đáy (ABCD), hai đường chéo AC và BD cắt nhau tại O, do đó O ∈ (SAC) và O ∈ (SBD). Vậy SO là giao tuyến của (SAC) và (SBD).',
      camera: { yaw: -0.65, pitch: 0.35, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'S', x: -40, y: 110, z: -30, label: 'S', color: '#4f46e5', badge: 'Điểm chung 1' },
        { id: 'A', x: -80, y: -60, z: -50, label: 'A', color: '#64748b' },
        { id: 'B', x: 80,  y: -60, z: -50, label: 'B', color: '#1e293b' },
        { id: 'C', x: 110, y: -60, z: 60,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -50, y: -60, z: 60,  label: 'D', color: '#1e293b' },
        { id: 'O', x: 15,  y: -60, z: 5,   label: 'O', color: '#d97706', badge: 'O = AC ∩ BD' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'A', to: 'D', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'S', to: 'A', style: 'dashed', color: '#4f46e5', width: 2 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'D', style: 'solid',  color: '#4f46e5', width: 2 },
        // Đường chéo
        { from: 'A', to: 'C', style: 'dashed', color: '#94a3b8', width: 1.5 },
        { from: 'B', to: 'D', style: 'dashed', color: '#94a3b8', width: 1.5 },
        // Giao tuyến SO nổi bật
        { from: 'S', to: 'O', style: 'dashed', color: '#f59e0b', width: 3 }
      ],
      faces: [
        { v: ['S', 'A', 'C'], color: '#38bdf8', opacity: 0.22 },
        { v: ['S', 'B', 'D'], color: '#c084fc', opacity: 0.22 },
        { v: ['A', 'B', 'C', 'D'], color: '#cbd5e1', opacity: 0.25 }
      ]
    },

    // ----------------------------------------------------------------------
    // 3. TỨ DIỆN ABCD & HAI ĐƯỜNG THẲNG CHÉO NHAU PQ VÀ BC
    // ----------------------------------------------------------------------
    'tetra_skew_pq_bc': {
      id: 'tetra_skew_pq_bc',
      title: 'Tứ diện ABCD & Hai đường thẳng chéo nhau PQ và BC',
      subtitle: 'P ∈ AB, Q ∈ CD, hai đường thẳng không cùng thuộc mặt phẳng nào',
      formula: 'PQ \\text{ chéo } BC, \\quad AB \\text{ chéo } CD',
      desc: 'Trong tứ diện ABCD, bốn điểm A, B, C, D không đồng phẳng. Điểm P nằm trên AB, điểm Q nằm trên CD. Đoạn PQ và đoạn BC không cắt nhau và không song song, do đó chúng chéo nhau trong không gian.',
      camera: { yaw: -0.45, pitch: 0.28, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'A', x: -10, y: 110, z: -20, label: 'A', color: '#4f46e5', badge: 'Đỉnh A' },
        { id: 'B', x: -80, y: -60, z: -50, label: 'B', color: '#64748b' },
        { id: 'C', x: 80,  y: -60, z: -50, label: 'C', color: '#1e293b' },
        { id: 'D', x: 0,   y: -60, z: 80,  label: 'D', color: '#1e293b' },
        { id: 'P', x: -45, y: 25,  z: -35, label: 'P', color: '#dc2626', badge: 'P ∈ AB' },
        { id: 'Q', x: 40,  y: -60, z: 15,  label: 'Q', color: '#dc2626', badge: 'Q ∈ CD' }
      ],
      edges: [
        { from: 'B', to: 'C', style: 'dashed', color: '#059669', width: 3 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'D', to: 'B', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'A', to: 'B', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'A', to: 'C', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'A', to: 'D', style: 'solid',  color: '#4f46e5', width: 2.2 },
        // Đoạn PQ nối hai cạnh đối
        { from: 'P', to: 'Q', style: 'solid',  color: '#dc2626', width: 3 }
      ],
      faces: [
        { v: ['A', 'C', 'D'], color: '#818cf8', opacity: 0.22 },
        { v: ['A', 'D', 'B'], color: '#a78bfa', opacity: 0.2 },
        { v: ['B', 'C', 'D'], color: '#cbd5e1', opacity: 0.25 }
      ]
    },

    // ----------------------------------------------------------------------
    // 4. TỨ DIỆN ABCD: GIAO TUYẾN (DMN) ∩ (BCD) = DE
    // ----------------------------------------------------------------------
    'tetra_intersection_de': {
      id: 'tetra_intersection_de',
      title: 'Tứ diện ABCD & Giao tuyến (DMN) ∩ (BCD) = DE',
      subtitle: 'M ∈ AB, N ∈ AC, MN ∩ BC = E ⇒ Giao tuyến là DE',
      formula: '(DMN) \\cap (BCD) = DE, \\quad E = MN \\cap BC',
      desc: 'Tìm giao tuyến của (DMN) và (BCD): Điểm chung thứ nhất là D. Trong tam giác ABC, MN cắt BC tại E. Vì E ∈ MN ⊂ (DMN) và E ∈ BC ⊂ (BCD) nên E là điểm chung thứ hai. Giao tuyến là DE.',
      camera: { yaw: -0.5, pitch: 0.3, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'A', x: 0,   y: 110, z: -10, label: 'A', color: '#4f46e5' },
        { id: 'B', x: -80, y: -60, z: -40, label: 'B', color: '#64748b' },
        { id: 'C', x: 60,  y: -60, z: -40, label: 'C', color: '#1e293b' },
        { id: 'D', x: -10, y: -60, z: 80,  label: 'D', color: '#4f46e5', badge: 'Điểm chung D' },
        { id: 'M', x: -48, y: 8,   z: -28, label: 'M', color: '#059669', badge: 'M ∈ AB' },
        { id: 'N', x: 42,  y: -9,  z: -31, label: 'N', color: '#059669', badge: 'N ∈ AC' },
        { id: 'E', x: 120, y: -60, z: -40, label: 'E', color: '#dc2626', badge: 'E = MN ∩ BC' }
      ],
      edges: [
        { from: 'B', to: 'C', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'C', to: 'E', style: 'solid',  color: '#ea580c', width: 2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'D', to: 'B', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'A', to: 'B', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'A', to: 'C', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'A', to: 'D', style: 'solid',  color: '#4f46e5', width: 2.2 },
        // MN kéo dài tới E
        { from: 'M', to: 'N', style: 'solid',  color: '#059669', width: 2.5 },
        { from: 'N', to: 'E', style: 'solid',  color: '#059669', width: 2.2 },
        // Giao tuyến DE
        { from: 'D', to: 'E', style: 'solid',  color: '#dc2626', width: 3 }
      ],
      faces: [
        { v: ['D', 'M', 'N'], color: '#38bdf8', opacity: 0.25 },
        { v: ['B', 'C', 'D'], color: '#cbd5e1', opacity: 0.25 }
      ]
    },

    // ----------------------------------------------------------------------
    // 5. CHÓP S.ABCD ĐÁY HÌNH THANG: GIAO TUYẾN (SAD) ∩ (SBC) = SK
    // ----------------------------------------------------------------------
    'pyramid_trapezoid_sk': {
      id: 'pyramid_trapezoid_sk',
      title: 'Chóp S.ABCD đáy hình thang: Giao tuyến (SAD) ∩ (SBC) = SK',
      subtitle: 'AD không song song BC, kéo dài AD ∩ BC = K ⇒ Giao tuyến là SK',
      formula: '(SAD) \\cap (SBC) = SK, \\quad K = AD \\cap BC',
      desc: 'Hình chóp S.ABCD có đáy ABCD là hình thang không có hai cạnh bên song song. Kéo dài hai cạnh bên AD và BC cắt nhau tại K. Khi đó K ∈ AD ⊂ (SAD) và K ∈ BC ⊂ (SBC). Do đó giao tuyến của hai mặt phẳng là đường thẳng SK.',
      camera: { yaw: -0.6, pitch: 0.32, dist: 420, fov: 1.05 },
      vertices: [
        { id: 'S', x: -30, y: 120, z: -30, label: 'S', color: '#4f46e5', badge: 'Đỉnh chóp S' },
        { id: 'A', x: -80, y: -60, z: -50, label: 'A', color: '#64748b' },
        { id: 'B', x: 60,  y: -60, z: -50, label: 'B', color: '#1e293b' },
        { id: 'C', x: 90,  y: -60, z: 30,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -30, y: -60, z: 30,  label: 'D', color: '#1e293b' },
        { id: 'K', x: 130, y: -60, z: 140, label: 'K', color: '#dc2626', badge: 'K = AD ∩ BC' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'C', to: 'K', style: 'solid',  color: '#ea580c', width: 2 },
        { from: 'D', to: 'C', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'A', to: 'D', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'D', to: 'K', style: 'solid',  color: '#ea580c', width: 2 },
        { from: 'S', to: 'A', style: 'dashed', color: '#4f46e5', width: 2 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'D', style: 'solid',  color: '#4f46e5', width: 2 },
        // Giao tuyến SK
        { from: 'S', to: 'K', style: 'solid',  color: '#dc2626', width: 3 }
      ],
      faces: [
        { v: ['S', 'A', 'K'], color: '#f43f5e', opacity: 0.18 },
        { v: ['S', 'B', 'K'], color: '#38bdf8', opacity: 0.18 },
        { v: ['A', 'B', 'C', 'D'], color: '#cbd5e1', opacity: 0.25 }
      ]
    },

    // ----------------------------------------------------------------------
    // 6. CHÓP S.ABCD: GIAO TUYẾN (ABM) ∩ (SCD) = ME (VỚI AB ∩ CD = E)
    // ----------------------------------------------------------------------
    'pyramid_intersection_me': {
      id: 'pyramid_intersection_me',
      title: 'Chóp S.ABCD: Giao tuyến (ABM) ∩ (SCD) = ME',
      subtitle: 'M ∈ SC, kéo dài AB ∩ CD = E ⇒ Giao tuyến là ME',
      formula: '(ABM) \\cap (SCD) = ME, \\quad E = AB \\cap CD',
      desc: 'Điểm chung thứ nhất là M ∈ SC ⊂ (SCD). Trong mặt phẳng đáy (ABCD), hai cạnh AB và CD cắt nhau tại E. Vì E ∈ AB ⊂ (ABM) và E ∈ CD ⊂ (SCD) nên E là điểm chung thứ hai. Giao tuyến là ME.',
      camera: { yaw: -0.65, pitch: 0.32, dist: 400, fov: 1.05 },
      vertices: [
        { id: 'S', x: -40, y: 115, z: -30, label: 'S', color: '#4f46e5' },
        { id: 'A', x: -80, y: -60, z: -50, label: 'A', color: '#64748b' },
        { id: 'B', x: 30,  y: -60, z: -50, label: 'B', color: '#1e293b' },
        { id: 'C', x: 80,  y: -60, z: 40,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -40, y: -60, z: 40,  label: 'D', color: '#1e293b' },
        { id: 'M', x: 20,  y: 27,  z: 5,   label: 'M', color: '#059669', badge: 'M ∈ SC' },
        { id: 'E', x: 140, y: -60, z: 40,  label: 'E', color: '#dc2626', badge: 'E = AB ∩ CD' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'E', style: 'dashed', color: '#ea580c', width: 2 },
        { from: 'C', to: 'E', style: 'solid',  color: '#ea580c', width: 2 },
        { from: 'D', to: 'C', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'A', to: 'D', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'S', to: 'A', style: 'dashed', color: '#4f46e5', width: 2 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'D', style: 'solid',  color: '#4f46e5', width: 2 },
        // Giao tuyến ME
        { from: 'M', to: 'E', style: 'solid',  color: '#dc2626', width: 3 },
        { from: 'B', to: 'M', style: 'solid',  color: '#059669', width: 2 }
      ],
      faces: [
        { v: ['S', 'C', 'D'], color: '#a78bfa', opacity: 0.2 },
        { v: ['A', 'B', 'M'], color: '#38bdf8', opacity: 0.25 },
        { v: ['A', 'B', 'C', 'D'], color: '#cbd5e1', opacity: 0.25 }
      ]
    },

    // ----------------------------------------------------------------------
    // 7. GIAO ĐIỂM N CỦA SD VỚI MẶT PHẲNG (ABM) TRONG HÌNH CHÓP S.ABCD
    // ----------------------------------------------------------------------
    'pyramid_sd_intersection_n': {
      id: 'pyramid_sd_intersection_n',
      title: 'Giao điểm N của cạnh SD với mặt phẳng (ABM)',
      subtitle: 'M ∈ SC, I = AM ∩ SO, N = BI ∩ SD ⇒ N = SD ∩ (ABM)',
      formula: 'I = AM \\cap SO, \\quad N = BI \\cap SD \\implies N = SD \\cap (ABM)',
      desc: 'Tìm giao điểm của SD và (ABM): Gọi O = AC ∩ BD. Trong (SAC), AM cắt SO tại I. Khi đó I thuộc SO ⊂ (SBD) nên I thuộc (SBD). Trong (SBD), nối BI cắt cạnh SD tại N. Điểm N nằm trên BI ⊂ (ABM) và N nằm trên SD, do đó N chính là giao điểm cần tìm.',
      camera: { yaw: -0.65, pitch: 0.35, dist: 390, fov: 1.05 },
      vertices: [
        { id: 'S', x: -40, y: 115, z: -30, label: 'S', color: '#4f46e5' },
        { id: 'A', x: -80, y: -60, z: -50, label: 'A', color: '#64748b' },
        { id: 'B', x: 80,  y: -60, z: -50, label: 'B', color: '#1e293b' },
        { id: 'C', x: 110, y: -60, z: 60,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -50, y: -60, z: 60,  label: 'D', color: '#1e293b' },
        { id: 'O', x: 15,  y: -60, z: 5,   label: 'O', color: '#d97706', badge: 'O = AC ∩ BD' },
        { id: 'M', x: 35,  y: 27,  z: 15,  label: 'M', color: '#059669', badge: 'M ∈ SC' },
        { id: 'I', x: -22, y: -16, z: -17, label: 'I', color: '#ea580c', badge: 'I = AM ∩ SO' },
        { id: 'N', x: -45, y: 27,  z: 15,  label: 'N', color: '#dc2626', badge: 'Giao điểm N' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'A', to: 'D', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'S', to: 'A', style: 'dashed', color: '#4f46e5', width: 2 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'D', style: 'solid',  color: '#4f46e5', width: 2 },
        // Giao tuyến và đường phụ trợ
        { from: 'A', to: 'C', style: 'dashed', color: '#94a3b8', width: 1.5 },
        { from: 'B', to: 'D', style: 'dashed', color: '#94a3b8', width: 1.5 },
        { from: 'S', to: 'O', style: 'dashed', color: '#d97706', width: 2 },
        { from: 'A', to: 'M', style: 'dashed', color: '#059669', width: 2.2 },
        { from: 'B', to: 'N', style: 'dashed', color: '#ea580c', width: 2.2 },
        // Thiết diện ABMN
        { from: 'M', to: 'N', style: 'solid',  color: '#dc2626', width: 2.5 }
      ],
      faces: [
        { v: ['A', 'B', 'M', 'N'], color: '#38bdf8', opacity: 0.35 },
        { v: ['A', 'B', 'C', 'D'], color: '#cbd5e1', opacity: 0.22 }
      ]
    },

    // ----------------------------------------------------------------------
    // 8. THIẾT DIỆN TỨ GIÁC ABMN CỦA HÌNH CHÓP S.ABCD
    // ----------------------------------------------------------------------
    'pyramid_section_abmn': {
      id: 'pyramid_section_abmn',
      title: 'Thiết diện tứ giác ABMN cắt bởi mặt phẳng (ABM)',
      subtitle: 'Mặt phẳng (ABM) cắt 4 mặt của chóp tạo thiết diện tứ giác ABMN',
      formula: '\\text{Thiết diện} = \\text{Tứ giác } ABMN',
      desc: 'Mặt phẳng (ABM) đi qua cạnh đáy AB và điểm M trên SC. Cắt mặt (SCD) theo đoạn MN (với N = BI ∩ SD) và cắt mặt (SAD) theo đoạn NA. Thiết diện thu được là tứ giác ABMN.',
      camera: { yaw: -0.65, pitch: 0.35, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'S', x: -40, y: 115, z: -30, label: 'S', color: '#4f46e5' },
        { id: 'A', x: -80, y: -60, z: -50, label: 'A', color: '#64748b' },
        { id: 'B', x: 80,  y: -60, z: -50, label: 'B', color: '#1e293b' },
        { id: 'C', x: 110, y: -60, z: 60,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -50, y: -60, z: 60,  label: 'D', color: '#1e293b' },
        { id: 'M', x: 35,  y: 27,  z: 15,  label: 'M', color: '#06b6d4', badge: 'M ∈ SC' },
        { id: 'N', x: -45, y: 27,  z: 15,  label: 'N', color: '#06b6d4', badge: 'N ∈ SD' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#0284c7', width: 3 },
        { from: 'A', to: 'D', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'S', to: 'A', style: 'dashed', color: '#4f46e5', width: 2 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'D', style: 'solid',  color: '#4f46e5', width: 2 },
        // Biên của thiết diện
        { from: 'B', to: 'M', style: 'solid',  color: '#0284c7', width: 3 },
        { from: 'M', to: 'N', style: 'solid',  color: '#0284c7', width: 3 },
        { from: 'N', to: 'A', style: 'dashed', color: '#0284c7', width: 3 }
      ],
      faces: [
        { v: ['A', 'B', 'M', 'N'], color: '#06b6d4', opacity: 0.45 },
        { v: ['A', 'B', 'C', 'D'], color: '#cbd5e1', opacity: 0.22 }
      ]
    },

    // ----------------------------------------------------------------------
    // 9. THIẾT DIỆN HÌNH THANG MNQP CỦA HÌNH CHÓP S.ABCD
    // ----------------------------------------------------------------------
    'pyramid_section_mnqp': {
      id: 'pyramid_section_mnqp',
      title: 'Thiết diện hình thang MNQP trong hình chóp S.ABCD',
      subtitle: 'Mặt phẳng song song với một cạnh bên hoặc cạnh đáy',
      formula: 'MN \\parallel PQ \\implies MNQP \\text{ là hình thang}',
      desc: 'Mặt phẳng cắt qua 4 mặt của hình chóp theo 4 đoạn giao tuyến MN, NQ, QP, PM. Do mặt phẳng song song với một phương xác định nên hai đoạn đối diện MN và PQ song song với nhau, tạo thành thiết diện là hình thang MNQP.',
      camera: { yaw: -0.65, pitch: 0.35, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'S', x: -40, y: 115, z: -30, label: 'S', color: '#4f46e5' },
        { id: 'A', x: -80, y: -60, z: -50, label: 'A', color: '#64748b' },
        { id: 'B', x: 80,  y: -60, z: -50, label: 'B', color: '#1e293b' },
        { id: 'C', x: 110, y: -60, z: 60,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -50, y: -60, z: 60,  label: 'D', color: '#1e293b' },
        { id: 'M', x: -60, y: 27,  z: -40, label: 'M', color: '#f43f5e', badge: 'M ∈ SA' },
        { id: 'N', x: 20,  y: 27,  z: -40, label: 'N', color: '#f43f5e', badge: 'N ∈ SB' },
        { id: 'Q', x: 65,  y: -20, z: 35,  label: 'Q', color: '#f43f5e', badge: 'Q ∈ SC' },
        { id: 'P', x: -53, y: -20, z: 35,  label: 'P', color: '#f43f5e', badge: 'P ∈ SD' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'A', to: 'D', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'S', to: 'A', style: 'dashed', color: '#4f46e5', width: 2 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'D', style: 'solid',  color: '#4f46e5', width: 2 },
        // Biên thiết diện MNQP
        { from: 'M', to: 'N', style: 'solid',  color: '#e11d48', width: 2.8 },
        { from: 'N', to: 'Q', style: 'solid',  color: '#e11d48', width: 2.8 },
        { from: 'Q', to: 'P', style: 'solid',  color: '#e11d48', width: 2.8 },
        { from: 'P', to: 'M', style: 'dashed', color: '#e11d48', width: 2.8 }
      ],
      faces: [
        { v: ['M', 'N', 'Q', 'P'], color: '#f43f5e', opacity: 0.42 },
        { v: ['A', 'B', 'C', 'D'], color: '#cbd5e1', opacity: 0.22 }
      ]
    },

    // ----------------------------------------------------------------------
    // 10. THIẾT DIỆN TAM GIÁC MNP CỦA TỨ DIỆN ABCD
    // ----------------------------------------------------------------------
    'tetra_section_mnp': {
      id: 'tetra_section_mnp',
      title: 'Thiết diện tam giác MNP của tứ diện ABCD',
      subtitle: 'M ∈ AB, N ∈ AC, P ∈ AD tạo thành mặt phẳng thiết diện (MNP)',
      formula: '\\text{Thiết diện} = \\triangle MNP',
      desc: 'Mặt phẳng đi qua 3 điểm M, N, P lần lượt nằm trên ba cạnh xuất phát từ đỉnh A là AB, AC, AD. Mặt phẳng cắt ba mặt xung quanh của tứ diện theo 3 đoạn MN, NP, PM, tạo thành thiết diện tam giác MNP.',
      camera: { yaw: -0.45, pitch: 0.28, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'A', x: 0,   y: 110, z: -10, label: 'A', color: '#4f46e5' },
        { id: 'B', x: -80, y: -60, z: -50, label: 'B', color: '#64748b' },
        { id: 'C', x: 80,  y: -60, z: -50, label: 'C', color: '#1e293b' },
        { id: 'D', x: 0,   y: -60, z: 80,  label: 'D', color: '#1e293b' },
        { id: 'M', x: -40, y: 25,  z: -30, label: 'M', color: '#10b981', badge: 'M ∈ AB' },
        { id: 'N', x: 40,  y: 25,  z: -30, label: 'N', color: '#10b981', badge: 'N ∈ AC' },
        { id: 'P', x: 0,   y: 25,  z: 35,  label: 'P', color: '#10b981', badge: 'P ∈ AD' }
      ],
      edges: [
        { from: 'B', to: 'C', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'D', to: 'B', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'A', to: 'B', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'A', to: 'C', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'A', to: 'D', style: 'solid',  color: '#4f46e5', width: 2.2 },
        // Tam giác MNP
        { from: 'M', to: 'N', style: 'dashed', color: '#059669', width: 3 },
        { from: 'N', to: 'P', style: 'solid',  color: '#059669', width: 3 },
        { from: 'P', to: 'M', style: 'solid',  color: '#059669', width: 3 }
      ],
      faces: [
        { v: ['M', 'N', 'P'], color: '#10b981', opacity: 0.45 },
        { v: ['B', 'C', 'D'], color: '#cbd5e1', opacity: 0.22 }
      ]
    },

    // ----------------------------------------------------------------------
    // 11. TỨ DIỆN ABCD: THIẾT DIỆN TRUNG ĐIỂM LÀ HÌNH BÌNH HÀNH PQRS
    // ----------------------------------------------------------------------
    'tetra_midsegment_pqrs': {
      id: 'tetra_midsegment_pqrs',
      title: 'Tứ diện ABCD & Thiết diện hình bình hành PQRS',
      subtitle: 'P, Q, R, S lần lượt là trung điểm AB, BC, CD, DA ⇒ PQRS là hình bình hành',
      formula: 'PQ \\parallel SR \\parallel AC, \\quad PS \\parallel QR \\parallel BD',
      desc: 'P, Q là trung điểm AB, BC ⇒ PQ là đường trung bình △ABC ⇒ PQ // AC và PQ = 1/2 AC. Tương tự, S, R là trung điểm DA, CD ⇒ SR // AC và SR = 1/2 AC. Do đó PQ // SR và PQ = SR, suy ra PQRS là hình bình hành.',
      camera: { yaw: -0.45, pitch: 0.28, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'A', x: 0,   y: 110, z: -10, label: 'A', color: '#4f46e5' },
        { id: 'B', x: -80, y: -60, z: -50, label: 'B', color: '#64748b' },
        { id: 'C', x: 80,  y: -60, z: -50, label: 'C', color: '#1e293b' },
        { id: 'D', x: 0,   y: -60, z: 80,  label: 'D', color: '#1e293b' },
        { id: 'P', x: -40, y: 25,  z: -30, label: 'P', color: '#059669', badge: 'Tr.điểm AB' },
        { id: 'Q', x: 0,   y: -60, z: -50, label: 'Q', color: '#059669', badge: 'Tr.điểm BC' },
        { id: 'R', x: 40,  y: -60, z: 15,  label: 'R', color: '#059669', badge: 'Tr.điểm CD' },
        { id: 'S', x: 0,   y: 25,  z: 35,  label: 'S', color: '#059669', badge: 'Tr.điểm DA' }
      ],
      edges: [
        { from: 'B', to: 'C', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'D', to: 'B', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'A', to: 'B', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'A', to: 'C', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'A', to: 'D', style: 'solid',  color: '#4f46e5', width: 2.2 },
        // Hình bình hành PQRS
        { from: 'P', to: 'Q', style: 'dashed', color: '#10b981', width: 2.8 },
        { from: 'Q', to: 'R', style: 'dashed', color: '#10b981', width: 2.8 },
        { from: 'R', to: 'S', style: 'solid',  color: '#10b981', width: 2.8 },
        { from: 'S', to: 'P', style: 'solid',  color: '#10b981', width: 2.8 }
      ],
      faces: [
        { v: ['P', 'Q', 'R', 'S'], color: '#34d399', opacity: 0.4 },
        { v: ['B', 'C', 'D'], color: '#cbd5e1', opacity: 0.22 }
      ]
    },

    // ----------------------------------------------------------------------
    // 12. CHÓP S.ABCD: GIAO TUYẾN d QUA S SONG SONG VỚI AB VÀ CD
    // ----------------------------------------------------------------------
    'pyramid_parallel_intersection_s': {
      id: 'pyramid_parallel_intersection_s',
      title: 'Chóp S.ABCD: Giao tuyến d qua S song song AB và CD',
      subtitle: 'AB ∥ CD ⇒ Giao tuyến (SAB) ∩ (SCD) là đường thẳng d qua S song song AB',
      formula: '(SAB) \\cap (SCD) = d \\parallel AB \\parallel CD',
      desc: 'Hai mặt phẳng (SAB) và (SCD) lần lượt chứa hai đường thẳng song song AB và CD, đồng thời có điểm chung là đỉnh S. Theo định lý về giao tuyến song song, giao tuyến của chúng là đường thẳng d đi qua S và song song với AB và CD.',
      camera: { yaw: -0.65, pitch: 0.35, dist: 390, fov: 1.05 },
      vertices: [
        { id: 'S', x: -10, y: 110, z: -10, label: 'S', color: '#4f46e5', badge: 'Đỉnh chung' },
        { id: 'A', x: -80, y: -60, z: -50, label: 'A', color: '#64748b' },
        { id: 'B', x: 60,  y: -60, z: -50, label: 'B', color: '#1e293b' },
        { id: 'C', x: 90,  y: -60, z: 40,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -50, y: -60, z: 40,  label: 'D', color: '#1e293b' },
        { id: 'd1', x: -100, y: 110, z: -10, label: 'd', color: '#eab308' },
        { id: 'd2', x: 80,   y: 110, z: -10, label: '',  color: '#eab308' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'D', to: 'A', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'S', to: 'A', style: 'dashed', color: '#4f46e5', width: 2 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'D', style: 'solid',  color: '#4f46e5', width: 2 },
        // Giao tuyến d song song AB và CD
        { from: 'd1', to: 'd2', style: 'solid', color: '#eab308', width: 3.5 }
      ],
      faces: [
        { v: ['S', 'B', 'C'], color: '#818cf8', opacity: 0.18 },
        { v: ['S', 'C', 'D'], color: '#a78bfa', opacity: 0.18 },
        { v: ['A', 'B', 'C', 'D'], color: '#cbd5e1', opacity: 0.25 }
      ]
    },

    // ----------------------------------------------------------------------
    // 13. CHÓP S.ABCD: OM SONG SONG MẶT PHẲNG (SAD)
    // ----------------------------------------------------------------------
    'pyramid_om_parallel_sad': {
      id: 'pyramid_om_parallel_sad',
      title: 'Chóp S.ABCD: Đoạn OM song song mặt phẳng (SAD)',
      subtitle: 'O là tâm đáy, M là trung điểm SC ⇒ OM ∥ SA ⊂ (SAD) ⇒ OM ∥ (SAD)',
      formula: 'OM \\parallel SA, \\quad SA \\subset (SAD) \\implies OM \\parallel (SAD)',
      desc: 'O là trung điểm AC, M là trung điểm SC ⇒ OM là đường trung bình trong tam giác SAC ⇒ OM song song với SA. Do đường thẳng SA nằm trong mặt phẳng (SAD) và OM không nằm trong (SAD), nên OM song song với mặt phẳng (SAD).',
      camera: { yaw: -0.65, pitch: 0.35, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'S', x: -60, y: 110, z: -40, label: 'S', color: '#4f46e5' },
        { id: 'A', x: -60, y: -60, z: -40, label: 'A', color: '#dc2626', badge: 'SA ⊂ (SAD)' },
        { id: 'B', x: 60,  y: -60, z: -40, label: 'B', color: '#1e293b' },
        { id: 'C', x: 100, y: -60, z: 60,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -20, y: -60, z: 60,  label: 'D', color: '#1e293b' },
        { id: 'O', x: 20,  y: -60, z: 10,  label: 'O', color: '#d97706', badge: 'Tr.điểm AC' },
        { id: 'M', x: 20,  y: 25,  z: 10,  label: 'M', color: '#059669', badge: 'Tr.điểm SC' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'A', to: 'D', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'S', to: 'A', style: 'dashed', color: '#dc2626', width: 3 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'D', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'A', to: 'C', style: 'dashed', color: '#94a3b8', width: 1.5 },
        // OM song song SA
        { from: 'O', to: 'M', style: 'dashed', color: '#10b981', width: 3 }
      ],
      faces: [
        { v: ['S', 'A', 'D'], color: '#a855f7', opacity: 0.32 },
        { v: ['A', 'B', 'C', 'D'], color: '#cbd5e1', opacity: 0.22 }
      ]
    },

    // ----------------------------------------------------------------------
    // 14. CHÓP S.ABCD: HAI MẶT PHẲNG SONG SONG (MNPQ) ∥ (ABCD)
    // ----------------------------------------------------------------------
    'pyramid_planes_parallel': {
      id: 'pyramid_planes_parallel',
      title: 'Chóp S.ABCD: Hai mặt phẳng song song (MNPQ) ∥ (ABCD)',
      subtitle: 'M, N, P, Q là trung điểm các cạnh bên ⇒ (MNPQ) ∥ (ABCD)',
      formula: 'MN \\parallel AB, \\quad NP \\parallel BC \\implies (MNPQ) \\parallel (ABCD)',
      desc: 'M, N lần lượt là trung điểm SA, SB ⇒ MN // AB. N, P lần lượt là trung điểm SB, SC ⇒ NP // BC. Mặt phẳng (MNPQ) chứa hai đường thẳng cắt nhau MN và NP cùng song song với mặt phẳng đáy (ABCD). Do đó (MNPQ) // (ABCD).',
      camera: { yaw: -0.65, pitch: 0.35, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'S', x: -10, y: 115, z: -10, label: 'S', color: '#4f46e5' },
        { id: 'A', x: -80, y: -60, z: -50, label: 'A', color: '#64748b' },
        { id: 'B', x: 60,  y: -60, z: -50, label: 'B', color: '#1e293b' },
        { id: 'C', x: 90,  y: -60, z: 40,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -50, y: -60, z: 40,  label: 'D', color: '#1e293b' },
        { id: 'M', x: -45, y: 27,  z: -30, label: 'M', color: '#eab308', badge: 'Tr.điểm SA' },
        { id: 'N', x: 25,  y: 27,  z: -30, label: 'N', color: '#eab308', badge: 'Tr.điểm SB' },
        { id: 'P', x: 40,  y: 27,  z: 15,  label: 'P', color: '#eab308', badge: 'Tr.điểm SC' },
        { id: 'Q', x: -30, y: 27,  z: 15,  label: 'Q', color: '#eab308', badge: 'Tr.điểm SD' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'A', to: 'D', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'S', to: 'A', style: 'dashed', color: '#4f46e5', width: 2 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2 },
        { from: 'S', to: 'D', style: 'solid',  color: '#4f46e5', width: 2 },
        // Mặt phẳng (MNPQ)
        { from: 'M', to: 'N', style: 'dashed', color: '#eab308', width: 2.8 },
        { from: 'N', to: 'P', style: 'solid',  color: '#eab308', width: 2.8 },
        { from: 'P', to: 'Q', style: 'solid',  color: '#eab308', width: 2.8 },
        { from: 'Q', to: 'M', style: 'dashed', color: '#eab308', width: 2.8 }
      ],
      faces: [
        { v: ['M', 'N', 'P', 'Q'], color: '#fde047', opacity: 0.45 },
        { v: ['A', 'B', 'C', 'D'], color: '#94a3b8', opacity: 0.3 }
      ]
    },

    // ----------------------------------------------------------------------
    // 15. ĐỊNH LÝ THALÈS TRONG KHÔNG GIAN (3 MẶT PHẲNG SONG SONG)
    // ----------------------------------------------------------------------
    'thales_space_model': {
      id: 'thales_space_model',
      title: 'Định lý Thalès trong không gian (3 mặt phẳng song song)',
      subtitle: '(P) ∥ (Q) ∥ (R) chắn trên 2 cát tuyến các đoạn thẳng tỉ lệ',
      formula: '\\frac{AB}{BC} = \\frac{A\'B\'}{B\'C\'} = \\frac{AC}{A\'C\'}',
      desc: 'Ba mặt phẳng song song đôi một chắn trên hai cát tuyến bất kỳ d và d\' những đoạn thẳng tương ứng tỉ lệ. Đây là nền tảng của phép chiếu song song và hình học affine không gian.',
      camera: { yaw: -0.5, pitch: 0.28, dist: 400, fov: 1.05 },
      vertices: [
        // Mặt phẳng (P) trên cùng: y = 60
        { id: 'P1', x: -90, y: 60, z: -50 }, { id: 'P2', x: 90, y: 60, z: -50 },
        { id: 'P3', x: 90,  y: 60, z: 50 },  { id: 'P4', x: -90, y: 60, z: 50 },
        // Mặt phẳng (Q) ở giữa: y = 0
        { id: 'Q1', x: -90, y: 0,  z: -50 }, { id: 'Q2', x: 90, y: 0,  z: -50 },
        { id: 'Q3', x: 90,  y: 0,  z: 50 },  { id: 'Q4', x: -90, y: 0,  z: 50 },
        // Mặt phẳng (R) ở dưới: y = -60
        { id: 'R1', x: -90, y: -60, z: -50 }, { id: 'R2', x: 90, y: -60, z: -50 },
        { id: 'R3', x: 90,  y: -60, z: 50 },  { id: 'R4', x: -90, y: -60, z: 50 },
        // Cát tuyến 1: A, B, C
        { id: 'A', x: -40, y: 60,  z: 0, label: 'A', color: '#dc2626' },
        { id: 'B', x: -30, y: 0,   z: 0, label: 'B', color: '#dc2626' },
        { id: 'C', x: -20, y: -60, z: 0, label: 'C', color: '#dc2626' },
        // Cát tuyến 2: A', B', C'
        { id: 'A1', x: 20, y: 60,  z: 10, label: "A'", color: '#059669' },
        { id: 'B1', x: 35, y: 0,   z: -5, label: "B'", color: '#059669' },
        { id: 'C1', x: 50, y: -60, z: -20, label: "C'", color: '#059669' }
      ],
      edges: [
        // Khung mặt phẳng
        { from: 'P1', to: 'P2', style: 'solid', color: '#6366f1', width: 1.5 },
        { from: 'P2', to: 'P3', style: 'solid', color: '#6366f1', width: 1.5 },
        { from: 'P3', to: 'P4', style: 'solid', color: '#6366f1', width: 1.5 },
        { from: 'P4', to: 'P1', style: 'solid', color: '#6366f1', width: 1.5 },

        { from: 'Q1', to: 'Q2', style: 'solid', color: '#8b5cf6', width: 1.5 },
        { from: 'Q2', to: 'Q3', style: 'solid', color: '#8b5cf6', width: 1.5 },
        { from: 'Q3', to: 'Q4', style: 'solid', color: '#8b5cf6', width: 1.5 },
        { from: 'Q4', to: 'Q1', style: 'solid', color: '#8b5cf6', width: 1.5 },

        { from: 'R1', to: 'R2', style: 'solid', color: '#ec4899', width: 1.5 },
        { from: 'R2', to: 'R3', style: 'solid', color: '#ec4899', width: 1.5 },
        { from: 'R3', to: 'R4', style: 'solid', color: '#ec4899', width: 1.5 },
        { from: 'R4', to: 'R1', style: 'solid', color: '#ec4899', width: 1.5 },

        // Cát tuyến d (A-B-C)
        { from: 'A', to: 'B', style: 'solid', color: '#dc2626', width: 3 },
        { from: 'B', to: 'C', style: 'solid', color: '#dc2626', width: 3 },
        // Cát tuyến d' (A'-B'-C')
        { from: 'A1', to: 'B1', style: 'solid', color: '#059669', width: 3 },
        { from: 'B1', to: 'C1', style: 'solid', color: '#059669', width: 3 }
      ],
      faces: [
        { v: ['P1', 'P2', 'P3', 'P4'], color: '#818cf8', opacity: 0.18 },
        { v: ['Q1', 'Q2', 'Q3', 'Q4'], color: '#c084fc', opacity: 0.18 },
        { v: ['R1', 'R2', 'R3', 'R4'], color: '#f472b6', opacity: 0.18 }
      ]
    },

    // ----------------------------------------------------------------------
    // 16. ĐỊNH LÝ DESARGUES TRONG KHÔNG GIAN (3 ĐIỂM THẲNG HÀNG)
    // ----------------------------------------------------------------------
    'desargues_space_model': {
      id: 'desargues_space_model',
      title: 'Định lý Desargues trong không gian & 3 điểm D, E, F thẳng hàng',
      subtitle: 'Đường nối đỉnh đồng quy tại S ⇒ Giao điểm cạnh tương ứng thẳng hàng',
      formula: 'D, E, F \\in (ABC) \\cap (A\'B\'C\') \\implies D, E, F \\text{ thẳng hàng}',
      desc: 'Cho hai tam giác ABC và A\'B\'C\' không đồng phẳng. Nếu các đường thẳng AA\', BB\', CC\' đồng quy tại điểm S thì các giao điểm tương ứng D = AB ∩ A\'B\', E = BC ∩ B\'C\', F = CA ∩ C\'A\' cùng thuộc giao tuyến của hai mặt phẳng (ABC) và (A\'B\'C\'), do đó thẳng hàng.',
      camera: { yaw: -0.6, pitch: 0.3, dist: 420, fov: 1.05 },
      vertices: [
        { id: 'S', x: -60, y: 120, z: -40, label: 'S', color: '#4f46e5', badge: 'Điểm đồng quy' },
        // Tam giác A'B'C' (gần S hơn)
        { id: 'A1', x: -30, y: 55, z: -25, label: "A'", color: '#059669' },
        { id: 'B1', x: 20,  y: 50, z: -30, label: "B'", color: '#059669' },
        { id: 'C1', x: -10, y: 40, z: 20,  label: "C'", color: '#059669' },
        // Tam giác ABC (xa S hơn)
        { id: 'A', x: 0,   y: -10, z: -10, label: 'A', color: '#dc2626' },
        { id: 'B', x: 100, y: -20, z: -20, label: 'B', color: '#dc2626' },
        { id: 'C', x: 40,  y: -40, z: 80,  label: 'C', color: '#dc2626' },
        // 3 giao điểm D, E, F
        { id: 'D', x: 140, y: -45, z: -25, label: 'D', color: '#eab308', badge: 'AB ∩ A\'B\'' },
        { id: 'E', x: 70,  y: -65, z: 120, label: 'E', color: '#eab308', badge: 'BC ∩ B\'C\'' },
        { id: 'F', x: 110, y: -55, z: 40,  label: 'F', color: '#eab308', badge: 'CA ∩ C\'A\'' }
      ],
      edges: [
        // Tia chiếu từ S
        { from: 'S', to: 'A', style: 'dashed', color: '#94a3b8', width: 1.5 },
        { from: 'S', to: 'B', style: 'solid',  color: '#94a3b8', width: 1.5 },
        { from: 'S', to: 'C', style: 'solid',  color: '#94a3b8', width: 1.5 },
        // Tam giác A'B'C'
        { from: 'A1', to: 'B1', style: 'solid', color: '#059669', width: 2.2 },
        { from: 'B1', to: 'C1', style: 'solid', color: '#059669', width: 2.2 },
        { from: 'C1', to: 'A1', style: 'solid', color: '#059669', width: 2.2 },
        // Tam giác ABC
        { from: 'A', to: 'B', style: 'solid', color: '#dc2626', width: 2.2 },
        { from: 'B', to: 'C', style: 'solid', color: '#dc2626', width: 2.2 },
        { from: 'C', to: 'A', style: 'solid', color: '#dc2626', width: 2.2 },
        // Kéo dài cạnh tới giao điểm D, E, F
        { from: 'B', to: 'D', style: 'dashed', color: '#eab308', width: 1.5 },
        { from: 'C', to: 'E', style: 'solid',  color: '#eab308', width: 1.5 },
        // Đường thẳng Desargues D-F-E
        { from: 'D', to: 'E', style: 'solid', color: '#f59e0b', width: 3.2 }
      ],
      faces: [
        { v: ['A1', 'B1', 'C1'], color: '#34d399', opacity: 0.28 },
        { v: ['A', 'B', 'C'], color: '#f87171', opacity: 0.28 }
      ]
    },

    // ----------------------------------------------------------------------
    // 17. KHOẢNG CÁCH TỪ CHÂN ĐƯỜNG CAO A ĐẾN (SBC): d(A, (SBC)) = AK
    // ----------------------------------------------------------------------
    'pyramid_distance_a_sbc': {
      id: 'pyramid_distance_a_sbc',
      title: 'Khoảng cách từ chân đường cao A đến mặt bên (SBC)',
      subtitle: 'SA ⊥ đáy, kẻ AK ⊥ SB ⇒ AK ⊥ (SBC) ⇒ d(A, (SBC)) = AK',
      formula: '\\frac{1}{AK^2} = \\frac{1}{SA^2} + \\frac{1}{AB^2}, \\quad AK \\perp (SBC)',
      desc: 'Do SA ⊥ (ABCD) nên SA ⊥ BC. Đáy ABCD là hình chữ nhật nên AB ⊥ BC. Suy ra BC ⊥ (SAB) ⇒ (SBC) ⊥ (SAB). Trong tam giác vuông SAB, kẻ đường cao AK vuông góc với SB. Khi đó AK vuông góc với cả mặt phẳng (SBC), do đó d(A, (SBC)) = AK.',
      camera: { yaw: -0.65, pitch: 0.35, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'S', x: -80, y: 110, z: -50, label: 'S', color: '#4f46e5' },
        { id: 'A', x: -80, y: -60, z: -50, label: 'A', color: '#dc2626', badge: 'Chân đ.cao A' },
        { id: 'B', x: 60,  y: -60, z: -50, label: 'B', color: '#1e293b' },
        { id: 'C', x: 100, y: -60, z: 60,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -40, y: -60, z: 60,  label: 'D', color: '#1e293b' },
        { id: 'K', x: -10, y: 25,  z: -50, label: 'K', color: '#dc2626', badge: 'AK ⊥ SB' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'A', to: 'D', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'S', to: 'A', style: 'dashed', color: '#dc2626', width: 2.5 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'S', to: 'D', style: 'solid',  color: '#4f46e5', width: 2.2 },
        // Đoạn khoảng cách AK nổi bật
        { from: 'A', to: 'K', style: 'dashed', color: '#dc2626', width: 3.2 }
      ],
      faces: [
        { v: ['S', 'B', 'C'], color: '#818cf8', opacity: 0.28 },
        { v: ['A', 'B', 'C', 'D'], color: '#cbd5e1', opacity: 0.25 }
      ],
      rightAngles: [
        { at: 'A', p1: 'S', p2: 'B', size: 12 },
        { at: 'B', p1: 'A', p2: 'C', size: 12 },
        { at: 'K', p1: 'A', p2: 'B', size: 10 }
      ]
    },

    // ----------------------------------------------------------------------
    // 18. HÌNH LẬP PHƯƠNG ABCD.A'B'C'D': AC' ⊥ (A'BD) VÀ AC' ⊥ BD
    // ----------------------------------------------------------------------
    'cube_perp_lines_model': {
      id: 'cube_perp_lines_model',
      title: 'Hình lập phương: Đường chéo chính AC\' ⊥ mặt phẳng (A\'BD)',
      subtitle: 'BD ⊥ (AA\'C\'C) ⇒ BD ⊥ AC\', tương tự A\'B ⊥ AC\' ⇒ AC\' ⊥ (A\'BD)',
      formula: 'AC\' \\perp BD, \\quad AC\' \\perp A\'B \\implies AC\' \\perp (A\'BD)',
      desc: 'Hình lập phương ABCD.A\'B\'C\'D\' có đường chéo đáy BD vuông góc với AC (hình vuông) và BD vuông góc với AA\', suy ra BD ⊥ (AA\'C\'C) ⇒ BD ⊥ AC\'. Tương tự A\'B ⊥ AC\'. Do đó đường chéo chính AC\' vuông góc với mặt phẳng (A\'BD).',
      camera: { yaw: -0.65, pitch: 0.32, dist: 380, fov: 1.05 },
      vertices: [
        // Đáy dưới ABCD
        { id: 'A', x: -60, y: -60, z: -60, label: 'A', color: '#dc2626' },
        { id: 'B', x: 60,  y: -60, z: -60, label: 'B', color: '#059669' },
        { id: 'C', x: 60,  y: -60, z: 60,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -60, y: -60, z: 60,  label: 'D', color: '#059669' },
        // Đáy trên A'B'C'D'
        { id: 'A1', x: -60, y: 60, z: -60, label: "A'", color: '#059669' },
        { id: 'B1', x: 60,  y: 60, z: -60, label: "B'", color: '#1e293b' },
        { id: 'C1', x: 60,  y: 60, z: 60,  label: "C'", color: '#dc2626' },
        { id: 'D1', x: -60, y: 60, z: 60,  label: "D'", color: '#1e293b' }
      ],
      edges: [
        // Đáy dưới
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'A', to: 'D', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2 },
        // Cạnh bên
        { from: 'A', to: 'A1', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'B1', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'C', to: 'C1', style: 'solid',  color: '#1e293b', width: 2 },
        { from: 'D', to: 'D1', style: 'solid',  color: '#1e293b', width: 2 },
        // Đáy trên
        { from: 'A1', to: 'B1', style: 'solid', color: '#1e293b', width: 2 },
        { from: 'B1', to: 'C1', style: 'solid', color: '#1e293b', width: 2 },
        { from: 'C1', to: 'D1', style: 'solid', color: '#1e293b', width: 2 },
        { from: 'D1', to: 'A1', style: 'solid', color: '#1e293b', width: 2 },
        // Mặt phẳng (A'BD)
        { from: 'B', to: 'D', style: 'dashed', color: '#059669', width: 2.5 },
        { from: 'A1', to: 'B', style: 'dashed', color: '#059669', width: 2.5 },
        { from: 'A1', to: 'D', style: 'solid',  color: '#059669', width: 2.5 },
        // Đường chéo chính AC'
        { from: 'A', to: 'C1', style: 'dashed', color: '#dc2626', width: 3.2 }
      ],
      faces: [
        { v: ['A1', 'B', 'D'], color: '#8b5cf6', opacity: 0.35 }
      ]
    },

    // ----------------------------------------------------------------------
    // 19. QUY TẮC HÌNH HỘP VECTƠ: AC' = AB + AD + AA'
    // ----------------------------------------------------------------------
    'box_vector_rule_model': {
      id: 'box_vector_rule_model',
      title: 'Quy tắc hình hộp vectơ: \\vec{AC\'} = \\vec{AB} + \\vec{AD} + \\vec{AA\'}',
      subtitle: 'Tổng ba vectơ xuất phát từ một đỉnh bằng vectơ đường chéo chính',
      formula: '\\vec{AC\'} = \\vec{AB} + \\vec{AD} + \\vec{AA\'}',
      desc: 'Cho hình hộp ABCD.A\'B\'C\'D\'. Theo quy tắc hình bình hành: \\vec{AB} + \\vec{AD} = \\vec{AC}. Tiếp tục cộng vectơ cạnh bên \\vec{AC} + \\vec{AA\'} = \\vec{AC\'} (vì tứ giác ACC\'A\' là hình bình hành). Đây là quy tắc hình hộp cơ bản trong không gian.',
      camera: { yaw: -0.65, pitch: 0.32, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'A', x: -60, y: -60, z: -50, label: 'A', color: '#dc2626', badge: 'Gốc vectơ' },
        { id: 'B', x: 50,  y: -60, z: -50, label: 'B', color: '#ef4444', badge: 'Vectơ AB' },
        { id: 'C', x: 90,  y: -60, z: 50,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -20, y: -60, z: 50,  label: 'D', color: '#10b981', badge: 'Vectơ AD' },
        { id: 'A1', x: -60, y: 60, z: -50, label: "A'", color: '#3b82f6', badge: "Vectơ AA'" },
        { id: 'B1', x: 50,  y: 60, z: -50, label: "B'", color: '#1e293b' },
        { id: 'C1', x: 90,  y: 60, z: 50,  label: "C'", color: '#f59e0b', badge: "Vectơ tổng AC'" },
        { id: 'D1', x: -20, y: 60, z: 50,  label: "D'", color: '#1e293b' }
      ],
      edges: [
        // 3 vectơ thành phần có mũi tên
        { from: 'A', to: 'B', style: 'dashed', color: '#ef4444', width: 3, isVector: true },
        { from: 'A', to: 'D', style: 'dashed', color: '#10b981', width: 3, isVector: true },
        { from: 'A', to: 'A1', style: 'dashed', color: '#3b82f6', width: 3, isVector: true },
        // Vectơ tổng AC'
        { from: 'A', to: 'C1', style: 'dashed', color: '#f59e0b', width: 3.8, isVector: true },
        // Khung hình hộp
        { from: 'B', to: 'C', style: 'solid',  color: '#64748b', width: 1.5 },
        { from: 'C', to: 'D', style: 'solid',  color: '#64748b', width: 1.5 },
        { from: 'B', to: 'B1', style: 'solid', color: '#64748b', width: 1.5 },
        { from: 'C', to: 'C1', style: 'solid', color: '#64748b', width: 1.5 },
        { from: 'D', to: 'D1', style: 'solid', color: '#64748b', width: 1.5 },
        { from: 'A1', to: 'B1', style: 'solid', color: '#64748b', width: 1.5 },
        { from: 'B1', to: 'C1', style: 'solid', color: '#64748b', width: 1.5 },
        { from: 'C1', to: 'D1', style: 'solid', color: '#64748b', width: 1.5 },
        { from: 'D1', to: 'A1', style: 'solid', color: '#64748b', width: 1.5 }
      ],
      faces: [
        { v: ['A', 'B', 'C', 'D'], color: '#cbd5e1', opacity: 0.15 },
        { v: ['A1', 'B1', 'C1', 'D1'], color: '#93c5fd', opacity: 0.15 }
      ]
    },

    // ----------------------------------------------------------------------
    // 20. HÌNH HỘP: HAI MẶT PHẲNG SONG SONG (BDA') ∥ (B'D'C)
    // ----------------------------------------------------------------------
    'box_parallel_planes': {
      id: 'box_parallel_planes',
      title: 'Hình hộp: Hai mặt phẳng song song (BDA\') ∥ (B\'D\'C)',
      subtitle: 'BD ∥ B\'D\' và A\'B ∥ D\'C ⇒ Hai mặt phẳng song song',
      formula: '(BDA\') \\parallel (B\'D\'C)',
      desc: 'Trong hình hộp ABCD.A\'B\'C\'D\', ta có BD // B\'D\' và BA\' // CD\' (do các mặt bên và đáy là hình bình hành). Mặt phẳng (BDA\') chứa hai đường thẳng cắt nhau BD, BA\' cùng song song với mặt phẳng (B\'D\'C). Do đó (BDA\') // (B\'D\'C).',
      camera: { yaw: -0.65, pitch: 0.32, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'A', x: -60, y: -60, z: -50, label: 'A', color: '#64748b' },
        { id: 'B', x: 50,  y: -60, z: -50, label: 'B', color: '#38bdf8' },
        { id: 'C', x: 90,  y: -60, z: 50,  label: 'C', color: '#ec4899' },
        { id: 'D', x: -20, y: -60, z: 50,  label: 'D', color: '#38bdf8' },
        { id: 'A1', x: -60, y: 60, z: -50, label: "A'", color: '#38bdf8' },
        { id: 'B1', x: 50,  y: 60, z: -50, label: "B'", color: '#ec4899' },
        { id: 'C1', x: 90,  y: 60, z: 50,  label: "C'", color: '#64748b' },
        { id: 'D1', x: -20, y: 60, z: 50,  label: "D'", color: '#ec4899' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 1.5 },
        { from: 'A', to: 'D', style: 'dashed', color: '#64748b', width: 1.5 },
        { from: 'B', to: 'C', style: 'solid',  color: '#64748b', width: 1.5 },
        { from: 'C', to: 'D', style: 'solid',  color: '#64748b', width: 1.5 },
        { from: 'A', to: 'A1', style: 'dashed', color: '#64748b', width: 1.5 },
        { from: 'B', to: 'B1', style: 'solid',  color: '#64748b', width: 1.5 },
        { from: 'C', to: 'C1', style: 'solid',  color: '#64748b', width: 1.5 },
        { from: 'D', to: 'D1', style: 'solid',  color: '#64748b', width: 1.5 },
        { from: 'A1', to: 'B1', style: 'solid', color: '#64748b', width: 1.5 },
        { from: 'B1', to: 'C1', style: 'solid', color: '#64748b', width: 1.5 },
        { from: 'C1', to: 'D1', style: 'solid', color: '#64748b', width: 1.5 },
        { from: 'D1', to: 'A1', style: 'solid', color: '#64748b', width: 1.5 },
        // Tam giác (BDA')
        { from: 'B', to: 'D', style: 'dashed', color: '#0284c7', width: 2.5 },
        { from: 'A1', to: 'B', style: 'dashed', color: '#0284c7', width: 2.5 },
        { from: 'A1', to: 'D', style: 'solid',  color: '#0284c7', width: 2.5 },
        // Tam giác (B'D'C)
        { from: 'B1', to: 'D1', style: 'solid', color: '#db2777', width: 2.5 },
        { from: 'B1', to: 'C', style: 'solid',  color: '#db2777', width: 2.5 },
        { from: 'D1', to: 'C', style: 'solid',  color: '#db2777', width: 2.5 }
      ],
      faces: [
        { v: ['A1', 'B', 'D'], color: '#38bdf8', opacity: 0.35 },
        { v: ['C', 'B1', 'D1'], color: '#f472b6', opacity: 0.35 }
      ]
    },

    // ----------------------------------------------------------------------
    // 21. TÍCH CÓ HƯỚNG CỦA HAI VECTƠ TRONG KHÔNG GIAN OXYZ
    // ----------------------------------------------------------------------
    'cross_product_oxyz_model': {
      id: 'cross_product_oxyz_model',
      title: 'Tích có hướng của hai vectơ trong không gian Oxyz',
      subtitle: '\\vec{c} = [\\vec{a}, \\vec{b}] vuông góc với cả \\vec{a} và \\vec{b}',
      formula: '\\vec{c} = [\\vec{a}, \\vec{b}] \\implies \\vec{c} \\perp \\vec{a}, \\quad \\vec{c} \\perp \\vec{b}',
      desc: 'Tích có hướng của hai vectơ \\vec{a} và \\vec{b} trong không gian Oxyz là một vectơ \\vec{c} vuông góc với cả \\vec{a} và \\vec{b}, tạo thành một tam diện thuận. Độ dài |[\\vec{a}, \\vec{b}]| bằng diện tích hình bình hành dựng trên \\vec{a} và \\vec{b}.',
      camera: { yaw: -0.6, pitch: 0.3, dist: 380, fov: 1.05 },
      isOxyz: true,
      vertices: [
        { id: 'O', x: 0,   y: 0,   z: 0,   label: 'O', color: '#f8fafc', badge: 'Gốc O' },
        { id: 'A', x: 70,  y: 0,   z: -30, label: 'a', color: '#ef4444', badge: 'Vectơ a' },
        { id: 'B', x: 30,  y: 0,   z: 60,  label: 'b', color: '#10b981', badge: 'Vectơ b' },
        { id: 'C', x: 0,   y: 85,  z: 0,   label: '[a,b]', color: '#f59e0b', badge: 'Vectơ tích [a,b]' },
        { id: 'P', x: 100, y: 0,   z: 30,  label: '',  color: '#94a3b8' }
      ],
      edges: [
        { from: 'O', to: 'A', style: 'solid', color: '#ef4444', width: 3.2, isVector: true },
        { from: 'O', to: 'B', style: 'solid', color: '#10b981', width: 3.2, isVector: true },
        { from: 'O', to: 'C', style: 'solid', color: '#f59e0b', width: 3.8, isVector: true },
        // Khung hình bình hành đáy tạo bởi a và b
        { from: 'A', to: 'P', style: 'dashed', color: '#94a3b8', width: 1.5 },
        { from: 'B', to: 'P', style: 'dashed', color: '#94a3b8', width: 1.5 }
      ],
      faces: [
        { v: ['O', 'A', 'P', 'B'], color: '#a7f3d0', opacity: 0.3 }
      ],
      rightAngles: [
        { at: 'O', p1: 'C', p2: 'A', size: 12 },
        { at: 'O', p1: 'C', p2: 'B', size: 12 }
      ]
    },

    // ----------------------------------------------------------------------
    // 22. PHƯƠNG TRÌNH MẶT CẦU TRONG KHÔNG GIAN OXYZ
    // ----------------------------------------------------------------------
    'oxyz_sphere_model': {
      id: 'oxyz_sphere_model',
      title: 'Mặt cầu tâm I(a,b,c) bán kính R trong không gian Oxyz',
      subtitle: '(x - a)² + (y - b)² + (z - c)² = R²',
      formula: '(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2',
      desc: 'Mặt cầu tâm I(a,b,c) bán kính R là tập hợp tất cả các điểm M(x,y,z) trong không gian cách tâm I một khoảng không đổi bằng R: IM = R. Hình chiếu vuông góc của tâm I lên các trục toạ độ giúp xác định toạ độ a, b, c.',
      camera: { yaw: -0.65, pitch: 0.32, dist: 380, fov: 1.05 },
      isOxyz: true,
      isRoundSolid: 'sphere',
      radius: 65,
      vertices: [
        { id: 'O', x: 0,  y: 0,  z: 0,  label: 'O', color: '#f8fafc' },
        { id: 'I', x: 35, y: 35, z: 35, label: 'I', color: '#dc2626', badge: 'Tâm I(a,b,c)' },
        { id: 'M', x: 80, y: 70, z: 60, label: 'M', color: '#f59e0b', badge: 'Điểm M(x,y,z)' }
      ],
      edges: [
        // Bán kính IM = R
        { from: 'I', to: 'M', style: 'solid', color: '#f59e0b', width: 2.5, isVector: true }
      ]
    },

    // ----------------------------------------------------------------------
    // 23. HÌNH CHÓP TỨ GIÁC S.ABCD CÓ SA ⊥ (ABCD) (CHUẨN MỰC)
    // ----------------------------------------------------------------------
    'pyramid_quad_sa': {
      id: 'pyramid_quad_sa',
      title: 'Hình chóp S.ABCD có SA ⊥ (ABCD)',
      subtitle: 'Đáy hình chữ nhật / hình vuông, SA là đường cao',
      formula: 'V = \\frac{1}{3} S_{ABCD} \\cdot SA, \\quad SA \\perp (ABCD)',
      desc: 'Mô hình chuẩn mực trong các bài thi: SA vuông góc với đáy, các tam giác SAB, SAD, SBC, SDC là tam giác vuông.',
      camera: { yaw: -0.65, pitch: 0.35, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'S', x: -80, y: 110, z: -50, label: 'S', color: '#4f46e5', badge: 'Đỉnh' },
        { id: 'A', x: -80, y: -60, z: -50, label: 'A', color: '#dc2626', badge: 'Chân đ.cao' },
        { id: 'B', x: 80,  y: -60, z: -50, label: 'B', color: '#1e293b' },
        { id: 'C', x: 120, y: -60, z: 60,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -40, y: -60, z: 60,  label: 'D', color: '#1e293b' },
        { id: 'O', x: 20,  y: -60, z: 5,   label: 'O', color: '#d97706', badge: 'Tâm đáy' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'A', to: 'D', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'S', to: 'A', style: 'dashed', color: '#dc2626', width: 2.5 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'S', to: 'D', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'A', to: 'C', style: 'dashed', color: '#94a3b8', width: 1.4 },
        { from: 'B', to: 'D', style: 'dashed', color: '#94a3b8', width: 1.4 }
      ],
      faces: [
        { v: ['S', 'B', 'C'], color: '#818cf8', opacity: 0.22 },
        { v: ['S', 'C', 'D'], color: '#a78bfa', opacity: 0.22 },
        { v: ['A', 'B', 'C', 'D'], color: '#cbd5e1', opacity: 0.28 }
      ],
      rightAngles: [
        { at: 'A', p1: 'S', p2: 'B', size: 12 },
        { at: 'A', p1: 'S', p2: 'D', size: 12 }
      ]
    },

    // ----------------------------------------------------------------------
    // 24. HÌNH CHÓP TỨ GIÁC ĐỀU S.ABCD (SO ⊥ ĐÁY)
    // ----------------------------------------------------------------------
    'pyramid_regular_so': {
      id: 'pyramid_regular_so',
      title: 'Hình chóp tứ giác đều S.ABCD',
      subtitle: 'Đáy hình vuông ABCD, tâm O, đường cao SO ⊥ đáy',
      formula: 'V = \\frac{1}{3} S_{ABCD} \\cdot SO = \\frac{1}{3} a^2 h',
      desc: 'Hình chóp đều có đáy là hình vuông, các cạnh bên bằng nhau SA = SB = SC = SD, chân đường cao SO trùng với tâm đáy O.',
      camera: { yaw: -0.65, pitch: 0.35, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'S', x: 0,   y: 110, z: 0,   label: 'S', color: '#4f46e5', badge: 'Đỉnh' },
        { id: 'O', x: 0,   y: -60, z: 0,   label: 'O', color: '#dc2626', badge: 'Tâm đáy O' },
        { id: 'A', x: -80, y: -60, z: -50, label: 'A', color: '#64748b' },
        { id: 'B', x: 80,  y: -60, z: -50, label: 'B', color: '#1e293b' },
        { id: 'C', x: 80,  y: -60, z: 50,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -80, y: -60, z: 50,  label: 'D', color: '#1e293b' },
        { id: 'M', x: 80,  y: -60, z: 0,   label: 'M', color: '#059669', badge: 'Trung điểm BC' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'A', to: 'D', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'S', to: 'A', style: 'dashed', color: '#4f46e5', width: 2.2 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'S', to: 'D', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'A', to: 'C', style: 'dashed', color: '#94a3b8', width: 1.5 },
        { from: 'B', to: 'D', style: 'dashed', color: '#94a3b8', width: 1.5 },
        { from: 'S', to: 'O', style: 'dashed', color: '#dc2626', width: 2.5 },
        { from: 'S', to: 'M', style: 'solid',  color: '#059669', width: 1.8 }
      ],
      faces: [
        { v: ['S', 'B', 'C'], color: '#818cf8', opacity: 0.25 },
        { v: ['S', 'C', 'D'], color: '#a78bfa', opacity: 0.25 },
        { v: ['A', 'B', 'C', 'D'], color: '#cbd5e1', opacity: 0.28 }
      ],
      rightAngles: [
        { at: 'O', p1: 'S', p2: 'B', size: 12 },
        { at: 'M', p1: 'S', p2: 'C', size: 10 }
      ]
    },

    // ----------------------------------------------------------------------
    // 25. TỨ DIỆN S.ABC CÓ SA ⊥ (ABC)
    // ----------------------------------------------------------------------
    'tetra_sa': {
      id: 'tetra_sa',
      title: 'Tứ diện S.ABC có SA ⊥ (ABC)',
      subtitle: 'Đáy tam giác vuông tại B, SA là chiều cao',
      formula: 'V = \\frac{1}{3} S_{ABC} \\cdot SA, \\quad SA \\perp (ABC)',
      desc: 'Mô hình 4 mặt vuông góc liên hoàn: Tam giác ABC vuông tại B, SA ⊥ (ABC) ⇒ BC ⊥ (SAB) ⇒ tam giác SBC vuông tại B.',
      camera: { yaw: -0.5, pitch: 0.3, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'S', x: -60, y: 110, z: -40, label: 'S', color: '#4f46e5', badge: 'Đỉnh' },
        { id: 'A', x: -60, y: -60, z: -40, label: 'A', color: '#dc2626', badge: 'Chân đ.cao' },
        { id: 'B', x: 60,  y: -60, z: -40, label: 'B', color: '#1e293b' },
        { id: 'C', x: 20,  y: -60, z: 60,  label: 'C', color: '#1e293b' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'C', to: 'A', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'S', to: 'A', style: 'dashed', color: '#dc2626', width: 2.5 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2.2 }
      ],
      faces: [
        { v: ['S', 'B', 'C'], color: '#818cf8', opacity: 0.25 },
        { v: ['S', 'C', 'A'], color: '#a78bfa', opacity: 0.2 },
        { v: ['A', 'B', 'C'], color: '#cbd5e1', opacity: 0.28 }
      ],
      rightAngles: [
        { at: 'A', p1: 'S', p2: 'B', size: 12 },
        { at: 'B', p1: 'A', p2: 'C', size: 12 }
      ]
    },

    // ----------------------------------------------------------------------
    // 26. KHỐI TỨ DIỆN ĐỀU ABCD
    // ----------------------------------------------------------------------
    'tetra_regular': {
      id: 'tetra_regular',
      title: 'Khối tứ diện đều ABCD',
      subtitle: '4 mặt là tam giác đều cạnh a',
      formula: 'V = \\frac{a^3\\sqrt{2}}{12}, \\quad R = \\frac{a\\sqrt{6}}{4}',
      desc: 'Tứ diện đều có tất cả 6 cạnh bằng nhau, chân đường cao hạ từ một đỉnh trùng với trọng tâm tam giác đối diện.',
      camera: { yaw: -0.45, pitch: 0.28, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'A', x: 0,   y: 105, z: 0,   label: 'A', color: '#4f46e5', badge: 'Đỉnh' },
        { id: 'H', x: 0,   y: -60, z: 0,   label: 'H', color: '#dc2626', badge: 'Trọng tâm BCD' },
        { id: 'B', x: -80, y: -60, z: -50, label: 'B', color: '#64748b' },
        { id: 'C', x: 80,  y: -60, z: -50, label: 'C', color: '#1e293b' },
        { id: 'D', x: 0,   y: -60, z: 80,  label: 'D', color: '#1e293b' }
      ],
      edges: [
        { from: 'B', to: 'C', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'D', to: 'B', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'A', to: 'B', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'A', to: 'C', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'A', to: 'D', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'A', to: 'H', style: 'dashed', color: '#dc2626', width: 2.2 }
      ],
      faces: [
        { v: ['A', 'C', 'D'], color: '#818cf8', opacity: 0.24 },
        { v: ['A', 'D', 'B'], color: '#a78bfa', opacity: 0.22 },
        { v: ['B', 'C', 'D'], color: '#cbd5e1', opacity: 0.28 }
      ]
    },

    // ----------------------------------------------------------------------
    // 27. LĂNG TRỤ ĐỨNG TAM GIÁC ABC.A'B'C'
    // ----------------------------------------------------------------------
    'prism_triangular': {
      id: 'prism_triangular',
      title: 'Hình lăng trụ đứng tam giác ABC.A\'B\'C\'',
      subtitle: 'Các mặt bên là hình chữ nhật, cạnh bên vuông góc đáy',
      formula: 'V = S_{ABC} \\cdot h, \\quad S_{xq} = 2p \\cdot h',
      desc: 'Lăng trụ đứng có các cạnh bên AA\', BB\', CC\' song song và bằng nhau, đồng thời vuông góc với hai đáy (ABC) và (A\'B\'C\').',
      camera: { yaw: -0.55, pitch: 0.32, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'A',  x: -70, y: -70, z: -40, label: 'A',  color: '#64748b' },
        { id: 'B',  x: 70,  y: -70, z: -40, label: 'B',  color: '#1e293b' },
        { id: 'C',  x: 10,  y: -70, z: 65,  label: 'C',  color: '#1e293b' },
        { id: 'A1', x: -70, y: 70,  z: -40, label: "A'", color: '#4f46e5' },
        { id: 'B1', x: 70,  y: 70,  z: -40, label: "B'", color: '#4f46e5' },
        { id: 'C1', x: 10,  y: 70,  z: 65,  label: "C'", color: '#4f46e5' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'C', to: 'A', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'A1', to: 'B1', style: 'solid', color: '#4f46e5', width: 2.2 },
        { from: 'B1', to: 'C1', style: 'solid', color: '#4f46e5', width: 2.2 },
        { from: 'C1', to: 'A1', style: 'solid', color: '#4f46e5', width: 2.2 },
        { from: 'A', to: 'A1', style: 'dashed', color: '#dc2626', width: 2 },
        { from: 'B', to: 'B1', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'C', to: 'C1', style: 'solid',  color: '#1e293b', width: 2.2 }
      ],
      faces: [
        { v: ['B', 'C', 'C1', 'B1'], color: '#818cf8', opacity: 0.28 },
        { v: ['A1', 'B1', 'C1'], color: '#a78bfa', opacity: 0.3 }
      ]
    },

    // ----------------------------------------------------------------------
    // 28. HÌNH HỘP CHỮ NHẬT & HÌNH LẬP PHƯƠNG
    // ----------------------------------------------------------------------
    'cube_box': {
      id: 'cube_box',
      title: 'Hình hộp chữ nhật / Lập phương ABCD.A\'B\'C\'D\'',
      subtitle: '6 mặt là hình chữ nhật (hoặc hình vuông), 12 cạnh, 8 đỉnh',
      formula: 'V = a \\cdot b \\cdot c, \\quad d = \\sqrt{a^2 + b^2 + c^2}',
      desc: 'Hình hộp chữ nhật có 3 kích thước: dài a, rộng b, cao c. Đường chéo d nối hai đỉnh đối diện nhau qua tâm.',
      camera: { yaw: -0.65, pitch: 0.32, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'A',  x: -70, y: -60, z: -50, label: 'A',  color: '#64748b' },
        { id: 'B',  x: 70,  y: -60, z: -50, label: 'B',  color: '#1e293b' },
        { id: 'C',  x: 70,  y: -60, z: 50,  label: 'C',  color: '#1e293b' },
        { id: 'D',  x: -70, y: -60, z: 50,  label: 'D',  color: '#1e293b' },
        { id: 'A1', x: -70, y: 60,  z: -50, label: "A'", color: '#4f46e5' },
        { id: 'B1', x: 70,  y: 60,  z: -50, label: "B'", color: '#4f46e5' },
        { id: 'C1', x: 70,  y: 60,  z: 50,  label: "C'", color: '#4f46e5' },
        { id: 'D1', x: -70, y: 60,  z: 50,  label: "D'", color: '#4f46e5' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'A', to: 'D', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'A', to: 'A1', style: 'dashed', color: '#dc2626', width: 2 },
        { from: 'B', to: 'B1', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'C', to: 'C1', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'D', to: 'D1', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'A1', to: 'B1', style: 'solid', color: '#4f46e5', width: 2.2 },
        { from: 'B1', to: 'C1', style: 'solid', color: '#4f46e5', width: 2.2 },
        { from: 'C1', to: 'D1', style: 'solid', color: '#4f46e5', width: 2.2 },
        { from: 'D1', to: 'A1', style: 'solid', color: '#4f46e5', width: 2.2 },
        // Đường chéo lớn AC'
        { from: 'A', to: 'C1', style: 'dashed', color: '#ea580c', width: 2.5 }
      ],
      faces: [
        { v: ['B', 'C', 'C1', 'B1'], color: '#818cf8', opacity: 0.28 },
        { v: ['A1', 'B1', 'C1', 'D1'], color: '#a78bfa', opacity: 0.3 }
      ]
    },

    // ----------------------------------------------------------------------
    // 29. HÌNH NÓN TRÒN XOAY
    // ----------------------------------------------------------------------
    'cone_round': {
      id: 'cone_round',
      title: 'Hình nón tròn xoay (Đỉnh S, bán kính R, cao h, sinh l)',
      subtitle: 'Quay tam giác vuông quanh một cạnh góc vuông',
      formula: 'l^2 = h^2 + R^2, \\quad V = \\frac{1}{3} \\pi R^2 h, \\quad S_{xq} = \\pi R l',
      desc: 'Hình nón tròn xoay sinh ra khi quay một tam giác vuông quanh trục là một cạnh góc vuông. Đáy là đường tròn tâm O bán kính R.',
      camera: { yaw: -0.65, pitch: 0.35, dist: 380, fov: 1.05 },
      isRoundSolid: 'cone',
      radius: 75,
      vertices: [
        { id: 'S', x: 0,  y: 110, z: 0,   label: 'S', color: '#4f46e5', badge: 'Đỉnh nón' },
        { id: 'O', x: 0,  y: -50, z: 0,   label: 'O', color: '#dc2626', badge: 'Tâm đáy' },
        { id: 'A', x: -75, y: -50, z: 0,  label: 'A', color: '#1e293b' },
        { id: 'B', x: 75,  y: -50, z: 0,  label: 'B', color: '#1e293b' }
      ],
      edges: [
        { from: 'S', to: 'A', style: 'solid', color: '#4f46e5', width: 2.2 },
        { from: 'S', to: 'B', style: 'solid', color: '#4f46e5', width: 2.2 },
        { from: 'S', to: 'O', style: 'dashed', color: '#dc2626', width: 2 },
        { from: 'O', to: 'B', style: 'dashed', color: '#059669', width: 2 }
      ],
      rightAngles: [
        { at: 'O', p1: 'S', p2: 'B', size: 12 }
      ]
    },

    // ----------------------------------------------------------------------
    // 30. HÌNH TRỤ TRÒN XOAY
    // ----------------------------------------------------------------------
    'cylinder_round': {
      id: 'cylinder_round',
      title: 'Hình trụ tròn xoay (Trục OO\', bán kính R, cao h, sinh l = h)',
      subtitle: 'Quay hình chữ nhật quanh một cạnh trục',
      formula: 'V = \\pi R^2 h, \\quad S_{xq} = 2 \\pi R h, \\quad S_{tp} = 2\\pi R h + 2\\pi R^2',
      desc: 'Hình trụ sinh ra khi quay hình chữ nhật quanh một cạnh làm trục. Hai đáy là hai đường tròn bằng nhau tâm O và O\', song song với nhau.',
      camera: { yaw: -0.65, pitch: 0.35, dist: 380, fov: 1.05 },
      isRoundSolid: 'cylinder',
      radius: 70,
      vertices: [
        { id: 'O1', x: 0,   y: 60,  z: 0, label: "O'", color: '#4f46e5', badge: 'Tâm đáy trên' },
        { id: 'O',  x: 0,   y: -60, z: 0, label: 'O',  color: '#dc2626', badge: 'Tâm đáy dưới' },
        { id: 'A1', x: -70, y: 60,  z: 0, label: "A'", color: '#1e293b' },
        { id: 'B1', x: 70,  y: 60,  z: 0, label: "B'", color: '#1e293b' },
        { id: 'A',  x: -70, y: -60, z: 0, label: 'A',  color: '#1e293b' },
        { id: 'B',  x: 70,  y: -60, z: 0, label: 'B',  color: '#1e293b' }
      ],
      edges: [
        { from: 'A', to: 'A1', style: 'solid', color: '#4f46e5', width: 2.2 },
        { from: 'B', to: 'B1', style: 'solid', color: '#4f46e5', width: 2.2 },
        { from: 'O', to: 'O1', style: 'dashed', color: '#dc2626', width: 2 },
        { from: 'O', to: 'B', style: 'dashed', color: '#059669', width: 2 },
        { from: 'O1', to: 'B1', style: 'solid', color: '#059669', width: 2 }
      ],
      rightAngles: [
        { at: 'O', p1: 'O1', p2: 'B', size: 12 }
      ]
    },

    // ----------------------------------------------------------------------
    // 31. HÌNH CẦU TÂM O VÀ MẶT PHẲNG CẮT
    // ----------------------------------------------------------------------
    'sphere_round': {
      id: 'sphere_round',
      title: 'Mặt cầu tâm O bán kính R & Thiết diện cắt',
      subtitle: 'Tập hợp tất cả các điểm M sao cho OM = R',
      formula: 'V = \\frac{4}{3} \\pi R^3, \\quad S = 4 \\pi R^2, \\quad r = \\sqrt{R^2 - d^2}',
      desc: 'Mặt cầu tâm O bán kính R là quỹ tích các điểm M trong không gian thỏa mãn OM = R. Mặt phẳng cách tâm O khoảng d < R cắt mặt cầu theo giao tuyến là đường tròn bán kính r.',
      camera: { yaw: -0.65, pitch: 0.35, dist: 380, fov: 1.05 },
      isRoundSolid: 'sphere',
      radius: 80,
      cutDist: 35,
      vertices: [
        { id: 'O', x: 0, y: 0,  z: 0,  label: 'O', color: '#4f46e5', badge: 'Tâm cầu' },
        { id: 'H', x: 0, y: 35, z: 0,  label: 'H', color: '#dc2626', badge: 'Chân đ.cao' },
        { id: 'M', x: 72, y: 35, z: 0, label: 'M', color: '#ea580c', badge: 'Điểm trên đường tròn' }
      ],
      edges: [
        { from: 'O', to: 'H', style: 'dashed', color: '#dc2626', width: 2 },
        { from: 'H', to: 'M', style: 'dashed', color: '#ea580c', width: 2 },
        { from: 'O', to: 'M', style: 'solid',  color: '#4f46e5', width: 2.2 }
      ],
      rightAngles: [
        { at: 'H', p1: 'O', p2: 'M', size: 10 }
      ]
    },

    // ----------------------------------------------------------------------
    // 32. HỆ TOẠ ĐỘ OXYZ VÀ ĐIỂM M(x,y,z)
    // ----------------------------------------------------------------------
    'oxyz_system': {
      id: 'oxyz_system',
      title: 'Hệ trục tọa độ Oxyz & Điểm M(x, y, z) trong không gian',
      subtitle: '3 trục Ox, Oy, Oz đôi một vuông góc tại gốc O',
      formula: '\\vec{OM} = x \\vec{i} + y \\vec{j} + z \\vec{k}, \\quad OM = \\sqrt{x^2 + y^2 + z^2}',
      desc: 'Hệ tọa độ Oxyz gồm 3 trục vuông góc nhau. Tọa độ điểm M(x,y,z) được xác định bằng hình chiếu vuông góc lên 3 trục hoặc lên mặt phẳng đáy Oxy.',
      camera: { yaw: -0.65, pitch: 0.35, dist: 380, fov: 1.05 },
      isOxyz: true,
      vertices: [
        { id: 'O',   x: 0,  y: 0,  z: 0,  label: 'O',  color: '#f8fafc', badge: 'Gốc tọa độ' },
        { id: 'M',   x: 65, y: 70, z: 65, label: 'M',  color: '#f59e0b', badge: 'M(x,y,z)' },
        { id: 'Mxy', x: 65, y: 0,  z: 65, label: 'M\'', color: '#94a3b8', badge: 'Chiếu lên Oxy' },
        { id: 'Mx',  x: 65, y: 0,  z: 0,  label: 'x',  color: '#ef4444' },
        { id: 'My',  x: 0,  y: 0,  z: 65, label: 'y',  color: '#10b981' },
        { id: 'Mz',  x: 0,  y: 70, z: 0,  label: 'z',  color: '#3b82f6' }
      ],
      edges: [
        { from: 'O', to: 'M', style: 'solid', color: '#f59e0b', width: 2.8, isVector: true },
        { from: 'M', to: 'Mxy', style: 'dashed', color: '#94a3b8', width: 1.5 },
        { from: 'Mxy', to: 'Mx', style: 'dashed', color: '#ef4444', width: 1.5 },
        { from: 'Mxy', to: 'My', style: 'dashed', color: '#10b981', width: 1.5 },
        { from: 'M', to: 'Mz', style: 'dashed', color: '#3b82f6', width: 1.5 }
      ]
    }
  };

  // ------------------------------------------------------------------------
  // 3. BẢNG ÁNH XẠ 1-1 CHÍNH XÁC TỪ MÃ ĐỀ THI & ID HÌNH VẼ SANG MÔ HÌNH 3D
  // ------------------------------------------------------------------------
  const EXACT_DIAGRAM_MAP = {
    // 1. Giao điểm đường thẳng và mặt phẳng
    'tikz-g11-line-plane-intersection': 'pyramid_line_plane_intersection',
    'tikz-g11-l10-theory-secant': 'pyramid_line_plane_intersection',
    'tikz-g11-pyramid-am-so-i': 'pyramid_sd_intersection_n',
    'tikz-g11-pyramid-intersection-bi': 'pyramid_sd_intersection_n',
    'tikz-g11-pyramid-sd-intersection-n': 'pyramid_sd_intersection_n',
    'tikz-g11-tetra-dm-intersection-m': 'tetra_section_mnp',
    'tikz-g11-tetra-dm-intersection-k': 'tetra_section_mnp',

    // 2. Giao tuyến hai mặt phẳng
    'tikz-g11-pyramid-intersection': 'pyramid_intersection_so',
    'tikz-g11-pyramid-point-o': 'pyramid_intersection_so',
    'tikz-g11-pyramid-point-o-e': 'pyramid_intersection_so',
    'tikz-g11-l10-theory-intersection': 'pyramid_intersection_so',
    'tikz-g11-tetra-intersection-de': 'tetra_intersection_de',
    'tikz-g11-tetra-adm-bcd-dh': 'tetra_intersection_de',
    'tikz-g11-pyramid-trapezoid-sk': 'pyramid_trapezoid_sk',
    'tikz-g11-pyramid-intersection-me': 'pyramid_intersection_me',
    'tikz-g11-pyramid-mef-intersection': 'pyramid_intersection_me',
    'tikz-g11-parallel-intersection-s': 'pyramid_parallel_intersection_s',
    'tikz-g11-l11-d3-pyramid-intersection-s-ab-cd': 'pyramid_parallel_intersection_s',
    'tikz-g11-l11-d3-pyramid-intersection-s-ad-bc': 'pyramid_parallel_intersection_s',
    'tikz-g11-l11-d3-pyramid-trapezoid-intersection-s': 'pyramid_parallel_intersection_s',
    'tikz-g11-l11-theory-parallel-intersections': 'pyramid_parallel_intersection_s',
    'tikz-g11-l11-d2-three-planes': 'pyramid_parallel_intersection_s',

    // 3. Đường thẳng chéo nhau & Trung điểm
    'tikz-g11-skew-lines-pq': 'tetra_skew_pq_bc',
    'tikz-g11-l11-d1-tetra-ab-cd': 'tetra_skew_pq_bc',
    'tikz-g11-l11-d1-skew-def': 'tetra_skew_pq_bc',
    'tikz-g11-l11-d1-tetra-3pairs': 'tetra_skew_pq_bc',
    'tikz-g11-l11-d1-tetra-mn-bc': 'tetra_skew_pq_bc',
    'tikz-g11-l11-d1-pyramid-sa-cd': 'pyramid_quad_sa',
    'tikz-g11-l11-d1-prism-aa-bc': 'prism_triangular',
    'tikz-g11-l11-d1-pyramid-cm-bd': 'pyramid_quad_sa',
    'tikz-g11-tetra-midsegment-parallelogram': 'tetra_midsegment_pqrs',
    'tikz-g11-l11-d2-tetra-pqrs': 'tetra_midsegment_pqrs',
    'tikz-g11-l11-d2-pyramid-centroids-g1g2': 'pyramid_parallel_intersection_s',
    'tikz-g11-l11-d2-two-parallelograms-o1o2': 'box_parallel_planes',
    'tikz-g11-l12-d1-ex7': 'box_parallel_planes',
    'tikz-g11-l13-d1-ex8': 'box_parallel_planes',

    // 4. Thiết diện
    'tikz-g11-pyramid-section-abmn': 'pyramid_section_abmn',
    'tikz-g11-pyramid-section-mnqp': 'pyramid_section_mnqp',
    'tikz-g11-l12-d2-ex-pyramid-section-mnpq': 'pyramid_section_mnqp',
    'tikz-g11-pyramid-section-apmq': 'pyramid_section_abmn',
    'tikz-g11-pyramid-section-a-b-c-d': 'pyramid_section_abmn',
    'tikz-g11-pyramid-triangle-section-mpq': 'pyramid_section_mnqp',
    'tikz-g11-tetra-section-mnp': 'tetra_section_mnp',
    'tikz-g11-tetra-intersections-ip-nj': 'tetra_section_mnp',
    'tikz-g11-l11-d3-tetra-section-mnpq': 'tetra_midsegment_pqrs',
    'tikz-g11-l11-d3-tetra-regular-rectangle-section': 'tetra_midsegment_pqrs',
    'tikz-g11-l12-d2-ex-tetra-rectangle-section': 'tetra_midsegment_pqrs',
    'tikz-g11-l12-d2-ex5': 'tetra_midsegment_pqrs',
    'tikz-g11-l12-d2-ex8': 'pyramid_section_mnqp',
    'tikz-g11-l13-d1-ex9': 'pyramid_section_mnqp',

    // 5. Quan hệ song song
    'tikz-g11-line-parallel-pyramid': 'pyramid_om_parallel_sad',
    'tikz-g11-l12-d1-ex-om-sad': 'pyramid_om_parallel_sad',
    'tikz-g11-l12-d1-ex5': 'pyramid_om_parallel_sad',
    'tikz-g11-l12-d1-ex-tetra-mn-bcd': 'tetra_midsegment_pqrs',
    'tikz-g11-l12-d1-ex4': 'tetra_midsegment_pqrs',
    'tikz-g11-l11-d3-tetra-mn-parallel-bc': 'tetra_midsegment_pqrs',
    'tikz-g11-planes-parallel-pyramid': 'pyramid_planes_parallel',
    'tikz-g11-l13-d1-ex-mnp-abcd': 'pyramid_planes_parallel',
    'tikz-g11-l13-d1-ex4': 'pyramid_planes_parallel',
    'tikz-g11-l13-d1-ex-box-bda-bdc': 'box_parallel_planes',
    'tikz-g11-l13-d1-ex7': 'box_parallel_planes',
    'tikz-g11-thales-space': 'thales_space_model',
    'tikz-g11-l13-theory-thales-prism': 'thales_space_model',
    'tikz-g11-desargues-space': 'desargues_space_model',
    'tikz-g11-tetra-4points-ikl': 'desargues_space_model',
    'tikz-g11-l13-d1-ex10': 'tetra_section_mnp',

    // 6. Quan hệ vuông góc & Khoảng cách
    'tikz-g11-line-plane-perp': 'pyramid_distance_a_sbc',
    'tikz-g11-perp-planes-pyramid': 'pyramid_distance_a_sbc',
    'tikz-g11-distance-pyramid': 'pyramid_distance_a_sbc',
    'tikz-g11-perp-lines-cube': 'cube_perp_lines_model',

    // 7. Lăng trụ, Hộp & Đa diện
    'tikz-g7-standing-prism': 'prism_triangular',
    'tikz-g11-parallel-planes-prism': 'prism_triangular',
    'tikz-g7-box-cube': 'cube_box',
    'tikz-g11-volume-pyramid-prism': 'pyramid_quad_sa',
    'tikz-g8-pyramid': 'pyramid_regular_so',
    'tikz-g11-pyramid-structure': 'pyramid_quad_sa',
    'tikz-g11-4points-tetra': 'tetra_sa',
    'tikz-g11-line-on-face-tetra': 'tetra_sa',
    'tikz-g11-l10-theory-axioms': 'tetra_sa',
    'tikz-g12-c2-box-rule': 'box_vector_rule_model',

    // 8. Tròn xoay
    'tikz-g9-cylinder': 'cylinder_round',
    'tikz-g9-cone': 'cone_round',
    'tikz-g9-sphere': 'sphere_round',

    // 9. Oxyz
    'tikz-g12-c5-cross-product': 'cross_product_oxyz_model',
    'tikz-g12-c5-sphere-equation': 'oxyz_sphere_model'
  };

  window.mapTo3DModelKey = function(dId, title, qText) {
    const id = String(dId || '').toLowerCase().trim();
    const t = String(title || '').toLowerCase();
    const q = String(qText || '').toLowerCase();

    // 1. Kiểm tra bảng ánh xạ trực tiếp chuẩn 1-1
    if (EXACT_DIAGRAM_MAP[id]) {
      return EXACT_DIAGRAM_MAP[id];
    }

    // 2. Phân loại chuyên sâu theo nội dung bài toán cụ thể
    if (id.includes('line-plane-intersection') || (q.includes('mn') && q.includes('giao điểm') && q.includes('abcd'))) {
      return 'pyramid_line_plane_intersection';
    }
    if (id.includes('skew') || t.includes('chéo nhau') || q.includes('chéo nhau')) {
      return 'tetra_skew_pq_bc';
    }
    if (id.includes('trapezoid-sk') || (t.includes('hình thang') && t.includes('giao tuyến'))) {
      return 'pyramid_trapezoid_sk';
    }
    if (id.includes('intersection-me') || q.includes('ab ∩ cd = e') || q.includes('giao tuyến me')) {
      return 'pyramid_intersection_me';
    }
    if (id.includes('sd-intersection') || id.includes('intersection-bi') || id.includes('am-so-i')) {
      return 'pyramid_sd_intersection_n';
    }
    if (id.includes('section-abmn') || q.includes('thiết diện abmn')) {
      return 'pyramid_section_abmn';
    }
    if (id.includes('section-mnqp') || (t.includes('thiết diện') && t.includes('hình thang'))) {
      return 'pyramid_section_mnqp';
    }
    if (id.includes('midsegment') || (t.includes('trung điểm') && t.includes('hình bình hành'))) {
      return 'tetra_midsegment_pqrs';
    }
    if (id.includes('thales') || t.includes('thalès')) {
      return 'thales_space_model';
    }
    if (id.includes('desargues') || t.includes('desargues')) {
      return 'desargues_space_model';
    }
    if (id.includes('distance') || t.includes('khoảng cách') || q.includes('d(a, (sbc))')) {
      return 'pyramid_distance_a_sbc';
    }
    if (id.includes('cross-product') || t.includes('tích có hướng')) {
      return 'cross_product_oxyz_model';
    }
    if (id.includes('box-rule') || t.includes('quy tắc hình hộp')) {
      return 'box_vector_rule_model';
    }
    if (id.includes('cube') || id.includes('box') || t.includes('lập phương') || t.includes('hình hộp')) {
      return 'cube_box';
    }
    if (id.includes('cone') || t.includes('nón') || q.includes('hình nón')) {
      return 'cone_round';
    }
    if (id.includes('cylinder') || t.includes('trụ') || q.includes('hình trụ')) {
      return 'cylinder_round';
    }
    if (id.includes('sphere') || t.includes('cầu') || q.includes('mặt cầu')) {
      return 'sphere_round';
    }
    if (id.includes('oxyz') || t.includes('oxyz') || q.includes('toạ độ oxyz')) {
      return 'oxyz_system';
    }
    if (id.includes('prism') || t.includes('lăng trụ') || q.includes('lăng trụ')) {
      return 'prism_triangular';
    }
    if (id.includes('tetra') || t.includes('tứ diện') || q.includes('tứ diện')) {
      return 'tetra_sa';
    }
    if (id.includes('pyramid') || t.includes('chóp') || q.includes('hình chóp')) {
      return 'pyramid_quad_sa';
    }

    return null;
  };

  // ------------------------------------------------------------------------
  // 4. LỚP ĐIỀU KHIỂN HIỂN THỊ CANVAS 3D (SPATIAL 3D CANVAS CONTROLLER)
  // ------------------------------------------------------------------------
  class Spatial3DViewer {
    constructor(canvas, modelKey, options = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.modelKey = modelKey || 'pyramid_quad_sa';
      this.model = MODELS[this.modelKey] || MODELS['pyramid_quad_sa'];

      this.isStudio = !!options.isStudio;
      this.autoRotate = options.autoRotate !== undefined ? options.autoRotate : true;
      this.showFaces = true;
      this.showLabels = true;
      this.showAxes = !!this.model.isOxyz;

      const cam = this.model.camera || {};
      this.yaw = cam.yaw !== undefined ? cam.yaw : -0.65;
      this.pitch = cam.pitch !== undefined ? cam.pitch : 0.35;
      this.dist = cam.dist || 380;
      this.fov = cam.fov || 1.05;

      this.defaultYaw = this.yaw;
      this.defaultPitch = this.pitch;
      this.defaultDist = this.dist;

      this.isDragging = false;
      this.lastMouseX = 0;
      this.lastMouseY = 0;
      this.animId = null;

      this.initCanvasSize();
      this.attachEvents();
      this.startLoop();
    }

    initCanvasSize() {
      const rect = this.canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const w = rect.width > 0 ? rect.width : (this.isStudio ? 850 : 540);
      const h = rect.height > 0 ? rect.height : (this.isStudio ? 600 : 480);

      this.width = w;
      this.height = h;
      this.canvas.width = w * dpr;
      this.canvas.height = h * dpr;
      this.ctx.scale(dpr, dpr);
    }

    setModel(key) {
      if (!MODELS[key]) return;
      this.modelKey = key;
      this.model = MODELS[key];
      const cam = this.model.camera || {};
      this.yaw = cam.yaw !== undefined ? cam.yaw : -0.65;
      this.pitch = cam.pitch !== undefined ? cam.pitch : 0.35;
      this.dist = cam.dist || 380;
      this.fov = cam.fov || 1.05;
      this.defaultYaw = this.yaw;
      this.defaultPitch = this.pitch;
      this.defaultDist = this.dist;
      this.showAxes = !!this.model.isOxyz;
      this.render();
    }

    resetView() {
      this.yaw = this.defaultYaw;
      this.pitch = this.defaultPitch;
      this.dist = this.defaultDist;
      this.render();
    }

    setPreset(name) {
      if (name === 'top') {
        this.pitch = 1.35;
        this.yaw = 0;
      } else if (name === 'front') {
        this.pitch = 0.05;
        this.yaw = 0;
      } else if (name === 'side') {
        this.pitch = 0.15;
        this.yaw = Math.PI / 2;
      }
      this.render();
    }

    attachEvents() {
      const cvs = this.canvas;

      cvs.addEventListener('mousedown', (e) => {
        this.isDragging = true;
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
      });

      window.addEventListener('mousemove', (e) => {
        if (!this.isDragging) return;
        const dx = e.clientX - this.lastMouseX;
        const dy = e.clientY - this.lastMouseY;
        this.yaw += dx * 0.008;
        this.pitch += dy * 0.008;

        const maxPitch = Math.PI / 2 - 0.05;
        if (this.pitch > maxPitch) this.pitch = maxPitch;
        if (this.pitch < -maxPitch) this.pitch = -maxPitch;

        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
        this.render();
      });

      window.addEventListener('mouseup', () => {
        this.isDragging = false;
      });

      cvs.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
          this.isDragging = true;
          this.lastMouseX = e.touches[0].clientX;
          this.lastMouseY = e.touches[0].clientY;
        }
      }, { passive: true });

      cvs.addEventListener('touchmove', (e) => {
        if (!this.isDragging || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - this.lastMouseX;
        const dy = e.touches[0].clientY - this.lastMouseY;
        this.yaw += dx * 0.008;
        this.pitch += dy * 0.008;

        const maxPitch = Math.PI / 2 - 0.05;
        if (this.pitch > maxPitch) this.pitch = maxPitch;
        if (this.pitch < -maxPitch) this.pitch = -maxPitch;

        this.lastMouseX = e.touches[0].clientX;
        this.lastMouseY = e.touches[0].clientY;
        this.render();
      }, { passive: true });

      cvs.addEventListener('touchend', () => {
        this.isDragging = false;
      });

      cvs.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY * 0.25;
        this.dist += delta;
        if (this.dist < 180) this.dist = 180;
        if (this.dist > 750) this.dist = 750;
        this.render();
      }, { passive: false });
    }

    startLoop() {
      const loop = () => {
        if (this.autoRotate && !this.isDragging) {
          this.yaw += 0.006;
          this.render();
        }
        this.animId = requestAnimationFrame(loop);
      };
      this.animId = requestAnimationFrame(loop);
    }

    destroy() {
      if (this.animId) cancelAnimationFrame(this.animId);
    }

    // ----------------------------------------------------------------------
    // HÀM RENDER CHÍNH (CANVAS 3D PIPELINE)
    // ----------------------------------------------------------------------
    render() {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;

      ctx.clearRect(0, 0, w, h);

      // Nền gradient không gian 3D sâu thẳm
      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, '#0f172a');
      bgGrad.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Lưới mặt sàn tọa độ mờ
      this.drawSpatialGrid(ctx, w, h);

      // Biến đổi các đỉnh 3D theo góc quay yaw, pitch
      const projectedMap = {};
      const transformedVertices = {};

      (this.model.vertices || []).forEach(v => {
        let p = { x: v.x, y: v.y, z: v.z };
        p = Math3D.rotY(p, this.yaw);
        p = Math3D.rotX(p, this.pitch);
        transformedVertices[v.id] = p;
        projectedMap[v.id] = Math3D.project(p, w, h, this.dist, this.fov, 0, 15);
      });

      // Nếu là hình khối tròn xoay (Nón, Trụ, Cầu)
      if (this.model.isRoundSolid) {
        this.drawRoundSolids(ctx, w, h, projectedMap, transformedVertices);
      }

      // 1. Vẽ các mặt đa giác (Faces) có đổ màu trong suốt và sắp xếp theo chiều sâu Z
      if (this.showFaces && this.model.faces && this.model.faces.length > 0) {
        this.drawFaces(ctx, projectedMap, transformedVertices);
      }

      // 2. Vẽ các trục Oxyz nếu có
      if (this.showAxes || this.model.isOxyz) {
        this.drawOxyzAxes(ctx, w, h);
      }

      // 3. Vẽ các cạnh (Edges) - Phân định Nét đứt (Dashed) & Nét liền (Solid) & Mũi tên vectơ
      if (this.model.edges && this.model.edges.length > 0) {
        this.drawEdges(ctx, projectedMap, transformedVertices);
      }

      // 4. Ký hiệu góc vuông trong không gian 3D
      if (this.model.rightAngles && this.model.rightAngles.length > 0) {
        this.drawRightAngles(ctx, projectedMap, transformedVertices);
      }

      // 5. Vẽ các đỉnh & Nhãn đỉnh toán học & Badges giải thích
      if (this.showLabels) {
        this.drawVerticesAndLabels(ctx, projectedMap);
      }

      // 6. Thước đo / La bàn góc quay 3D thu nhỏ ở góc
      this.drawCompassMini(ctx, w, h);
    }

    drawSpatialGrid(ctx, w, h) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      const gridSize = 140;
      const steps = 6;
      for (let i = -steps; i <= steps; i++) {
        let p1 = { x: i * (gridSize / steps), y: -60, z: -gridSize };
        let p2 = { x: i * (gridSize / steps), y: -60, z: gridSize };
        p1 = Math3D.rotY(p1, this.yaw);
        p1 = Math3D.rotX(p1, this.pitch);
        p2 = Math3D.rotY(p2, this.yaw);
        p2 = Math3D.rotX(p2, this.pitch);

        const proj1 = Math3D.project(p1, w, h, this.dist, this.fov, 0, 15);
        const proj2 = Math3D.project(p2, w, h, this.dist, this.fov, 0, 15);

        ctx.beginPath();
        ctx.moveTo(proj1.x, proj1.y);
        ctx.lineTo(proj2.x, proj2.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    drawFaces(ctx, projectedMap, transformedVertices) {
      const sortedFaces = this.model.faces.map(f => {
        let avgZ = 0;
        f.v.forEach(vId => {
          if (transformedVertices[vId]) avgZ += transformedVertices[vId].z;
        });
        avgZ /= (f.v.length || 1);
        return { ...f, avgZ };
      }).sort((a, b) => b.avgZ - a.avgZ);

      sortedFaces.forEach(f => {
        ctx.save();
        ctx.beginPath();
        f.v.forEach((vId, idx) => {
          const pt = projectedMap[vId];
          if (!pt) return;
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.closePath();

        ctx.globalAlpha = f.opacity || 0.25;
        ctx.fillStyle = f.color || '#818cf8';
        ctx.fill();

        if (f.strokeColor) {
          ctx.globalAlpha = 0.8;
          ctx.strokeStyle = f.strokeColor;
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }
        ctx.restore();
      });
    }

    drawEdges(ctx, projectedMap, transformedVertices) {
      this.model.edges.forEach(e => {
        if (e.style === 'axis') return;

        const p1 = projectedMap[e.from];
        const p2 = projectedMap[e.to];
        if (!p1 || !p2) return;

        ctx.save();
        ctx.lineWidth = e.width || 2;
        ctx.strokeStyle = e.color || '#cbd5e1';

        if (e.style === 'dashed') {
          ctx.setLineDash([5, 4]);
        } else {
          ctx.setLineDash([]);
        }

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        // Nếu là vectơ, vẽ mũi tên chỉ hướng tại p2
        if (e.isVector) {
          const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
          const headLen = 10;
          ctx.setLineDash([]);
          ctx.fillStyle = e.color || '#cbd5e1';
          ctx.beginPath();
          ctx.moveTo(p2.x, p2.y);
          ctx.lineTo(p2.x - headLen * Math.cos(angle - Math.PI / 6), p2.y - headLen * Math.sin(angle - Math.PI / 6));
          ctx.lineTo(p2.x - headLen * Math.cos(angle + Math.PI / 6), p2.y - headLen * Math.sin(angle + Math.PI / 6));
          ctx.closePath();
          ctx.fill();
        }

        ctx.restore();
      });
    }

    drawRoundSolids(ctx, w, h, projectedMap, transformedVertices) {
      const solid = this.model.isRoundSolid;
      const r = this.model.radius || 75;
      const numPts = 36;

      ctx.save();

      const drawCircleRing = (yLevel, isUpper) => {
        const ringPoints = [];
        for (let i = 0; i < numPts; i++) {
          const theta = (i / numPts) * 2 * Math.PI;
          let p = { x: r * Math.cos(theta), y: yLevel, z: r * Math.sin(theta) };
          p = Math3D.rotY(p, this.yaw);
          p = Math3D.rotX(p, this.pitch);
          ringPoints.push({
            origZ: Math.sin(theta),
            proj: Math3D.project(p, w, h, this.dist, this.fov, 0, 15)
          });
        }

        for (let i = 0; i < numPts; i++) {
          const pA = ringPoints[i];
          const pB = ringPoints[(i + 1) % numPts];

          ctx.beginPath();
          ctx.moveTo(pA.proj.x, pA.proj.y);
          ctx.lineTo(pB.proj.x, pB.proj.y);

          const isBack = this.pitch >= 0 ? (pA.origZ < 0 && pB.origZ < 0) : false;
          if (isBack && !isUpper) {
            ctx.setLineDash([4, 4]);
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 1.5;
          } else {
            ctx.setLineDash([]);
            ctx.strokeStyle = '#4f46e5';
            ctx.lineWidth = 2.2;
          }
          ctx.stroke();
        }
      };

      if (solid === 'cone') {
        drawCircleRing(-50, false);
      } else if (solid === 'cylinder') {
        drawCircleRing(-60, false);
        drawCircleRing(60, true);
      } else if (solid === 'sphere') {
        drawCircleRing(0, false);
        if (this.model.cutDist !== undefined) {
          const cutR = Math.sqrt(r * r - this.model.cutDist * this.model.cutDist);
          ctx.beginPath();
          for (let i = 0; i <= numPts; i++) {
            const theta = (i / numPts) * 2 * Math.PI;
            let p = { x: cutR * Math.cos(theta), y: this.model.cutDist, z: cutR * Math.sin(theta) };
            p = Math3D.rotY(p, this.yaw);
            p = Math3D.rotX(p, this.pitch);
            const proj = Math3D.project(p, w, h, this.dist, this.fov, 0, 15);
            if (i === 0) ctx.moveTo(proj.x, proj.y);
            else ctx.lineTo(proj.x, proj.y);
          }
          ctx.fillStyle = 'rgba(234, 88, 12, 0.25)';
          ctx.fill();
          ctx.strokeStyle = '#ea580c';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        const center = projectedMap['O'];
        if (center) {
          ctx.beginPath();
          ctx.arc(center.x, center.y, r * center.scale, 0, Math.PI * 2);
          ctx.strokeStyle = '#6366f1';
          ctx.lineWidth = 2.2;
          ctx.setLineDash([]);
          ctx.stroke();
        }
      }

      ctx.restore();
    }

    drawOxyzAxes(ctx, w, h) {
      const axisLen = 140;
      const o = Math3D.project(
        Math3D.rotX(Math3D.rotY({ x: 0, y: 0, z: 0 }, this.yaw), this.pitch),
        w, h, this.dist, this.fov, 0, 15
      );

      const axes = [
        { label: 'x', p: { x: axisLen, y: 0, z: 0 }, color: '#ef4444' },
        { label: 'y', p: { x: 0, y: 0, z: axisLen }, color: '#10b981' },
        { label: 'z', p: { x: 0, y: axisLen, z: 0 }, color: '#3b82f6' }
      ];

      axes.forEach(a => {
        let pRot = Math3D.rotY(a.p, this.yaw);
        pRot = Math3D.rotX(pRot, this.pitch);
        const pProj = Math3D.project(pRot, w, h, this.dist, this.fov, 0, 15);

        ctx.save();
        ctx.strokeStyle = a.color;
        ctx.fillStyle = a.color;
        ctx.lineWidth = 2.5;

        ctx.beginPath();
        ctx.moveTo(o.x, o.y);
        ctx.lineTo(pProj.x, pProj.y);
        ctx.stroke();

        const angle = Math.atan2(pProj.y - o.y, pProj.x - o.x);
        ctx.beginPath();
        ctx.moveTo(pProj.x, pProj.y);
        ctx.lineTo(pProj.x - 12 * Math.cos(angle - Math.PI / 6), pProj.y - 12 * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(pProj.x - 12 * Math.cos(angle + Math.PI / 6), pProj.y - 12 * Math.sin(angle + Math.PI / 6));
        ctx.closePath();
        ctx.fill();

        ctx.font = 'bold 15px "Lexend", sans-serif';
        ctx.fillText(a.label, pProj.x + 8 * Math.cos(angle), pProj.y + 8 * Math.sin(angle));
        ctx.restore();
      });
    }

    drawRightAngles(ctx, projectedMap, transformedVertices) {
      ctx.save();
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1.5;

      this.model.rightAngles.forEach(ra => {
        const at = projectedMap[ra.at];
        const p1 = projectedMap[ra.p1];
        const p2 = projectedMap[ra.p2];
        if (!at || !p1 || !p2) return;

        const size = ra.size || 10;
        const v1 = { x: p1.x - at.x, y: p1.y - at.y };
        const v2 = { x: p2.x - at.x, y: p2.y - at.y };
        const len1 = Math.hypot(v1.x, v1.y) || 1;
        const len2 = Math.hypot(v2.x, v2.y) || 1;

        const u1 = { x: (v1.x / len1) * size, y: (v1.y / len1) * size };
        const u2 = { x: (v2.x / len2) * size, y: (v2.y / len2) * size };

        ctx.beginPath();
        ctx.moveTo(at.x + u1.x, at.y + u1.y);
        ctx.lineTo(at.x + u1.x + u2.x, at.y + u1.y + u2.y);
        ctx.lineTo(at.x + u2.x, at.y + u2.y);
        ctx.stroke();

        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(at.x + (u1.x + u2.x) * 0.5, at.y + (u1.y + u2.y) * 0.5, 1.5, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
    }

    drawVerticesAndLabels(ctx, projectedMap) {
      (this.model.vertices || []).forEach(v => {
        const pt = projectedMap[v.id];
        if (!pt) return;

        ctx.save();

        // Chấm tròn đỉnh
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = v.color || '#4f46e5';
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();

        // Nhãn chữ cái (S, A, B, C...)
        if (v.label) {
          ctx.font = 'bold 14px "Be Vietnam Pro", sans-serif';
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
          ctx.shadowBlur = 4;

          let ox = 8;
          let oy = -8;
          if (v.id === 'S' || v.id === 'O1') oy = -14;
          if (v.id === 'A') { ox = -16; oy = 12; }
          if (v.id === 'D') { ox = -14; oy = 14; }
          if (v.id === 'B' || v.id === 'C') { ox = 8; oy = 14; }

          ctx.fillText(v.label, pt.x + ox, pt.y + oy);

          // Nhãn badge giải thích vai trò của đỉnh (nếu có)
          if (v.badge) {
            ctx.font = '10px "Be Vietnam Pro", sans-serif';
            ctx.shadowBlur = 0;
            const textWidth = ctx.measureText(v.badge).width;
            const badgeX = pt.x + ox;
            const badgeY = pt.y + oy + 15;

            ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
            ctx.strokeStyle = v.color || '#f59e0b';
            ctx.lineWidth = 1;
            ctx.beginPath();
            if (ctx.roundRect) {
              ctx.roundRect(badgeX - 4, badgeY - 10, textWidth + 8, 14, 4);
            } else {
              ctx.rect(badgeX - 4, badgeY - 10, textWidth + 8, 14);
            }
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#fde68a';
            ctx.fillText(v.badge, badgeX, badgeY);
          }
        }

        ctx.restore();
      });
    }

    drawCompassMini(ctx, w, h) {
      ctx.save();
      const cx = w - 32;
      const cy = 32;
      const r = 18;

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.6)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const tipX = cx + Math.sin(this.yaw) * 12;
      const tipY = cy - Math.cos(this.yaw) * 12;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(tipX, tipY);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(tipX, tipY, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ef4444';
      ctx.fill();

      ctx.restore();
    }
  }

  // ------------------------------------------------------------------------
  // 5. QUẢN LÝ CÁC CANVAS 3D TRÊN TOÀN TRANG WEB
  // ------------------------------------------------------------------------
  const activeViewers = new Map();
  let studioViewer = null;

  window.init3DCanvas = function(canvasId, modelKey, options) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;

    if (activeViewers.has(canvasId)) {
      activeViewers.get(canvasId).destroy();
    }

    const viewer = new Spatial3DViewer(canvas, modelKey, options);
    activeViewers.set(canvasId, viewer);
    return viewer;
  };

  window.autoInitAll3DCanvases = function() {
    const canvases = document.querySelectorAll('canvas[data-3d-model]');
    canvases.forEach(cvs => {
      const modelKey = cvs.getAttribute('data-3d-model') || 'pyramid_quad_sa';
      if (!cvs.id) {
        cvs.id = 'cvs-3d-' + Math.random().toString(36).substring(2, 9);
      }
      if (!activeViewers.has(cvs.id)) {
        window.init3DCanvas(cvs.id, modelKey, { autoRotate: false });
      }
    });
  };

  // Chuyển đổi giữa chế độ xem 3D Động và 2D SVG
  window.switchDiagramMode = function(cardUid, mode) {
    const pane3D = document.getElementById('pane-3d-' + cardUid);
    const pane2D = document.getElementById('pane-2d-' + cardUid);
    const btn3D = document.getElementById('tab-btn-3d-' + cardUid);
    const btn2D = document.getElementById('tab-btn-2d-' + cardUid);

    if (mode === '3d') {
      if (pane3D) pane3D.classList.remove('hidden');
      if (pane2D) pane2D.classList.add('hidden');
      if (btn3D) {
        btn3D.className = "px-2.5 py-1 text-xs font-bold rounded-lg bg-indigo-600 text-white shadow-xs transition flex items-center gap-1";
      }
      if (btn2D) {
        btn2D.className = "px-2.5 py-1 text-xs font-bold rounded-lg bg-slate-800 text-slate-300 hover:text-white transition flex items-center gap-1";
      }
      if (window.autoInitAll3DCanvases) window.autoInitAll3DCanvases();
    } else {
      if (pane3D) pane3D.classList.add('hidden');
      if (pane2D) pane2D.classList.remove('hidden');
      if (btn3D) {
        btn3D.className = "px-2.5 py-1 text-xs font-bold rounded-lg bg-slate-800 text-slate-300 hover:text-white transition flex items-center gap-1";
      }
      if (btn2D) {
        btn2D.className = "px-2.5 py-1 text-xs font-bold rounded-lg bg-indigo-600 text-white shadow-xs transition flex items-center gap-1";
      }
    }
  };

  // ------------------------------------------------------------------------
  // 6. PHÒNG THÍ NGHIỆM 3D STUDIO MODAL
  // ------------------------------------------------------------------------
  window.openSpatial3DStudio = function(modelKey) {
    const modal = document.getElementById('modal-spatial-3d-studio');
    if (!modal) return;
    modal.classList.remove('hidden');

    const select = document.getElementById('studio-model-select');
    if (select) {
      if (modelKey && select.querySelector(`option[value="${modelKey}"]`)) {
        select.value = modelKey;
      }
    }

    const currentKey = (select && select.value) || modelKey || 'pyramid_line_plane_intersection';
    const canvas = document.getElementById('studio-canvas-3d');
    if (canvas) {
      if (studioViewer) studioViewer.destroy();
      studioViewer = new Spatial3DViewer(canvas, currentKey, { isStudio: true, autoRotate: true });
    }

    window.updateStudioInfo(currentKey);
  };

  window.closeSpatial3DStudioModal = function() {
    const modal = document.getElementById('modal-spatial-3d-studio');
    if (modal) modal.classList.add('hidden');
    if (studioViewer) studioViewer.destroy();
  };

  window.openSpatial3DStudioModal = function(modelKey) {
    window.openSpatial3DStudio(modelKey);
  };

  window.toggleViewerAutoRotate = function(cardUid) {
    const cvsId = 'canvas-' + cardUid;
    const v = activeViewers.get(cvsId);
    if (!v) return;
    v.autoRotate = !v.autoRotate;
    const txt = document.getElementById('txt-rotate-' + cardUid);
    if (txt) txt.innerText = v.autoRotate ? 'Dừng Xoay' : 'Tự Xoay';
    const btn = document.getElementById('btn-rotate-' + cardUid);
    if (btn) {
      btn.classList.toggle('bg-indigo-600', v.autoRotate);
      btn.classList.toggle('text-white', v.autoRotate);
    }
  };

  window.resetViewerCam = function(cardUid) {
    const cvsId = 'canvas-' + cardUid;
    const v = activeViewers.get(cvsId);
    if (v) v.resetView();
  };

  window.setViewerPreset = function(cardUid, preset) {
    const cvsId = 'canvas-' + cardUid;
    const v = activeViewers.get(cvsId);
    if (v) v.setPreset(preset);
  };

  window.onStudioModelChange = function() {
    const select = document.getElementById('studio-model-select');
    if (!select || !studioViewer) return;
    const key = select.value;
    studioViewer.setModel(key);
    window.updateStudioInfo(key);
  };

  window.updateStudioInfo = function(key) {
    const m = MODELS[key] || MODELS['pyramid_quad_sa'];
    const titleEl = document.getElementById('studio-model-title');
    const subEl = document.getElementById('studio-model-subtitle');
    const formEl = document.getElementById('studio-model-formula');
    const descEl = document.getElementById('studio-model-desc');

    if (titleEl) titleEl.innerText = m.title || '';
    if (subEl) subEl.innerText = m.subtitle || '';
    if (formEl) {
      formEl.innerHTML = `$$${m.formula || ''}$$`;
      if (window.renderMathInElement) {
        window.renderMathInElement(formEl, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
          ]
        });
      }
    }
    if (descEl) descEl.innerText = m.desc || '';
  };

  window.toggleStudioAutoRotate = function() {
    if (!studioViewer) return;
    studioViewer.autoRotate = !studioViewer.autoRotate;
    const btn = document.getElementById('studio-btn-rotate');
    if (btn) {
      btn.classList.toggle('bg-indigo-600', studioViewer.autoRotate);
      btn.classList.toggle('text-white', studioViewer.autoRotate);
    }
  };

  window.resetStudioCam = function() {
    if (studioViewer) studioViewer.resetView();
  };

  window.setStudioPreset = function(preset) {
    if (studioViewer) studioViewer.setPreset(preset);
  };

  window.downloadStudioImage = function() {
    const cvs = document.getElementById('studio-canvas-3d');
    if (!cvs) return;
    const link = document.createElement('a');
    link.download = `hinh-hoc-3d-${studioViewer ? studioViewer.modelKey : 'khong-gian'}.png`;
    link.href = cvs.toDataURL('image/png');
    link.click();
  };

  // Khởi động khi tải xong DOM
  document.addEventListener('DOMContentLoaded', function() {
    setTimeout(window.autoInitAll3DCanvases, 500);
  });

  window.SPATIAL_3D_MODELS = MODELS;
})();