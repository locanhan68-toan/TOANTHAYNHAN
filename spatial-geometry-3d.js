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
    // Phép quay quanh trục Y (Yaw - Xoay ngang)
    rotY(p, angle) {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x: p.x * cos + p.z * sin,
        y: p.y,
        z: -p.x * sin + p.z * cos
      };
    },

    // Phép quay quanh trục X (Pitch - Xoay dọc)
    rotX(p, angle) {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x: p.x,
        y: p.y * cos - p.z * sin,
        z: p.y * sin + p.z * cos
      };
    },

    // Phép quay quanh trục Z (Roll)
    rotZ(p, angle) {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x: p.x * cos - p.y * sin,
        y: p.x * sin + p.y * cos,
        z: p.z
      };
    },

    // Chiếu phối cảnh lên mặt phẳng 2D Canvas (Perspective Projection)
    project(p, width, height, cameraDist, fovScale, panX, panY) {
      const camZ = p.z + cameraDist;
      const safeZ = camZ > 20 ? camZ : 20; // Tránh chia cho 0
      const factor = (cameraDist * fovScale) / safeZ;
      return {
        x: width / 2 + (p.x + (panX || 0)) * factor,
        y: height / 2 - (p.y + (panY || 0)) * factor, // Trục Y hướng lên trong không gian
        depth: safeZ,
        scale: factor
      };
    },

    // Tính vectơ pháp tuyến của mặt tam giác (A, B, C)
    normal(a, b, c) {
      const v1 = { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z };
      const v2 = { x: c.x - a.x, y: c.y - a.y, z: c.z - a.z };
      return {
        x: v1.y * v2.z - v1.z * v2.y,
        y: v1.z * v2.x - v1.x * v2.z,
        z: v1.x * v2.y - v1.y * v2.x
      };
    },

    // Tích vô hướng
    dot(u, v) {
      return u.x * v.x + u.y * v.y + u.z * v.z;
    }
  };

  // ------------------------------------------------------------------------
  // 2. KHO MÔ HÌNH HÌNH HỌC 3D CHUẨN SGK (3D MODELS REPOSITORY)
  // ------------------------------------------------------------------------
  const MODELS = {
    // ----------------------------------------------------------------------
    // 1. HÌNH CHÓP TỨ GIÁC S.ABCD (SA VUÔNG GÓC VỚI ĐÁY)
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
        { id: 'O', x: 20,  y: -60, z: 5,   label: 'O', color: '#d97706', badge: 'Tâm đáy' },
        { id: 'H', x: 0,   y: 25,  z: -50, label: 'H', color: '#059669', badge: 'Kẻ AH ⊥ SB' }
      ],
      edges: [
        // Đáy ABCD (AD, AB là nét đứt ở góc nhìn chuẩn)
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'A', to: 'D', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2.2 },

        // Đường cao SA (SA là nét đứt bên trong/sau)
        { from: 'S', to: 'A', style: 'dashed', color: '#dc2626', width: 2.5 },

        // Cạnh bên
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'S', to: 'D', style: 'solid',  color: '#4f46e5', width: 2.2 },

        // Đường chéo đáy và đường cao SO
        { from: 'A', to: 'C', style: 'dashed', color: '#94a3b8', width: 1.4 },
        { from: 'B', to: 'D', style: 'dashed', color: '#94a3b8', width: 1.4 },
        { from: 'S', to: 'O', style: 'dashed', color: '#d97706', width: 1.8 },
        { from: 'A', to: 'H', style: 'dashed', color: '#059669', width: 1.6 }
      ],
      faces: [
        { v: ['S', 'B', 'C'], color: '#818cf8', opacity: 0.22 },
        { v: ['S', 'C', 'D'], color: '#a78bfa', opacity: 0.22 },
        { v: ['A', 'B', 'C', 'D'], color: '#cbd5e1', opacity: 0.28 }
      ],
      rightAngles: [
        { at: 'A', p1: 'S', p2: 'B', size: 12 },
        { at: 'A', p1: 'S', p2: 'D', size: 12 },
        { at: 'H', p1: 'A', p2: 'B', size: 10 }
      ]
    },

    // ----------------------------------------------------------------------
    // 2. HÌNH CHÓP TỨ GIÁC ĐỀU S.ABCD (SO VUÔNG GÓC VỚI ĐÁY)
    // ----------------------------------------------------------------------
    'pyramid_regular_so': {
      id: 'pyramid_regular_so',
      title: 'Hình chóp tứ giác đều S.ABCD (SO ⊥ đáy)',
      subtitle: 'Đáy hình vuông tâm O, các mặt bên tam giác cân',
      formula: 'V = \\frac{1}{3} S_{ABCD} \\cdot h, \\quad SO \\perp (ABCD)',
      desc: 'Hình chóp đều có đường cao SO đi qua tâm O của đáy. Tất cả các cạnh bên bằng nhau và tạo với đáy các góc bằng nhau.',
      camera: { yaw: -0.5, pitch: 0.32, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'S', x: 0,   y: 120, z: 0,   label: 'S', color: '#4f46e5', badge: 'Đỉnh' },
        { id: 'O', x: 0,   y: -60, z: 0,   label: 'O', color: '#dc2626', badge: 'Tâm đáy' },
        { id: 'A', x: -80, y: -60, z: -70, label: 'A', color: '#1e293b' },
        { id: 'B', x: 80,  y: -60, z: -70, label: 'B', color: '#1e293b' },
        { id: 'C', x: 80,  y: -60, z: 70,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -80, y: -60, z: 70,  label: 'D', color: '#1e293b' },
        { id: 'M', x: 80,  y: -60, z: 0,   label: 'M', color: '#059669', badge: 'Trung điểm BC' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'A', to: 'D', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2.2 },

        { from: 'S', to: 'A', style: 'dashed', color: '#6366f1', width: 2 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'S', to: 'D', style: 'solid',  color: '#4f46e5', width: 2.2 },

        { from: 'A', to: 'C', style: 'dashed', color: '#94a3b8', width: 1.4 },
        { from: 'B', to: 'D', style: 'dashed', color: '#94a3b8', width: 1.4 },
        { from: 'S', to: 'O', style: 'dashed', color: '#dc2626', width: 2.5 },
        { from: 'S', to: 'M', style: 'solid',  color: '#059669', width: 1.8 },
        { from: 'O', to: 'M', style: 'dashed', color: '#059669', width: 1.5 }
      ],
      faces: [
        { v: ['S', 'B', 'C'], color: '#818cf8', opacity: 0.22 },
        { v: ['S', 'C', 'D'], color: '#a78bfa', opacity: 0.22 },
        { v: ['S', 'A', 'D'], color: '#60a5fa', opacity: 0.18 },
        { v: ['A', 'B', 'C', 'D'], color: '#cbd5e1', opacity: 0.25 }
      ],
      rightAngles: [
        { at: 'O', p1: 'S', p2: 'M', size: 12 },
        { at: 'M', p1: 'S', p2: 'C', size: 10 }
      ]
    },

    // ----------------------------------------------------------------------
    // 3. TỨ DIỆN / HÌNH CHÓP TAM GIÁC S.ABC (SA ⊥ ĐÁY)
    // ----------------------------------------------------------------------
    'tetra_sa': {
      id: 'tetra_sa',
      title: 'Tứ diện S.ABC (SA ⊥ đáy ABC)',
      subtitle: 'Đáy tam giác ABC, SA là chiều cao hình chóp',
      formula: 'V = \\frac{1}{3} S_{ABC} \\cdot SA, \\quad SA \\perp (ABC)',
      desc: 'Hình chóp tam giác với cạnh bên vuông góc mặt phẳng đáy. Phổ biến trong bài toán tính khoảng cách và góc giữa đường thẳng và mặt phẳng.',
      camera: { yaw: -0.6, pitch: 0.35, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'S', x: -60, y: 110, z: -40, label: 'S', color: '#4f46e5', badge: 'Đỉnh' },
        { id: 'A', x: -60, y: -60, z: -40, label: 'A', color: '#dc2626', badge: 'Chân đ.cao' },
        { id: 'B', x: 80,  y: -60, z: -40, label: 'B', color: '#1e293b' },
        { id: 'C', x: 20,  y: -60, z: 70,  label: 'C', color: '#1e293b' },
        { id: 'M', x: 50,  y: -60, z: 15,  label: 'M', color: '#059669', badge: 'Trung điểm BC' }
      ],
      edges: [
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'C', to: 'A', style: 'solid',  color: '#1e293b', width: 2.2 },

        { from: 'S', to: 'A', style: 'dashed', color: '#dc2626', width: 2.5 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#4f46e5', width: 2.2 },

        { from: 'A', to: 'M', style: 'dashed', color: '#059669', width: 1.5 },
        { from: 'S', to: 'M', style: 'solid',  color: '#059669', width: 1.8 }
      ],
      faces: [
        { v: ['S', 'B', 'C'], color: '#818cf8', opacity: 0.25 },
        { v: ['S', 'C', 'A'], color: '#a78bfa', opacity: 0.2 },
        { v: ['A', 'B', 'C'], color: '#cbd5e1', opacity: 0.28 }
      ],
      rightAngles: [
        { at: 'A', p1: 'S', p2: 'B', size: 12 },
        { at: 'A', p1: 'S', p2: 'C', size: 12 }
      ]
    },

    // ----------------------------------------------------------------------
    // 4. TỨ DIỆN ĐỀU ABCD (CÁC CẠNH BẰNG NHAU)
    // ----------------------------------------------------------------------
    'tetra_regular': {
      id: 'tetra_regular',
      title: 'Khối tứ diện đều ABCD',
      subtitle: '4 mặt là các tam giác đều bằng nhau, cạnh = a',
      formula: 'V = \\frac{a^3\\sqrt{2}}{12}, \\quad R = \\frac{a\\sqrt{6}}{4}',
      desc: 'Tứ diện đều có 4 mặt là tam giác đều, chân đường cao hạ từ một đỉnh trùng với trọng tâm của tam giác đáy đối diện.',
      camera: { yaw: -0.45, pitch: 0.28, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'A', x: 0,   y: 105, z: 0,   label: 'A', color: '#4f46e5', badge: 'Đỉnh' },
        { id: 'H', x: 0,   y: -60, z: 0,   label: 'H', color: '#dc2626', badge: 'Trọng tâm BCD' },
        { id: 'B', x: -80, y: -60, z: -50, label: 'B', color: '#1e293b' },
        { id: 'C', x: 80,  y: -60, z: -50, label: 'C', color: '#1e293b' },
        { id: 'D', x: 0,   y: -60, z: 80,  label: 'D', color: '#1e293b' },
        { id: 'M', x: 40,  y: -60, z: 15,  label: 'M', color: '#059669', badge: 'Trung điểm CD' }
      ],
      edges: [
        { from: 'B', to: 'C', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'D', to: 'B', style: 'solid',  color: '#1e293b', width: 2.2 },

        { from: 'A', to: 'B', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'A', to: 'C', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'A', to: 'D', style: 'solid',  color: '#4f46e5', width: 2.2 },

        { from: 'A', to: 'H', style: 'dashed', color: '#dc2626', width: 2.2 },
        { from: 'B', to: 'M', style: 'dashed', color: '#059669', width: 1.5 },
        { from: 'A', to: 'M', style: 'solid',  color: '#059669', width: 1.8 }
      ],
      faces: [
        { v: ['A', 'C', 'D'], color: '#818cf8', opacity: 0.24 },
        { v: ['A', 'D', 'B'], color: '#a78bfa', opacity: 0.22 },
        { v: ['B', 'C', 'D'], color: '#cbd5e1', opacity: 0.28 }
      ],
      rightAngles: [
        { at: 'H', p1: 'A', p2: 'M', size: 12 }
      ]
    },

    // ----------------------------------------------------------------------
    // 5. HÌNH LĂNG TRỤ ĐỨNG TAM GIÁC ABC.A'B'C'
    // ----------------------------------------------------------------------
    'prism_triangular': {
      id: 'prism_triangular',
      title: 'Hình lăng trụ đứng tam giác ABC.A\'B\'C\'',
      subtitle: 'Các mặt bên là hình chữ nhật, cạnh bên vuông góc đáy',
      formula: 'V = S_{ABC} \\cdot h, \\quad S_{xq} = 2p \\cdot h',
      desc: 'Lăng trụ đứng có các cạnh bên AA\', BB\', CC\' song song và bằng nhau, đồng thời vuông góc với hai đáy (ABC) và (A\'B\'C\').',
      camera: { yaw: -0.55, pitch: 0.32, dist: 380, fov: 1.05 },
      vertices: [
        // Đáy dưới ABC
        { id: 'A',  x: -70, y: -70, z: -40, label: 'A',  color: '#1e293b' },
        { id: 'B',  x: 70,  y: -70, z: -40, label: 'B',  color: '#1e293b' },
        { id: 'C',  x: 10,  y: -70, z: 65,  label: 'C',  color: '#1e293b' },
        // Đáy trên A'B'C'
        { id: 'A1', x: -70, y: 70,  z: -40, label: "A'", color: '#4f46e5' },
        { id: 'B1', x: 70,  y: 70,  z: -40, label: "B'", color: '#4f46e5' },
        { id: 'C1', x: 10,  y: 70,  z: 65,  label: "C'", color: '#4f46e5' }
      ],
      edges: [
        // Đáy dưới
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'C', to: 'A', style: 'solid',  color: '#1e293b', width: 2.2 },

        // Đáy trên
        { from: 'A1', to: 'B1', style: 'solid', color: '#4f46e5', width: 2.2 },
        { from: 'B1', to: 'C1', style: 'solid', color: '#4f46e5', width: 2.2 },
        { from: 'C1', to: 'A1', style: 'solid', color: '#4f46e5', width: 2.2 },

        // Cạnh bên
        { from: 'A', to: 'A1', style: 'dashed', color: '#dc2626', width: 2 },
        { from: 'B', to: 'B1', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'C', to: 'C1', style: 'solid',  color: '#1e293b', width: 2.2 },

        // Đường chéo mặt bên
        { from: 'A1', to: 'B', style: 'dashed', color: '#059669', width: 1.5 }
      ],
      faces: [
        { v: ['B', 'C', 'C1', 'B1'], color: '#818cf8', opacity: 0.25 },
        { v: ['A', 'C', 'C1', 'A1'], color: '#a78bfa', opacity: 0.2 },
        { v: ['A1', 'B1', 'C1'], color: '#60a5fa', opacity: 0.25 },
        { v: ['A', 'B', 'C'], color: '#cbd5e1', opacity: 0.25 }
      ],
      rightAngles: [
        { at: 'A', p1: 'A1', p2: 'B', size: 10 },
        { at: 'B', p1: 'B1', p2: 'C', size: 10 }
      ]
    },

    // ----------------------------------------------------------------------
    // 6. HÌNH LẬP PHƯƠNG & HÌNH HỘP CHỮ NHẬT ABCD.A'B'C'D'
    // ----------------------------------------------------------------------
    'cube_box': {
      id: 'cube_box',
      title: 'Hình hộp chữ nhật / Lập phương ABCD.A\'B\'C\'D\'',
      subtitle: '6 mặt là hình chữ nhật, đường chéo không gian AC\'',
      formula: 'V = a \\cdot b \\cdot c, \\quad d = \\sqrt{a^2 + b^2 + c^2}',
      desc: 'Khối hộp chữ nhật có 8 đỉnh, 12 cạnh và 6 mặt. 4 đường chéo cắt nhau tại tâm O của khối hộp và có độ dài bằng nhau.',
      camera: { yaw: -0.65, pitch: 0.35, dist: 390, fov: 1.05 },
      vertices: [
        // Đáy dưới
        { id: 'A',  x: -65, y: -65, z: -65, label: 'A',  color: '#1e293b' },
        { id: 'B',  x: 65,  y: -65, z: -65, label: 'B',  color: '#1e293b' },
        { id: 'C',  x: 65,  y: -65, z: 65,  label: 'C',  color: '#1e293b' },
        { id: 'D',  x: -65, y: -65, z: 65,  label: 'D',  color: '#1e293b' },
        // Đáy trên
        { id: 'A1', x: -65, y: 65,  z: -65, label: "A'", color: '#4f46e5' },
        { id: 'B1', x: 65,  y: 65,  z: -65, label: "B'", color: '#4f46e5' },
        { id: 'C1', x: 65,  y: 65,  z: 65,  label: "C'", color: '#4f46e5' },
        { id: 'D1', x: -65, y: 65,  z: 65,  label: "D'", color: '#4f46e5' },
        // Tâm khối hộp
        { id: 'O',  x: 0,   y: 0,   z: 0,   label: 'O',  color: '#d97706', badge: 'Tâm hộp' }
      ],
      edges: [
        // Đáy dưới
        { from: 'A', to: 'B', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'A', to: 'D', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'C', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'C', to: 'D', style: 'solid',  color: '#1e293b', width: 2.2 },

        // Cạnh bên
        { from: 'A', to: 'A1', style: 'dashed', color: '#64748b', width: 2 },
        { from: 'B', to: 'B1', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'C', to: 'C1', style: 'solid',  color: '#1e293b', width: 2.2 },
        { from: 'D', to: 'D1', style: 'solid',  color: '#1e293b', width: 2.2 },

        // Đáy trên
        { from: 'A1', to: 'B1', style: 'solid', color: '#4f46e5', width: 2.2 },
        { from: 'B1', to: 'C1', style: 'solid', color: '#4f46e5', width: 2.2 },
        { from: 'C1', to: 'D1', style: 'solid', color: '#4f46e5', width: 2.2 },
        { from: 'D1', to: 'A1', style: 'solid', color: '#4f46e5', width: 2.2 },

        // Đường chéo không gian AC'
        { from: 'A', to: 'C1', style: 'dashed', color: '#dc2626', width: 2.4 },
        { from: 'B', to: 'D',  style: 'dashed', color: '#059669', width: 1.5 }
      ],
      faces: [
        { v: ['B', 'C', 'C1', 'B1'], color: '#818cf8', opacity: 0.22 },
        { v: ['C', 'D', 'D1', 'C1'], color: '#a78bfa', opacity: 0.22 },
        { v: ['A1', 'B1', 'C1', 'D1'], color: '#60a5fa', opacity: 0.24 },
        { v: ['A', 'B', 'C', 'D'], color: '#cbd5e1', opacity: 0.2 }
      ],
      rightAngles: [
        { at: 'A', p1: 'A1', p2: 'B', size: 10 },
        { at: 'B', p1: 'A',  p2: 'C', size: 10 }
      ]
    },

    // ----------------------------------------------------------------------
    // 7. HÌNH NÓN TRÒN XOAY (ĐỈNH S, BÁN KÍNH R, CHIỀU CAO H, ĐƯỜNG SINH L)
    // ----------------------------------------------------------------------
    'cone_round': {
      id: 'cone_round',
      title: 'Hình nón tròn xoay (Đỉnh S, bán kính R, chiều cao h)',
      subtitle: 'Đường sinh l, liên hệ: l² = h² + R²',
      formula: 'V = \\frac{1}{3} \\pi R^2 h, \\quad S_{xq} = \\pi R l, \\quad S_{tp} = \\pi R l + \\pi R^2',
      desc: 'Khi quay tam giác vuông quanh một cạnh góc vuông cố định, đường gấp khúc tạo thành mặt xung quanh của hình nón tròn xoay.',
      camera: { yaw: -0.45, pitch: 0.32, dist: 380, fov: 1.05 },
      isRoundSolid: 'cone',
      radius: 80,
      height: 140,
      vertices: [
        { id: 'S', x: 0,   y: 90,  z: 0,   label: 'S', color: '#4f46e5', badge: 'Đỉnh' },
        { id: 'O', x: 0,   y: -50, z: 0,   label: 'O', color: '#dc2626', badge: 'Tâm đáy' },
        { id: 'A', x: -80, y: -50, z: 0,   label: 'A', color: '#1e293b' },
        { id: 'B', x: 80,  y: -50, z: 0,   label: 'B', color: '#1e293b' }
      ],
      edges: [
        { from: 'S', to: 'O', style: 'dashed', color: '#dc2626', width: 2.2 },
        { from: 'O', to: 'A', style: 'dashed', color: '#059669', width: 2 },
        { from: 'O', to: 'B', style: 'dashed', color: '#059669', width: 2 },
        { from: 'S', to: 'A', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'S', to: 'B', style: 'solid',  color: '#4f46e5', width: 2.2 }
      ],
      faces: [],
      rightAngles: [
        { at: 'O', p1: 'S', p2: 'B', size: 12 }
      ]
    },

    // ----------------------------------------------------------------------
    // 8. HÌNH TRỤ TRÒN XOAY (HAI ĐÁY TÂM O, O')
    // ----------------------------------------------------------------------
    'cylinder_round': {
      id: 'cylinder_round',
      title: 'Hình trụ tròn xoay (Trục OO\', bán kính R, chiều cao h)',
      subtitle: 'Đường sinh l = h song song với trục',
      formula: 'V = \\pi R^2 h, \\quad S_{xq} = 2\\pi R h, \\quad S_{tp} = 2\\pi R h + 2\\pi R^2',
      desc: 'Khi quay hình chữ nhật quanh một cạnh cố định, hình tạo thành là hình trụ tròn xoay với hai đáy là hình tròn bằng nhau.',
      camera: { yaw: -0.45, pitch: 0.32, dist: 380, fov: 1.05 },
      isRoundSolid: 'cylinder',
      radius: 75,
      height: 120,
      vertices: [
        { id: 'O1', x: 0,   y: 60,  z: 0,   label: "O'", color: '#4f46e5', badge: 'Tâm đáy trên' },
        { id: 'O',  x: 0,   y: -60, z: 0,   label: 'O',  color: '#dc2626', badge: 'Tâm đáy dưới' },
        { id: 'A',  x: -75, y: -60, z: 0,   label: 'A',  color: '#1e293b' },
        { id: 'B',  x: 75,  y: -60, z: 0,   label: 'B',  color: '#1e293b' },
        { id: 'A1', x: -75, y: 60,  z: 0,   label: "A'", color: '#1e293b' },
        { id: 'B1', x: 75,  y: 60,  z: 0,   label: "B'", color: '#1e293b' }
      ],
      edges: [
        { from: 'O1', to: 'O',  style: 'dashed', color: '#dc2626', width: 2.2 },
        { from: 'O',  to: 'B',  style: 'dashed', color: '#059669', width: 1.8 },
        { from: 'O1', to: 'B1', style: 'solid',  color: '#059669', width: 1.8 },
        { from: 'A',  to: 'A1', style: 'solid',  color: '#4f46e5', width: 2.2 },
        { from: 'B',  to: 'B1', style: 'solid',  color: '#4f46e5', width: 2.2 }
      ],
      faces: [],
      rightAngles: [
        { at: 'O', p1: 'O1', p2: 'B', size: 12 }
      ]
    },

    // ----------------------------------------------------------------------
    // 9. MẶT CẦU & THIẾT DIỆN CẮT BỞI MẶT PHẲNG
    // ----------------------------------------------------------------------
    'sphere_round': {
      id: 'sphere_round',
      title: 'Mặt cầu tâm O bán kính R & Mặt phẳng cắt tạo thiết diện',
      subtitle: 'Bán kính thiết diện: r = √(R² - d²), với d = d(O, (P))',
      formula: 'V = \\frac{4}{3} \\pi R^3, \\quad S = 4\\pi R^2, \\quad r = \\sqrt{R^2 - d^2}',
      desc: 'Mặt phẳng cắt mặt cầu tâm O bán kính R tại khoảng cách d < R tạo thành đường tròn thiết diện có bán kính r.',
      camera: { yaw: -0.4, pitch: 0.28, dist: 380, fov: 1.05 },
      isRoundSolid: 'sphere',
      radius: 80,
      cutDist: 35,
      vertices: [
        { id: 'O', x: 0,  y: 0,   z: 0,  label: 'O', color: '#dc2626', badge: 'Tâm cầu' },
        { id: 'H', x: 0,  y: 35,  z: 0,  label: 'H', color: '#4f46e5', badge: 'Tâm thiết diện' },
        { id: 'M', x: 68, y: 35,  z: 0,  label: 'M', color: '#059669', badge: 'Điểm trên đường tròn' }
      ],
      edges: [
        { from: 'O', to: 'H', style: 'dashed', color: '#4f46e5', width: 2.2 },
        { from: 'H', to: 'M', style: 'dashed', color: '#059669', width: 2 },
        { from: 'O', to: 'M', style: 'dashed', color: '#dc2626', width: 2.4 }
      ],
      faces: [],
      rightAngles: [
        { at: 'H', p1: 'O', p2: 'M', size: 10 }
      ]
    },

    // ----------------------------------------------------------------------
    // 10. HỆ TRỤC TỌA ĐỘ KHÔNG GIAN OXYZ (TOÁN 12)
    // ----------------------------------------------------------------------
    'oxyz_system': {
      id: 'oxyz_system',
      title: 'Hệ toạ độ không gian Oxyz & Tọa độ điểm M(x, y, z)',
      subtitle: 'Ba trục Ox, Oy, Oz đôi một vuông góc tại gốc O',
      formula: '\\vec{OM} = x\\vec{i} + y\\vec{j} + z\\vec{k}, \\quad OM = \\sqrt{x^2 + y^2 + z^2}',
      desc: 'Điểm M(x, y, z) được xác định thông qua hình chiếu vuông góc lên 3 trục tọa độ Ox, Oy, Oz và các mặt phẳng tọa độ (Oxy), (Oyz), (Ozx).',
      camera: { yaw: -0.65, pitch: 0.35, dist: 380, fov: 1.05 },
      isOxyz: true,
      vertices: [
        { id: 'O',  x: 0,   y: 0,   z: 0,   label: 'O',  color: '#dc2626', badge: 'Gốc (0,0,0)' },
        { id: 'Mx', x: 70,  y: 0,   z: 0,   label: 'Mx', color: '#dc2626' },
        { id: 'My', x: 0,   y: 0,   z: 80,  label: 'My', color: '#059669' },
        { id: 'Mz', x: 0,   y: 90,  z: 0,   label: 'Mz', color: '#2563eb' },
        { id: 'Mxy',x: 70,  y: 0,   z: 80,  label: "M'", color: '#d97706', badge: 'Hình chiếu lên (Oxy)' },
        { id: 'M',  x: 70,  y: 90,  z: 80,  label: 'M(x,y,z)', color: '#4f46e5', badge: 'Điểm M' }
      ],
      edges: [
        // Trục tọa độ
        { from: 'O', to: 'X_MAX', style: 'axis', color: '#dc2626', width: 2.6, axisLabel: 'x' },
        { from: 'O', to: 'Y_MAX', style: 'axis', color: '#059669', width: 2.6, axisLabel: 'y' },
        { from: 'O', to: 'Z_MAX', style: 'axis', color: '#2563eb', width: 2.6, axisLabel: 'z' },

        // Hình hộp hình chiếu của điểm M
        { from: 'O',  to: 'Mx',  style: 'dashed', color: '#dc2626', width: 1.8 },
        { from: 'O',  to: 'My',  style: 'dashed', color: '#059669', width: 1.8 },
        { from: 'O',  to: 'Mz',  style: 'dashed', color: '#2563eb', width: 1.8 },
        { from: 'Mx', to: 'Mxy', style: 'dashed', color: '#64748b', width: 1.5 },
        { from: 'My', to: 'Mxy', style: 'dashed', color: '#64748b', width: 1.5 },
        { from: 'Mxy',to: 'M',   style: 'dashed', color: '#4f46e5', width: 2.2 },
        { from: 'Mz', to: 'M',   style: 'dashed', color: '#64748b', width: 1.5 },
        { from: 'O',  to: 'M',   style: 'solid',  color: '#4f46e5', width: 2.5 }
      ],
      faces: [
        { v: ['O', 'Mx', 'Mxy', 'My'], color: '#f59e0b', opacity: 0.18 }
      ],
      rightAngles: [
        { at: 'O', p1: 'Mx', p2: 'Mz', size: 12 },
        { at: 'O', p1: 'My', p2: 'Mz', size: 12 }
      ]
    },

    // ----------------------------------------------------------------------
    // 11. HÌNH CHÓP S.ABCD CÓ MẶT PHẲNG THIẾT DIỆN (MNP) CẮT QUA CÁC CẠNH
    // ----------------------------------------------------------------------
    'spatial_cross_section': {
      id: 'spatial_cross_section',
      title: 'Thiết diện cắt hình chóp S.ABCD bởi mặt phẳng (MNP)',
      subtitle: 'Xác định giao tuyến và hình đa giác thiết diện',
      formula: '(MNP) \\cap (SAB) = MN, \\ (MNP) \\cap (SBC) = NP, \\dots',
      desc: 'Thiết diện là đa giác tạo bởi các đoạn giao tuyến của mặt phẳng cắt với các mặt của hình chóp. Nổi bật với mặt phẳng thiết diện màu hổ phách.',
      camera: { yaw: -0.6, pitch: 0.35, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'S', x: 0,   y: 110, z: 0,   label: 'S', color: '#4f46e5' },
        { id: 'A', x: -80, y: -60, z: -60, label: 'A', color: '#1e293b' },
        { id: 'B', x: 80,  y: -60, z: -60, label: 'B', color: '#1e293b' },
        { id: 'C', x: 100, y: -60, z: 60,  label: 'C', color: '#1e293b' },
        { id: 'D', x: -60, y: -60, z: 60,  label: 'D', color: '#1e293b' },

        // Các đỉnh thiết diện M, N, P, Q
        { id: 'M', x: -40, y: 25,  z: -30, label: 'M', color: '#d97706', badge: 'M ∈ SA' },
        { id: 'N', x: 40,  y: 25,  z: -30, label: 'N', color: '#d97706', badge: 'N ∈ SB' },
        { id: 'P', x: 60,  y: -10, z: 35,  label: 'P', color: '#d97706', badge: 'P ∈ SC' },
        { id: 'Q', x: -35, y: -10, z: 35,  label: 'Q', color: '#d97706', badge: 'Q ∈ SD' }
      ],
      edges: [
        // Cạnh chóp
        { from: 'A', to: 'B', style: 'dashed', color: '#94a3b8', width: 1.8 },
        { from: 'A', to: 'D', style: 'solid',  color: '#64748b', width: 1.8 },
        { from: 'B', to: 'C', style: 'solid',  color: '#64748b', width: 1.8 },
        { from: 'C', to: 'D', style: 'solid',  color: '#64748b', width: 1.8 },

        { from: 'S', to: 'A', style: 'dashed', color: '#6366f1', width: 1.8 },
        { from: 'S', to: 'B', style: 'solid',  color: '#6366f1', width: 2 },
        { from: 'S', to: 'C', style: 'solid',  color: '#6366f1', width: 2 },
        { from: 'S', to: 'D', style: 'solid',  color: '#6366f1', width: 2 },

        // Đa giác thiết diện MNPQ nổi bật màu cam hổ phách
        { from: 'M', to: 'N', style: 'dashed', color: '#ea580c', width: 2.8 },
        { from: 'N', to: 'P', style: 'solid',  color: '#ea580c', width: 3 },
        { from: 'P', to: 'Q', style: 'solid',  color: '#ea580c', width: 3 },
        { from: 'Q', to: 'M', style: 'solid',  color: '#ea580c', width: 3 }
      ],
      faces: [
        // Mặt phẳng thiết diện tô màu sáng rõ ràng
        { v: ['M', 'N', 'P', 'Q'], color: '#f97316', opacity: 0.45, strokeColor: '#c2410c' },
        { v: ['S', 'B', 'C'], color: '#818cf8', opacity: 0.15 },
        { v: ['S', 'C', 'D'], color: '#a78bfa', opacity: 0.15 }
      ]
    },

    // ----------------------------------------------------------------------
    // 12. GÓC GIỮA ĐƯỜNG THẲNG VÀ MẶT PHẲNG (HÌNH CHIẾU VUÔNG GÓC)
    // ----------------------------------------------------------------------
    'spatial_angle_dist': {
      id: 'spatial_angle_dist',
      title: 'Góc giữa đường thẳng d và mặt phẳng (P)',
      subtitle: 'Góc giữa d và hình chiếu d\' của nó trên (P): góc (d, (P)) = ∠SMH',
      formula: '\\sin \\varphi = \\frac{SH}{SM}, \\quad SH \\perp (P)',
      desc: 'Để xác định góc giữa đường thẳng d và mp (P): Tìm giao điểm M của d với (P), lấy S trên d, hạ SH vuông góc với (P). Khi đó góc cần tìm là góc ∠SMH.',
      camera: { yaw: -0.55, pitch: 0.32, dist: 380, fov: 1.05 },
      vertices: [
        { id: 'S',  x: -40, y: 90,  z: -20, label: 'S', color: '#4f46e5', badge: 'Điểm trên d' },
        { id: 'H',  x: -40, y: -40, z: -20, label: 'H', color: '#dc2626', badge: 'Hình chiếu SH ⊥ (P)' },
        { id: 'M',  x: 60,  y: -40, z: 40,  label: 'M', color: '#059669', badge: 'Giao điểm d ∩ (P)' },
        // 4 góc của mặt phẳng (P)
        { id: 'P1', x: -100,y: -40, z: -70, label: '',  color: '#94a3b8' },
        { id: 'P2', x: 100, y: -40, z: -70, label: '',  color: '#94a3b8' },
        { id: 'P3', x: 120, y: -40, z: 80,  label: '',  color: '#94a3b8' },
        { id: 'P4', x: -80, y: -40, z: 80,  label: '',  color: '#94a3b8' }
      ],
      edges: [
        // Viền mặt phẳng (P)
        { from: 'P1', to: 'P2', style: 'solid', color: '#cbd5e1', width: 2 },
        { from: 'P2', to: 'P3', style: 'solid', color: '#cbd5e1', width: 2 },
        { from: 'P3', to: 'P4', style: 'solid', color: '#cbd5e1', width: 2 },
        { from: 'P4', to: 'P1', style: 'solid', color: '#cbd5e1', width: 2 },

        // Đường thẳng d nối S và M
        { from: 'S', to: 'M', style: 'solid',  color: '#4f46e5', width: 3 },

        // Chiều cao SH vuông góc mặt phẳng
        { from: 'S', to: 'H', style: 'dashed', color: '#dc2626', width: 2.5 },

        // Hình chiếu HM trên mặt phẳng (P)
        { from: 'H', to: 'M', style: 'dashed', color: '#059669', width: 2.2 }
      ],
      faces: [
        { v: ['P1', 'P2', 'P3', 'P4'], color: '#e0e7ff', opacity: 0.35, strokeColor: '#94a3b8' },
        { v: ['S', 'H', 'M'], color: '#fef08a', opacity: 0.35, strokeColor: '#ca8a04' }
      ],
      rightAngles: [
        { at: 'H', p1: 'S', p2: 'M', size: 12 }
      ]
    }
  };

  // ------------------------------------------------------------------------
  // 3. MÁY VẼ 3D TƯƠNG TÁC (INTERACTIVE 3D VIEWER CONTROLLER)
  // ------------------------------------------------------------------------
  class Dynamic3DViewer {
    constructor(canvas, modelConfig, options) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.model = JSON.parse(JSON.stringify(modelConfig));
      this.options = options || {};

      // Góc nhìn mặc định
      const defCam = this.model.camera || { yaw: -0.6, pitch: 0.35, dist: 380, fov: 1.05 };
      this.yaw = defCam.yaw;
      this.pitch = defCam.pitch;
      this.dist = defCam.dist;
      this.fov = defCam.fov || 1.0;
      this.initCam = { ...defCam };

      // Trạng thái tương tác
      this.isDragging = false;
      this.lastMouseX = 0;
      this.lastMouseY = 0;
      this.isAutoRotating = Boolean(this.options.autoRotate);
      this.showFaces = this.options.showFaces !== false;
      this.showLabels = this.options.showLabels !== false;
      this.showAxes = Boolean(this.options.showAxes || this.model.isOxyz);
      this.rafId = null;

      this.initCanvasSize();
      this.bindEvents();
      this.render();

      if (this.isAutoRotating) {
        this.startAnimationLoop();
      }
    }

    initCanvasSize() {
      const rect = this.canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const w = rect.width || this.canvas.width || 360;
      const h = rect.height || this.canvas.height || 260;

      this.canvas.width = Math.floor(w * dpr);
      this.canvas.height = Math.floor(h * dpr);
      this.width = w;
      this.height = h;
      this.ctx.scale(dpr, dpr);
    }

    bindEvents() {
      const c = this.canvas;

      // Mouse Drag
      c.addEventListener('mousedown', (e) => {
        this.isDragging = true;
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
        c.style.cursor = 'grabbing';
      });

      window.addEventListener('mousemove', (e) => {
        if (!this.isDragging) return;
        const dx = e.clientX - this.lastMouseX;
        const dy = e.clientY - this.lastMouseY;
        this.yaw += dx * 0.01;
        this.pitch += dy * 0.01;

        // Giới hạn pitch tránh lật ngược camera
        this.pitch = Math.max(-1.4, Math.min(1.4, this.pitch));

        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
        this.render();
      });

      window.addEventListener('mouseup', () => {
        if (this.isDragging) {
          this.isDragging = false;
          c.style.cursor = 'grab';
        }
      });

      // Mouse Wheel Zoom
      c.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY > 0 ? 0.92 : 1.08;
        this.fov = Math.max(0.5, Math.min(2.5, this.fov * delta));
        this.render();
      }, { passive: false });

      // Touch Events for Mobile / Tablet
      let touchDist = 0;
      c.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
          this.isDragging = true;
          this.lastMouseX = e.touches[0].clientX;
          this.lastMouseY = e.touches[0].clientY;
        } else if (e.touches.length === 2) {
          touchDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
        }
      });

      c.addEventListener('touchmove', (e) => {
        if (this.isDragging && e.touches.length === 1) {
          e.preventDefault();
          const dx = e.touches[0].clientX - this.lastMouseX;
          const dy = e.touches[0].clientY - this.lastMouseY;
          this.yaw += dx * 0.012;
          this.pitch += dy * 0.012;
          this.pitch = Math.max(-1.4, Math.min(1.4, this.pitch));
          this.lastMouseX = e.touches[0].clientX;
          this.lastMouseY = e.touches[0].clientY;
          this.render();
        } else if (e.touches.length === 2) {
          e.preventDefault();
          const newDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          if (touchDist > 0) {
            const factor = newDist / touchDist;
            this.fov = Math.max(0.5, Math.min(2.5, this.fov * (factor > 1 ? 1.03 : 0.97)));
            this.render();
          }
          touchDist = newDist;
        }
      }, { passive: false });

      c.addEventListener('touchend', () => {
        this.isDragging = false;
        touchDist = 0;
      });

      // Double click to reset
      c.addEventListener('dblclick', () => {
        this.resetView();
      });
    }

    startAnimationLoop() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      const loop = () => {
        if (this.isAutoRotating && !this.isDragging) {
          this.yaw += 0.008;
          this.render();
        }
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }

    stopAnimationLoop() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    toggleAutoRotate() {
      this.isAutoRotating = !this.isAutoRotating;
      if (this.isAutoRotating && !this.rafId) {
        this.startAnimationLoop();
      }
      return this.isAutoRotating;
    }

    resetView() {
      this.yaw = this.initCam.yaw;
      this.pitch = this.initCam.pitch;
      this.dist = this.initCam.dist;
      this.fov = this.initCam.fov || 1.0;
      this.render();
    }

    setPerspectivePreset(preset) {
      if (preset === 'top') {
        this.pitch = 1.35;
        this.yaw = 0;
      } else if (preset === 'front') {
        this.pitch = 0.05;
        this.yaw = 0;
      } else if (preset === 'side') {
        this.pitch = 0.05;
        this.yaw = Math.PI / 2;
      } else {
        // default perspective
        this.resetView();
        return;
      }
      this.render();
    }

    // ----------------------------------------------------------------------
    // HÀM RENDER CHÍNH (CANVAS 3D PIPELINE)
    // ----------------------------------------------------------------------
    render() {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;

      ctx.clearRect(0, 0, w, h);

      // Nền gradient không gian 3D hiện đại
      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, '#0f172a');
      bgGrad.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Lưới mặt sàn tọa độ mờ tạo cảm giác không gian
      this.drawSpatialGrid(ctx, w, h);

      // Biến đổi đỉnh 3D theo góc quay yaw, pitch
      const projectedMap = {};
      const transformedVertices = {};

      (this.model.vertices || []).forEach(v => {
        let p = { x: v.x, y: v.y, z: v.z };
        p = Math3D.rotY(p, this.yaw);
        p = Math3D.rotX(p, this.pitch);
        transformedVertices[v.id] = p;
        projectedMap[v.id] = Math3D.project(p, w, h, this.dist, this.fov);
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

      // 3. Vẽ các cạnh (Edges) - Phân định Nét đứt (Dashed) & Nét liền (Solid)
      if (this.model.edges && this.model.edges.length > 0) {
        this.drawEdges(ctx, projectedMap, transformedVertices);
      }

      // 4. Ký hiệu góc vuông trong không gian 3D
      if (this.model.rightAngles && this.model.rightAngles.length > 0) {
        this.drawRightAngles(ctx, projectedMap, transformedVertices);
      }

      // 5. Vẽ các đỉnh & Nhãn đỉnh toán học (A, B, C, S...)
      if (this.showLabels) {
        this.drawVerticesAndLabels(ctx, projectedMap);
      }

      // 6. Thước đo / La bàn góc quay 3D thu nhỏ ở góc
      this.drawCompassMini(ctx, w, h);
    }

    // Vẽ lưới không gian sàn mờ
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

        const proj1 = Math3D.project(p1, w, h, this.dist, this.fov);
        const proj2 = Math3D.project(p2, w, h, this.dist, this.fov);

        ctx.beginPath();
        ctx.moveTo(proj1.x, proj1.y);
        ctx.lineTo(proj2.x, proj2.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Vẽ các mặt phẳng đa giác với thuật toán Painter (sắp xếp độ sâu Z)
    drawFaces(ctx, projectedMap, transformedVertices) {
      const sortedFaces = this.model.faces.map(f => {
        let avgZ = 0;
        f.v.forEach(vId => {
          if (transformedVertices[vId]) avgZ += transformedVertices[vId].z;
        });
        avgZ /= f.v.length;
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

    // Vẽ các cạnh với chuẩn Nét đứt và Nét liền SGK
    drawEdges(ctx, projectedMap, transformedVertices) {
      this.model.edges.forEach(e => {
        if (e.style === 'axis') return; // Trục tọa độ vẽ riêng

        const p1 = projectedMap[e.from];
        const p2 = projectedMap[e.to];
        if (!p1 || !p2) return;

        ctx.save();
        ctx.lineWidth = e.width || 2;
        ctx.strokeStyle = e.color || '#cbd5e1';

        // Phân loại nét đứt hoặc nét liền
        if (e.style === 'dashed') {
          ctx.setLineDash([5, 4]);
        } else {
          ctx.setLineDash([]);
        }

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
        ctx.restore();
      });
    }

    // Vẽ khối tròn xoay (Nón, Trụ, Cầu)
    drawRoundSolids(ctx, w, h, projectedMap, transformedVertices) {
      const solid = this.model.isRoundSolid;
      const r = this.model.radius || 75;
      const numPts = 36;

      ctx.save();

      // Đáy hình nón hoặc hình trụ
      const drawCircleRing = (yLevel, isUpper) => {
        const ringPoints = [];
        for (let i = 0; i < numPts; i++) {
          const theta = (i / numPts) * 2 * Math.PI;
          let p = { x: r * Math.cos(theta), y: yLevel, z: r * Math.sin(theta) };
          p = Math3D.rotY(p, this.yaw);
          p = Math3D.rotX(p, this.pitch);
          ringPoints.push({
            origZ: Math.sin(theta),
            proj: Math3D.project(p, w, h, this.dist, this.fov)
          });
        }

        // Vẽ cung elip sau (nét đứt) và cung trước (nét liền)
        for (let i = 0; i < numPts; i++) {
          const pA = ringPoints[i];
          const pB = ringPoints[(i + 1) % numPts];

          ctx.beginPath();
          ctx.moveTo(pA.proj.x, pA.proj.y);
          ctx.lineTo(pB.proj.x, pB.proj.y);

          // Cung phía sau (origZ < 0) thì vẽ nét đứt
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
        // Vòng tròn lớn xích đạo
        drawCircleRing(0, false);
        // Vòng tròn thiết diện cắt
        if (this.model.cutDist !== undefined) {
          const cutR = Math.sqrt(r * r - this.model.cutDist * this.model.cutDist);
          // Vẽ thiết diện cắt
          ctx.beginPath();
          for (let i = 0; i <= numPts; i++) {
            const theta = (i / numPts) * 2 * Math.PI;
            let p = { x: cutR * Math.cos(theta), y: this.model.cutDist, z: cutR * Math.sin(theta) };
            p = Math3D.rotY(p, this.yaw);
            p = Math3D.rotX(p, this.pitch);
            const proj = Math3D.project(p, w, h, this.dist, this.fov);
            if (i === 0) ctx.moveTo(proj.x, proj.y);
            else ctx.lineTo(proj.x, proj.y);
          }
          ctx.fillStyle = 'rgba(234, 88, 12, 0.25)';
          ctx.fill();
          ctx.strokeStyle = '#ea580c';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        // Vòng tròn đường bao ngoài mặt cầu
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

    // Vẽ hệ trục Oxyz
    drawOxyzAxes(ctx, w, h) {
      const axisLen = 140;
      const o = Math3D.project(
        Math3D.rotX(Math3D.rotY({ x: 0, y: 0, z: 0 }, this.yaw), this.pitch),
        w, h, this.dist, this.fov
      );

      const axes = [
        { label: 'x', p: { x: axisLen, y: 0, z: 0 }, color: '#ef4444' }, // Trục Ox đỏ
        { label: 'y', p: { x: 0, y: 0, z: axisLen }, color: '#10b981' }, // Trục Oy xanh lá
        { label: 'z', p: { x: 0, y: axisLen, z: 0 }, color: '#3b82f6' }  // Trục Oz xanh dương
      ];

      axes.forEach(a => {
        let pRot = Math3D.rotY(a.p, this.yaw);
        pRot = Math3D.rotX(pRot, this.pitch);
        const pProj = Math3D.project(pRot, w, h, this.dist, this.fov);

        ctx.save();
        ctx.strokeStyle = a.color;
        ctx.fillStyle = a.color;
        ctx.lineWidth = 2.5;

        // Vẽ tia trục
        ctx.beginPath();
        ctx.moveTo(o.x, o.y);
        ctx.lineTo(pProj.x, pProj.y);
        ctx.stroke();

        // Mũi tên trục
        const angle = Math.atan2(pProj.y - o.y, pProj.x - o.x);
        ctx.beginPath();
        ctx.moveTo(pProj.x, pProj.y);
        ctx.lineTo(pProj.x - 12 * Math.cos(angle - Math.PI / 6), pProj.y - 12 * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(pProj.x - 12 * Math.cos(angle + Math.PI / 6), pProj.y - 12 * Math.sin(angle + Math.PI / 6));
        ctx.closePath();
        ctx.fill();

        // Chữ x, y, z
        ctx.font = 'bold 15px "Lexend", sans-serif';
        ctx.fillText(a.label, pProj.x + 8 * Math.cos(angle), pProj.y + 8 * Math.sin(angle));
        ctx.restore();
      });
    }

    // Ký hiệu góc vuông 3D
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

        // Chấm nhỏ giữa góc vuông
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(at.x + (u1.x + u2.x) * 0.5, at.y + (u1.y + u2.y) * 0.5, 1.5, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
    }

    // Vẽ đỉnh và nhãn đỉnh toán học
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

          // Vị trí lệch thông minh tránh che đỉnh
          let ox = 8;
          let oy = -8;
          if (v.id === 'S' || v.id === 'O1') oy = -14;
          if (v.id === 'A') { ox = -16; oy = 12; }
          if (v.id === 'D') { ox = -14; oy = 14; }
          if (v.id === 'B' || v.id === 'C') { ox = 8; oy = 14; }

          ctx.fillText(v.label, pt.x + ox, pt.y + oy);
        }

        ctx.restore();
      });
    }

    // La bàn góc quay 3D mini ở góc màn hình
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

      // Kim chỉ hướng
      const tipX = cx + Math.sin(this.yaw) * 12;
      const tipY = cy - Math.cos(this.yaw) * 12;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(tipX, tipY);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 9px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('3D', cx, cy + 3);

      ctx.restore();
    }
  }

  // ------------------------------------------------------------------------
  // 4. API TẠO VÀ QUẢN LÝ CÁC KHUNG XEM 3D TRÊN GIAO DIỆN
  // ------------------------------------------------------------------------
  window.SPATIAL_3D_REGISTRY = {};

  // Hàm khởi tạo một khung 3D trên Canvas theo ID
  window.initDynamic3DViewer = function(canvasId, modelKey, options) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;

    const modelCfg = MODELS[modelKey] || MODELS['pyramid_quad_sa'];
    const viewer = new Dynamic3DViewer(canvas, modelCfg, options);
    window.SPATIAL_3D_REGISTRY[canvasId] = viewer;
    return viewer;
  };

  // Hàm sinh HTML Card hiển thị 3D động kèm thanh công cụ
  window.createSpatial3DCardHtml = function(modelKey, customTitle, customDesc, uid) {
    const id = uid || ('spatial3d_' + Math.random().toString(36).substring(2, 9));
    const model = MODELS[modelKey] || MODELS['pyramid_quad_sa'];
    const title = customTitle || model.title;
    const desc = customDesc || model.desc;

    return `
      <div id="card-${id}" class="my-3 p-3.5 sm:p-4 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-2xl border-2 border-indigo-500/40 shadow-lg text-white">
        <!-- HEADER 3D CARD -->
        <div class="flex items-center justify-between gap-2 mb-2.5 pb-2.5 border-b border-indigo-500/30">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-8 h-8 rounded-xl bg-indigo-600/80 text-amber-300 flex items-center justify-center font-bold text-xs shrink-0 shadow-xs border border-indigo-400/40">
              <i data-lucide="box" class="w-4 h-4"></i>
            </span>
            <div class="truncate">
              <h4 class="text-xs sm:text-sm font-black text-amber-300 truncate">${title}</h4>
              <p class="text-[11px] text-indigo-200/80 truncate">${model.subtitle || 'Không gian 3D tương tác xoay 360°'}</p>
            </div>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shrink-0">
            3D Động
          </span>
        </div>

        <!-- KHUNG CANVAS 3D INTERACTIVE -->
        <div class="relative w-full h-64 sm:h-72 bg-slate-950 rounded-xl overflow-hidden border border-indigo-500/30 shadow-inner group">
          <canvas id="canvas-${id}" data-3d-model="${modelKey}" class="w-full h-full cursor-grab active:cursor-grabbing block"></canvas>
          
          <!-- HƯỚNG DẪN TƯƠNG TÁC GÓC TRÊN -->
          <div class="absolute top-2 left-2.5 px-2.5 py-1 rounded-lg bg-slate-900/80 backdrop-blur-sm text-[11px] text-slate-300 border border-slate-700/60 pointer-events-none flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition">
            <i data-lucide="move" class="w-3 h-3 text-amber-400 animate-pulse"></i>
            <span>Giữ chuột / vuốt để xoay 360° • Lăn chuột phóng to</span>
          </div>

          <!-- NÚT PHÓNG TO TOÀN MÀN HÌNH 3D STUDIO -->
          <button onclick="window.openSpatial3DStudioModal('${modelKey}')" 
            title="Mở Phòng Thí Nghiệm 3D Động Toàn Màn Hình"
            class="absolute top-2 right-2 px-2.5 py-1.5 rounded-lg bg-indigo-600/90 hover:bg-indigo-500 text-white text-[11px] font-bold shadow-md transition flex items-center gap-1">
            <i data-lucide="maximize-2" class="w-3 h-3 text-amber-300"></i>
            <span>Mở Rộng 3D</span>
          </button>

          <!-- THANH ĐIỀU KHIỂN NHANH DƯỚI ĐÁY CANVAS -->
          <div class="absolute bottom-2 inset-x-2 flex items-center justify-between gap-1.5 px-2 py-1.5 bg-slate-900/85 backdrop-blur-md rounded-xl border border-slate-700/60">
            <div class="flex items-center gap-1">
              <button onclick="window.toggleViewerAutoRotate('${id}')" 
                id="btn-rotate-${id}"
                class="px-2 py-1 bg-white/10 hover:bg-white/20 text-slate-200 text-[10px] font-bold rounded-lg transition flex items-center gap-1">
                <i data-lucide="rotate-cw" class="w-3 h-3 text-amber-400"></i>
                <span id="txt-rotate-${id}">Tự Xoay</span>
              </button>
              <button onclick="window.resetViewerCam('${id}')" 
                class="px-2 py-1 bg-white/10 hover:bg-white/20 text-slate-200 text-[10px] font-bold rounded-lg transition flex items-center gap-1">
                <i data-lucide="refresh-cw" class="w-3 h-3"></i>
                <span>Góc Chuẩn</span>
              </button>
            </div>

            <div class="flex items-center gap-1">
              <button onclick="window.setViewerPreset('${id}', 'top')" 
                title="Nhìn từ đỉnh xuống đáy"
                class="px-1.5 py-1 bg-white/10 hover:bg-white/20 text-slate-300 text-[10px] font-bold rounded-lg transition">
                Nhìn Trên
              </button>
              <button onclick="window.setViewerPreset('${id}', 'front')" 
                title="Nhìn trực diện ngang"
                class="px-1.5 py-1 bg-white/10 hover:bg-white/20 text-slate-300 text-[10px] font-bold rounded-lg transition">
                Trực Diện
              </button>
            </div>
          </div>
        </div>

        <!-- MÔ TẢ & CÔNG THỨC TRỌNG TÂM -->
        <div class="mt-3 space-y-1.5 text-xs">
          <p class="text-indigo-200/90 leading-relaxed">${desc}</p>
          ${model.formula ? `
            <div class="p-2 bg-indigo-950/80 rounded-xl border border-indigo-500/30 text-center font-mono text-amber-300 text-[11px]">
              $${model.formula}$
            </div>
          ` : ''}
        </div>
      </div>
    `;
  };

  // Helper hàm cho các nút điều khiển nhanh
  window.toggleViewerAutoRotate = function(id) {
    const v = window.SPATIAL_3D_REGISTRY['canvas-' + id];
    if (!v) return;
    const isRotating = v.toggleAutoRotate();
    const btnTxt = document.getElementById('txt-rotate-' + id);
    if (btnTxt) btnTxt.innerText = isRotating ? 'Dừng Xoay' : 'Tự Xoay';
  };

  window.resetViewerCam = function(id) {
    const v = window.SPATIAL_3D_REGISTRY['canvas-' + id];
    if (v) v.resetView();
  };

  window.setViewerPreset = function(id, preset) {
    const v = window.SPATIAL_3D_REGISTRY['canvas-' + id];
    if (v) v.setPerspectivePreset(preset);
  };

  // ------------------------------------------------------------------------
  // 5. MÔ ĐUN PHÒNG THÍ NGHIỆM HÌNH HỌC 3D TOÀN MÀN HÌNH (3D STUDIO MODAL)
  // ------------------------------------------------------------------------
  let activeStudioViewer = null;

  window.openSpatial3DStudioModal = function(defaultModelKey) {
    const modal = document.getElementById('modal-spatial-3d-studio');
    if (!modal) return;

    modal.classList.remove('hidden');

    const selectEl = document.getElementById('studio-model-select');
    if (selectEl) {
      if (defaultModelKey && MODELS[defaultModelKey]) {
        selectEl.value = defaultModelKey;
      }
      loadStudioModel(selectEl.value || defaultModelKey || 'pyramid_quad_sa');
    }

    if (window.lucide) lucide.createIcons();
    if (window.renderMathInElement) {
      renderMathInElement(modal, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  };

  window.closeSpatial3DStudioModal = function() {
    const modal = document.getElementById('modal-spatial-3d-studio');
    if (modal) modal.classList.add('hidden');
    if (activeStudioViewer) {
      activeStudioViewer.stopAnimationLoop();
    }
  };

  function loadStudioModel(modelKey) {
    const model = MODELS[modelKey] || MODELS['pyramid_quad_sa'];
    const canvas = document.getElementById('studio-canvas-3d');
    if (!canvas) return;

    // Cập nhật thông tin mô hình
    const titleEl = document.getElementById('studio-model-title');
    const descEl = document.getElementById('studio-model-desc');
    const formulaEl = document.getElementById('studio-model-formula');

    if (titleEl) titleEl.innerText = model.title;
    if (descEl) descEl.innerText = model.desc;
    if (formulaEl) {
      formulaEl.innerHTML = model.formula ? `$${model.formula}$` : '';
      if (window.renderMathInElement) renderMathInElement(formulaEl);
    }

    if (activeStudioViewer) {
      activeStudioViewer.stopAnimationLoop();
    }

    activeStudioViewer = new Dynamic3DViewer(canvas, model, { autoRotate: false });
    window.SPATIAL_3D_REGISTRY['studio-canvas-3d'] = activeStudioViewer;

    // Cập nhật các danh sách đỉnh
    renderStudioVerticesList(model);
  }

  function renderStudioVerticesList(model) {
    const listEl = document.getElementById('studio-vertices-list');
    if (!listEl) return;

    listEl.innerHTML = (model.vertices || []).map(v => `
      <div class="px-2.5 py-1.5 bg-slate-800/80 rounded-lg border border-slate-700/60 flex items-center justify-between text-xs">
        <span class="font-bold text-amber-300 font-mono">${v.label || v.id}</span>
        <span class="text-[11px] text-slate-400 font-mono">(${v.x}, ${v.y}, ${v.z})</span>
        <span class="text-[10px] px-1.5 py-0.5 rounded bg-indigo-900/60 text-indigo-300">${v.badge || 'Đỉnh'}</span>
      </div>
    `).join('');
  }

  window.onStudioModelChange = function() {
    const selectEl = document.getElementById('studio-model-select');
    if (selectEl) {
      loadStudioModel(selectEl.value);
    }
  };

  window.toggleStudioAutoRotate = function() {
    if (!activeStudioViewer) return;
    const isRotating = activeStudioViewer.toggleAutoRotate();
    const btn = document.getElementById('studio-btn-rotate');
    if (btn) {
      btn.className = isRotating 
        ? "px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
        : "px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-xs";
    }
  };

  window.resetStudioCam = function() {
    if (activeStudioViewer) activeStudioViewer.resetView();
  };

  window.setStudioPreset = function(preset) {
    if (activeStudioViewer) activeStudioViewer.setPerspectivePreset(preset);
  };

  window.downloadStudio3DImage = function() {
    const canvas = document.getElementById('studio-canvas-3d');
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = 'hinh-hoc-khong-gian-3d.png';
    a.click();
  };

  // Ánh xạ ID hình vẽ và nội dung câu hỏi sang mô hình 3D động
  window.mapTo3DModelKey = function(dId, title, qText) {
    const id = String(dId || '').toLowerCase();
    const t = String(title || '').toLowerCase();
    const q = String(qText || '').toLowerCase();

    if (id.includes('cone') || t.includes('nón') || q.includes('hình nón')) return 'cone_round';
    if (id.includes('cylinder') || t.includes('trụ') || q.includes('hình trụ')) return 'cylinder_round';
    if (id.includes('sphere') || t.includes('cầu') || q.includes('mặt cầu')) return 'sphere_round';
    if (id.includes('oxyz') || t.includes('oxyz') || q.includes('toạ độ oxyz') || q.includes('vectơ')) return 'oxyz_system';
    if (id.includes('cross-section') || id.includes('section') || t.includes('thiết diện') || q.includes('thiết diện')) return 'spatial_cross_section';
    if (id.includes('angle') || id.includes('dist') || t.includes('góc') || t.includes('khoảng cách')) return 'spatial_angle_dist';
    if (id.includes('prism') || t.includes('lăng trụ') || q.includes('lăng trụ') || q.includes('abc.a\'b\'c\'')) return 'prism_triangular';
    if (id.includes('cube') || id.includes('box') || t.includes('hộp') || t.includes('lập phương') || q.includes('hình hộp') || q.includes('lập phương')) return 'cube_box';
    if (id.includes('trapezoid') || t.includes('hình thang') || q.includes('hình thang')) return 'pyramid_trapezoid';
    if (id.includes('regular') || t.includes('đều') || q.includes('chóp.*đều')) return 'pyramid_regular_so';
    if (id.includes('tetra') || t.includes('tứ diện') || q.includes('tứ diện') || q.includes('s.abc')) return 'tetra_sa';
    if (id.includes('pyramid') || t.includes('chóp') || q.includes('hình chóp') || q.includes('s.abcd')) return 'pyramid_quad_sa';
    return null;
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

  // Tự động quét và kích hoạt tất cả các canvas 3D trên trang
  window.autoInitAll3DCanvases = function() {
    if (typeof document === 'undefined') return;
    document.querySelectorAll('canvas[data-3d-model]').forEach(canvas => {
      if (canvas.getAttribute('data-initialized') === 'true') return;
      const modelKey = canvas.getAttribute('data-3d-model') || 'pyramid_quad_sa';
      canvas.setAttribute('data-initialized', 'true');
      window.initDynamic3DViewer(canvas.id, modelKey, { autoRotate: false });
    });
  };

  // Lắng nghe DOM để tự động kích hoạt canvas 3D khi render động
  if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
    const observer = new MutationObserver(() => {
      window.autoInitAll3DCanvases();
    });
    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
    } else {
      document.addEventListener('DOMContentLoaded', () => {
        observer.observe(document.body, { childList: true, subtree: true });
        window.autoInitAll3DCanvases();
      });
    }
  }

  // Xuất API toàn cục
  window.SPATIAL_3D_MODELS = MODELS;
})();
