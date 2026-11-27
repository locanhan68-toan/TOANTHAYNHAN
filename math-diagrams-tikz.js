// ==========================================================================
// THƯ VIỆN HÌNH VẼ TOÁN HỌC & MÃ NGUỒN TIKZ (CHUẨN LATEX CHO GIÁO VIÊN)
// PHỤC VỤ GIẢNG DẠY VÀ HỌC TẬP TỪ LỚP 6 ĐẾN LỚP 12 (GDPT 2018)
// ==========================================================================

window.MATH_TIKZ_LIBRARY = [
  // ------------------------------------------------------------------------
  // LỚP 6: SỐ HỌC & HÌNH PHẲNG TRỰC QUAN
  // ------------------------------------------------------------------------
  {
    id: "tikz-g6-numberline",
    grade: 6,
    chapterId: "g6-c3",
    lessonId: "g6-c3-l14",
    title: "Trục số và biểu diễn tập hợp số nguyên Z",
    topic: "Số học & Đại số",
    desc: "Biểu diễn số âm, điểm gốc 0, số dương và các điểm đối xứng trên tia số thực.",
    formula: "\\mathbb{Z} = \\{... -3, -2, -1, 0, 1, 2, 3...\\}",
    svg: `<svg viewBox="0 0 600 120" class="w-full h-auto max-h-48 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrow-g6" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#4f46e5"/>
        </marker>
      </defs>
      <line x1="30" y1="60" x2="570" y2="60" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#arrow-g6)"/>
      <!-- Ticks and labels -->
      <g stroke="#334155" stroke-width="1.5">
        <line x1="100" y1="52" x2="100" y2="68"/>
        <line x1="160" y1="52" x2="160" y2="68"/>
        <line x1="220" y1="52" x2="220" y2="68"/>
        <line x1="280" y1="48" x2="280" y2="72" stroke="#dc2626" stroke-width="2.5"/>
        <line x1="340" y1="52" x2="340" y2="68"/>
        <line x1="400" y1="52" x2="400" y2="68"/>
        <line x1="460" y1="52" x2="460" y2="68"/>
        <line x1="520" y1="52" x2="520" y2="68"/>
      </g>
      <!-- Dots -->
      <circle cx="280" cy="60" r="4.5" fill="#dc2626"/>
      <circle cx="160" cy="60" r="4" fill="#2563eb"/>
      <circle cx="400" cy="60" r="4" fill="#2563eb"/>
      <!-- Text labels -->
      <text x="575" y="64" font-size="13" font-weight="bold" fill="#4f46e5" font-style="italic">x</text>
      <text x="100" y="88" font-size="12" font-weight="bold" text-anchor="middle" fill="#64748b">-3</text>
      <text x="160" y="88" font-size="12" font-weight="bold" text-anchor="middle" fill="#2563eb">-2</text>
      <text x="220" y="88" font-size="12" font-weight="bold" text-anchor="middle" fill="#64748b">-1</text>
      <text x="280" y="90" font-size="14" font-weight="black" text-anchor="middle" fill="#dc2626">0</text>
      <text x="340" y="88" font-size="12" font-weight="bold" text-anchor="middle" fill="#64748b">+1</text>
      <text x="400" y="88" font-size="12" font-weight="bold" text-anchor="middle" fill="#2563eb">+2</text>
      <text x="460" y="88" font-size="12" font-weight="bold" text-anchor="middle" fill="#64748b">+3</text>
      <text x="520" y="88" font-size="12" font-weight="bold" text-anchor="middle" fill="#64748b">+4</text>
      <!-- Notes -->
      <text x="190" y="30" font-size="11" font-weight="bold" fill="#2563eb" text-anchor="middle">Chiều âm (-)</text>
      <text x="370" y="30" font-size="11" font-weight="bold" fill="#16a34a" text-anchor="middle">Chiều dương (+)</text>
    </svg>`,
    tikzCode: `% --- TRỤC SỐ THỰC LỚP 6 ---
\\begin{tikzpicture}[>=stealth, scale=1]
  % Trục tọa độ
  \\draw[->, thick, blue!80!black] (-4.5,0) -- (4.5,0) node[right] {$x$};
  % Vạch chia và số
  \\foreach \\x in {-4,-3,-2,-1,0,1,2,3,4} {
    \\draw (\\x, 0.15) -- (\\x, -0.15) node[below=2pt] {$\\x$};
  }
  % Điểm gốc O màu đỏ
  \\filldraw[red] (0,0) circle (2pt) node[above=4pt] {Gốc $O$};
  % Chú thích chiều
  \\node[above, blue] at (2,0.5) {Chiều dương $(+)$};
  \\node[above, red!70!black] at (-2,0.5) {Chiều âm $(-)$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g6-regular-polygon",
    grade: 6,
    chapterId: "g6-c4",
    lessonId: "g6-c4-l18",
    title: "Tam giác đều và Lục giác đều nội tiếp",
    topic: "Hình học phẳng",
    desc: "Hình lục giác đều có 6 cạnh bằng nhau, 6 góc bằng nhau và 3 đường chéo chính cắt nhau tại tâm O.",
    formula: "AB = BC = CD = DE = EF = FA, \\ \\widehat{A} = 120^\\circ",
    svg: `<svg viewBox="0 0 320 260" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Circle reference -->
      <circle cx="160" cy="130" r="90" fill="#f8fafc" stroke="#cbd5e1" stroke-dasharray="4 4" stroke-width="1.5"/>
      <!-- Diagonals -->
      <line x1="70" y1="130" x2="250" y2="130" stroke="#94a3b8" stroke-dasharray="3 3"/>
      <line x1="115" y1="52" x2="205" y2="208" stroke="#94a3b8" stroke-dasharray="3 3"/>
      <line x1="205" y1="52" x2="115" y2="208" stroke="#94a3b8" stroke-dasharray="3 3"/>
      <!-- Hexagon -->
      <polygon points="250,130 205,52 115,52 70,130 115,208 205,208" fill="#e0e7ff" fill-opacity="0.5" stroke="#4f46e5" stroke-width="2.5"/>
      <!-- Center O -->
      <circle cx="160" cy="130" r="3.5" fill="#dc2626"/>
      <text x="160" y="148" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="middle">O</text>
      <!-- Vertices -->
      <circle cx="115" cy="52" r="3" fill="#4f46e5"/><text x="110" y="44" font-size="12" font-weight="bold" fill="#1e1b4b">A</text>
      <circle cx="205" cy="52" r="3" fill="#4f46e5"/><text x="212" y="44" font-size="12" font-weight="bold" fill="#1e1b4b">B</text>
      <circle cx="250" cy="130" r="3" fill="#4f46e5"/><text x="260" y="134" font-size="12" font-weight="bold" fill="#1e1b4b">C</text>
      <circle cx="205" cy="208" r="3" fill="#4f46e5"/><text x="212" y="224" font-size="12" font-weight="bold" fill="#1e1b4b">D</text>
      <circle cx="115" cy="208" r="3" fill="#4f46e5"/><text x="108" y="224" font-size="12" font-weight="bold" fill="#1e1b4b">E</text>
      <circle cx="70" cy="130" r="3" fill="#4f46e5"/><text x="56" y="134" font-size="12" font-weight="bold" fill="#1e1b4b">F</text>
    </svg>`,
    tikzCode: `% --- HÌNH LỤC GIÁC ĐỀU LỚP 6 ---
\\begin{tikzpicture}[scale=1.5]
  \\coordinate (O) at (0,0);
  \\draw[dashed, gray] (O) circle (2cm);
  \\foreach \\x/\\label in {60/B, 120/A, 180/F, 240/E, 300/D, 360/C} {
    \\coordinate (\\label) at (\\x:2cm);
    \\fill (\\label) circle (1.5pt);
    \\node[above right] at (\\label) {$\\label$};
    \\draw[dashed, gray!70] (O) -- (\\label);
  }
  \\draw[thick, indigo!80!black, fill=indigo!10] (A) -- (B) -- (C) -- (D) -- (E) -- (F) -- cycle;
  \\filldraw[red] (O) circle (1.5pt) node[below=2pt] {$O$};
\\end{tikzpicture}`
  },

  // ------------------------------------------------------------------------
  // LỚP 7: ĐƯỜNG THẲNG SONG SONG & TAM GIÁC BẰNG NHAU
  // ------------------------------------------------------------------------
  {
    id: "tikz-g7-parallel",
    grade: 7,
    chapterId: "g7-c3",
    lessonId: "g7-c3-l8",
    title: "Hai đường thẳng song song và các góc tạo bởi cát tuyến",
    topic: "Hình học phẳng",
    desc: "Đường thẳng c cắt hai đường thẳng song song a và b tạo ra các cặp góc so le trong bằng nhau, đồng vị bằng nhau.",
    formula: "a \\parallel b \\implies \\widehat{A_1} = \\widehat{B_3} \\text{ (so le trong)}, \\ \\widehat{A_1} = \\widehat{B_1} \\text{ (đồng vị)}",
    svg: `<svg viewBox="0 0 360 220" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Line a -->
      <line x1="30" y1="65" x2="330" y2="65" stroke="#2563eb" stroke-width="2.5"/>
      <text x="335" y="68" font-size="13" font-weight="bold" fill="#2563eb">a</text>
      <!-- Line b -->
      <line x1="30" y1="155" x2="330" y2="155" stroke="#2563eb" stroke-width="2.5"/>
      <text x="335" y="158" font-size="13" font-weight="bold" fill="#2563eb">b</text>
      <!-- Transversal c -->
      <line x1="100" y1="20" x2="260" y2="200" stroke="#dc2626" stroke-width="2.5"/>
      <text x="268" y="205" font-size="13" font-weight="bold" fill="#dc2626">c</text>
      <!-- Intersection A -->
      <circle cx="140" cy="65" r="4" fill="#1e1b4b"/>
      <text x="122" y="58" font-size="13" font-weight="black" fill="#1e1b4b">A</text>
      <!-- Intersection B -->
      <circle cx="220" cy="155" r="4" fill="#1e1b4b"/>
      <text x="232" y="150" font-size="13" font-weight="black" fill="#1e1b4b">B</text>
      <!-- Arcs for angles -->
      <path d="M 160,65 A 20,20 0 0,1 153,80" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
      <text x="165" y="85" font-size="11" font-weight="bold" fill="#d97706">A₁</text>
      <path d="M 200,155 A 20,20 0 0,1 207,140" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
      <text x="188" y="145" font-size="11" font-weight="bold" fill="#d97706">B₃</text>
      <!-- Legend badge -->
      <rect x="50" y="180" width="160" height="26" rx="6" fill="#fef3c7" stroke="#fde68a"/>
      <text x="130" y="197" font-size="11" font-weight="bold" fill="#92400e" text-anchor="middle">Góc so le trong: Â₁ = B̂₃</text>
    </svg>`,
    tikzCode: `% --- HAI ĐƯỜNG THẲNG SONG SONG LỚP 7 ---
\\begin{tikzpicture}[scale=1]
  % Hai đường thẳng song song a và b
  \\draw[thick, blue] (-2,2) -- (4,2) node[right] {$a$};
  \\draw[thick, blue] (-2,0) -- (4,0) node[right] {$b$};
  % Đường thẳng cắt c
  \\draw[thick, red] (-1,3) -- (3,-1) node[below right] {$c$};
  % Giao điểm A và B
  \\coordinate (A) at (0,2);
  \\coordinate (B) at (2,0);
  \\filldraw[black] (A) circle (1.5pt) node[above left] {$A$};
  \\filldraw[black] (B) circle (1.5pt) node[below right] {$B$};
  % Ký hiệu góc so le trong
  \\draw[orange, thick] (0.4,2) arc (0:-45:0.4);
  \\node at (0.6,1.8) {$A_1$};
  \\draw[orange, thick] (1.6,0) arc (180:135:0.4);
  \\node at (1.4,0.3) {$B_3$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g7-perpendicular-bisector",
    grade: 7,
    chapterId: "g7-c4",
    lessonId: "g7-c4-l13",
    title: "Đường trung trực của đoạn thẳng",
    topic: "Hình học phẳng",
    desc: "Đường trung trực vuông góc với đoạn thẳng tại trung điểm. Mọi điểm nằm trên đường trung trực đều cách đều hai đầu mút.",
    formula: "d \\perp AB \\text{ tại } M, \\ MA = MB \\implies DA = DB, \\ \\forall D \\in d",
    svg: `<svg viewBox="0 0 320 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Segment AB -->
      <line x1="50" y1="160" x2="270" y2="160" stroke="#1e293b" stroke-width="2.5"/>
      <circle cx="50" cy="160" r="4" fill="#1e293b"/><text x="35" y="165" font-size="13" font-weight="bold">A</text>
      <circle cx="270" cy="160" r="4" fill="#1e293b"/><text x="280" y="165" font-size="13" font-weight="bold">B</text>
      <!-- Midpoint M -->
      <circle cx="160" cy="160" r="3.5" fill="#2563eb"/><text x="156" y="180" font-size="12" font-weight="bold" fill="#2563eb">M</text>
      <!-- Equal tick marks on AM and MB -->
      <line x1="103" y1="154" x2="107" y2="166" stroke="#2563eb" stroke-width="2"/>
      <line x1="213" y1="154" x2="217" y2="166" stroke="#2563eb" stroke-width="2"/>
      <!-- Perpendicular line d -->
      <line x1="160" y1="25" x2="160" y2="215" stroke="#4f46e5" stroke-width="2.5"/>
      <text x="168" y="35" font-size="13" font-weight="bold" fill="#4f46e5">d</text>
      <!-- Right angle marker -->
      <path d="M 160,146 L 174,146 L 174,160" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <!-- Arbitrary point D on d -->
      <circle cx="160" cy="70" r="4" fill="#dc2626"/>
      <text x="170" y="75" font-size="13" font-weight="bold" fill="#dc2626">D</text>
      <!-- DA and DB dashed lines -->
      <line x1="160" y1="70" x2="50" y2="160" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="160" y1="70" x2="270" y2="160" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
    </svg>`,
    tikzCode: `% --- ĐƯỜNG TRUNG TRỰC LỚP 7 ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (-2,0);
  \\coordinate (B) at (2,0);
  \\coordinate (M) at (0,0);
  \\coordinate (D) at (0,2.5);
  % Đoạn thẳng AB và trung trực
  \\draw[thick] (A) node[below] {$A$} -- (B) node[below] {$B$};
  \\draw[thick, indigo] (0,-1) -- (0,3.5) node[right] {$d$};
  \\fill (M) circle (1.5pt) node[below right] {$M$};
  \\fill[red] (D) circle (1.5pt) node[above right] {$D$};
  % Nối DA và DB
  \\draw[dashed, red] (D) -- (A);
  \\draw[dashed, red] (D) -- (B);
  % Góc vuông
  \\draw (0,0.3) -| (0.3,0);
  % Ký hiệu đoạn bằng nhau MA = MB
  \\draw (-1, -0.1) -- (-1, 0.1);
  \\draw (1, -0.1) -- (1, 0.1);
\\end{tikzpicture}`
  },

  {
    id: "tikz-g7-box-cube",
    grade: 7,
    chapterId: "g7-c8",
    lessonId: "g7-c8-l30",
    title: "Hình hộp chữ nhật ABCD.A'B'C'D' và Hình lập phương",
    topic: "Hình học không gian",
    desc: "Hình hộp chữ nhật có 6 mặt là hình chữ nhật, 8 đỉnh, 12 cạnh với 3 kích thước dài a, rộng b, cao c.",
    formula: "S_{xq} = 2(a+b)c, \\quad V = a \\cdot b \\cdot c",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Bottom ABCD: A(85,155), B(50,195), C(220,195), D(255,155) -->
      <!-- Top A'B'C'D': A'(85,55), B'(50,95), C'(220,95), D'(255,55) -->
      <polygon points="50,95 220,95 220,195 50,195" fill="#eff6ff" fill-opacity="0.5"/>
      <polygon points="85,55 255,55 220,95 50,95" fill="#e0e7ff" fill-opacity="0.55"/>
      <polygon points="220,95 255,55 255,155 220,195" fill="#dbeafe" fill-opacity="0.45"/>
      <!-- Hidden edges (dashed): A'A, AB, AD -->
      <line x1="85" y1="55" x2="85" y2="155" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="85" y1="155" x2="50" y2="195" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="85" y1="155" x2="255" y2="155" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Space diagonal AC' (dashed red) -->
      <line x1="85" y1="155" x2="220" y2="95" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
      <!-- Visible edges -->
      <polygon points="85,55 255,55 220,95 50,95" fill="none" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="50" y1="95" x2="50" y2="195" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="220" y1="95" x2="220" y2="195" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="255" y1="55" x2="255" y2="155" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="50" y1="195" x2="220" y2="195" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="220" y1="195" x2="255" y2="155" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Vertices & Dimensions -->
      <text x="72" y="155" font-size="12" font-weight="bold" fill="#475569">A</text>
      <text x="34" y="204" font-size="12" font-weight="bold">B</text>
      <text x="222" y="212" font-size="12" font-weight="bold">C</text>
      <text x="263" y="160" font-size="12" font-weight="bold">D</text>
      <text x="72" y="48" font-size="12" font-weight="bold">A'</text>
      <text x="32" y="95" font-size="12" font-weight="bold">B'</text>
      <text x="225" y="92" font-size="12" font-weight="bold">C'</text>
      <text x="262" y="55" font-size="12" font-weight="bold">D'</text>
      <text x="135" y="212" font-size="12" font-weight="black" fill="#2563eb">a</text>
      <text x="245" y="182" font-size="12" font-weight="black" fill="#059669">b</text>
      <text x="264" y="110" font-size="12" font-weight="black" fill="#dc2626">c</text>
    </svg>`,
    tikzCode: `% --- HÌNH HỘP CHỮ NHẬT ABCD.A'B'C'D' LỚP 7 ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (-1,-1);
  \\coordinate (D) at (3.5,0);
  \\coordinate (C) at ($(B)+(D)-(A)$);
  \\coordinate (A') at (0,2.4);
  \\coordinate (B') at ($(B)+(A')-(A)$);
  \\coordinate (C') at ($(C)+(A')-(A)$);
  \\coordinate (D') at ($(D)+(A')-(A)$);
  \\draw[dashed] (A) -- (B) (A) -- (D) (A) -- (A');
  \\draw[dashed, red] (A) -- (C');
  \\draw[thick] (B) -- (C) -- (D) -- (D') -- (A') -- (B') -- (B);
  \\draw[thick] (B') -- (C') -- (D') (C) -- (C');
  \\foreach \\p/\\pos in {A/left, B/below left, C/below right, D/right, A'/above left, B'/left, C'/above right, D'/above right}
    \\fill (\\p) circle (1.3pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g7-standing-prism",
    grade: 7,
    chapterId: "g7-c8",
    lessonId: "g7-c8-l31",
    title: "Hình lăng trụ đứng tam giác ABC.A'B'C'",
    topic: "Hình học không gian",
    desc: "Hai đáy ABC và A'B'C' là hai tam giác song song và bằng nhau, các mặt bên là hình chữ nhật, cạnh bên vuông góc với đáy bằng chiều cao h.",
    formula: "S_{xq} = C_{\\text{đáy}} \\cdot h, \\quad V = S_{\\text{đáy}} \\cdot h",
    svg: `<svg viewBox="0 0 340 245" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Top A'(75,55), B'(155,95), C'(255,55); Bottom A(75,175), B(155,215), C(255,175) -->
      <polygon points="75,55 155,95 255,55" fill="#e0e7ff" fill-opacity="0.6" stroke="#1e293b" stroke-width="2.2"/>
      <polygon points="75,55 155,95 155,215 75,175" fill="#eff6ff" fill-opacity="0.45"/>
      <polygon points="155,95 255,55 255,175 155,215" fill="#dbeafe" fill-opacity="0.45"/>
      <!-- Hidden edge AC (dashed) -->
      <line x1="75" y1="175" x2="255" y2="175" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Visible edges -->
      <line x1="75" y1="55" x2="75" y2="175" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="155" y1="95" x2="155" y2="215" stroke="#4f46e5" stroke-width="2.5"/>
      <line x1="255" y1="55" x2="255" y2="175" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="75" y1="175" x2="155" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="155" y1="215" x2="255" y2="175" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Right angle marker at B -->
      <path d="M 155,201 L 167,196 L 167,210" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <!-- Labels -->
      <circle cx="75" cy="55" r="3.5" fill="#1e293b"/><text x="55" y="55" font-size="12" font-weight="bold">A'</text>
      <circle cx="155" cy="95" r="3.5" fill="#1e293b"/><text x="150" y="85" font-size="12" font-weight="bold">B'</text>
      <circle cx="255" cy="55" r="3.5" fill="#1e293b"/><text x="263" y="55" font-size="12" font-weight="bold">C'</text>
      <circle cx="75" cy="175" r="3.5" fill="#1e293b"/><text x="58" y="180" font-size="12" font-weight="bold">A</text>
      <circle cx="155" cy="215" r="3.5" fill="#1e293b"/><text x="150" y="232" font-size="12" font-weight="bold">B</text>
      <circle cx="255" cy="175" r="3.5" fill="#1e293b"/><text x="263" y="180" font-size="12" font-weight="bold">C</text>
      <text x="163" y="158" font-size="13" font-weight="black" fill="#dc2626">h</text>
    </svg>`,
    tikzCode: `% --- HÌNH LĂNG TRỤ ĐỨNG TAM GIÁC ABC.A'B'C' LỚP 7 ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.6,-0.9);
  \\coordinate (C) at (3.8,0);
  \\coordinate (A') at (0,2.6);
  \\coordinate (B') at (1.6,1.7);
  \\coordinate (C') at (3.8,2.6);
  \\draw[dashed] (A) -- (C);
  \\draw[thick, fill=indigo!10] (A') -- (B') -- (C') -- cycle;
  \\draw[thick] (A) -- (B) -- (C) (A) -- (A') (B) -- (B') node[midway, right, red] {$h$} (C) -- (C');
  \\foreach \\p/\\pos in {A/left, B/below, C/right, A'/above left, B'/above, C'/above right}
    \\fill (\\p) circle (1.3pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  // ------------------------------------------------------------------------
  // LỚP 8: ĐỊNH LÝ THALÈS & HÌNH CHÓP KHÔNG GIAN
  // ------------------------------------------------------------------------
  {
    id: "tikz-g8-thales",
    grade: 8,
    chapterId: "g8-c4",
    lessonId: "g8-c4-l15",
    title: "Định lý Thalès trong tam giác",
    topic: "Hình học phẳng",
    desc: "Một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ.",
    formula: "DE \\parallel BC \\implies \\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC}",
    svg: `<svg viewBox="0 0 340 250" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Triangle ABC -->
      <polygon points="170,30 50,220 290,220" fill="#eff6ff" stroke="#1e293b" stroke-width="2.5"/>
      <!-- Segment DE parallel to BC -->
      <line x1="110" y1="125" x2="230" y2="125" stroke="#dc2626" stroke-width="2.5"/>
      <!-- Vertices -->
      <circle cx="170" cy="30" r="4" fill="#1e293b"/><text x="165" y="20" font-size="13" font-weight="black">A</text>
      <circle cx="50" cy="220" r="4" fill="#1e293b"/><text x="35" y="235" font-size="13" font-weight="black">B</text>
      <circle cx="290" cy="220" r="4" fill="#1e293b"/><text x="298" y="235" font-size="13" font-weight="black">C</text>
      <!-- Points D and E -->
      <circle cx="110" cy="125" r="4" fill="#dc2626"/><text x="88" y="128" font-size="13" font-weight="bold" fill="#dc2626">D</text>
      <circle cx="230" cy="125" r="4" fill="#dc2626"/><text x="238" y="128" font-size="13" font-weight="bold" fill="#dc2626">E</text>
      <!-- Parallel indicator arrows -->
      <path d="M 165,121 L 175,125 L 165,129" fill="none" stroke="#dc2626" stroke-width="2"/>
      <path d="M 165,216 L 175,220 L 165,224" fill="none" stroke="#2563eb" stroke-width="2"/>
      <!-- Label -->
      <text x="170" y="110" font-size="11" font-weight="bold" fill="#dc2626" text-anchor="middle">DE // BC</text>
    </svg>`,
    tikzCode: `% --- ĐỊNH LÝ THALÈS LỚP 8 ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (2,3.5);
  \\coordinate (B) at (0,0);
  \\coordinate (C) at (4.5,0);
  \\coordinate (D) at ($(A)!0.5!(B)$);
  \\coordinate (E) at ($(A)!0.5!(C)$);
  % Vẽ tam giác và đường thẳng song song
  \\draw[thick] (A) node[above] {$A$} -- (B) node[below left] {$B$} -- (C) node[below right] {$C$} -- cycle;
  \\draw[thick, red] (D) node[left] {$D$} -- (E) node[right] {$E$};
  % Ký hiệu mũi tên song song
  \\draw[->, thick, red] (1.9, 1.75) -- (2.1, 1.75);
  \\draw[->, thick, blue] (2.1, 0) -- (2.4, 0);
\\end{tikzpicture}`
  },

  {
    id: "tikz-g8-regular-tri-pyramid",
    grade: 8,
    chapterId: "g8-c10",
    lessonId: "g8-c10-l35",
    title: "Hình chóp tam giác đều S.ABC trong không gian",
    topic: "Hình học không gian",
    desc: "Đáy ABC là tam giác đều, các mặt bên là các tam giác cân bằng nhau, SH là chiều cao hạ xuống trọng tâm H và SM là trung đoạn.",
    formula: "S_{xq} = p \\cdot d, \\quad V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h",
    svg: `<svg viewBox="0 0 340 250" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base ABC: A(65,175), B(165,220), C(275,175); Midpoint M of BC(220,197.5); Centroid H(168,190); Peak S(168,35) -->
      <polygon points="168,35 65,175 165,220" fill="#eef2ff" fill-opacity="0.5"/>
      <polygon points="168,35 165,220 275,175" fill="#e0e7ff" fill-opacity="0.55"/>
      <!-- Hidden lines: AC, AM, SH -->
      <line x1="65" y1="175" x2="275" y2="175" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="65" y1="175" x2="220" y2="198" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="168" y1="35" x2="168" y2="190" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>
      <!-- Slant height SM (emerald) -->
      <line x1="168" y1="35" x2="220" y2="198" stroke="#059669" stroke-width="2.2"/>
      <!-- Visible edges: SA, SB, SC, AB, BC -->
      <line x1="168" y1="35" x2="65" y2="175" stroke="#4f46e5" stroke-width="2.4"/>
      <line x1="168" y1="35" x2="165" y2="220" stroke="#4f46e5" stroke-width="2.4"/>
      <line x1="168" y1="35" x2="275" y2="175" stroke="#4f46e5" stroke-width="2.4"/>
      <line x1="65" y1="175" x2="165" y2="220" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="165" y1="220" x2="275" y2="175" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Right angle at H -->
      <path d="M 168,178 L 179,180 L 179,191" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <!-- Labels -->
      <circle cx="168" cy="35" r="3.5" fill="#4f46e5"/><text x="168" y="22" font-size="13" font-weight="black" text-anchor="middle">S</text>
      <circle cx="65" cy="175" r="3.5" fill="#1e293b"/><text x="48" y="180" font-size="12" font-weight="bold">A</text>
      <circle cx="165" cy="220" r="3.5" fill="#1e293b"/><text x="160" y="238" font-size="12" font-weight="bold">B</text>
      <circle cx="275" cy="175" r="3.5" fill="#1e293b"/><text x="284" y="180" font-size="12" font-weight="bold">C</text>
      <circle cx="168" cy="190" r="3.5" fill="#dc2626"/><text x="152" y="198" font-size="12" font-weight="black" fill="#dc2626">H</text>
      <circle cx="220" cy="198" r="3.5" fill="#059669"/><text x="228" y="210" font-size="12" font-weight="bold" fill="#059669">M</text>
      <text x="155" y="122" font-size="12" font-weight="black" fill="#dc2626">h</text>
      <text x="204" y="125" font-size="12" font-weight="black" fill="#059669">d</text>
    </svg>`,
    tikzCode: `% --- HÌNH CHÓP TAM GIÁC ĐỀU S.ABC LỚP 8 ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.8,-1.1);
  \\coordinate (C) at (4.2,0);
  \\coordinate (M) at ($(B)!0.5!(C)$);
  \\coordinate (H) at ($(A)!0.67!(M)$);
  \\coordinate (S) at ($(H)+(0,3.2)$);
  \\draw[dashed] (A) -- (C) (A) -- (M);
  \\draw[dashed, red, thick] (S) -- (H) node[midway, left] {$h$};
  \\draw[thick, teal] (S) -- (M) node[midway, right] {$d$};
  \\draw[thick] (A) -- (B) -- (C) (S) -- (A) (S) -- (B) (S) -- (C);
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, H/below left, M/below right}
    \\fill (\\p) circle (1.3pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g8-pyramid",
    grade: 8,
    chapterId: "g8-c10",
    lessonId: "g8-c10-l36",
    title: "Hình chóp tứ giác đều trong không gian",
    topic: "Hình học không gian",
    desc: "Đáy là hình vuông, các mặt bên là tam giác cân bằng nhau, chân đường cao H trùng với tâm đáy.",
    formula: "V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h = \\frac{1}{3} a^2 \\cdot h",
    svg: `<svg viewBox="0 0 320 280" class="w-full h-auto max-h-60 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Vertices of base ABCD: A(80,180), B(190,210), C(270,180), D(160,150) -->
      <!-- Peak S(175,30), Center O(175,180) -->
      <polygon points="175,30 80,180 190,210 270,180" fill="#f5f3ff" fill-opacity="0.6"/>
      <!-- Hidden edges (dashed) -->
      <line x1="80" y1="180" x2="160" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="160" y1="150" x2="270" y2="180" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="175" y1="30" x2="160" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Height SO (dashed) -->
      <line x1="175" y1="30" x2="175" y2="180" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
      <!-- Base diagonals (dashed) -->
      <line x1="80" y1="180" x2="270" y2="180" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
      <line x1="190" y1="210" x2="160" y2="150" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
      <!-- Visible edges -->
      <line x1="80" y1="180" x2="190" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="190" y1="210" x2="270" y2="180" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="175" y1="30" x2="80" y2="180" stroke="#4f46e5" stroke-width="2.5"/>
      <line x1="175" y1="30" x2="190" y2="210" stroke="#4f46e5" stroke-width="2.5"/>
      <line x1="175" y1="30" x2="270" y2="180" stroke="#4f46e5" stroke-width="2.5"/>
      <!-- Points & labels -->
      <circle cx="175" cy="30" r="3.5" fill="#4f46e5"/><text x="175" y="18" font-size="13" font-weight="black" text-anchor="middle">S</text>
      <circle cx="80" cy="180" r="3" fill="#1e293b"/><text x="65" y="185" font-size="12" font-weight="bold">A</text>
      <circle cx="190" cy="210" r="3" fill="#1e293b"/><text x="195" y="225" font-size="12" font-weight="bold">B</text>
      <circle cx="270" cy="180" r="3" fill="#1e293b"/><text x="278" y="185" font-size="12" font-weight="bold">C</text>
      <circle cx="160" cy="150" r="3" fill="#94a3b8"/><text x="150" y="146" font-size="12" font-weight="bold">D</text>
      <circle cx="175" cy="180" r="3" fill="#dc2626"/><text x="183" y="176" font-size="11" font-weight="bold" fill="#dc2626">O</text>
    </svg>`,
    tikzCode: `% --- HÌNH CHÓP TỨ GIÁC ĐỀU LỚP 8 ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.5,-1);
  \\coordinate (C) at (4.5,-1);
  \\coordinate (D) at (3,0);
  \\coordinate (O) at (2.25,-0.5);
  \\coordinate (S) at (2.25,3.5);
  % Nét đứt (cạnh khuất)
  \\draw[dashed] (A) -- (D) -- (C);
  \\draw[dashed] (S) -- (D);
  \\draw[dashed, red] (S) -- (O) node[midway, right] {$h$};
  \\draw[dashed, gray] (A) -- (C);
  \\draw[dashed, gray] (B) -- (D);
  % Nét liền (cạnh thấy)
  \\draw[thick] (A) -- (B) -- (C);
  \\draw[thick, indigo] (S) -- (A);
  \\draw[thick, indigo] (S) -- (B);
  \\draw[thick, indigo] (S) -- (C);
  % Nhãn điểm
  \\node[above] at (S) {$S$};
  \\node[left] at (A) {$A$};
  \\node[below] at (B) {$B$};
  \\node[right] at (C) {$C$};
  \\node[above right] at (D) {$D$};
  \\node[below] at (O) {$O$};
\\end{tikzpicture}`
  },

  // ------------------------------------------------------------------------
  // LỚP 9: HỆ THỨC LƯỢNG, ĐƯỜNG TRÒN & ĐỒ THỊ PARABOL
  // ------------------------------------------------------------------------
  {
    id: "tikz-g9-right-triangle",
    grade: 9,
    chapterId: "g9-c4",
    lessonId: "g9-c4-l11",
    title: "Hệ thức lượng trong tam giác vuông",
    topic: "Hình học phẳng",
    desc: "Các hệ thức giữa cạnh góc vuông, cạnh huyền, đường cao và hình chiếu trong tam giác vuông ABC.",
    formula: "b^2 = a \\cdot b', \\ c^2 = a \\cdot c', \\ h^2 = b' \\cdot c', \\ a \\cdot h = b \\cdot c",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Triangle ABC (A is top, B left, C right) -->
      <!-- A(100,40), B(30,170), C(290,170), H(100,170) -->
      <polygon points="100,40 30,170 290,170" fill="#f0fdf4" stroke="#1e293b" stroke-width="2.5"/>
      <!-- Height AH -->
      <line x1="100" y1="40" x2="100" y2="170" stroke="#dc2626" stroke-width="2.2"/>
      <!-- Right angle at A -->
      <path d="M 91,56 L 105,64 L 114,48" fill="none" stroke="#2563eb" stroke-width="2"/>
      <!-- Right angle at H -->
      <path d="M 100,156 L 114,156 L 114,170" fill="none" stroke="#dc2626" stroke-width="1.8"/>
      <!-- Vertices -->
      <circle cx="100" cy="40" r="4" fill="#1e293b"/><text x="96" y="25" font-size="14" font-weight="black">A</text>
      <circle cx="30" cy="170" r="4" fill="#1e293b"/><text x="15" y="175" font-size="14" font-weight="black">B</text>
      <circle cx="290" cy="170" r="4" fill="#1e293b"/><text x="298" y="175" font-size="14" font-weight="black">C</text>
      <circle cx="100" cy="170" r="3.5" fill="#dc2626"/><text x="96" y="190" font-size="13" font-weight="bold" fill="#dc2626">H</text>
      <!-- Labels of edges -->
      <text x="55" y="100" font-size="13" font-style="italic" font-weight="bold" fill="#2563eb">c</text>
      <text x="205" y="100" font-size="13" font-style="italic" font-weight="bold" fill="#2563eb">b</text>
      <text x="106" y="115" font-size="12" font-style="italic" font-weight="bold" fill="#dc2626">h</text>
      <text x="65" y="185" font-size="12" font-style="italic" font-weight="bold" fill="#059669">c'</text>
      <text x="195" y="185" font-size="12" font-style="italic" font-weight="bold" fill="#059669">b'</text>
    </svg>`,
    tikzCode: `% --- HỆ THỨC LƯỢNG TAM GIÁC VUÔNG LỚP 9 ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (1,3);
  \\coordinate (B) at (-2,0);
  \\coordinate (C) at (4,0);
  \\coordinate (H) at (1,0);
  % Tam giác ABC vuông tại A
  \\draw[thick] (B) node[left] {$B$} -- (A) node[above] {$A$} -- (C) node[right] {$C$} -- cycle;
  \\draw[thick, red] (A) -- (H) node[below] {$H$};
  % Góc vuông tại A và H
  \\draw (0.8,0) rectangle (1,0.2);
  % Ký hiệu độ dài
  \\node at (-0.7,1.7) [left, blue] {$c$};
  \\node at (2.6,1.7) [right, blue] {$b$};
  \\node at (1.2,1.5) [red] {$h$};
  \\node at (-0.5,-0.3) [teal] {$c'$};
  \\node at (2.5,-0.3) [teal] {$b'$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g9-circle-tangent",
    grade: 9,
    chapterId: "g9-c5",
    lessonId: "g9-c5-l14",
    title: "Đường tròn và tính chất hai tiếp tuyến cắt nhau",
    topic: "Hình học phẳng",
    desc: "Từ điểm M ngoài đường tròn (O), vẽ hai tiếp tuyến MA, MB thì MA = MB, tia MO là tia phân giác của góc AMB.",
    formula: "MA = MB, \\ \\widehat{AMO} = \\widehat{BMO}, \\ MO \\perp AB",
    svg: `<svg viewBox="0 0 360 220" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Circle (O) -->
      <circle cx="230" cy="110" r="70" fill="#f8fafc" stroke="#4f46e5" stroke-width="2.5"/>
      <!-- Center O -->
      <circle cx="230" cy="110" r="3.5" fill="#4f46e5"/><text x="238" y="115" font-size="13" font-weight="black" fill="#4f46e5">O</text>
      <!-- Point M outside -->
      <circle cx="50" cy="110" r="4" fill="#dc2626"/><text x="35" y="115" font-size="13" font-weight="black" fill="#dc2626">M</text>
      <!-- Tangent point A(180,50), B(180,170) -->
      <!-- Tangent lines MA, MB -->
      <line x1="50" y1="110" x2="180" y2="52" stroke="#dc2626" stroke-width="2.2"/>
      <line x1="50" y1="110" x2="180" y2="168" stroke="#dc2626" stroke-width="2.2"/>
      <!-- Radii OA, OB -->
      <line x1="230" y1="110" x2="180" y2="52" stroke="#2563eb" stroke-width="2"/>
      <line x1="230" y1="110" x2="180" y2="168" stroke="#2563eb" stroke-width="2"/>
      <!-- MO segment -->
      <line x1="50" y1="110" x2="230" y2="110" stroke="#059669" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Chord AB -->
      <line x1="180" y1="52" x2="180" y2="168" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Right angles at A and B -->
      <circle cx="180" cy="52" r="3.5" fill="#1e1b4b"/><text x="175" y="42" font-size="13" font-weight="bold">A</text>
      <circle cx="180" cy="168" r="3.5" fill="#1e1b4b"/><text x="175" y="185" font-size="13" font-weight="bold">B</text>
    </svg>`,
    tikzCode: `% --- HAI TIẾP TUYẾN CẮT NHAU LỚP 9 ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (O) at (3,0);
  \\coordinate (M) at (0,0);
  \\draw[thick, indigo] (O) circle (1.8cm) node[above right] {$O$};
  % Hai tiếp điểm A và B
  \\coordinate (A) at (1.92, 1.25);
  \\coordinate (B) at (1.92, -1.25);
  \\draw[thick, red] (M) node[left] {$M$} -- (A) node[above] {$A$};
  \\draw[thick, red] (M) -- (B) node[below] {$B$};
  \\draw[thick, blue] (O) -- (A);
  \\draw[thick, blue] (O) -- (B);
  \\draw[dashed, teal] (M) -- (O);
  \\draw[dashed, gray] (A) -- (B);
  % Góc vuông tiếp tuyến
  \\fill (A) circle (1.5pt);
  \\fill (B) circle (1.5pt);
  \\fill (O) circle (1.5pt);
\\end{tikzpicture}`
  },

  {
    id: "tikz-g9-parabola-line",
    grade: 9,
    chapterId: "g9-c6",
    lessonId: "g9-c6-l17",
    title: "Đồ thị Parabol y = ax² và đường thẳng tương giao d: y = mx + n",
    topic: "Hàm số & Đại số",
    desc: "Số giao điểm của đường thẳng và Parabol là số nghiệm của phương trình hoành độ giao điểm.",
    formula: "ax^2 = mx + n \\Leftrightarrow ax^2 - mx - n = 0, \\ \\Delta = m^2 + 4an",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Grid -->
      <defs>
        <pattern id="grid-p" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#f1f5f9" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="340" height="240" fill="url(#grid-p)"/>
      <!-- Axes: Origin (170, 190) -->
      <line x1="20" y1="190" x2="320" y2="190" stroke="#334155" stroke-width="2"/>
      <line x1="170" y1="230" x2="170" y2="20" stroke="#334155" stroke-width="2"/>
      <text x="325" y="194" font-size="12" font-weight="bold">x</text>
      <text x="175" y="25" font-size="12" font-weight="bold">y</text>
      <text x="158" y="204" font-size="12" font-weight="bold">O</text>
      <!-- Parabol y = 0.5 x^2: peak at (170,190). Points: (+-1)->x=+-25, y=190-8=182, (+-2)->x=+-50, y=190-31=159, (+-3)->x=+-75, y=190-70=120, (+-4)->x=+-100, y=190-125=65 -->
      <path d="M 60,40 Q 170,225 280,40" fill="none" stroke="#4f46e5" stroke-width="2.5"/>
      <text x="270" y="30" font-size="12" font-weight="bold" fill="#4f46e5">(P): y = ax²</text>
      <!-- Intersecting line d: y = 0.7x + 1.2 -->
      <line x1="50" y1="180" x2="270" y2="50" stroke="#dc2626" stroke-width="2"/>
      <text x="240" y="45" font-size="12" font-weight="bold" fill="#dc2626">d: y = mx + n</text>
      <!-- Intersection points A and B -->
      <circle cx="105" cy="148" r="4" fill="#dc2626"/>
      <text x="90" y="145" font-size="12" font-weight="bold" fill="#dc2626">A(x₁;y₁)</text>
      <circle cx="230" cy="74" r="4" fill="#dc2626"/>
      <text x="238" y="75" font-size="12" font-weight="bold" fill="#dc2626">B(x₂;y₂)</text>
    </svg>`,
    tikzCode: `% --- PARABOL VÀ ĐƯỜNG THẲNG LỚP 9 ---
\\begin{tikzpicture}[>=stealth, scale=0.8]
  % Trục tọa độ
  \\draw[->] (-3.5,0) -- (3.5,0) node[right] {$x$};
  \\draw[->] (0,-0.5) -- (0,5) node[above] {$y$};
  \\node[below left] at (0,0) {$O$};
  % Vẽ Parabol y = 0.5*x^2
  \\draw[thick, indigo, domain=-3:3, samples=100] plot (\\x, {0.5*\\x*\\x}) node[right] {$(P)$};
  % Vẽ đường thẳng d: y = 0.5*x + 2
  \\draw[thick, red, domain=-3:3] plot (\\x, {0.5*\\x + 2}) node[above] {$d$};
  % Giao điểm A và B
  \\fill[red] (-1.56, 1.22) circle (2pt) node[left] {$A$};
  \\fill[red] (2.56, 3.28) circle (2pt) node[right] {$B$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g9-cylinder",
    grade: 9,
    chapterId: "g9-c8",
    lessonId: "g9-c8-l25",
    title: "Hình trụ tròn xoay: Bán kính đáy R, chiều cao h và đường sinh l = h",
    topic: "Hình học không gian",
    desc: "Khi quay hình chữ nhật OAA'O' một vòng quanh cạnh OO' cố định ta được một hình trụ có hai đáy là hai hình tròn (O; R) và (O'; R) song song bằng nhau.",
    formula: "S_{xq} = 2\\pi Rh, \\quad S_{tp} = 2\\pi Rh + 2\\pi R^2, \\quad V = \\pi R^2 h",
    svg: `<svg viewBox="0 0 340 245" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Top ellipse center O'(170, 55), rx=85, ry=24; Bottom ellipse center O(170, 185), rx=85, ry=24 -->
      <path d="M 85,55 L 85,185 A 85,24 0 0,0 255,185 L 255,55 Z" fill="#eff6ff" fill-opacity="0.55"/>
      <!-- Bottom hidden half arc (dashed) -->
      <path d="M 85,185 A 85,24 0 0,1 255,185" fill="none" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Bottom visible half arc -->
      <path d="M 85,185 A 85,24 0 0,0 255,185" fill="none" stroke="#1e293b" stroke-width="2.3"/>
      <!-- Top ellipse (visible) -->
      <ellipse cx="170" cy="55" rx="85" ry="24" fill="#e0e7ff" fill-opacity="0.6" stroke="#1e293b" stroke-width="2.3"/>
      <!-- Side generators -->
      <line x1="85" y1="55" x2="85" y2="185" stroke="#4f46e5" stroke-width="2.5"/>
      <line x1="255" y1="55" x2="255" y2="185" stroke="#4f46e5" stroke-width="2.5"/>
      <!-- Axis OO' and Radius OA (dashed red/blue) -->
      <line x1="170" y1="55" x2="170" y2="185" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>
      <line x1="170" y1="185" x2="255" y2="185" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="4 3"/>
      <line x1="170" y1="55" x2="255" y2="55" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Right angle at O -->
      <path d="M 170,173 L 182,173 L 182,185" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <!-- Points & Labels -->
      <circle cx="170" cy="55" r="3.5" fill="#dc2626"/><text x="152" y="52" font-size="12" font-weight="black" fill="#dc2626">O'</text>
      <circle cx="170" cy="185" r="3.5" fill="#dc2626"/><text x="153" y="192" font-size="12" font-weight="black" fill="#dc2626">O</text>
      <circle cx="255" cy="185" r="3.5" fill="#1e293b"/><text x="263" y="190" font-size="12" font-weight="bold">A</text>
      <circle cx="255" cy="55" r="3.5" fill="#1e293b"/><text x="263" y="58" font-size="12" font-weight="bold">A'</text>
      <text x="155" y="125" font-size="13" font-weight="black" fill="#dc2626">h</text>
      <text x="212" y="179" font-size="13" font-weight="black" fill="#2563eb">R</text>
      <text x="264" y="125" font-size="12" font-weight="bold" fill="#4f46e5">l = h</text>
    </svg>`,
    tikzCode: `% --- HÌNH TRỤ TRÒN XOAY LỚP 9 ---
\\begin{tikzpicture}[scale=1]
  \\def\\rx{1.8}
  \\def\\ry{0.5}
  \\def\\h{2.8}
  \\coordinate (O) at (0,0);
  \\coordinate (O') at (0,\\h);
  \\coordinate (A) at (\\rx,0);
  \\coordinate (A') at (\\rx,\\h);
  % Đáy dưới (nửa đứt, nửa liền)
  \\draw[dashed] (\\rx,0) arc (0:180:\\rx cm and \\ry cm);
  \\draw[thick] (-\\rx,0) arc (180:360:\\rx cm and \\ry cm);
  % Đáy trên và hai đường sinh
  \\draw[thick, fill=indigo!10] (O') ellipse (\\rx cm and \\ry cm);
  \\draw[thick, indigo] (-\\rx,0) -- (-\\rx,\\h) (\\rx,0) -- (\\rx,\\h) node[midway, right] {$l=h$};
  % Trục OO' và bán kính R
  \\draw[dashed, red, thick] (O) -- (O') node[midway, left] {$h$};
  \\draw[dashed, blue, thick] (O) -- (A) node[midway, above] {$R$};
  \\fill (O) circle (1.5pt) node[below left] {$O$};
  \\fill (O') circle (1.5pt) node[above left] {$O'$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g9-cone",
    grade: 9,
    chapterId: "g9-c8",
    lessonId: "g9-c8-l26",
    title: "Hình nón tròn xoay: Đỉnh S, bán kính đáy R, chiều cao h, đường sinh l",
    topic: "Hình học không gian",
    desc: "Quay tam giác vuông SOA một vòng quanh cạnh góc vuông SO cố định ta được hình nón có đường sinh l² = h² + R².",
    formula: "l = \\sqrt{R^2 + h^2}, \\quad S_{xq} = \\pi R l, \\quad V = \\frac{1}{3}\\pi R^2 h",
    svg: `<svg viewBox="0 0 340 245" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Apex S(170, 32), Base center O(170, 188), rx=90, ry=25 -->
      <path d="M 170,32 L 80,188 A 90,25 0 0,0 260,188 Z" fill="#f5f3ff" fill-opacity="0.6"/>
      <!-- Base ellipse: back dashed, front solid -->
      <path d="M 80,188 A 90,25 0 0,1 260,188" fill="none" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <path d="M 80,188 A 90,25 0 0,0 260,188" fill="none" stroke="#1e293b" stroke-width="2.3"/>
      <!-- Generators SA, SB -->
      <line x1="170" y1="32" x2="80" y2="188" stroke="#4f46e5" stroke-width="2.5"/>
      <line x1="170" y1="32" x2="260" y2="188" stroke="#4f46e5" stroke-width="2.5"/>
      <!-- Height SO and Radius OA (dashed) -->
      <line x1="170" y1="32" x2="170" y2="188" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>
      <line x1="170" y1="188" x2="260" y2="188" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="4 3"/>
      <!-- Right angle at O -->
      <path d="M 170,175 L 183,175 L 183,188" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <!-- Labels -->
      <circle cx="170" cy="32" r="4" fill="#4f46e5"/><text x="170" y="20" font-size="13" font-weight="black" text-anchor="middle">S</text>
      <circle cx="170" cy="188" r="3.5" fill="#dc2626"/><text x="154" y="196" font-size="12" font-weight="black" fill="#dc2626">O</text>
      <circle cx="260" cy="188" r="3.5" fill="#1e293b"/><text x="268" y="192" font-size="12" font-weight="bold">A</text>
      <circle cx="80" cy="188" r="3.5" fill="#1e293b"/><text x="64" y="192" font-size="12" font-weight="bold">B</text>
      <text x="155" y="120" font-size="13" font-weight="black" fill="#dc2626">h</text>
      <text x="215" y="182" font-size="13" font-weight="black" fill="#2563eb">R</text>
      <text x="225" y="108" font-size="13" font-weight="black" fill="#4f46e5">l</text>
    </svg>`,
    tikzCode: `% --- HÌNH NÓN TRÒN XOAY LỚP 9 ---
\\begin{tikzpicture}[scale=1]
  \\def\\rx{2}
  \\def\\ry{0.55}
  \\def\\h{3.2}
  \\coordinate (O) at (0,0);
  \\coordinate (S) at (0,\\h);
  \\coordinate (A) at (\\rx,0);
  \\draw[dashed] (\\rx,0) arc (0:180:\\rx cm and \\ry cm);
  \\draw[thick] (-\\rx,0) arc (180:360:\\rx cm and \\ry cm);
  \\draw[thick, indigo] (-\\rx,0) -- (S) -- (\\rx,0) node[midway, above right] {$l$};
  \\draw[dashed, red, thick] (S) -- (O) node[midway, left] {$h$};
  \\draw[dashed, blue, thick] (O) -- (A) node[midway, above] {$R$};
  \\draw[red] (0,0.25) -| (0.25,0);
  \\fill (S) circle (1.5pt) node[above] {$S$};
  \\fill (O) circle (1.5pt) node[below left] {$O$};
  \\fill (A) circle (1.5pt) node[right] {$A$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g9-sphere",
    grade: 9,
    chapterId: "g9-c8",
    lessonId: "g9-c8-l27",
    title: "Hình cầu tâm O bán kính R và Đường tròn lớn",
    topic: "Hình học không gian",
    desc: "Quay nửa hình tròn tâm O bán kính R một vòng quanh đường kính AB cố định ta được một hình cầu có diện tích mặt cầu S = 4πR² và thể tích V = 4/3 πR³.",
    formula: "S = 4\\pi R^2, \\quad V = \\frac{4}{3}\\pi R^3",
    svg: `<svg viewBox="0 0 340 245" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="sphere-grad-g9" cx="38%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="55%" stop-color="#e0e7ff"/>
          <stop offset="100%" stop-color="#a5b4fc"/>
        </radialGradient>
      </defs>
      <!-- Sphere circle center O(170, 122), R=86 -->
      <circle cx="170" cy="122" r="86" fill="url(#sphere-grad-g9)" fill-opacity="0.7" stroke="#4f46e5" stroke-width="2.5"/>
      <!-- Equator ellipse: back dashed, front solid -->
      <path d="M 84,122 A 86,26 0 0,1 256,122" fill="none" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <path d="M 84,122 A 86,26 0 0,0 256,122" fill="none" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Vertical axis AB and radius OM -->
      <line x1="170" y1="36" x2="170" y2="208" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 3"/>
      <line x1="170" y1="122" x2="256" y2="122" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="4 3"/>
      <!-- Points & Labels -->
      <circle cx="170" cy="122" r="4" fill="#dc2626"/><text x="155" y="118" font-size="13" font-weight="black" fill="#dc2626">O</text>
      <circle cx="256" cy="122" r="3.5" fill="#1e293b"/><text x="264" y="126" font-size="12" font-weight="bold">M</text>
      <circle cx="170" cy="36" r="3.5" fill="#1e293b"/><text x="170" y="25" font-size="12" font-weight="bold" text-anchor="middle">A</text>
      <circle cx="170" cy="208" r="3.5" fill="#1e293b"/><text x="170" y="226" font-size="12" font-weight="bold" text-anchor="middle">B</text>
      <text x="212" y="115" font-size="13" font-weight="black" fill="#dc2626">R</text>
    </svg>`,
    tikzCode: `% --- HÌNH CẦU TÂM O BÁN KÍNH R LỚP 9 ---
\\begin{tikzpicture}[scale=1]
  \\def\\R{2.2}
  \\coordinate (O) at (0,0);
  \\shade[ball color=indigo!20, opacity=0.45] (O) circle (\\R);
  \\draw[thick, indigo] (O) circle (\\R);
  \\draw[dashed] (\\R,0) arc (0:180:\\R cm and 0.65cm);
  \\draw[thick] (-\\R,0) arc (180:360:\\R cm and 0.65cm);
  \\draw[dashed, red, very thick] (O) -- (\\R,0) node[midway, above] {$R$};
  \\fill (O) circle (1.5pt) node[below left] {$O$};
  \\fill (\\R,0) circle (1.5pt) node[right] {$M$};
\\end{tikzpicture}`
  },

  // ------------------------------------------------------------------------
  // LỚP 10: VECTƠ, ĐƯỜNG TRÒN LƯỢNG GIÁC & BA ĐƯỜNG CONIC
  // ------------------------------------------------------------------------
  {
    id: "tikz-g10-vector",
    grade: 10,
    chapterId: "g10-c4",
    lessonId: "g10-c4-l10",
    title: "Quy tắc hình bình hành cộng hai Vectơ",
    topic: "Vectơ & Tọa độ",
    desc: "Nếu ABCD là hình bình hành thì tổng hai vectơ cùng xuất phát từ đỉnh A là vectơ đường chéo AC.",
    formula: "\\vec{AB} + \\vec{AD} = \\vec{AC}, \\ |\\vec{u} + \\vec{v}|^2 = |\\vec{u}|^2 + |\\vec{v}|^2 + 2|\\vec{u}||\\vec{v}|\\cos(\\vec{u}, \\vec{v})",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr-v1" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb"/>
        </marker>
        <marker id="arr-v2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#dc2626"/>
        </marker>
        <marker id="arr-v3" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#059669"/>
        </marker>
      </defs>
      <!-- Parallelogram ABCD: A(50,170), B(200,170), D(120,60), C(270,60) -->
      <!-- Vector AB -->
      <line x1="50" y1="170" x2="194" y2="170" stroke="#2563eb" stroke-width="3" marker-end="url(#arr-v1)"/>
      <!-- Vector AD -->
      <line x1="50" y1="170" x2="117" y2="65" stroke="#dc2626" stroke-width="3" marker-end="url(#arr-v2)"/>
      <!-- Vector AC (diagonal) -->
      <line x1="50" y1="170" x2="265" y2="63" stroke="#059669" stroke-width="3.5" marker-end="url(#arr-v3)"/>
      <!-- Dashed edges BC and DC -->
      <line x1="200" y1="170" x2="270" y2="60" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="120" y1="60" x2="270" y2="60" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Labels -->
      <text x="35" y="180" font-size="14" font-weight="black">A</text>
      <text x="205" y="185" font-size="14" font-weight="black">B</text>
      <text x="278" y="60" font-size="14" font-weight="black">C</text>
      <text x="110" y="50" font-size="14" font-weight="black">D</text>
      <text x="120" y="195" font-size="13" font-weight="bold" fill="#2563eb">v⃗₁ = AB⃗</text>
      <text x="65" y="105" font-size="13" font-weight="bold" fill="#dc2626">v⃗₂ = AD⃗</text>
      <text x="165" y="105" font-size="13" font-weight="bold" fill="#059669">v⃗ = AC⃗</text>
    </svg>`,
    tikzCode: `% --- QUY TẮC HÌNH BÌNH HÀNH VECTƠ LỚP 10 ---
\\begin{tikzpicture}[>=stealth, scale=1.2]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (3,0);
  \\coordinate (D) at (1.2,2);
  \\coordinate (C) at ($(B)+(D)-(A)$);
  % Vẽ các vectơ
  \\draw[->, very thick, blue] (A) -- (B) node[midway, below] {$\\vec{u}$};
  \\draw[->, very thick, red] (A) -- (D) node[midway, above left] {$\\vec{v}$};
  \\draw[->, very thick, teal] (A) -- (C) node[midway, above] {$\\vec{u} + \\vec{v}$};
  % Nét đứt hoàn thành hình bình hành
  \\draw[dashed, gray] (B) -- (C) -- (D);
  % Nhãn điểm
  \\node[below left] at (A) {$A$};
  \\node[below right] at (B) {$B$};
  \\node[above right] at (C) {$C$};
  \\node[above left] at (D) {$D$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g10-trig-circle",
    grade: 10,
    chapterId: "g10-c3",
    lessonId: "g10-c3-l5",
    title: "Đường tròn lượng giác đơn vị và các trục sin, cos",
    topic: "Lượng giác",
    desc: "Đường tròn định hướng bán kính R = 1. Trục hoành là trục cos, trục tung là trục sin.",
    formula: "\\sin^2 \\alpha + \\cos^2 \\alpha = 1, \\ \\tan \\alpha = \\frac{\\sin \\alpha}{\\cos \\alpha}",
    svg: `<svg viewBox="0 0 320 260" class="w-full h-auto max-h-60 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Axes: Origin (160, 130) -->
      <line x1="20" y1="130" x2="300" y2="130" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="240" x2="160" y2="20" stroke="#334155" stroke-width="2"/>
      <text x="305" y="134" font-size="12" font-weight="bold">cos</text>
      <text x="165" y="25" font-size="12" font-weight="bold">sin</text>
      <text x="148" y="145" font-size="12" font-weight="bold">O</text>
      <!-- Unit Circle R = 80 -->
      <circle cx="160" cy="130" r="80" fill="#f8fafc" stroke="#4f46e5" stroke-width="2.5"/>
      <!-- Angle alpha = 50 deg: cos(50)=0.64 -> dx=51, sin(50)=0.76 -> dy=-61 -->
      <circle cx="211" cy="69" r="4" fill="#dc2626"/>
      <text x="220" y="66" font-size="12" font-weight="bold" fill="#dc2626">M(cos α; sin α)</text>
      <line x1="160" y1="130" x2="211" y2="69" stroke="#dc2626" stroke-width="2.5"/>
      <!-- Projection lines -->
      <line x1="211" y1="69" x2="211" y2="130" stroke="#2563eb" stroke-dasharray="3 3" stroke-width="1.8"/>
      <line x1="211" y1="69" x2="160" y2="69" stroke="#059669" stroke-dasharray="3 3" stroke-width="1.8"/>
      <!-- Labels on axes -->
      <circle cx="211" cy="130" r="3" fill="#2563eb"/><text x="205" y="148" font-size="11" font-weight="bold" fill="#2563eb">cos α</text>
      <circle cx="160" cy="69" r="3" fill="#059669"/><text x="125" y="73" font-size="11" font-weight="bold" fill="#059669">sin α</text>
      <!-- Angle arc -->
      <path d="M 185,130 A 25,25 0 0,0 178,112" fill="none" stroke="#f59e0b" stroke-width="2"/>
      <text x="190" y="120" font-size="11" font-weight="bold" fill="#d97706">α</text>
      <!-- -1, 1 ticks -->
      <text x="240" y="145" font-size="11" fill="#64748b">1</text>
      <text x="75" y="145" font-size="11" fill="#64748b">-1</text>
    </svg>`,
    tikzCode: `% --- ĐƯỜNG TRÒN LƯỢNG GIÁC LỚP 10 ---
\\begin{tikzpicture}[>=stealth, scale=1.8]
  % Trục sin và cos
  \\draw[->] (-1.3,0) -- (1.4,0) node[right] {$\\cos$};
  \\draw[->] (0,-1.3) -- (0,1.4) node[above] {$\\sin$};
  \\node[below left] at (0,0) {$O$};
  % Đường tròn đơn vị
  \\draw[thick, indigo] (0,0) circle (1cm);
  % Điểm M góc alpha = 50 độ
  \\coordinate (M) at (50:1cm);
  \\draw[->, thick, red] (0,0) -- (M) node[above right] {$M(\\cos\\alpha; \\sin\\alpha)$};
  % Hình chiếu
  \\draw[dashed, blue] (M) -- ({cos(50)}, 0) node[below] {$\\cos\\alpha$};
  \\draw[dashed, teal] (M) -- (0, {sin(50)}) node[left] {$\\sin\\alpha$};
  % Cung góc alpha
  \\draw[orange, thick] (0.3,0) arc (0:50:0.3) node[midway, right] {$\\alpha$};
\\end{tikzpicture}`
  },

  // ------------------------------------------------------------------------
  // LỚP 11: ĐỒ THỊ LƯỢNG GIÁC, HÌNH HỌC KHÔNG GIAN (CHƯƠNG IV & VII)
  // ------------------------------------------------------------------------
  {
    id: "tikz-g11-sin-function",
    grade: 11,
    chapterId: "g11-c1",
    lessonId: "g11-c1-l3",
    title: "Đồ thị hàm số lượng giác y = sin x",
    topic: "Giải tích & Hàm số",
    desc: "Đồ thị sóng hình sin tuần hoàn với chu kỳ T = 2π, tập giá trị [-1; 1], đi qua gốc tọa độ O.",
    formula: "y = \\sin x, \\quad T = 2\\pi, \\quad D = \\mathbb{R}, \\quad y \\in [-1; 1]",
    svg: `<svg viewBox="0 0 380 180" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Axes: Origin at (120, 90) -->
      <line x1="20" y1="90" x2="360" y2="90" stroke="#334155" stroke-width="2"/>
      <line x1="120" y1="165" x2="120" y2="15" stroke="#334155" stroke-width="2"/>
      <text x="365" y="94" font-size="12" font-weight="bold">x</text>
      <text x="125" y="20" font-size="12" font-weight="bold">y</text>
      <text x="108" y="105" font-size="12" font-weight="bold">O</text>
      <!-- Dashed bound lines y = 1, y = -1 (amplitude = 50px) -->
      <line x1="20" y1="40" x2="350" y2="40" stroke="#cbd5e1" stroke-dasharray="3 3"/>
      <line x1="20" y1="140" x2="350" y2="140" stroke="#cbd5e1" stroke-dasharray="3 3"/>
      <text x="105" y="44" font-size="11" font-weight="bold" fill="#64748b">1</text>
      <text x="100" y="144" font-size="11" font-weight="bold" fill="#64748b">-1</text>
      <!-- Sine wave path from x = -pi to x = 2.5pi -->
      <path d="M 50,90 Q 85,140 120,90 T 190,90 T 260,90 T 330,90" fill="none" stroke="#4f46e5" stroke-width="3"/>
      <!-- Critical points -->
      <circle cx="155" cy="40" r="3.5" fill="#dc2626"/><text x="155" y="32" font-size="10" font-weight="bold" fill="#dc2626" text-anchor="middle">(π/2; 1)</text>
      <circle cx="225" cy="140" r="3.5" fill="#dc2626"/><text x="225" y="156" font-size="10" font-weight="bold" fill="#dc2626" text-anchor="middle">(3π/2; -1)</text>
      <!-- Ticks -->
      <text x="190" y="106" font-size="11" font-weight="bold" fill="#2563eb" text-anchor="middle">π</text>
      <text x="260" y="106" font-size="11" font-weight="bold" fill="#2563eb" text-anchor="middle">2π</text>
      <text x="50" y="106" font-size="11" font-weight="bold" fill="#64748b" text-anchor="middle">-π</text>
    </svg>`,
    tikzCode: `% --- ĐỒ THỊ HÀM SỐ SIN LỚP 11 ---
\\begin{tikzpicture}[>=stealth, scale=1]
  \\draw[->] (-3.5,0) -- (7,0) node[right] {$x$};
  \\draw[->] (0,-1.5) -- (0,1.5) node[above] {$y$};
  \\node[below left] at (0,0) {$O$};
  % Giới hạn biên y = +-1
  \\draw[dashed, gray] (-3,1) -- (6.5,1) node[right] {$y=1$};
  \\draw[dashed, gray] (-3,-1) -- (6.5,-1) node[right] {$y=-1$};
  % Vẽ hàm sin(x)
  \\draw[very thick, indigo, domain=-pi:2*pi, samples=120] plot (\\x, {sin(\\x r)});
  % Các điểm mốc
  \\node[below] at (pi,0) {$\\pi$};
  \\node[below] at (2*pi,0) {$2\\pi$};
  \\node[below] at (-pi,0) {$-\\pi$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-pyramid-intersection",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Hình chóp S.ABCD & Giao tuyến hai mặt phẳng (SAC) ∩ (SBD) = SO",
    topic: "Hình học không gian - Quan hệ song song",
    desc: "Trong hình chóp S.ABCD, gọi O = AC ∩ BD ở mặt đáy. Khi đó S và O là hai điểm chung của (SAC) và (SBD), suy ra giao tuyến SO = (SAC) ∩ (SBD).",
    formula: "S \\in (SAC) \\cap (SBD), \\ O = AC \\cap BD \\implies (SAC) \\cap (SBD) = SO",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base ABCD: A(60,165), B(115,210), C(275,210), D(220,165); Apex S(160,30); O(167.5,187.5) -->
      <!-- Shaded intersection planes -->
      <polygon points="160,30 60,165 275,210" fill="#dbeafe" fill-opacity="0.35"/>
      <polygon points="160,30 115,210 220,165" fill="#fef3c7" fill-opacity="0.35"/>
      <!-- Hidden lines (dashed): AD, CD, AC, BD, SO -->
      <line x1="60" y1="165" x2="220" y2="165" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4"/>
      <line x1="220" y1="165" x2="275" y2="210" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4"/>
      <line x1="60" y1="165" x2="275" y2="210" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="115" y1="210" x2="220" y2="165" stroke="#059669" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="160" y1="30" x2="220" y2="165" stroke="#475569" stroke-width="1.8" stroke-dasharray="5 4"/>
      <!-- Intersection line SO (highlighted dashed red) -->
      <line x1="160" y1="30" x2="168" y2="188" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="5 3"/>
      <!-- Visible lines (solid): SA, SB, SC, AB, BC -->
      <line x1="160" y1="30" x2="60" y2="165" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="115" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="275" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="60" y1="165" x2="115" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="115" y1="210" x2="275" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Vertices -->
      <circle cx="160" cy="30" r="4" fill="#dc2626"/><text x="155" y="20" font-size="13" font-weight="black" fill="#dc2626">S</text>
      <circle cx="60" cy="165" r="3.5" fill="#1e293b"/><text x="42" y="168" font-size="12" font-weight="bold">A</text>
      <circle cx="115" cy="210" r="3.5" fill="#1e293b"/><text x="105" y="226" font-size="12" font-weight="bold">B</text>
      <circle cx="275" cy="210" r="3.5" fill="#1e293b"/><text x="282" y="216" font-size="12" font-weight="bold">C</text>
      <circle cx="220" cy="165" r="3.5" fill="#1e293b"/><text x="226" y="162" font-size="12" font-weight="bold">D</text>
      <circle cx="168" cy="188" r="4" fill="#dc2626"/><text x="174" y="202" font-size="12" font-weight="black" fill="#dc2626">O</text>
      <text x="173" y="115" font-size="11" font-weight="bold" fill="#dc2626">Giao tuyến SO</text>
    </svg>`,
    tikzCode: `% --- HÌNH CHÓP S.ABCD & GIAO TUYẾN HAI MẶT PHẲNG LỚP 11 ---
\\begin{tikzpicture}[scale=1, line join=round, line cap=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.2,-1.3);
  \\coordinate (C) at (4.5,-1.3);
  \\coordinate (D) at (3.3,0);
  \\coordinate (S) at (2.1,3.2);
  % Giao điểm hai đường chéo đáy O = AC giao BD
  \\coordinate (O) at (2.25,-0.65);
  % Các nét khuất (nét đứt)
  \\draw[dashed, gray!80!black] (A) -- (D) -- (C) (S) -- (D);
  \\draw[dashed, blue] (A) -- (C);
  \\draw[dashed, teal] (B) -- (D);
  % Giao tuyến SO = (SAC) giao (SBD)
  \\draw[dashed, very thick, red] (S) -- (O) node[midway, right] {$SO$};
  % Các nét nhìn thấy (nét liền)
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  % Nhãn các đỉnh
  \\foreach \\p/\\pos in {S/above, A/left, B/below left, C/below right, D/above right, O/below}
    \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-4points-tetra",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "4 điểm A, B, C, D không đồng phẳng (Khối tứ diện)",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Cứ mỗi 3 điểm không thẳng hàng trong 4 điểm A, B, C, D không đồng phẳng xác định duy nhất 1 mặt phẳng. Có tất cả C₄³ = 4 mặt phẳng phân biệt: (ABC), (ABD), (ACD), (BCD).",
    formula: "C_4^3 = 4 \\text{ mặt phẳng: } (ABC), (ABD), (ACD), (BCD)",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 4 Non-coplanar points A, B, C, D forming tetrahedron ABCD -->
      <polygon points="160,32 65,185 180,215" fill="#eff6ff" fill-opacity="0.65" stroke="#3b82f6" stroke-width="1.8"/>
      <polygon points="160,32 180,215 275,165" fill="#e0e7ff" fill-opacity="0.65" stroke="#6366f1" stroke-width="1.8"/>
      <!-- Hidden edge BD (dashed) -->
      <line x1="65" y1="185" x2="275" y2="165" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Visible edges -->
      <line x1="160" y1="32" x2="65" y2="185" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="32" x2="180" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="32" x2="275" y2="165" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="65" y1="185" x2="180" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="180" y1="215" x2="275" y2="165" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Vertices -->
      <circle cx="160" cy="32" r="4.5" fill="#dc2626"/><text x="160" y="20" font-size="13" font-weight="black" fill="#dc2626" text-anchor="middle">A</text>
      <circle cx="65" cy="185" r="4" fill="#2563eb"/><text x="46" y="192" font-size="13" font-weight="bold" fill="#1e1b4b">B</text>
      <circle cx="180" cy="215" r="4" fill="#2563eb"/><text x="180" y="233" font-size="13" font-weight="bold" fill="#1e1b4b" text-anchor="middle">C</text>
      <circle cx="275" cy="165" r="4" fill="#2563eb"/><text x="286" y="170" font-size="13" font-weight="bold" fill="#1e1b4b">D</text>
      <!-- Face labels -->
      <rect x="98" y="112" width="50" height="20" rx="4" fill="#3b82f6" fill-opacity="0.15" stroke="#3b82f6" stroke-width="1"/>
      <text x="123" y="126" font-size="10.5" font-weight="bold" fill="#1d4ed8" text-anchor="middle">(ABC)</text>
      <rect x="203" y="112" width="50" height="20" rx="4" fill="#6366f1" fill-opacity="0.15" stroke="#6366f1" stroke-width="1"/>
      <text x="228" y="126" font-size="10.5" font-weight="bold" fill="#4338ca" text-anchor="middle">(ACD)</text>
      <text x="160" y="198" font-size="10.5" font-weight="bold" fill="#64748b" text-anchor="middle">Đáy (BCD)</text>
    </svg>`,
    tikzCode: `% --- 4 ĐIỂM KHÔNG ĐỒNG PHẲNG TẠO NÊN 4 MẶT TỨ DIỆN LỚP 11 ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (1.8,3.2);
  \\coordinate (B) at (0,0);
  \\coordinate (C) at (2.2,-0.8);
  \\coordinate (D) at (4.0,0.2);
  \\draw[dashed] (B) -- (D);
  \\draw[thick, fill=blue!10, fill opacity=0.5] (A) -- (B) -- (C) -- cycle;
  \\draw[thick, fill=indigo!10, fill opacity=0.5] (A) -- (C) -- (D) -- cycle;
  \\foreach \\p/\\pos in {A/above, B/left, C/below, D/right}
    \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-line-plane-intersection",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Giao điểm của đường thẳng MN và mặt phẳng đáy (ABCD)",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Trong mặt phẳng (SAB), hai đường thẳng MN và AB cùng thuộc một mặt phẳng và không song song nên cắt nhau tại điểm I. Vì I thuộc đường thẳng AB nên I thuộc mặt phẳng đáy (ABCD). Do đó I = MN ∩ (ABCD).",
    formula: "I = MN \\cap AB, \\quad AB \\subset (ABCD) \\implies I = MN \\cap (ABCD)",
    svg: `<svg viewBox="0 0 350 245" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base plane (ABCD) background -->
      <polygon points="55,180 200,180 255,135 110,135" fill="#f0fdf4" fill-opacity="0.6" stroke="#22c55e" stroke-width="1.2" stroke-dasharray="3 3"/>
      <!-- Hidden base edges -->
      <line x1="110" y1="135" x2="255" y2="135" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>
      <line x1="110" y1="135" x2="75" y2="180" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>
      <line x1="135" y1="35" x2="110" y2="135" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>
      <!-- Visible pyramid edges: S(135,35), A(75,180), B(195,180), C(255,135) -->
      <line x1="135" y1="35" x2="75" y2="180" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="135" y1="35" x2="195" y2="180" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="135" y1="35" x2="255" y2="135" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="75" y1="180" x2="195" y2="180" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="195" y1="180" x2="255" y2="135" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Points M(111,93) on SA, N(177,136.5) on SB -->
      <!-- Line MN and its extension to I(243,180) -->
      <line x1="111" y1="93" x2="177" y2="136.5" stroke="#dc2626" stroke-width="2.8"/>
      <line x1="177" y1="136.5" x2="243" y2="180" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 2"/>
      <!-- Extended edge AB from B(195,180) to I(243,180) -->
      <line x1="195" y1="180" x2="243" y2="180" stroke="#2563eb" stroke-width="2.4" stroke-dasharray="4 2"/>
      <!-- Intersection I -->
      <circle cx="243" cy="180" r="4.5" fill="#dc2626"/>
      <text x="248" y="196" font-size="11.5" font-weight="black" fill="#dc2626">I = MN ∩ (ABCD)</text>
      <!-- Dots & Labels -->
      <circle cx="135" cy="35" r="4" fill="#1e293b"/><text x="135" y="24" font-size="13" font-weight="black" fill="#1e293b" text-anchor="middle">S</text>
      <circle cx="75" cy="180" r="3.5" fill="#1e293b"/><text x="58" y="186" font-size="12" font-weight="bold">A</text>
      <circle cx="195" cy="180" r="3.5" fill="#1e293b"/><text x="188" y="198" font-size="12" font-weight="bold">B</text>
      <circle cx="255" cy="135" r="3.5" fill="#1e293b"/><text x="264" y="139" font-size="12" font-weight="bold">C</text>
      <circle cx="110" cy="135" r="3" fill="#64748b"/><text x="96" y="136" font-size="12" font-weight="bold" fill="#64748b">D</text>
      <circle cx="111" cy="93" r="4" fill="#dc2626"/><text x="95" y="93" font-size="12" font-weight="black" fill="#dc2626">M</text>
      <circle cx="177" cy="136.5" r="4" fill="#dc2626"/><text x="187" y="136" font-size="12" font-weight="black" fill="#dc2626">N</text>
      <text x="80" y="215" font-size="11" font-weight="bold" fill="#15803d">Mặt phẳng đáy (ABCD)</text>
    </svg>`,
    tikzCode: `% --- GIAO ĐIỂM ĐƯỜNG THẲNG MN VÀ MẶT ĐÁY (ABCD) LỚP 11 ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (S) at (2,3.5);
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (3,0);
  \\coordinate (C) at (4.2,0.9);
  \\coordinate (D) at (1.2,0.9);
  \\coordinate (M) at ($(S)!0.4!(A)$);
  \\coordinate (N) at ($(S)!0.7!(B)$);
  \\coordinate (I) at (intersection of M--N and A--B);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[very thick, red] (M) -- (N);
  \\draw[dashed, red] (N) -- (I);
  \\draw[dashed, blue] (B) -- (I);
  \\filldraw[red] (I) circle (2pt) node[below right] {$I = MN \\cap (ABCD)$};
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, D/above left, M/left, N/right}
    \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-skew-lines-pq",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Tứ diện ABCD & Hai đường thẳng chéo nhau PQ và BC",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Điểm P trên cạnh AB, điểm Q trên cạnh CD. Hai đường thẳng PQ (màu đỏ) và BC (màu xanh) không cùng nằm trong bất kì mặt phẳng nào (chéo nhau), vì nếu đồng phẳng thì 4 điểm A, B, C, D sẽ đồng phẳng (mâu thuẫn với giả thiết tứ diện).",
    formula: "P \\in AB, \\ Q \\in CD \\implies PQ \\text{ và } BC \\text{ chéo nhau}",
    svg: `<svg viewBox="0 0 340 245" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Tetrahedron ABCD -->
      <polygon points="155,30 65,185 185,215" fill="#eff6ff" fill-opacity="0.45"/>
      <polygon points="155,30 185,215 265,160" fill="#e0e7ff" fill-opacity="0.45"/>
      <!-- Hidden edge BD (dashed) -->
      <line x1="65" y1="185" x2="265" y2="160" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Visible edges -->
      <line x1="155" y1="30" x2="65" y2="185" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="155" y1="30" x2="185" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="155" y1="30" x2="265" y2="160" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="185" y1="215" x2="265" y2="160" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Edge BC (highlighted in Blue) -->
      <line x1="65" y1="185" x2="185" y2="215" stroke="#2563eb" stroke-width="3.2"/>
      <!-- Segment PQ (highlighted in Red) with P(115,100) on AB, Q(225,188) on CD -->
      <line x1="115" y1="100" x2="225" y2="188" stroke="#dc2626" stroke-width="3"/>
      <!-- Vertices -->
      <circle cx="155" cy="30" r="3.5" fill="#1e293b"/><text x="155" y="18" font-size="13" font-weight="black" text-anchor="middle">A</text>
      <circle cx="65" cy="185" r="3.5" fill="#1e293b"/><text x="48" y="190" font-size="13" font-weight="bold">B</text>
      <circle cx="185" cy="215" r="3.5" fill="#1e293b"/><text x="185" y="234" font-size="13" font-weight="bold" text-anchor="middle">C</text>
      <circle cx="265" cy="160" r="3.5" fill="#1e293b"/><text x="275" y="165" font-size="13" font-weight="bold">D</text>
      <!-- Points P and Q -->
      <circle cx="115" cy="100" r="4.5" fill="#dc2626"/><text x="96" y="98" font-size="12" font-weight="black" fill="#dc2626">P ∈ AB</text>
      <circle cx="225" cy="188" r="4.5" fill="#dc2626"/><text x="235" y="202" font-size="12" font-weight="black" fill="#dc2626">Q ∈ CD</text>
      <!-- Legend badges -->
      <text x="175" y="135" font-size="11" font-weight="bold" fill="#dc2626" transform="rotate(38 175 135)">Đoạn thẳng PQ</text>
      <text x="110" y="210" font-size="11" font-weight="bold" fill="#2563eb">Cạnh BC</text>
    </svg>`,
    tikzCode: `% --- TỨ DIỆN ABCD VÀ HAI ĐƯỜNG THẲNG CHÉO NHAU PQ VÀ BC ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (1.8,3.2);
  \\coordinate (B) at (0,0);
  \\coordinate (C) at (2.4,-0.8);
  \\coordinate (D) at (4.0,0.2);
  \\coordinate (P) at ($(A)!0.45!(B)$);
  \\coordinate (Q) at ($(C)!0.5!(D)$);
  \\draw[dashed] (B) -- (D);
  \\draw[thick] (A) -- (B) (A) -- (C) (A) -- (D) (C) -- (D);
  \\draw[very thick, blue] (B) -- (C) node[midway, below] {$BC$};
  \\draw[very thick, red] (P) -- (Q) node[midway, above right] {$PQ$};
  \\filldraw[red] (P) circle (1.5pt) node[left] {$P$};
  \\filldraw[red] (Q) circle (1.5pt) node[below right] {$Q$};
  \\foreach \\p/\\pos in {A/above, B/left, C/below, D/right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-pyramid-structure",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Hình chóp tứ giác S.ABCD (5 mặt, 8 cạnh, 5 đỉnh)",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Hình chóp tứ giác S.ABCD gồm: 1 đỉnh S, 1 mặt đáy là tứ giác ABCD, 4 mặt bên là các tam giác SAB, SBC, SCD, SDA (tổng 5 mặt). Có 4 cạnh đáy AB, BC, CD, DA và 4 cạnh bên SA, SB, SC, SD (tổng 8 cạnh).",
    formula: "\\text{Đỉnh } S, \\text{ Đáy } ABCD, \\ 5 \\text{ mặt}, \\ 8 \\text{ cạnh}",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Pyramid S.ABCD -->
      <polygon points="170,30 70,180 185,210" fill="#eff6ff" fill-opacity="0.6"/>
      <polygon points="170,30 185,210 270,165" fill="#e0e7ff" fill-opacity="0.6"/>
      <!-- Hidden base edges -->
      <line x1="130" y1="140" x2="270" y2="165" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="130" y1="140" x2="70" y2="180" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="170" y1="30" x2="130" y2="140" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Visible edges -->
      <line x1="170" y1="30" x2="70" y2="180" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="170" y1="30" x2="185" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="170" y1="30" x2="270" y2="165" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="70" y1="180" x2="185" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="185" y1="210" x2="270" y2="165" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Vertices -->
      <circle cx="170" cy="30" r="4.5" fill="#dc2626"/><text x="170" y="18" font-size="13" font-weight="black" fill="#dc2626" text-anchor="middle">S (Đỉnh)</text>
      <circle cx="70" cy="180" r="3.5" fill="#1e293b"/><text x="52" y="186" font-size="12" font-weight="bold">A</text>
      <circle cx="185" cy="210" r="3.5" fill="#1e293b"/><text x="185" y="228" font-size="12" font-weight="bold" text-anchor="middle">B</text>
      <circle cx="270" cy="165" r="3.5" fill="#1e293b"/><text x="280" y="170" font-size="12" font-weight="bold">C</text>
      <circle cx="130" cy="140" r="3.5" fill="#64748b"/><text x="116" y="138" font-size="12" font-weight="bold" fill="#64748b">D</text>
      <text x="170" y="180" font-size="11" font-weight="bold" fill="#4338ca" text-anchor="middle">Mặt đáy ABCD</text>
    </svg>`,
    tikzCode: `% --- CẤU TRÚC HÌNH CHÓP TỨ GIÁC S.ABCD ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (S) at (2,3.5);
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (2.2,-0.8);
  \\coordinate (C) at (4.0,0.1);
  \\coordinate (D) at (1.5,0.7);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, D/above left}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-line-on-face-tetra",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Tứ diện ABCD & Đường thẳng MN thuộc mặt phẳng (ABC)",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Điểm M trên cạnh AB, điểm N trên cạnh AC. Vì cả M và N đều thuộc mặt phẳng (ABC) nên đường thẳng MN nằm trọn trong mặt phẳng (ABC).",
    formula: "M \\in AB, \\ N \\in AC \\implies MN \\subset (ABC)",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Tetrahedron ABCD with face (ABC) -->
      <polygon points="160,30 65,185 180,215" fill="#eff6ff" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.5"/>
      <polygon points="160,30 180,215 265,160" fill="#f8fafc" fill-opacity="0.4"/>
      <!-- Hidden edge BD -->
      <line x1="65" y1="185" x2="265" y2="160" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Edges -->
      <line x1="160" y1="30" x2="65" y2="185" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="180" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="265" y2="160" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="65" y1="185" x2="180" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="180" y1="215" x2="265" y2="160" stroke="#1e293b" stroke-width="2.2"/>
      <!-- M(117,100) on AB, N(170,122) on AC -->
      <!-- Line MN on face (ABC) -->
      <line x1="117" y1="100" x2="170" y2="122" stroke="#dc2626" stroke-width="3"/>
      <circle cx="117" cy="100" r="4" fill="#dc2626"/><text x="100" y="98" font-size="12" font-weight="black" fill="#dc2626">M</text>
      <circle cx="170" cy="122" r="4" fill="#dc2626"/><text x="180" y="125" font-size="12" font-weight="black" fill="#dc2626">N</text>
      <text x="135" y="145" font-size="11" font-weight="bold" fill="#dc2626">MN ⊂ (ABC)</text>
      <!-- Vertices -->
      <circle cx="160" cy="30" r="3.5" fill="#1e293b"/><text x="160" y="18" font-size="13" font-weight="black" text-anchor="middle">A</text>
      <circle cx="65" cy="185" r="3.5" fill="#1e293b"/><text x="48" y="190" font-size="12" font-weight="bold">B</text>
      <circle cx="180" cy="215" r="3.5" fill="#1e293b"/><text x="180" y="233" font-size="12" font-weight="bold" text-anchor="middle">C</text>
      <circle cx="265" cy="160" r="3.5" fill="#1e293b"/><text x="275" y="165" font-size="12" font-weight="bold">D</text>
    </svg>`,
    tikzCode: `% --- ĐƯỜNG THẲNG MN NẰM TRONG MẶT PHẲNG (ABC) LỚP 11 ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (1.8,3.2);
  \\coordinate (B) at (0,0);
  \\coordinate (C) at (2.2,-0.8);
  \\coordinate (D) at (4.0,0.2);
  \\coordinate (M) at ($(A)!0.45!(B)$);
  \\coordinate (N) at ($(A)!0.5!(C)$);
  \\draw[dashed] (B) -- (D);
  \\draw[thick] (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[very thick, red] (M) -- (N) node[midway, below] {$MN \\subset (ABC)$};
  \\filldraw[red] (M) circle (1.5pt) node[left] {$M$};
  \\filldraw[red] (N) circle (1.5pt) node[right] {$N$};
  \\foreach \\p/\\pos in {A/above, B/left, C/below, D/right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

{
    id: "tikz-g11-pyramid-point-o",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Hình chóp S.ABCD & Giao điểm O của hai đường chéo AC, BD",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Giao điểm O = AC ∩ BD ở mặt đáy thuộc cả hai đường thẳng AC ⊂ (SAC) và BD ⊂ (SBD), do đó O thuộc hai mặt phẳng (SAC) và (SBD).",
    formula: "O = AC \\cap BD, \\ AC \\subset (SAC), \\ BD \\subset (SBD) \\implies O \\in (SAC) \\cap (SBD)",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base ABCD: A(60,165), B(115,210), C(275,210), D(220,165); Apex S(160,30); O(168,188) -->
      <polygon points="160,30 60,165 275,210" fill="#dbeafe" fill-opacity="0.35"/>
      <polygon points="160,30 115,210 220,165" fill="#fef3c7" fill-opacity="0.35"/>
      <!-- Hidden base edges & diagonals -->
      <line x1="60" y1="165" x2="220" y2="165" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4"/>
      <line x1="220" y1="165" x2="275" y2="210" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4"/>
      <line x1="60" y1="165" x2="275" y2="210" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="115" y1="210" x2="220" y2="165" stroke="#059669" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="160" y1="30" x2="220" y2="165" stroke="#475569" stroke-width="1.8" stroke-dasharray="5 4"/>
      <!-- Visible edges -->
      <line x1="160" y1="30" x2="60" y2="165" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="115" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="275" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="60" y1="165" x2="115" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="115" y1="210" x2="275" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Vertices -->
      <circle cx="160" cy="30" r="4" fill="#1e293b"/><text x="155" y="20" font-size="13" font-weight="black">S</text>
      <circle cx="60" cy="165" r="3.5" fill="#1e293b"/><text x="42" y="168" font-size="12" font-weight="bold">A</text>
      <circle cx="115" cy="210" r="3.5" fill="#1e293b"/><text x="105" y="226" font-size="12" font-weight="bold">B</text>
      <circle cx="275" cy="210" r="3.5" fill="#1e293b"/><text x="282" y="216" font-size="12" font-weight="bold">C</text>
      <circle cx="220" cy="165" r="3.5" fill="#1e293b"/><text x="226" y="162" font-size="12" font-weight="bold">D</text>
      <!-- Center O -->
      <circle cx="168" cy="188" r="4.5" fill="#dc2626"/>
      <text x="174" y="202" font-size="12" font-weight="black" fill="#dc2626">O = AC ∩ BD</text>
      <text x="75" y="145" font-size="10.5" font-weight="bold" fill="#2563eb">Mặt (SAC)</text>
      <text x="195" y="145" font-size="10.5" font-weight="bold" fill="#b45309">Mặt (SBD)</text>
    </svg>`,
    tikzCode: `% --- GIAO ĐIỂM O CỦA AC VÀ BD TRONG HÌNH CHÓP S.ABCD ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.2,-1.3);
  \\coordinate (C) at (4.5,-1.3);
  \\coordinate (D) at (3.3,0);
  \\coordinate (S) at (2.1,3.2);
  \\coordinate (O) at (2.25,-0.65);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw[dashed, blue] (A) -- (C);
  \\draw[dashed, teal] (B) -- (D);
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\filldraw[red] (O) circle (1.8pt) node[below] {$O = AC \\cap BD$};
  \\foreach \\p/\\pos in {S/above, A/left, B/below left, C/below right, D/above right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-tetra-intersection-de",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Tứ diện ABCD & Giao tuyến (DMN) ∩ (BCD) = DE",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Trong mặt phẳng (ABC), đường thẳng MN cắt cạnh đáy BC kéo dài tại điểm E. Điểm D và E là hai điểm chung của mặt phẳng (DMN) và mặt phẳng đáy (BCD), suy ra giao tuyến là đường thẳng DE.",
    formula: "E = MN \\cap BC \\implies (DMN) \\cap (BCD) = DE",
    svg: `<svg viewBox="0 0 380 295" class="w-full h-auto max-h-60 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Mặt phẳng đáy (BCD) mở rộng tới E: đa giác B-C-E-D tô màu xanh ngọc nhạt -->
      <polygon points="50,180 148,214 344,282 260,155" fill="#f0fdf4" fill-opacity="0.38"/>
      <!-- Mặt bên (ABC) tô nền nhẹ -->
      <polygon points="140,24 50,180 148,214" fill="#eff6ff" fill-opacity="0.45"/>
      <!-- Mặt bên (ACD) tô nền nhẹ -->
      <polygon points="140,24 148,214 260,155" fill="#f8fafc" fill-opacity="0.45"/>
      <!-- Mặt phẳng (DMN) mở rộng (D-M-E) tô màu vàng nhạt -->
      <polygon points="260,155 99.5,94.2 344,282" fill="#fef08a" fill-opacity="0.32"/>

      <!-- Cạnh khuất của tứ diện: BD (nét đứt xám chuẩn quy tắc hình học không gian) -->
      <line x1="50" y1="180" x2="260" y2="155" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>

      <!-- Các cạnh nhìn thấy của tứ diện ABCD: nét liền rõ nét -->
      <line x1="140" y1="24" x2="50" y2="180" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="140" y1="24" x2="148" y2="214" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="140" y1="24" x2="260" y2="155" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="50" y1="180" x2="148" y2="214" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="148" y1="214" x2="260" y2="155" stroke="#1e293b" stroke-width="2.2"/>

      <!-- Kéo dài cạnh đáy BC qua C tới E: đường thẳng B-C-E thẳng hàng 100% -->
      <line x1="148" y1="214" x2="344" y2="282" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>

      <!-- Đường thẳng MN trong mặt (ABC): đoạn MN nét liền đỏ -->
      <line x1="99.5" y1="94.2" x2="144.4" y2="128.7" stroke="#dc2626" stroke-width="2.5"/>
      <!-- Kéo dài MN qua N tới E: đường thẳng M-N-E thẳng hàng 100% -->
      <line x1="144.4" y1="128.7" x2="344" y2="282" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>

      <!-- GIAO TUYẾN DE: Nối D(260,155) với E(344,282) trong mặt phẳng đáy (BCD) - Nét đỏ đậm nổi bật nhất -->
      <line x1="260" y1="155" x2="344" y2="282" stroke="#dc2626" stroke-width="3"/>

      <!-- Điểm A, B, C, D của tứ diện -->
      <circle cx="140" cy="24" r="3.5" fill="#1e293b"/><text x="140" y="13" font-size="13" font-weight="black" text-anchor="middle" fill="#0f172a">A</text>
      <circle cx="50" cy="180" r="3.5" fill="#1e293b"/><text x="34" y="185" font-size="12" font-weight="bold" fill="#0f172a">B</text>
      <circle cx="148" cy="214" r="3.5" fill="#1e293b"/><text x="136" y="233" font-size="12" font-weight="bold" fill="#0f172a">C</text>
      <circle cx="260" cy="155" r="4" fill="#dc2626"/><text x="272" y="153" font-size="13" font-weight="black" fill="#dc2626">D</text>

      <!-- Điểm M trên AB, N trên AC -->
      <circle cx="99.5" cy="94.2" r="3.5" fill="#dc2626"/><text x="83" y="93" font-size="11.5" font-weight="bold" fill="#dc2626">M</text>
      <circle cx="144.4" cy="128.7" r="3.5" fill="#dc2626"/><text x="156" y="131" font-size="11.5" font-weight="bold" fill="#dc2626">N</text>

      <!-- Giao điểm E = MN ∩ BC kéo dài -->
      <circle cx="344" cy="282" r="4.5" fill="#dc2626"/><text x="355" y="292" font-size="13" font-weight="black" fill="#dc2626">E</text>

      <!-- Nhãn giao tuyến DE bố trí thông thoáng, rõ ràng -->
      <text x="310" y="212" font-size="12" font-weight="black" fill="#dc2626">Giao tuyến DE</text>
    </svg>`,
    tikzCode: `% --- GIAO TUYẾN (DMN) VÀ (BCD) LÀ DE TRONG TỨ DIỆN ABCD ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (2, 3.8);
  \\coordinate (B) at (0, 0);
  \\coordinate (C) at (1.8, -0.6);
  \\coordinate (D) at (3.8, 0.4);
  \\coordinate (M) at ($(A)!0.45!(B)$);
  \\coordinate (N) at ($(A)!0.55!(C)$);
  \\coordinate (E) at (intersection of M--N and B--C);
  % Mặt đáy và cạnh khuất
  \\draw[dashed] (B) -- (D);
  \\draw[thick] (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  % Đường MN và phần kéo dài tới E
  \\draw[thick, red] (M) -- (N);
  \\draw[dashed, red] (N) -- (E);
  \\draw[dashed, blue] (C) -- (E);
  % Giao tuyến DE trong mặt đáy (BCD)
  \\draw[very thick, red] (D) -- (E) node[midway, right=3pt] {$DE$};
  % Các điểm mút
  \\filldraw[red] (E) circle (1.8pt) node[below right] {$E$};
  \\foreach \\p/\\pos in {A/above, B/left, C/below, D/right, M/left, N/right}
    \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-pyramid-edge-sb",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Hình chóp S.ABCD & Giao tuyến hai mặt bên (SAB) ∩ (SBC) = SB",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Hai mặt bên (SAB) và (SBC) có hai điểm chung phân biệt là đỉnh S và đỉnh B ở đáy, do đó giao tuyến là cạnh bên SB.",
    formula: "S, B \\in (SAB) \\cap (SBC) \\implies (SAB) \\cap (SBC) = SB",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="160,30 65,175 130,215" fill="#dbeafe" fill-opacity="0.6"/>
      <polygon points="160,30 130,215 275,215" fill="#fef3c7" fill-opacity="0.6"/>
      <line x1="65" y1="175" x2="220" y2="175" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="220" y1="175" x2="275" y2="215" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="160" y1="30" x2="220" y2="175" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="160" y1="30" x2="65" y2="175" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="275" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="65" y1="175" x2="130" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="130" y1="215" x2="275" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Highlighted common edge SB (Red solid) -->
      <line x1="160" y1="30" x2="130" y2="215" stroke="#dc2626" stroke-width="3.5"/>
      <circle cx="160" cy="30" r="4.5" fill="#dc2626"/><text x="160" y="18" font-size="13" font-weight="black" fill="#dc2626" text-anchor="middle">S</text>
      <circle cx="65" cy="175" r="3.5" fill="#1e293b"/><text x="48" y="180" font-size="12" font-weight="bold">A</text>
      <circle cx="130" cy="215" r="4.5" fill="#dc2626"/><text x="125" y="233" font-size="12" font-weight="black" fill="#dc2626">B</text>
      <circle cx="275" cy="215" r="3.5" fill="#1e293b"/><text x="282" y="220" font-size="12" font-weight="bold">C</text>
      <circle cx="220" cy="175" r="3.5" fill="#64748b"/><text x="226" y="172" font-size="12" font-weight="bold" fill="#64748b">D</text>
      <text x="160" y="130" font-size="11.5" font-weight="black" fill="#dc2626">Giao tuyến SB</text>
      <text x="80" y="115" font-size="10.5" font-weight="bold" fill="#2563eb">(SAB)</text>
      <text x="210" y="130" font-size="10.5" font-weight="bold" fill="#b45309">(SBC)</text>
    </svg>`,
    tikzCode: `% --- GIAO TUYẾN HAI MẶT BÊN (SAB) VÀ (SBC) LÀ CẠNH SB ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (S) at (2,3.3);
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.5,-1);
  \\coordinate (C) at (4.2,-1);
  \\coordinate (D) at (3.2,0);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw[thick, fill=blue!15, fill opacity=0.5] (S) -- (A) -- (B) -- cycle;
  \\draw[thick, fill=yellow!20, fill opacity=0.5] (S) -- (B) -- (C) -- cycle;
  \\draw[very thick, red] (S) -- (B) node[midway, right] {$SB$};
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, D/above right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-pyramid-edge-cd",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Hình chóp S.ABCD & Giao tuyến (SCD) ∩ (ABCD) = CD",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Mặt phẳng bên (SCD) và mặt phẳng đáy (ABCD) có hai điểm chung phân biệt là C và D, do đó đường giao tuyến chính là cạnh đáy CD.",
    formula: "C, D \\in (SCD) \\cap (ABCD) \\implies (SCD) \\cap (ABCD) = CD",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="65,175 130,215 275,215 220,175" fill="#f0fdf4" fill-opacity="0.6"/>
      <polygon points="160,30 275,215 220,175" fill="#fee2e2" fill-opacity="0.45"/>
      <line x1="65" y1="175" x2="220" y2="175" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="160" y1="30" x2="220" y2="175" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Highlighted common edge CD (Red dashed) -->
      <line x1="220" y1="175" x2="275" y2="215" stroke="#dc2626" stroke-width="3" stroke-dasharray="5 3"/>
      <line x1="160" y1="30" x2="65" y2="175" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="130" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="275" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="65" y1="175" x2="130" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="130" y1="215" x2="275" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <circle cx="160" cy="30" r="3.5" fill="#1e293b"/><text x="160" y="18" font-size="13" font-weight="black" text-anchor="middle">S</text>
      <circle cx="65" cy="175" r="3.5" fill="#1e293b"/><text x="48" y="180" font-size="12" font-weight="bold">A</text>
      <circle cx="130" cy="215" r="3.5" fill="#1e293b"/><text x="125" y="233" font-size="12" font-weight="bold">B</text>
      <circle cx="275" cy="215" r="4.5" fill="#dc2626"/><text x="282" y="222" font-size="12" font-weight="black" fill="#dc2626">C</text>
      <circle cx="220" cy="175" r="4.5" fill="#dc2626"/><text x="216" y="165" font-size="12" font-weight="black" fill="#dc2626">D</text>
      <text x="252" y="190" font-size="11.5" font-weight="black" fill="#dc2626">Giao tuyến CD</text>
      <text x="135" y="195" font-size="10.5" font-weight="bold" fill="#15803d">Đáy (ABCD)</text>
    </svg>`,
    tikzCode: `% --- GIAO TUYẾN (SCD) VÀ (ABCD) LÀ CẠNH ĐÁY CD ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (S) at (2,3.3);
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.5,-1);
  \\coordinate (C) at (4.2,-1);
  \\coordinate (D) at (3.2,0);
  \\draw[dashed] (A) -- (D) (S) -- (D);
  \\draw[dashed, very thick, red] (C) -- (D) node[midway, above right] {$CD$};
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, D/above right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-pyramid-trapezoid-sk",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Hình chóp S.ABCD đáy hình thang & Giao tuyến (SAD) ∩ (SBC) = SK",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Đáy ABCD là hình thang có AD và BC không song song, cắt nhau tại K. Khi đó S và K là hai điểm chung của (SAD) và (SBC), suy ra giao tuyến là đường thẳng SK.",
    formula: "K = AD \\cap BC \\implies (SAD) \\cap (SBC) = SK",
    svg: `<svg viewBox="0 0 350 250" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- S(150,30), A(55,160), B(110,205), C(195,205), D(175,160); K(285,205) -->
      <polygon points="150,30 55,160 175,160" fill="#eff6ff" fill-opacity="0.4"/>
      <polygon points="150,30 110,205 195,205" fill="#fef3c7" fill-opacity="0.4"/>
      <!-- Hidden base edges -->
      <line x1="55" y1="160" x2="175" y2="160" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="175" y1="160" x2="195" y2="205" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="150" y1="30" x2="175" y2="160" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Extended AD (dashed) to K -->
      <line x1="175" y1="160" x2="285" y2="205" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 2"/>
      <!-- Extended BC (solid) to K -->
      <line x1="195" y1="205" x2="285" y2="205" stroke="#2563eb" stroke-width="2"/>
      <!-- Visible pyramid edges -->
      <line x1="150" y1="30" x2="55" y2="160" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="150" y1="30" x2="110" y2="205" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="150" y1="30" x2="195" y2="205" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="55" y1="160" x2="110" y2="205" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="110" y1="205" x2="195" y2="205" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Intersection SK (Red solid) -->
      <line x1="150" y1="30" x2="285" y2="205" stroke="#dc2626" stroke-width="3"/>
      <!-- Vertices -->
      <circle cx="150" cy="30" r="4.5" fill="#dc2626"/><text x="150" y="18" font-size="13" font-weight="black" fill="#dc2626" text-anchor="middle">S</text>
      <circle cx="55" cy="160" r="3.5" fill="#1e293b"/><text x="40" y="165" font-size="12" font-weight="bold">A</text>
      <circle cx="110" cy="205" r="3.5" fill="#1e293b"/><text x="100" y="222" font-size="12" font-weight="bold">B</text>
      <circle cx="195" cy="205" r="3.5" fill="#1e293b"/><text x="195" y="222" font-size="12" font-weight="bold">C</text>
      <circle cx="175" cy="160" r="3.5" fill="#64748b"/><text x="168" y="152" font-size="12" font-weight="bold" fill="#64748b">D</text>
      <circle cx="285" cy="205" r="4.5" fill="#dc2626"/><text x="294" y="215" font-size="12.5" font-weight="black" fill="#dc2626">K</text>
      <text x="235" y="110" font-size="12" font-weight="black" fill="#dc2626">Giao tuyến SK</text>
    </svg>`,
    tikzCode: `% --- GIAO TUYẾN (SAD) VÀ (SBC) LÀ SK TRONG HÌNH CHÓP ĐÁY HÌNH THANG ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (S) at (2,3.3);
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.2,-1);
  \\coordinate (C) at (3.2,-1);
  \\coordinate (D) at (2.8,0);
  \\coordinate (K) at (intersection of A--D and B--C);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw[dashed, blue] (D) -- (K);
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[blue] (C) -- (K);
  \\draw[very thick, red] (S) -- (K) node[midway, above right] {$SK$};
  \\filldraw[red] (K) circle (1.5pt) node[below right] {$K$};
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/below, D/above right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-pyramid-intersection-me",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Hình chóp S.ABCD & Giao tuyến (ABM) ∩ (SCD) = ME",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Kéo dài hai cạnh đối AB và CD cắt nhau tại E ở mặt phẳng đáy. Điểm M ∈ SC và điểm E là hai điểm chung của (ABM) và (SCD), do đó giao tuyến là đường thẳng ME.",
    formula: "E = AB \\cap CD, \\ M \\in SC \\implies (ABM) \\cap (SCD) = ME",
    svg: `<svg viewBox="0 0 350 250" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- S(150,30), A(60,165), B(120,205), D(190,165), C(220,205); E(295,245) -->
      <polygon points="150,30 220,205 190,165" fill="#fee2e2" fill-opacity="0.4"/>
      <!-- Hidden edges -->
      <line x1="60" y1="165" x2="190" y2="165" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="190" y1="165" x2="220" y2="205" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="150" y1="30" x2="190" y2="165" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Extended CD to E -->
      <line x1="190" y1="165" x2="295" y2="245" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 2"/>
      <!-- Extended AB to E -->
      <line x1="120" y1="205" x2="295" y2="245" stroke="#2563eb" stroke-width="2"/>
      <!-- Visible pyramid edges -->
      <line x1="150" y1="30" x2="60" y2="165" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="150" y1="30" x2="120" y2="205" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="150" y1="30" x2="220" y2="205" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="60" y1="165" x2="120" y2="205" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="120" y1="205" x2="220" y2="205" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Point M(185,117) on SC -->
      <!-- Intersection line ME (Red solid) -->
      <line x1="185" y1="117" x2="295" y2="245" stroke="#dc2626" stroke-width="3"/>
      <!-- Vertices -->
      <circle cx="150" cy="30" r="3.5" fill="#1e293b"/><text x="150" y="18" font-size="13" font-weight="black" text-anchor="middle">S</text>
      <circle cx="60" cy="165" r="3.5" fill="#1e293b"/><text x="44" y="170" font-size="12" font-weight="bold">A</text>
      <circle cx="120" cy="205" r="3.5" fill="#1e293b"/><text x="110" y="222" font-size="12" font-weight="bold">B</text>
      <circle cx="220" cy="205" r="3.5" fill="#1e293b"/><text x="215" y="222" font-size="12" font-weight="bold">C</text>
      <circle cx="190" cy="165" r="3.5" fill="#64748b"/><text x="180" y="156" font-size="12" font-weight="bold" fill="#64748b">D</text>
      <circle cx="185" cy="117" r="4" fill="#dc2626"/><text x="195" y="117" font-size="12" font-weight="black" fill="#dc2626">M</text>
      <circle cx="295" cy="245" r="4.5" fill="#dc2626"/><text x="302" y="248" font-size="12.5" font-weight="black" fill="#dc2626">E</text>
      <text x="245" y="165" font-size="11.5" font-weight="black" fill="#dc2626">Giao tuyến ME</text>
    </svg>`,
    tikzCode: `% --- GIAO TUYẾN (ABM) VÀ (SCD) LÀ ME ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (S) at (2,3.3);
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.5,-1);
  \\coordinate (C) at (3.5,-1);
  \\coordinate (D) at (3.0,0);
  \\coordinate (M) at ($(S)!0.5!(C)$);
  \\coordinate (E) at (intersection of A--B and D--C);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw[dashed, blue] (D) -- (E);
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[blue] (B) -- (E);
  \\draw[very thick, red] (M) -- (E) node[midway, above right] {$ME$};
  \\filldraw[red] (E) circle (1.5pt) node[below right] {$E$};
  \\filldraw[red] (M) circle (1.5pt) node[right] {$M$};
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/below, D/above right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-tetra-intersections-ip-nj",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Tứ diện ABCD & Các giao tuyến IP, NJ của mặt phẳng (MNP)",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Mặt phẳng (MNP) cắt mặt đáy (BCD) theo giao tuyến IP (với I = MN ∩ BC) và cắt mặt (ACD) theo giao tuyến NJ (với J = MP ∩ AD).",
    formula: "I = MN \\cap BC \\implies (MNP) \\cap (BCD) = IP; \\quad J = MP \\cap AD \\implies (MNP) \\cap (ACD) = NJ",
    svg: `<svg viewBox="0 0 350 250" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- A(155,30), B(65,180), C(195,215), D(275,160) -->
      <!-- M(110,105) on AB, N(175,122) on AC, P(170,170) on BD -->
      <polygon points="155,30 65,180 195,215" fill="#eff6ff" fill-opacity="0.4"/>
      <polygon points="155,30 195,215 275,160" fill="#f8fafc" fill-opacity="0.4"/>
      <!-- Hidden base edge BD -->
      <line x1="65" y1="180" x2="275" y2="160" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Visible tetrahedron edges -->
      <line x1="155" y1="30" x2="65" y2="180" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="155" y1="30" x2="195" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="155" y1="30" x2="275" y2="160" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="65" y1="180" x2="195" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="195" y1="215" x2="275" y2="160" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Extended BC to I(270,235) -->
      <line x1="195" y1="215" x2="270" y2="235" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 2"/>
      <!-- MN extended to I -->
      <line x1="110" y1="105" x2="175" y2="122" stroke="#4f46e5" stroke-width="2.2"/>
      <line x1="175" y1="122" x2="270" y2="235" stroke="#4f46e5" stroke-width="1.8" stroke-dasharray="4 2"/>
      <!-- Intersection line IP (Red solid) -->
      <line x1="170" y1="170" x2="270" y2="235" stroke="#dc2626" stroke-width="2.6"/>
      <!-- J(215,95) on AD = MP extended -->
      <line x1="110" y1="105" x2="170" y2="170" stroke="#059669" stroke-width="2" stroke-dasharray="4 2"/>
      <line x1="175" y1="122" x2="215" y2="95" stroke="#dc2626" stroke-width="2.6"/>
      <!-- Vertices -->
      <circle cx="155" cy="30" r="3.5" fill="#1e293b"/><text x="155" y="18" font-size="13" font-weight="black" text-anchor="middle">A</text>
      <circle cx="65" cy="180" r="3.5" fill="#1e293b"/><text x="48" y="185" font-size="12" font-weight="bold">B</text>
      <circle cx="195" cy="215" r="3.5" fill="#1e293b"/><text x="195" y="233" font-size="12" font-weight="bold">C</text>
      <circle cx="275" cy="160" r="3.5" fill="#1e293b"/><text x="284" y="165" font-size="12" font-weight="bold">D</text>
      <circle cx="110" cy="105" r="3.5" fill="#4f46e5"/><text x="96" y="102" font-size="11.5" font-weight="bold" fill="#4f46e5">M</text>
      <circle cx="175" cy="122" r="3.5" fill="#4f46e5"/><text x="165" y="136" font-size="11.5" font-weight="bold" fill="#4f46e5">N</text>
      <circle cx="170" cy="170" r="3.5" fill="#dc2626"/><text x="160" y="165" font-size="11.5" font-weight="bold" fill="#dc2626">P</text>
      <circle cx="270" cy="235" r="4" fill="#dc2626"/><text x="278" y="244" font-size="12" font-weight="black" fill="#dc2626">I</text>
      <circle cx="215" cy="95" r="4" fill="#dc2626"/><text x="224" y="93" font-size="12" font-weight="black" fill="#dc2626">J</text>
      <text x="210" y="200" font-size="10.5" font-weight="black" fill="#dc2626">Giao tuyến IP</text>
      <text x="190" y="85" font-size="10.5" font-weight="black" fill="#dc2626">Giao tuyến NJ</text>
    </svg>`,
    tikzCode: `% --- CÁC GIAO TUYẾN IP VÀ NJ CỦA MẶT PHẲNG (MNP) TRONG TỨ DIỆN ABCD ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (1.8,3.2);
  \\coordinate (B) at (0,0);
  \\coordinate (C) at (2.4,-0.6);
  \\coordinate (D) at (3.8,0.4);
  \\coordinate (M) at ($(A)!0.5!(B)$);
  \\coordinate (N) at ($(A)!0.6!(C)$);
  \\coordinate (P) at ($(B)!0.6!(D)$);
  \\coordinate (I) at (intersection of M--N and B--C);
  \\coordinate (J) at (intersection of M--P and A--D);
  \\draw[dashed] (B) -- (D) (M) -- (P);
  \\draw[thick] (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[thick, blue] (M) -- (N);
  \\draw[dashed, blue] (N) -- (I);
  \\draw[dashed, green!60!black] (C) -- (I);
  \\draw[very thick, red] (P) -- (I) node[midway, below] {$IP$};
  \\draw[very thick, red] (N) -- (J) node[midway, above right] {$NJ$};
  \\foreach \\p/\\pos in {A/above, B/left, C/below, D/right, M/left, N/below, P/below left, I/below right, J/above right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-pyramid-intersection-bi",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Hình chóp S.ABCD & Giao tuyến (ABM) ∩ (SBD) = BI",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Trong mặt phẳng (SAC), gọi I = AM ∩ SO. Điểm B và điểm I là hai điểm chung của (ABM) và (SBD), do đó giao tuyến là đường thẳng BI.",
    formula: "I = AM \\cap SO, \\ B \\in (ABM) \\cap (SBD) \\implies (ABM) \\cap (SBD) = BI",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- S(160,30), A(65,170), B(125,210), C(275,210), D(215,170); O(170,190); M(217,120); I(168,160) -->
      <polygon points="160,30 65,170 275,210" fill="#dbeafe" fill-opacity="0.3"/>
      <!-- Hidden base edges & diagonals -->
      <line x1="65" y1="170" x2="215" y2="170" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="215" y1="170" x2="275" y2="210" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="160" y1="30" x2="215" y2="170" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="65" y1="170" x2="275" y2="210" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 2"/>
      <line x1="125" y1="210" x2="215" y2="170" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 2"/>
      <!-- SO axis (dashed) -->
      <line x1="160" y1="30" x2="170" y2="190" stroke="#475569" stroke-width="2" stroke-dasharray="4 2"/>
      <!-- AM line (dashed) cutting SO at I -->
      <line x1="65" y1="170" x2="217" y2="120" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 2"/>
      <!-- Intersection BI (Red dashed) -->
      <line x1="125" y1="210" x2="168" y2="160" stroke="#dc2626" stroke-width="3" stroke-dasharray="5 3"/>
      <!-- Visible edges -->
      <line x1="160" y1="30" x2="65" y2="170" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="125" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="275" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="65" y1="170" x2="125" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="125" y1="210" x2="275" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Vertices -->
      <circle cx="160" cy="30" r="3.5" fill="#1e293b"/><text x="160" y="18" font-size="13" font-weight="black" text-anchor="middle">S</text>
      <circle cx="65" cy="170" r="3.5" fill="#1e293b"/><text x="48" y="175" font-size="12" font-weight="bold">A</text>
      <circle cx="125" cy="210" r="4.5" fill="#dc2626"/><text x="115" y="228" font-size="12" font-weight="black" fill="#dc2626">B</text>
      <circle cx="275" cy="210" r="3.5" fill="#1e293b"/><text x="282" y="215" font-size="12" font-weight="bold">C</text>
      <circle cx="215" cy="170" r="3.5" fill="#64748b"/><text x="222" y="168" font-size="12" font-weight="bold" fill="#64748b">D</text>
      <circle cx="170" cy="190" r="3" fill="#64748b"/><text x="175" y="200" font-size="11" font-weight="bold" fill="#64748b">O</text>
      <circle cx="217" cy="120" r="3.5" fill="#2563eb"/><text x="226" y="120" font-size="11.5" font-weight="bold" fill="#2563eb">M</text>
      <circle cx="168" cy="160" r="4.5" fill="#dc2626"/><text x="175" y="158" font-size="12" font-weight="black" fill="#dc2626">I</text>
      <text x="110" y="180" font-size="11.5" font-weight="black" fill="#dc2626">Giao tuyến BI</text>
    </svg>`,
    tikzCode: `% --- GIAO TUYẾN (ABM) VÀ (SBD) LÀ BI TRONG HÌNH CHÓP S.ABCD ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.2,-1.3);
  \\coordinate (C) at (4.5,-1.3);
  \\coordinate (D) at (3.3,0);
  \\coordinate (S) at (2.1,3.2);
  \\coordinate (O) at (2.25,-0.65);
  \\coordinate (M) at ($(S)!0.5!(C)$);
  \\coordinate (I) at (intersection of A--M and S--O);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw[dashed] (A) -- (C) (B) -- (D) (S) -- (O);
  \\draw[dashed, blue] (A) -- (M);
  \\draw[dashed, very thick, red] (B) -- (I) node[midway, below left] {$BI$};
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\filldraw[red] (I) circle (1.5pt) node[right] {$I = AM \\cap SO$};
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, D/above right, M/right, O/below}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-pyramid-sd-intersection-n",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Hình chóp S.ABCD & Giao điểm N của SD với mặt phẳng (ABM)",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Kéo dài AB và CD cắt nhau tại E ở mặt phẳng đáy. Trong mặt phẳng (SCD), đường thẳng ME cắt cạnh bên SD tại điểm N. Do đó N = SD ∩ (ABM).",
    formula: "E = AB \\cap CD, \\ N = ME \\cap SD \\implies N = SD \\cap (ABM)",
    svg: `<svg viewBox="0 0 350 250" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- S(150,30), A(60,165), B(120,205), C(220,205), D(190,165); E(295,245) -->
      <!-- M(185,117) on SC; N(173,108) on SD -->
      <polygon points="150,30 220,205 190,165" fill="#fee2e2" fill-opacity="0.35"/>
      <polygon points="60,165 120,205 185,117 173,108" fill="#fef3c7" fill-opacity="0.5"/>
      <!-- Hidden edges -->
      <line x1="60" y1="165" x2="190" y2="165" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="190" y1="165" x2="220" y2="205" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="150" y1="30" x2="190" y2="165" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="190" y1="165" x2="295" y2="245" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 2"/>
      <line x1="60" y1="165" x2="173" y2="108" stroke="#ca8a04" stroke-width="1.8" stroke-dasharray="4 2"/>
      <!-- Extended AB to E -->
      <line x1="120" y1="205" x2="295" y2="245" stroke="#2563eb" stroke-width="2"/>
      <!-- Visible pyramid edges -->
      <line x1="150" y1="30" x2="60" y2="165" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="150" y1="30" x2="120" y2="205" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="150" y1="30" x2="220" y2="205" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="60" y1="165" x2="120" y2="205" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="120" y1="205" x2="220" y2="205" stroke="#1e293b" stroke-width="2.2"/>
      <!-- ME cutting SD at N -->
      <line x1="185" y1="117" x2="295" y2="245" stroke="#dc2626" stroke-width="2.2"/>
      <line x1="185" y1="117" x2="173" y2="108" stroke="#dc2626" stroke-width="2.8"/>
      <!-- Section edges ABMN -->
      <line x1="120" y1="205" x2="185" y2="117" stroke="#ca8a04" stroke-width="2.2"/>
      <line x1="185" y1="117" x2="173" y2="108" stroke="#ca8a04" stroke-width="2.2"/>
      <!-- Vertices -->
      <circle cx="150" cy="30" r="3.5" fill="#1e293b"/><text x="150" y="18" font-size="13" font-weight="black" text-anchor="middle">S</text>
      <circle cx="60" cy="165" r="3.5" fill="#1e293b"/><text x="44" y="170" font-size="12" font-weight="bold">A</text>
      <circle cx="120" cy="205" r="3.5" fill="#1e293b"/><text x="110" y="222" font-size="12" font-weight="bold">B</text>
      <circle cx="220" cy="205" r="3.5" fill="#1e293b"/><text x="226" y="210" font-size="12" font-weight="bold">C</text>
      <circle cx="190" cy="165" r="3.5" fill="#64748b"/><text x="180" y="156" font-size="12" font-weight="bold" fill="#64748b">D</text>
      <circle cx="185" cy="117" r="3.5" fill="#2563eb"/><text x="195" y="117" font-size="11.5" font-weight="bold" fill="#2563eb">M</text>
      <circle cx="295" cy="245" r="4" fill="#2563eb"/><text x="302" y="248" font-size="12" font-weight="bold" fill="#2563eb">E</text>
      <circle cx="173" cy="108" r="4.5" fill="#dc2626"/><text x="145" y="105" font-size="12" font-weight="black" fill="#dc2626">N = SD ∩ (ABM)</text>
    </svg>`,
    tikzCode: `% --- GIAO ĐIỂM N CỦA SD VỚI MẶT PHẲNG (ABM) ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (S) at (2,3.3);
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.5,-1);
  \\coordinate (C) at (3.5,-1);
  \\coordinate (D) at (3.0,0);
  \\coordinate (M) at ($(S)!0.5!(C)$);
  \\coordinate (E) at (intersection of A--B and D--C);
  \\coordinate (N) at (intersection of M--E and S--D);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D) (D) -- (E) (A) -- (N);
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw (B) -- (E);
  \\draw[thick, red] (M) -- (E);
  \\draw[thick, yellow!50!black] (B) -- (M) -- (N);
  \\filldraw[red] (N) circle (1.8pt) node[left] {$N = SD \\cap (ABM)$};
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/below, D/above right, M/right, E/right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-pyramid-section-mnqp",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Hình chóp S.ABCD & Thiết diện hình thang MNQP",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Mặt phẳng (MNP) chứa MN // BC // AD cắt mặt phẳng (SAD) theo giao tuyến PQ // AD cắt SD tại Q. Thiết diện thu được là hình thang MNQP (với MN // PQ).",
    formula: "MN \\parallel BC \\parallel PQ \\implies \\text{Thiết diện là hình thang } MNQP",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- S(160,30), A(65,170), B(120,210), C(270,210), D(215,170) -->
      <!-- P(97,123) on SA; M(140,120) on SB; N(215,120) on SC; Q(197,123) on SD -->
      <polygon points="97,123 140,120 215,120 197,123" fill="#fef08a" fill-opacity="0.65" stroke="#ca8a04" stroke-width="2"/>
      <!-- Hidden base edges -->
      <line x1="65" y1="170" x2="215" y2="170" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="215" y1="170" x2="270" y2="210" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="160" y1="30" x2="215" y2="170" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Section cutting line PQ (dashed inside) -->
      <line x1="97" y1="123" x2="197" y2="123" stroke="#ca8a04" stroke-width="2.4" stroke-dasharray="4 2"/>
      <!-- Visible pyramid edges -->
      <line x1="160" y1="30" x2="65" y2="170" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="120" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="270" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="65" y1="170" x2="120" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="120" y1="210" x2="270" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Visible section lines PM, MN, NQ -->
      <line x1="97" y1="123" x2="140" y2="120" stroke="#dc2626" stroke-width="2.6"/>
      <line x1="140" y1="120" x2="215" y2="120" stroke="#dc2626" stroke-width="2.6"/>
      <line x1="215" y1="120" x2="197" y2="123" stroke="#dc2626" stroke-width="2.6"/>
      <!-- Vertices -->
      <circle cx="160" cy="30" r="3.5" fill="#1e293b"/><text x="160" y="18" font-size="13" font-weight="black" text-anchor="middle">S</text>
      <circle cx="65" cy="170" r="3.5" fill="#1e293b"/><text x="48" y="175" font-size="12" font-weight="bold">A</text>
      <circle cx="120" cy="210" r="3.5" fill="#1e293b"/><text x="110" y="228" font-size="12" font-weight="bold">B</text>
      <circle cx="270" cy="210" r="3.5" fill="#1e293b"/><text x="278" y="215" font-size="12" font-weight="bold">C</text>
      <circle cx="215" cy="170" r="3.5" fill="#64748b"/><text x="224" y="168" font-size="12" font-weight="bold" fill="#64748b">D</text>
      <circle cx="97" cy="123" r="4" fill="#dc2626"/><text x="82" y="123" font-size="11.5" font-weight="black" fill="#dc2626">P</text>
      <circle cx="140" cy="120" r="4" fill="#dc2626"/><text x="135" y="110" font-size="11.5" font-weight="black" fill="#dc2626">M</text>
      <circle cx="215" cy="120" r="4" fill="#dc2626"/><text x="226" y="118" font-size="11.5" font-weight="black" fill="#dc2626">N</text>
      <circle cx="197" cy="123" r="4" fill="#dc2626"/><text x="204" y="132" font-size="11.5" font-weight="black" fill="#dc2626">Q</text>
      <text x="165" y="145" font-size="11.5" font-weight="black" fill="#ca8a04" text-anchor="middle">Thiết diện MNQP (Hình thang)</text>
    </svg>`,
    tikzCode: `% --- THIẾT DIỆN HÌNH THANG MNQP TRONG HÌNH CHÓP S.ABCD ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (S) at (2,3.3);
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.2,-1);
  \\coordinate (C) at (4.2,-1);
  \\coordinate (D) at (3.2,0);
  \\coordinate (M) at ($(S)!0.5!(B)$);
  \\coordinate (N) at ($(S)!0.5!(C)$);
  \\coordinate (P) at ($(S)!0.66!(A)$);
  \\coordinate (Q) at ($(S)!0.66!(D)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw[dashed, very thick, red] (P) -- (Q);
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[very thick, red, fill=yellow!30, fill opacity=0.5] (P) -- (M) -- (N) -- (Q) -- cycle;
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, D/above right, P/left, M/above, N/right, Q/above right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-tetra-dm-intersection-m",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Tứ diện ABCD & Giao điểm của DM với mặt phẳng đáy (ABC)",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Điểm M nằm trên cạnh AB mà AB ⊂ (ABC), nên điểm M thuộc mặt phẳng đáy (ABC). Do đó giao điểm của DM với (ABC) chính là điểm M.",
    formula: "M \\in DM, \\ M \\in AB \\subset (ABC) \\implies DM \\cap (ABC) = M",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Tetrahedron A(160,30), B(65,185), C(185,215), D(270,160) -->
      <polygon points="160,30 65,185 185,215" fill="#eff6ff" fill-opacity="0.6"/>
      <polygon points="160,30 185,215 270,160" fill="#f8fafc" fill-opacity="0.45"/>
      <!-- Hidden base edge BD -->
      <line x1="65" y1="185" x2="270" y2="160" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Visible edges -->
      <line x1="160" y1="30" x2="65" y2="185" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="185" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="270" y2="160" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="65" y1="185" x2="185" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="185" y1="215" x2="270" y2="160" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Point M(112,107) on AB -->
      <!-- DM line (Red solid) -->
      <line x1="270" y1="160" x2="112" y2="107" stroke="#dc2626" stroke-width="3"/>
      <!-- Vertices -->
      <circle cx="160" cy="30" r="3.5" fill="#1e293b"/><text x="160" y="18" font-size="13" font-weight="black" text-anchor="middle">A</text>
      <circle cx="65" cy="185" r="3.5" fill="#1e293b"/><text x="48" y="190" font-size="12" font-weight="bold">B</text>
      <circle cx="185" cy="215" r="3.5" fill="#1e293b"/><text x="185" y="233" font-size="12" font-weight="bold" text-anchor="middle">C</text>
      <circle cx="270" cy="160" r="3.5" fill="#1e293b"/><text x="280" y="165" font-size="12" font-weight="bold">D</text>
      <!-- Point M -->
      <circle cx="112" cy="107" r="4.5" fill="#dc2626"/>
      <text x="80" y="105" font-size="12" font-weight="black" fill="#dc2626">M = DM ∩ (ABC)</text>
      <text x="190" y="125" font-size="11" font-weight="bold" fill="#dc2626">Đường DM</text>
    </svg>`,
    tikzCode: `% --- GIAO ĐIỂM CỦA DM VỚI MẶT PHẲNG (ABC) LÀ ĐIỂM M ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (1.8,3.2);
  \\coordinate (B) at (0,0);
  \\coordinate (C) at (2.2,-0.8);
  \\coordinate (D) at (4.0,0.2);
  \\coordinate (M) at ($(A)!0.5!(B)$);
  \\draw[dashed] (B) -- (D);
  \\draw[thick] (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[very thick, red] (D) -- (M) node[midway, above] {$DM$};
  \\filldraw[red] (M) circle (1.8pt) node[left] {$M = DM \\cap (ABC)$};
  \\foreach \\p/\\pos in {A/above, B/left, C/below, D/right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-pyramid-am-so-i",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Hình chóp S.ABCD & Giao điểm I của AM với mặt phẳng (SBD)",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Trong mặt phẳng phụ (SAC), đường thẳng AM cắt giao tuyến SO = (SAC) ∩ (SBD) tại điểm I. Khi đó I vừa thuộc AM vừa thuộc mặt phẳng (SBD), do đó I = AM ∩ (SBD).",
    formula: "I = AM \\cap SO, \\ SO \\subset (SBD) \\implies I = AM \\cap (SBD)",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- S(160,30), A(65,170), B(125,210), C(275,210), D(215,170); O(170,190); M(217,120); I(168,160) -->
      <polygon points="160,30 65,170 275,210" fill="#dbeafe" fill-opacity="0.35"/>
      <polygon points="160,30 125,210 215,170" fill="#fef3c7" fill-opacity="0.3"/>
      <!-- Hidden base edges & diagonals -->
      <line x1="65" y1="170" x2="215" y2="170" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="215" y1="170" x2="275" y2="210" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="160" y1="30" x2="215" y2="170" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="65" y1="170" x2="275" y2="210" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 2"/>
      <line x1="125" y1="210" x2="215" y2="170" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 2"/>
      <!-- SO axis (dashed) -->
      <line x1="160" y1="30" x2="170" y2="190" stroke="#059669" stroke-width="2" stroke-dasharray="4 2"/>
      <!-- AM line (dashed) -->
      <line x1="65" y1="170" x2="217" y2="120" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="4 2"/>
      <!-- Visible edges -->
      <line x1="160" y1="30" x2="65" y2="170" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="125" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="275" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="65" y1="170" x2="125" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="125" y1="210" x2="275" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Vertices -->
      <circle cx="160" cy="30" r="3.5" fill="#1e293b"/><text x="160" y="18" font-size="13" font-weight="black" text-anchor="middle">S</text>
      <circle cx="65" cy="170" r="3.5" fill="#1e293b"/><text x="48" y="175" font-size="12" font-weight="bold">A</text>
      <circle cx="125" cy="210" r="3.5" fill="#1e293b"/><text x="115" y="228" font-size="12" font-weight="bold">B</text>
      <circle cx="275" cy="210" r="3.5" fill="#1e293b"/><text x="282" y="215" font-size="12" font-weight="bold">C</text>
      <circle cx="215" cy="170" r="3.5" fill="#64748b"/><text x="222" y="168" font-size="12" font-weight="bold" fill="#64748b">D</text>
      <circle cx="170" cy="190" r="3" fill="#64748b"/><text x="175" y="202" font-size="11" font-weight="bold" fill="#64748b">O</text>
      <circle cx="217" cy="120" r="3.5" fill="#2563eb"/><text x="226" y="120" font-size="11.5" font-weight="bold" fill="#2563eb">M</text>
      <circle cx="168" cy="160" r="4.5" fill="#dc2626"/>
      <text x="175" y="158" font-size="12" font-weight="black" fill="#dc2626">I = AM ∩ (SBD)</text>
    </svg>`,
    tikzCode: `% --- GIAO ĐIỂM I CỦA AM VỚI MẶT PHẲNG (SBD) ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.2,-1.3);
  \\coordinate (C) at (4.5,-1.3);
  \\coordinate (D) at (3.3,0);
  \\coordinate (S) at (2.1,3.2);
  \\coordinate (O) at (2.25,-0.65);
  \\coordinate (M) at ($(S)!0.5!(C)$);
  \\coordinate (I) at (intersection of A--M and S--O);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw[dashed] (A) -- (C) (B) -- (D) (S) -- (O);
  \\draw[dashed, thick, blue] (A) -- (M);
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\filldraw[red] (I) circle (1.8pt) node[right] {$I = AM \\cap (SBD)$};
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, D/above right, M/right, O/below}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-tetra-section-mnp",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Tứ diện ABCD & Thiết diện tam giác MNP",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Mặt phẳng (MNP) cắt 3 mặt (ABC), (ACD), (ABD) của tứ diện lần lượt theo các đoạn giao tuyến MN, NP, PM, tạo thành thiết diện là tam giác MNP.",
    formula: "\\text{Thiết diện là tam giác } MNP",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Tetrahedron A(160,30), B(65,185), C(185,215), D(270,160) -->
      <!-- M(112,107) on AB, N(172,122) on AC, P(215,95) on AD -->
      <polygon points="112,107 172,122 215,95" fill="#bfdbfe" fill-opacity="0.65" stroke="#2563eb" stroke-width="2.2"/>
      <!-- Hidden base edge BD -->
      <line x1="65" y1="185" x2="270" y2="160" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Visible edges -->
      <line x1="160" y1="30" x2="65" y2="185" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="185" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="270" y2="160" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="65" y1="185" x2="185" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="185" y1="215" x2="270" y2="160" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Section lines MN, NP, PM (Red solid) -->
      <line x1="112" y1="107" x2="172" y2="122" stroke="#dc2626" stroke-width="2.6"/>
      <line x1="172" y1="122" x2="215" y2="95" stroke="#dc2626" stroke-width="2.6"/>
      <line x1="215" y1="95" x2="112" y2="107" stroke="#dc2626" stroke-width="2.6"/>
      <!-- Vertices -->
      <circle cx="160" cy="30" r="3.5" fill="#1e293b"/><text x="160" y="18" font-size="13" font-weight="black" text-anchor="middle">A</text>
      <circle cx="65" cy="185" r="3.5" fill="#1e293b"/><text x="48" y="190" font-size="12" font-weight="bold">B</text>
      <circle cx="185" cy="215" r="3.5" fill="#1e293b"/><text x="185" y="233" font-size="12" font-weight="bold" text-anchor="middle">C</text>
      <circle cx="270" cy="160" r="3.5" fill="#1e293b"/><text x="280" y="165" font-size="12" font-weight="bold">D</text>
      <circle cx="112" cy="107" r="4" fill="#dc2626"/><text x="96" y="105" font-size="12" font-weight="black" fill="#dc2626">M</text>
      <circle cx="172" cy="122" r="4" fill="#dc2626"/><text x="165" y="140" font-size="12" font-weight="black" fill="#dc2626">N</text>
      <circle cx="215" cy="95" r="4" fill="#dc2626"/><text x="224" y="93" font-size="12" font-weight="black" fill="#dc2626">P</text>
      <text x="165" y="80" font-size="11.5" font-weight="black" fill="#2563eb" text-anchor="middle">Thiết diện tam giác MNP</text>
    </svg>`,
    tikzCode: `% --- THIẾT DIỆN TAM GIÁC MNP TRONG TỨ DIỆN ABCD ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (1.8,3.2);
  \\coordinate (B) at (0,0);
  \\coordinate (C) at (2.2,-0.8);
  \\coordinate (D) at (4.0,0.2);
  \\coordinate (M) at ($(A)!0.5!(B)$);
  \\coordinate (N) at ($(A)!0.6!(C)$);
  \\coordinate (P) at ($(A)!0.4!(D)$);
  \\draw[dashed] (B) -- (D);
  \\draw[thick] (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[very thick, red, fill=blue!20, fill opacity=0.6] (M) -- (N) -- (P) -- cycle;
  \\foreach \\p/\\pos in {A/above, B/left, C/below, D/right, M/left, N/below, P/above right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-pyramid-section-abmn",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Hình chóp S.ABCD & Thiết diện tứ giác ABMN",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Mặt phẳng (ABM) cắt cạnh SD tại N (với MN // CD // AB). Thiết diện thu được là tứ giác ABMN (hình thang vì MN // AB).",
    formula: "\\text{Thiết diện là hình thang } ABMN \\ (MN \\parallel AB)",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- S(160,30), A(65,170), B(120,210), C(270,210), D(215,170) -->
      <!-- M(215,120) on SC; N(187,100) on SD -->
      <polygon points="65,170 120,210 215,120 187,100" fill="#fed7aa" fill-opacity="0.6" stroke="#ea580c" stroke-width="2"/>
      <!-- Hidden edges -->
      <line x1="65" y1="170" x2="215" y2="170" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="215" y1="170" x2="270" y2="210" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="160" y1="30" x2="215" y2="170" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- NA section edge (dashed inside) -->
      <line x1="65" y1="170" x2="187" y2="100" stroke="#ea580c" stroke-width="2.4" stroke-dasharray="4 2"/>
      <!-- Visible pyramid edges -->
      <line x1="160" y1="30" x2="65" y2="170" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="120" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="270" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="65" y1="170" x2="120" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="120" y1="210" x2="270" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Visible section lines AB, BM, MN -->
      <line x1="65" y1="170" x2="120" y2="210" stroke="#dc2626" stroke-width="2.8"/>
      <line x1="120" y1="210" x2="215" y2="120" stroke="#dc2626" stroke-width="2.8"/>
      <line x1="215" y1="120" x2="187" y2="100" stroke="#dc2626" stroke-width="2.8"/>
      <!-- Vertices -->
      <circle cx="160" cy="30" r="3.5" fill="#1e293b"/><text x="160" y="18" font-size="13" font-weight="black" text-anchor="middle">S</text>
      <circle cx="65" cy="170" r="4" fill="#dc2626"/><text x="48" y="175" font-size="12" font-weight="black" fill="#dc2626">A</text>
      <circle cx="120" cy="210" r="4" fill="#dc2626"/><text x="110" y="228" font-size="12" font-weight="black" fill="#dc2626">B</text>
      <circle cx="270" cy="210" r="3.5" fill="#1e293b"/><text x="278" y="215" font-size="12" font-weight="bold">C</text>
      <circle cx="215" cy="170" r="3.5" fill="#64748b"/><text x="224" y="168" font-size="12" font-weight="bold" fill="#64748b">D</text>
      <circle cx="215" cy="120" r="4" fill="#dc2626"/><text x="226" y="118" font-size="12" font-weight="black" fill="#dc2626">M</text>
      <circle cx="187" cy="100" r="4" fill="#dc2626"/><text x="195" y="95" font-size="12" font-weight="black" fill="#dc2626">N</text>
      <text x="145" y="150" font-size="11.5" font-weight="black" fill="#ea580c">Thiết diện ABMN</text>
    </svg>`,
    tikzCode: `% --- THIẾT DIỆN TỨ GIÁC ABMN TRONG HÌNH CHÓP S.ABCD ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (S) at (2,3.3);
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.2,-1);
  \\coordinate (C) at (4.2,-1);
  \\coordinate (D) at (3.2,0);
  \\coordinate (M) at ($(S)!0.5!(C)$);
  \\coordinate (N) at ($(S)!0.5!(D)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D) (A) -- (N);
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[very thick, red] (A) -- (B) -- (M) -- (N);
  \\fill[orange!30, opacity=0.5] (A) -- (B) -- (M) -- (N) -- cycle;
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, D/above right, M/right, N/above right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-tetra-dm-intersection-k",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Tứ diện ABCD & Giao điểm K của DM với mặt phẳng (ABC)",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Gọi E là trung điểm BC, G là trọng tâm tam giác BCD. Trong mặt phẳng (ADE), đường thẳng DM cắt trung tuyến AE của tam giác ABC tại điểm K. Do đó K = DM ∩ (ABC).",
    formula: "K = DM \\cap AE, \\ AE \\subset (ABC) \\implies K = DM \\cap (ABC)",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Tetrahedron A(160,30), B(65,185), C(185,215), D(270,160) -->
      <!-- E(125,200) midpoint BC; G(173,187) centroid BCD on DE -->
      <!-- M(164,82) on AG; K(136,145) on AE = DM ∩ AE -->
      <polygon points="160,30 125,200 270,160" fill="#fef3c7" fill-opacity="0.35"/>
      <!-- Hidden base edge BD -->
      <line x1="65" y1="185" x2="270" y2="160" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Median DE (dashed) -->
      <line x1="270" y1="160" x2="125" y2="200" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 2"/>
      <!-- AG median (dashed) -->
      <line x1="160" y1="30" x2="173" y2="187" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 2"/>
      <!-- AE median (solid) -->
      <line x1="160" y1="30" x2="125" y2="200" stroke="#2563eb" stroke-width="2"/>
      <!-- DM cutting AE at K (Red solid) -->
      <line x1="270" y1="160" x2="136" y2="145" stroke="#dc2626" stroke-width="2.8"/>
      <!-- Visible edges -->
      <line x1="160" y1="30" x2="65" y2="185" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="185" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="270" y2="160" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="65" y1="185" x2="185" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="185" y1="215" x2="270" y2="160" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Vertices -->
      <circle cx="160" cy="30" r="3.5" fill="#1e293b"/><text x="160" y="18" font-size="13" font-weight="black" text-anchor="middle">A</text>
      <circle cx="65" cy="185" r="3.5" fill="#1e293b"/><text x="48" y="190" font-size="12" font-weight="bold">B</text>
      <circle cx="185" cy="215" r="3.5" fill="#1e293b"/><text x="185" y="233" font-size="12" font-weight="bold" text-anchor="middle">C</text>
      <circle cx="270" cy="160" r="3.5" fill="#1e293b"/><text x="280" y="165" font-size="12" font-weight="bold">D</text>
      <circle cx="125" cy="200" r="3" fill="#2563eb"/><text x="110" y="212" font-size="11" font-weight="bold" fill="#2563eb">E</text>
      <circle cx="173" cy="187" r="3" fill="#059669"/><text x="178" y="184" font-size="11" font-weight="bold" fill="#059669">G</text>
      <circle cx="164" cy="82" r="3.5" fill="#64748b"/><text x="174" y="82" font-size="11.5" font-weight="bold" fill="#64748b">M</text>
      <circle cx="136" cy="145" r="4.5" fill="#dc2626"/>
      <text x="80" y="145" font-size="12" font-weight="black" fill="#dc2626">K = DM ∩ (ABC)</text>
    </svg>`,
    tikzCode: `% --- GIAO ĐIỂM K CỦA DM VỚI MẶT PHẲNG (ABC) TRONG TỨ DIỆN ABCD ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (1.8,3.2);
  \\coordinate (B) at (0,0);
  \\coordinate (C) at (2.2,-0.8);
  \\coordinate (D) at (4.0,0.2);
  \\coordinate (E) at ($(B)!0.5!(C)$);
  \\coordinate (G) at ($(D)!0.66!(E)$);
  \\coordinate (M) at ($(A)!0.66!(G)$);
  \\coordinate (K) at (intersection of D--M and A--E);
  \\draw[dashed] (B) -- (D) (D) -- (E) (A) -- (G);
  \\draw[thick] (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[blue] (A) -- (E);
  \\draw[very thick, red] (D) -- (K);
  \\filldraw[red] (K) circle (1.8pt) node[left] {$K = DM \\cap (ABC)$};
  \\foreach \\p/\\pos in {A/above, B/left, C/below, D/right, E/below, G/below right, M/right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

{
    id: "tikz-g11-desargues-space",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Định lý Desargues trong không gian & 3 điểm D, E, F thẳng hàng",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Cho đỉnh S và hai tam giác ABC, A'B'C'. Các cặp cạnh tương ứng cắt nhau: D = AB ∩ A'B', E = BC ∩ B'C', F = CA ∩ C'A'. Vì D, E, F vừa thuộc (ABC) vừa thuộc (A'B'C') nên chúng cùng nằm trên giao tuyến của hai mặt phẳng đó, do đó D, E, F thẳng hàng.",
    formula: "D, E, F \\in (ABC) \\cap (A'B'C') \\implies D, E, F \\text{ thẳng hàng}",
    svg: `<svg viewBox="0 0 350 250" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Apex S(150,25) -->
      <!-- Rays: SA to A(65,130), SB to B(135,175), SC to C(235,145) -->
      <!-- Points A'(108,78) on SA, B'(142,100) on SB, C'(192,85) on SC -->
      <polygon points="65,130 135,175 235,145" fill="#eff6ff" fill-opacity="0.5" stroke="#2563eb" stroke-width="1.8"/>
      <polygon points="108,78 142,100 192,85" fill="#fef3c7" fill-opacity="0.5" stroke="#ca8a04" stroke-width="1.8"/>
      <!-- Rays from S -->
      <line x1="150" y1="25" x2="65" y2="130" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="150" y1="25" x2="135" y2="175" stroke="#1e293b" stroke-width="1.8"/>
      <line x1="150" y1="25" x2="235" y2="145" stroke="#1e293b" stroke-width="1.8"/>
      <!-- Intersection line DEF (Red solid) at bottom -->
      <line x1="30" y1="225" x2="330" y2="225" stroke="#dc2626" stroke-width="2.8"/>
      <!-- Extended edges cutting line DEF -->
      <!-- AB and A'B' cut at D(45,225) -->
      <line x1="65" y1="130" x2="45" y2="225" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2"/>
      <line x1="108" y1="78" x2="45" y2="225" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2"/>
      <!-- BC and B'C' cut at E(175,225) -->
      <line x1="135" y1="175" x2="175" y2="225" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2"/>
      <!-- CA and C'A' cut at F(305,225) -->
      <line x1="235" y1="145" x2="305" y2="225" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2"/>
      <!-- Vertices S, A, B, C, A', B', C' -->
      <circle cx="150" cy="25" r="3.5" fill="#1e293b"/><text x="150" y="15" font-size="12" font-weight="black" text-anchor="middle">S</text>
      <circle cx="65" cy="130" r="3.5" fill="#2563eb"/><text x="48" y="132" font-size="11" font-weight="bold" fill="#2563eb">A</text>
      <circle cx="135" cy="175" r="3.5" fill="#2563eb"/><text x="125" y="188" font-size="11" font-weight="bold" fill="#2563eb">B</text>
      <circle cx="235" cy="145" r="3.5" fill="#2563eb"/><text x="245" y="148" font-size="11" font-weight="bold" fill="#2563eb">C</text>
      <circle cx="108" cy="78" r="3.5" fill="#ca8a04"/><text x="96" y="78" font-size="11" font-weight="bold" fill="#ca8a04">A'</text>
      <circle cx="142" cy="100" r="3.5" fill="#ca8a04"/><text x="152" y="104" font-size="11" font-weight="bold" fill="#ca8a04">B'</text>
      <circle cx="192" cy="85" r="3.5" fill="#ca8a04"/><text x="202" y="85" font-size="11" font-weight="bold" fill="#ca8a04">C'</text>
      <!-- Intersection points D, E, F -->
      <circle cx="45" cy="225" r="4.5" fill="#dc2626"/><text x="45" y="242" font-size="12" font-weight="black" fill="#dc2626" text-anchor="middle">D</text>
      <circle cx="175" cy="225" r="4.5" fill="#dc2626"/><text x="175" y="242" font-size="12" font-weight="black" fill="#dc2626" text-anchor="middle">E</text>
      <circle cx="305" cy="225" r="4.5" fill="#dc2626"/><text x="305" y="242" font-size="12" font-weight="black" fill="#dc2626" text-anchor="middle">F</text>
      <text x="230" y="215" font-size="11" font-weight="black" fill="#dc2626">Giao tuyến: D, E, F thẳng hàng</text>
    </svg>`,
    tikzCode: `% --- ĐỊNH LÝ DESARGUES TRONG KHÔNG GIAN ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (S) at (2,3.5);
  \\coordinate (A) at (0.2,1.2);
  \\coordinate (B) at (1.5,0.4);
  \\coordinate (C) at (3.5,0.8);
  \\coordinate (A1) at ($(S)!0.5!(A)$);
  \\coordinate (B1) at ($(S)!0.55!(B)$);
  \\coordinate (C1) at ($(S)!0.45!(C)$);
  \\coordinate (D) at (intersection of A--B and A1--B1);
  \\coordinate (E) at (intersection of B--C and B1--C1);
  \\coordinate (F) at (intersection of C--A and C1--A1);
  \\draw[dashed] (S) -- (A) (S) -- (B) (S) -- (C);
  \\draw[thick, blue] (A) -- (B) -- (C) -- cycle;
  \\draw[thick, orange] (A1) -- (B1) -- (C1) -- cycle;
  \\draw[very thick, red] (D) -- (F);
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, A1/left, B1/below, C1/right, D/below, E/below, F/below}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-pyramid-mef-intersection",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Hình chóp S.ABCD & Giao tuyến của mặt phẳng (MEF)",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Kéo dài các cặp cạnh đối ở đáy: E = AB ∩ CD, F = AD ∩ BC. Điểm M ∈ SA. Mặt phẳng (MEF) cắt đáy theo đường thẳng EF và cắt các mặt bên của hình chóp theo các giao tuyến xác định.",
    formula: "E = AB \\cap CD, \\ F = AD \\cap BC \\implies (MEF) \\cap (ABCD) = EF",
    svg: `<svg viewBox="0 0 350 250" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- S(150,30), A(75,160), B(125,195), C(210,195), D(185,160) -->
      <!-- E = AB ∩ CD at (275,225); F = AD ∩ BC at (265,160) -->
      <!-- Hidden base edges -->
      <line x1="75" y1="160" x2="185" y2="160" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="185" y1="160" x2="210" y2="195" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="150" y1="30" x2="185" y2="160" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Extended AB, CD to E -->
      <line x1="125" y1="195" x2="275" y2="225" stroke="#2563eb" stroke-width="1.8"/>
      <line x1="185" y1="160" x2="275" y2="225" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 2"/>
      <!-- Extended AD, BC to F -->
      <line x1="185" y1="160" x2="265" y2="160" stroke="#059669" stroke-width="1.8" stroke-dasharray="4 2"/>
      <line x1="210" y1="195" x2="265" y2="160" stroke="#059669" stroke-width="1.8"/>
      <!-- Line EF (Red solid) -->
      <line x1="265" y1="160" x2="275" y2="225" stroke="#dc2626" stroke-width="2.8"/>
      <!-- Point M(112,95) on SA -->
      <line x1="112" y1="95" x2="275" y2="225" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
      <line x1="112" y1="95" x2="265" y2="160" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
      <!-- Visible edges -->
      <line x1="150" y1="30" x2="75" y2="160" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="150" y1="30" x2="125" y2="195" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="150" y1="30" x2="210" y2="195" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="75" y1="160" x2="125" y2="195" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="125" y1="195" x2="210" y2="195" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Vertices -->
      <circle cx="150" cy="30" r="3.5" fill="#1e293b"/><text x="150" y="18" font-size="13" font-weight="black" text-anchor="middle">S</text>
      <circle cx="75" cy="160" r="3.5" fill="#1e293b"/><text x="60" y="165" font-size="12" font-weight="bold">A</text>
      <circle cx="125" cy="195" r="3.5" fill="#1e293b"/><text x="115" y="212" font-size="12" font-weight="bold">B</text>
      <circle cx="210" cy="195" r="3.5" fill="#1e293b"/><text x="205" y="212" font-size="12" font-weight="bold">C</text>
      <circle cx="185" cy="160" r="3.5" fill="#64748b"/><text x="175" y="152" font-size="12" font-weight="bold" fill="#64748b">D</text>
      <circle cx="112" cy="95" r="4" fill="#dc2626"/><text x="96" y="95" font-size="12" font-weight="black" fill="#dc2626">M</text>
      <circle cx="275" cy="225" r="4" fill="#dc2626"/><text x="284" y="232" font-size="12" font-weight="black" fill="#dc2626">E</text>
      <circle cx="265" cy="160" r="4" fill="#dc2626"/><text x="274" y="162" font-size="12" font-weight="black" fill="#dc2626">F</text>
      <text x="282" y="195" font-size="11" font-weight="black" fill="#dc2626">EF</text>
    </svg>`,
    tikzCode: `% --- GIAO TUYẾN CỦA MẶT PHẲNG (MEF) VỚI HÌNH CHÓP S.ABCD ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (S) at (2,3.3);
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.2,-0.9);
  \\coordinate (C) at (3.2,-0.9);
  \\coordinate (D) at (2.7,0);
  \\coordinate (M) at ($(S)!0.5!(A)$);
  \\coordinate (E) at (intersection of A--B and D--C);
  \\coordinate (F) at (intersection of A--D and B--C);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D) (D) -- (F) (D) -- (E);
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw (B) -- (E) (C) -- (F);
  \\draw[very thick, red] (E) -- (F);
  \\draw[dashed, red] (M) -- (E) (M) -- (F);
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/below, D/above right, M/left, E/below right, F/right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-pyramid-section-apmq",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Hình chóp S.ABCD & Thiết diện APMQ (Hình thoi)",
    topic: "Hình học không gian - Điểm, Đường thẳng và Mặt phẳng",
    desc: "Mặt phẳng (α) đi qua AM và song song với BD cắt SB tại P và SD tại Q. Do AM cắt SO tại trọng tâm I của tam giác SAC nên SP/SB = SQ/SD = 2/3. Thiết diện APMQ thu được là hình thoi.",
    formula: "\\dfrac{SP}{SB} = \\dfrac{SQ}{SD} = \\dfrac{2}{3} \\implies \\text{Thiết diện } APMQ \\text{ là hình thoi}",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- S(160,30), A(65,170), B(120,210), C(270,210), D(215,170); O(167.5,190) -->
      <!-- M(215,120) on SC; I(165,137) = AM ∩ SO -->
      <!-- P(133,150) on SB; Q(197,123) on SD; PQ // BD -->
      <polygon points="65,170 133,150 215,120 197,123" fill="#fef08a" fill-opacity="0.65" stroke="#ca8a04" stroke-width="2"/>
      <!-- Hidden base edges & diagonals -->
      <line x1="65" y1="170" x2="215" y2="170" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="215" y1="170" x2="270" y2="210" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="160" y1="30" x2="215" y2="170" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="120" y1="210" x2="215" y2="170" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 2"/>
      <!-- SO and AM lines -->
      <line x1="160" y1="30" x2="167.5" y2="190" stroke="#475569" stroke-width="1.6" stroke-dasharray="4 2"/>
      <line x1="65" y1="170" x2="215" y2="120" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 2"/>
      <!-- Section edges AP, PM, MQ, QA -->
      <line x1="65" y1="170" x2="133" y2="150" stroke="#dc2626" stroke-width="2.6"/>
      <line x1="133" y1="150" x2="215" y2="120" stroke="#dc2626" stroke-width="2.6"/>
      <line x1="215" y1="120" x2="197" y2="123" stroke="#dc2626" stroke-width="2.6"/>
      <line x1="65" y1="170" x2="197" y2="123" stroke="#ca8a04" stroke-width="2.2" stroke-dasharray="4 2"/>
      <!-- Visible pyramid edges -->
      <line x1="160" y1="30" x2="65" y2="170" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="120" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="270" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="65" y1="170" x2="120" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="120" y1="210" x2="270" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Vertices -->
      <circle cx="160" cy="30" r="3.5" fill="#1e293b"/><text x="160" y="18" font-size="13" font-weight="black" text-anchor="middle">S</text>
      <circle cx="65" cy="170" r="4" fill="#dc2626"/><text x="48" y="175" font-size="12" font-weight="black" fill="#dc2626">A</text>
      <circle cx="120" cy="210" r="3.5" fill="#1e293b"/><text x="110" y="228" font-size="12" font-weight="bold">B</text>
      <circle cx="270" cy="210" r="3.5" fill="#1e293b"/><text x="280" y="215" font-size="12" font-weight="bold">C</text>
      <circle cx="215" cy="170" r="3.5" fill="#64748b"/><text x="224" y="168" font-size="12" font-weight="bold" fill="#64748b">D</text>
      <circle cx="215" cy="120" r="4" fill="#dc2626"/><text x="226" y="118" font-size="11.5" font-weight="black" fill="#dc2626">M</text>
      <circle cx="133" cy="150" r="4" fill="#dc2626"/><text x="120" y="148" font-size="11.5" font-weight="black" fill="#dc2626">P</text>
      <circle cx="197" cy="123" r="4" fill="#dc2626"/><text x="204" y="132" font-size="11.5" font-weight="black" fill="#dc2626">Q</text>
      <text x="160" y="168" font-size="11.5" font-weight="black" fill="#ca8a04" text-anchor="middle">Thiết diện APMQ (Hình thoi)</text>
    </svg>`,
    tikzCode: `% --- THIẾT DIỆN HÌNH THOI APMQ TRONG HÌNH CHÓP S.ABCD ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (S) at (2,3.3);
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.2,-1);
  \\coordinate (C) at (4.2,-1);
  \\coordinate (D) at (3.2,0);
  \\coordinate (O) at (2.1,-0.5);
  \\coordinate (M) at ($(S)!0.5!(C)$);
  \\coordinate (I) at ($(S)!0.66!(O)$);
  \\coordinate (P) at ($(S)!0.66!(B)$);
  \\coordinate (Q) at ($(S)!0.66!(D)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D) (B) -- (D) (A) -- (M) (S) -- (O) (A) -- (Q);
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[very thick, red] (A) -- (P) -- (M) -- (Q);
  \\fill[yellow!30, opacity=0.5] (A) -- (P) -- (M) -- (Q) -- cycle;
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, D/above right, M/right, P/below left, Q/above right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-parallel-lines-tetra",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Tứ diện ABCD & Hai đường thẳng song song, hai đường chéo nhau",
    topic: "Hình học không gian - Quan hệ song song",
    desc: "Trong tứ diện ABCD, gọi M, N lần lượt là trung điểm của AC và BC thì MN là đường trung bình tam giác ABC nên MN // AB và MN = 1/2 AB. Hai cạnh đối AB và CD chéo nhau.",
    formula: "MN \\parallel AB, \\quad MN = \\frac{1}{2}AB, \\quad AB \\text{ và } CD \\text{ chéo nhau}",
    svg: `<svg viewBox="0 0 340 245" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Tetrahedron ABCD: A(165,30), B(65,180), C(195,215), D(280,165); M midpoint AC(180,122.5), N midpoint BC(130,197.5) -->
      <polygon points="165,30 65,180 195,215" fill="#eff6ff" fill-opacity="0.5"/>
      <polygon points="165,30 195,215 280,165" fill="#e0e7ff" fill-opacity="0.5"/>
      <!-- Hidden edge BD (dashed) -->
      <line x1="65" y1="180" x2="280" y2="165" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Midsegment MN // AB (red solid) -->
      <line x1="180" y1="123" x2="130" y2="198" stroke="#dc2626" stroke-width="2.6"/>
      <!-- Visible edges: AB, BC, CD, AC, AD -->
      <line x1="165" y1="30" x2="65" y2="180" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="65" y1="180" x2="195" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="195" y1="215" x2="280" y2="165" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="165" y1="30" x2="195" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="165" y1="30" x2="280" y2="165" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Vertices -->
      <circle cx="165" cy="30" r="3.5" fill="#1e293b"/><text x="165" y="18" font-size="13" font-weight="black" text-anchor="middle">A</text>
      <circle cx="65" cy="180" r="3.5" fill="#1e293b"/><text x="48" y="185" font-size="12" font-weight="bold">B</text>
      <circle cx="195" cy="215" r="3.5" fill="#1e293b"/><text x="195" y="233" font-size="12" font-weight="bold">C</text>
      <circle cx="280" cy="165" r="3.5" fill="#1e293b"/><text x="288" y="168" font-size="12" font-weight="bold">D</text>
      <circle cx="180" cy="123" r="3.5" fill="#dc2626"/><text x="190" y="125" font-size="12" font-weight="black" fill="#dc2626">M</text>
      <circle cx="130" cy="198" r="3.5" fill="#dc2626"/><text x="118" y="216" font-size="12" font-weight="black" fill="#dc2626">N</text>
      <text x="90" y="98" font-size="11" font-weight="bold" fill="#2563eb">AB // MN</text>
    </svg>`,
    tikzCode: `% --- TỨ DIỆN ABCD VÀ HAI ĐƯỜNG THẲNG SONG SONG LỚP 11 ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (1.8,3.2);
  \\coordinate (B) at (0,0);
  \\coordinate (C) at (2.4,-0.9);
  \\coordinate (D) at (4.2,0.2);
  \\coordinate (M) at ($(A)!0.5!(C)$);
  \\coordinate (N) at ($(B)!0.5!(C)$);
  \\draw[dashed] (B) -- (D);
  \\draw[very thick, blue] (A) -- (B);
  \\draw[very thick, red] (M) -- (N) node[midway, right] {$MN \\parallel AB$};
  \\draw[thick] (B) -- (C) -- (D) -- (A) -- (C);
  \\foreach \\p/\\pos in {A/above, B/left, C/below, D/right, M/right, N/below left}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-line-parallel-plane",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Đường thẳng song song với mặt phẳng: d // a ⊂ (P) ⇒ d // (P)",
    topic: "Hình học không gian - Quan hệ song song",
    desc: "Nếu đường thẳng d không nằm trong mặt phẳng (P) và d song song với một đường thẳng a nằm trong (P) thì d song song với mặt phẳng (P).",
    formula: "d \\not\\subset (P), \\ d \\parallel a, \\ a \\subset (P) \\implies d \\parallel (P)",
    svg: `<svg viewBox="0 0 340 230" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Plane (P) -->
      <polygon points="45,190 235,190 295,120 105,120" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
      <text x="65" y="180" font-size="13" font-weight="black" fill="#4338ca">(P)</text>
      <!-- Plane (Q) containing d and intersecting (P) at a -->
      <polygon points="95,55 255,55 235,155 75,155" fill="#fef3c7" fill-opacity="0.45" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="262" y="70" font-size="12" font-weight="bold" fill="#b45309">(Q)</text>
      <!-- Line d above (P) -->
      <line x1="75" y1="65" x2="265" y2="65" stroke="#dc2626" stroke-width="2.8"/>
      <text x="273" y="69" font-size="13" font-weight="black" fill="#dc2626">d</text>
      <!-- Line a = (P) ∩ (Q) inside (P) -->
      <line x1="65" y1="155" x2="255" y2="155" stroke="#2563eb" stroke-width="2.6"/>
      <text x="262" y="159" font-size="13" font-weight="black" fill="#2563eb">a = (P) ∩ (Q)</text>
      <!-- Parallel arrows -->
      <text x="165" y="52" font-size="11" font-weight="bold" fill="#dc2626" text-anchor="middle">d // a ⇒ d // (P)</text>
    </svg>`,
    tikzCode: `% --- ĐƯỜNG THẲNG SONG SONG MẶT PHẲNG LỚP 11 ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, indigo, fill=indigo!10] (0,0) -- (4.2,0) -- (5.4,1.5) -- (1.2,1.5) -- cycle;
  \\node[above right, indigo] at (0.1,0.1) {$(P)$};
  \\draw[very thick, blue] (0.8,0.8) -- (4.4,0.8) node[right] {$a \\subset (P)$};
  \\draw[very thick, red] (0.8,2.3) -- (4.4,2.3) node[right] {$d \\parallel a$};
  \\draw[dashed, orange!80!black] (1,2.3) -- (1,0.8) (4.2,2.3) -- (4.2,0.8);
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-parallel-planes-prism",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Hai mặt phẳng song song (P) // (Q) & Hình lăng trụ ABC.A'B'C'",
    topic: "Hình học không gian - Quan hệ song song",
    desc: "Hai mặt đáy (ABC) và (A'B'C') của hình lăng trụ nằm trên hai mặt phẳng song song, các cạnh bên AA', BB', CC' song song và bằng nhau, các mặt bên là hình bình hành.",
    formula: "(ABC) \\parallel (A'B'C'), \\quad AA' \\parallel BB' \\parallel CC'",
    svg: `<svg viewBox="0 0 340 245" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Oblique Prism ABC.A'B'C': Bottom A(60,180), B(145,215), C(245,180); Top A'(95,55), B'(180,90), C'(280,55) -->
      <polygon points="95,55 180,90 280,55" fill="#e0e7ff" fill-opacity="0.65" stroke="#4f46e5" stroke-width="2.3"/>
      <polygon points="60,180 145,215 245,180" fill="#dbeafe" fill-opacity="0.45"/>
      <!-- Hidden edge AC (dashed) -->
      <line x1="60" y1="180" x2="245" y2="180" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Visible lateral edges AA', BB', CC' and base edges AB, BC -->
      <line x1="60" y1="180" x2="95" y2="55" stroke="#dc2626" stroke-width="2.3"/>
      <line x1="145" y1="215" x2="180" y2="90" stroke="#dc2626" stroke-width="2.3"/>
      <line x1="245" y1="180" x2="280" y2="55" stroke="#dc2626" stroke-width="2.3"/>
      <line x1="60" y1="180" x2="145" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="145" y1="215" x2="245" y2="180" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Vertices -->
      <circle cx="95" cy="55" r="3.5" fill="#4f46e5"/><text x="75" y="55" font-size="12" font-weight="bold">A'</text>
      <circle cx="180" cy="90" r="3.5" fill="#4f46e5"/><text x="176" y="106" font-size="12" font-weight="bold">B'</text>
      <circle cx="280" cy="55" r="3.5" fill="#4f46e5"/><text x="288" y="58" font-size="12" font-weight="bold">C'</text>
      <circle cx="60" cy="180" r="3.5" fill="#1e293b"/><text x="42" y="184" font-size="12" font-weight="bold">A</text>
      <circle cx="145" cy="215" r="3.5" fill="#1e293b"/><text x="140" y="232" font-size="12" font-weight="bold">B</text>
      <circle cx="245" cy="180" r="3.5" fill="#1e293b"/><text x="254" y="185" font-size="12" font-weight="bold">C</text>
    </svg>`,
    tikzCode: `% --- HÌNH LĂNG TRỤ TAM GIÁC & HAI MẶT PHẲNG SONG SONG LỚP 11 ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.5,-0.8);
  \\coordinate (C) at (3.6,0);
  \\coordinate (v) at (0.7,2.6);
  \\coordinate (A') at ($(A)+(v)$);
  \\coordinate (B') at ($(B)+(v)$);
  \\coordinate (C') at ($(C)+(v)$);
  \\draw[dashed] (A) -- (C);
  \\draw[thick, fill=indigo!12] (A') -- (B') -- (C') -- cycle;
  \\draw[thick] (A) -- (B) -- (C);
  \\draw[thick, red] (A) -- (A') (B) -- (B') (C) -- (C');
  \\foreach \\p/\\pos in {A/left, B/below, C/right, A'/above left, B'/above, C'/above right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-parallel-projection",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l14",
    title: "Phép chiếu song song lên mặt phẳng (P) theo phương l",
    topic: "Hình học không gian - Quan hệ song song",
    desc: "Phép chiếu song song biến ba điểm thẳng hàng thành ba điểm thẳng hàng, bảo toàn thứ tự và tỉ số độ dài của hai đoạn thẳng cùng nằm trên một đường thẳng hoặc song song.",
    formula: "\\frac{AB}{BC} = \\frac{A'B'}{B'C'} \\quad (\\text{Phép chiếu song song theo phương } l)",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Projection plane (P) -->
      <polygon points="40,200 245,200 305,130 100,130" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
      <text x="60" y="190" font-size="13" font-weight="black" fill="#334155">(P)</text>
      <!-- Segment AC with B in space: A(85,55), B(145,45), C(235,30) -->
      <line x1="85" y1="55" x2="235" y2="30" stroke="#2563eb" stroke-width="2.6"/>
      <!-- Projected segment A'C' on (P): A'(110,175), B'(170,165), C'(260,150) -->
      <line x1="110" y1="175" x2="260" y2="150" stroke="#059669" stroke-width="2.6"/>
      <!-- Parallel projection rays along direction l -->
      <line x1="85" y1="55" x2="110" y2="175" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="145" y1="45" x2="170" y2="165" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="235" y1="30" x2="260" y2="150" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Direction line l -->
      <line x1="40" y1="30" x2="65" y2="150" stroke="#dc2626" stroke-width="2.2"/>
      <text x="30" y="45" font-size="13" font-weight="black" fill="#dc2626">l</text>
      <!-- Points -->
      <circle cx="85" cy="55" r="3.5" fill="#2563eb"/><text x="72" y="50" font-size="12" font-weight="bold">A</text>
      <circle cx="145" cy="45" r="3.5" fill="#2563eb"/><text x="142" y="34" font-size="12" font-weight="bold">B</text>
      <circle cx="235" cy="30" r="3.5" fill="#2563eb"/><text x="242" y="32" font-size="12" font-weight="bold">C</text>
      <circle cx="110" cy="175" r="3.5" fill="#059669"/><text x="98" y="190" font-size="12" font-weight="bold" fill="#059669">A'</text>
      <circle cx="170" cy="165" r="3.5" fill="#059669"/><text x="168" y="183" font-size="12" font-weight="bold" fill="#059669">B'</text>
      <circle cx="260" cy="150" r="3.5" fill="#059669"/><text x="266" y="164" font-size="12" font-weight="bold" fill="#059669">C'</text>
    </svg>`,
    tikzCode: `% --- PHÉP CHIẾU SONG SONG LỚP 11 ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, gray, fill=gray!10] (0,0) -- (4.5,0) -- (5.7,1.4) -- (1.2,1.4) -- cycle;
  \\node[above right] at (0.1,0.1) {$(P)$};
  \\coordinate (A) at (1.2,2.8);
  \\coordinate (B) at (2.4,3.0);
  \\coordinate (C) at (4.2,3.3);
  \\coordinate (A') at (1.6,0.5);
  \\coordinate (B') at (2.8,0.7);
  \\coordinate (C') at (4.6,1.0);
  \\draw[very thick, blue] (A) -- (C);
  \\draw[very thick, teal] (A') -- (C');
  \\draw[dashed, red] (A) -- (A') (B) -- (B') (C) -- (C');
  \\foreach \\p in {A,B,C} \\fill (\\p) circle (1.5pt) node[above] {$\\p$};
  \\foreach \\p in {A',B',C'} \\fill (\\p) circle (1.5pt) node[below] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-parallel-intersection-s",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Hình chóp S.ABCD & Giao tuyến d qua S song song AB, CD",
    topic: "Hình học không gian - Hai đường thẳng song song",
    desc: "Trong hình chóp S.ABCD (đáy hình bình hành), hai mặt phẳng (SAB) và (SCD) chứa hai đường thẳng song song AB // CD và có điểm chung S. Do đó giao tuyến của chúng là đường thẳng d đi qua S và song song với AB, CD.",
    formula: "AB \\parallel CD, \\ S \\in (SAB) \\cap (SCD) \\implies (SAB) \\cap (SCD) = d \\parallel AB \\parallel CD",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base ABCD: A(60,170), B(120,215), C(275,215), D(215,170); S(160,50) -->
      <polygon points="160,50 60,170 120,215" fill="#eff6ff" fill-opacity="0.4"/>
      <polygon points="160,50 215,170 275,215" fill="#fef3c7" fill-opacity="0.35"/>
      <!-- Intersection line d through S parallel to AB, CD (red bold) -->
      <line x1="70" y1="50" x2="250" y2="50" stroke="#dc2626" stroke-width="2.6"/>
      <text x="255" y="54" font-size="13" font-weight="black" fill="#dc2626">d // AB // CD</text>
      <!-- Hidden edges: AD, CD, SD (dashed) -->
      <line x1="60" y1="170" x2="215" y2="170" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4"/>
      <line x1="215" y1="170" x2="275" y2="215" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4"/>
      <line x1="160" y1="50" x2="215" y2="170" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4"/>
      <!-- Visible edges: SA, SB, SC, AB, BC (solid) -->
      <line x1="160" y1="50" x2="60" y2="170" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="50" x2="120" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="50" x2="275" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="60" y1="170" x2="120" y2="215" stroke="#2563eb" stroke-width="2.5"/>
      <line x1="120" y1="215" x2="275" y2="215" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Vertices -->
      <circle cx="160" cy="50" r="4" fill="#dc2626"/><text x="156" y="38" font-size="13" font-weight="black" fill="#dc2626">S</text>
      <circle cx="60" cy="170" r="3.5" fill="#1e293b"/><text x="44" y="174" font-size="12" font-weight="bold">A</text>
      <circle cx="120" cy="215" r="3.5" fill="#1e293b"/><text x="115" y="232" font-size="12" font-weight="bold">B</text>
      <circle cx="275" cy="215" r="3.5" fill="#1e293b"/><text x="282" y="222" font-size="12" font-weight="bold">C</text>
      <circle cx="215" cy="170" r="3.5" fill="#1e293b"/><text x="222" y="167" font-size="12" font-weight="bold">D</text>
    </svg>`,
    tikzCode: `% --- GIAO TUYẾN SONG SONG QUA ĐỈNH S CỦA HÌNH CHÓP LỚP 11 ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.2,-1.2);
  \\coordinate (C) at (4.5,-1.2);
  \\coordinate (D) at (3.3,0);
  \\coordinate (S) at (2.1,3.2);
  \\draw[dashed, gray] (A) -- (D) -- (C) (S) -- (D);
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  % Giao tuyến d qua S song song AB, CD
  \\draw[very thick, red] ($(S)-(1.8,0)$) -- ($(S)+(1.8,0)$) node[right] {$d \\parallel AB \\parallel CD$};
  \\foreach \\p/\\pos in {S/above, A/left, B/below left, C/below right, D/above right}
    \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-tetra-midsegment-parallelogram",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Tứ diện ABCD & Thiết diện hình bình hành PQRS",
    topic: "Hình học không gian - Hai đường thẳng song song",
    desc: "Gọi P, Q, R, S lần lượt là trung điểm của AB, BC, CD, DA trong tứ diện ABCD. Ta có PQ // AC // SR và PS // BD // QR. Do đó tứ giác PQRS là hình bình hành.",
    formula: "PQ \\parallel SR \\parallel AC, \\quad PS \\parallel QR \\parallel BD \\implies PQRS \\text{ là hình bình hành}",
    svg: `<svg viewBox="0 0 340 245" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Tetrahedron ABCD: A(165,30), B(65,185), C(185,220), D(275,160) -->
      <!-- Midpoints: P on AB(115,107.5), Q on BC(125,202.5), R on CD(230,190), S on AD(220,95) -->
      <polygon points="115,108 125,203 230,190 220,95" fill="#10b981" fill-opacity="0.35" stroke="#059669" stroke-width="2"/>
      <!-- Hidden edges: BD (dashed), PS (dashed on hidden face ABD) -->
      <line x1="65" y1="185" x2="275" y2="160" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Visible edges of tetrahedron -->
      <line x1="165" y1="30" x2="65" y2="185" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="65" y1="185" x2="185" y2="220" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="185" y1="220" x2="275" y2="160" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="165" y1="30" x2="185" y2="220" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="165" y1="30" x2="275" y2="160" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Midpoints P, Q, R, S -->
      <circle cx="115" cy="108" r="3.5" fill="#059669"/><text x="100" y="105" font-size="12" font-weight="black" fill="#059669">P</text>
      <circle cx="125" cy="203" r="3.5" fill="#059669"/><text x="118" y="222" font-size="12" font-weight="black" fill="#059669">Q</text>
      <circle cx="230" cy="190" r="3.5" fill="#059669"/><text x="238" y="200" font-size="12" font-weight="black" fill="#059669">R</text>
      <circle cx="220" cy="95" r="3.5" fill="#059669"/><text x="228" y="93" font-size="12" font-weight="black" fill="#059669">S</text>
      <!-- Tetrahedron Vertices -->
      <circle cx="165" cy="30" r="3.5" fill="#1e293b"/><text x="165" y="18" font-size="13" font-weight="black">A</text>
      <circle cx="65" cy="185" r="3.5" fill="#1e293b"/><text x="48" y="190" font-size="12" font-weight="bold">B</text>
      <circle cx="185" cy="220" r="3.5" fill="#1e293b"/><text x="185" y="238" font-size="12" font-weight="bold">C</text>
      <circle cx="275" cy="160" r="3.5" fill="#1e293b"/><text x="284" y="164" font-size="12" font-weight="bold">D</text>
    </svg>`,
    tikzCode: `% --- THIẾT DIỆN HÌNH BÌNH HÀNH TRONG TỨ DIỆN LỚP 11 ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (1.8,3.2);
  \\coordinate (B) at (0,0);
  \\coordinate (C) at (2.2,-0.9);
  \\coordinate (D) at (4.0,0.2);
  \\coordinate (P) at ($(A)!0.5!(B)$);
  \\coordinate (Q) at ($(B)!0.5!(C)$);
  \\coordinate (R) at ($(C)!0.5!(D)$);
  \\coordinate (S) at ($(D)!0.5!(A)$);
  \\draw[dashed, gray] (B) -- (D) (P) -- (S);
  \\draw[thick] (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[very thick, teal, fill=teal!20, fill opacity=0.5] (P) -- (Q) -- (R) -- (S) -- cycle;
  \\foreach \\p/\\pos in {A/above, B/left, C/below, D/right, P/left, Q/below, R/right, S/above right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-line-parallel-pyramid",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Hình chóp S.ABCD & OM song song mặt phẳng (SAD)",
    topic: "Hình học không gian - Đường thẳng song song mặt phẳng",
    desc: "Đáy ABCD là hình bình hành tâm O, M là trung điểm cạnh SC. Trong tam giác SAC, OM là đường trung bình nên OM // SA. Do SA nằm trong mặt phẳng (SAD), suy ra OM // (SAD).",
    formula: "OM \\parallel SA, \\ SA \\subset (SAD) \\implies OM \\parallel (SAD)",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base ABCD: A(65,165), B(120,210), C(275,210), D(220,165); O(170,187.5); Apex S(160,30); M(217.5,120) -->
      <!-- Shaded face (SAD) -->
      <polygon points="160,30 65,165 220,165" fill="#e0e7ff" fill-opacity="0.45"/>
      <!-- Hidden base lines & diagonals: AD, CD, AC, BD (dashed) -->
      <line x1="65" y1="165" x2="220" y2="165" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4"/>
      <line x1="220" y1="165" x2="275" y2="210" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4"/>
      <line x1="65" y1="165" x2="275" y2="210" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="120" y1="210" x2="220" y2="165" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="160" y1="30" x2="220" y2="165" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4"/>
      <!-- Highlighted OM // SA (red bold dashed) -->
      <line x1="170" y1="188" x2="218" y2="120" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="5 3"/>
      <!-- Highlighted SA (blue solid) -->
      <line x1="160" y1="30" x2="65" y2="165" stroke="#2563eb" stroke-width="2.6"/>
      <!-- Visible edges -->
      <line x1="160" y1="30" x2="120" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="275" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="65" y1="165" x2="120" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="120" y1="210" x2="275" y2="210" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Points -->
      <circle cx="160" cy="30" r="3.5" fill="#1e293b"/><text x="156" y="18" font-size="13" font-weight="black">S</text>
      <circle cx="65" cy="165" r="3.5" fill="#2563eb"/><text x="48" y="168" font-size="12" font-weight="bold" fill="#2563eb">A</text>
      <circle cx="120" cy="210" r="3.5" fill="#1e293b"/><text x="112" y="228" font-size="12" font-weight="bold">B</text>
      <circle cx="275" cy="210" r="3.5" fill="#1e293b"/><text x="282" y="215" font-size="12" font-weight="bold">C</text>
      <circle cx="220" cy="165" r="3.5" fill="#1e293b"/><text x="226" y="162" font-size="12" font-weight="bold">D</text>
      <circle cx="170" cy="188" r="3.5" fill="#dc2626"/><text x="168" y="204" font-size="12" font-weight="black" fill="#dc2626">O</text>
      <circle cx="218" cy="120" r="3.5" fill="#dc2626"/><text x="226" y="120" font-size="12" font-weight="black" fill="#dc2626">M</text>
      <text x="210" y="152" font-size="11" font-weight="bold" fill="#dc2626">OM // SA ⇒ OM // (SAD)</text>
    </svg>`,
    tikzCode: `% --- OM SONG SONG MẶT PHẲNG (SAD) LỚP 11 ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.2,-1.2);
  \\coordinate (C) at (4.5,-1.2);
  \\coordinate (D) at (3.3,0);
  \\coordinate (S) at (2.0,3.2);
  \\coordinate (O) at (2.25,-0.6);
  \\coordinate (M) at ($(S)!0.5!(C)$);
  \\draw[dashed, gray] (A) -- (D) -- (C) (S) -- (D) (A) -- (C) (B) -- (D);
  \\draw[dashed, very thick, red] (O) -- (M) node[midway, right] {$OM \\parallel SA$};
  \\draw[very thick, blue] (S) -- (A);
  \\draw[thick] (A) -- (B) -- (C) -- (S) -- (B);
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, D/above right, O/below, M/right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-planes-parallel-pyramid",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Hình chóp S.ABCD & Mặt phẳng (MNP) song song mặt đáy (ABCD)",
    topic: "Hình học không gian - Hai mặt phẳng song song",
    desc: "Gọi M, N, P lần lượt là trung điểm của SA, SB, SC trong hình chóp S.ABCD. Vì MN // AB và NP // BC nên hai đường thẳng cắt nhau trong (MNP) cùng song song với mặt đáy (ABCD), suy ra (MNP) // (ABCD).",
    formula: "MN \\parallel AB, \\ NP \\parallel BC \\implies (MNP) \\parallel (ABCD)",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Apex S(160,30); Base ABCD: A(65,175), B(120,220), C(275,220), D(220,175) -->
      <!-- Midpoints: M on SA(112.5,102.5), N on SB(140,125), P on SC(217.5,125), Q on SD(190,102.5) -->
      <!-- Parallel plane MNPQ (teal shaded) -->
      <polygon points="112,103 140,125 218,125 190,103" fill="#06b6d4" fill-opacity="0.35" stroke="#0891b2" stroke-width="1.8"/>
      <!-- Hidden edges: AD, CD, SD, MQ (dashed) -->
      <line x1="65" y1="175" x2="220" y2="175" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4"/>
      <line x1="220" y1="175" x2="275" y2="220" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4"/>
      <line x1="160" y1="30" x2="220" y2="175" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4"/>
      <!-- Visible edges -->
      <line x1="160" y1="30" x2="65" y2="175" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="120" y2="220" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="160" y1="30" x2="275" y2="220" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="65" y1="175" x2="120" y2="220" stroke="#2563eb" stroke-width="2.5"/>
      <line x1="120" y1="220" x2="275" y2="220" stroke="#2563eb" stroke-width="2.5"/>
      <!-- Points -->
      <circle cx="160" cy="30" r="3.5" fill="#1e293b"/><text x="156" y="18" font-size="13" font-weight="black">S</text>
      <circle cx="65" cy="175" r="3.5" fill="#1e293b"/><text x="48" y="178" font-size="12" font-weight="bold">A</text>
      <circle cx="120" cy="220" r="3.5" fill="#1e293b"/><text x="114" y="238" font-size="12" font-weight="bold">B</text>
      <circle cx="275" cy="220" r="3.5" fill="#1e293b"/><text x="282" y="224" font-size="12" font-weight="bold">C</text>
      <circle cx="220" cy="175" r="3.5" fill="#1e293b"/><text x="226" y="172" font-size="12" font-weight="bold">D</text>
      <circle cx="112" cy="103" r="3" fill="#0891b2"/><text x="96" y="102" font-size="11" font-weight="black" fill="#0891b2">M</text>
      <circle cx="140" cy="125" r="3" fill="#0891b2"/><text x="135" y="140" font-size="11" font-weight="black" fill="#0891b2">N</text>
      <circle cx="218" cy="125" r="3.5" fill="#0891b2"/><text x="224" y="130" font-size="11" font-weight="black" fill="#0891b2">P</text>
      <text x="145" y="92" font-size="11" font-weight="bold" fill="#0891b2">(MNP) // (ABCD)</text>
    </svg>`,
    tikzCode: `% --- HAI MẶT PHẲNG SONG SONG TRONG HÌNH CHÓP LỚP 11 ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.2,-1.2);
  \\coordinate (C) at (4.5,-1.2);
  \\coordinate (D) at (3.3,0);
  \\coordinate (S) at (2.0,3.2);
  \\coordinate (M) at ($(S)!0.5!(A)$);
  \\coordinate (N) at ($(S)!0.5!(B)$);
  \\coordinate (P) at ($(S)!0.5!(C)$);
  \\coordinate (Q) at ($(S)!0.5!(D)$);
  \\draw[dashed, gray] (A) -- (D) -- (C) (S) -- (D) (M) -- (Q) -- (P);
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[very thick, teal, fill=teal!20, fill opacity=0.5] (M) -- (N) -- (P) -- (Q) -- cycle;
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, D/above right, M/left, N/below, P/right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-thales-space",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Định lý Thalès trong không gian (3 mặt phẳng song song chắn 2 cát tuyến)",
    topic: "Hình học không gian - Hai mặt phẳng song song",
    desc: "Ba mặt phẳng đôi một song song (α) // (β) // (γ) chắn trên hai cát tuyến bất kì d₁ và d₂ các đoạn thẳng tương ứng tỉ lệ: AB / A'B' = BC / B'C' = AC / A'C'.",
    formula: "\\frac{AB}{A'B'} = \\frac{BC}{B'C'} = \\frac{AC}{A'C'} \\quad ((\\alpha) \\parallel (\\beta) \\parallel (\\gamma))",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 3 parallel planes: (alpha) top y=40..75, (beta) mid y=105..140, (gamma) bot y=170..205 -->
      <polygon points="45,70 230,70 285,35 100,35" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
      <text x="60" y="62" font-size="12" font-weight="black" fill="#1d4ed8">(α)</text>
      <polygon points="45,135 230,135 285,100 100,100" fill="#f0fdf4" stroke="#10b981" stroke-width="1.8"/>
      <text x="60" y="127" font-size="12" font-weight="black" fill="#047857">(β)</text>
      <polygon points="45,200 230,200 285,165 100,165" fill="#fefce8" stroke="#eab308" stroke-width="1.8"/>
      <text x="60" y="192" font-size="12" font-weight="black" fill="#a16207">(γ)</text>
      <!-- Transversals d1 (red) and d2 (purple) -->
      <line x1="110" y1="20" x2="145" y2="225" stroke="#dc2626" stroke-width="2.3"/>
      <text x="100" y="24" font-size="12" font-weight="black" fill="#dc2626">d₁</text>
      <line x1="240" y1="20" x2="205" y2="225" stroke="#7c3aed" stroke-width="2.3"/>
      <text x="248" y="24" font-size="12" font-weight="black" fill="#7c3aed">d₂</text>
      <!-- Intersection points on d1: A(116,53), B(128,118), C(140,183) -->
      <circle cx="116" cy="53" r="3.5" fill="#dc2626"/><text x="122" y="52" font-size="11" font-weight="black" fill="#dc2626">A</text>
      <circle cx="128" cy="118" r="3.5" fill="#dc2626"/><text x="134" y="117" font-size="11" font-weight="black" fill="#dc2626">B</text>
      <circle cx="140" cy="183" r="3.5" fill="#dc2626"/><text x="146" y="182" font-size="11" font-weight="black" fill="#dc2626">C</text>
      <!-- Intersection points on d2: A'(235,53), B'(223,118), C'(211,183) -->
      <circle cx="235" cy="53" r="3.5" fill="#7c3aed"/><text x="242" y="55" font-size="11" font-weight="black" fill="#7c3aed">A'</text>
      <circle cx="223" cy="118" r="3.5" fill="#7c3aed"/><text x="230" y="120" font-size="11" font-weight="black" fill="#7c3aed">B'</text>
      <circle cx="211" cy="183" r="3.5" fill="#7c3aed"/><text x="218" y="185" font-size="11" font-weight="black" fill="#7c3aed">C'</text>
    </svg>`,
    tikzCode: `% --- ĐỊNH LÝ THALÈS TRONG KHÔNG GIAN LỚP 11 ---
\\begin{tikzpicture}[scale=1]
  % 3 mặt phẳng song song
  \\draw[thick, blue, fill=blue!10] (0,0) -- (4,0) -- (5,1) -- (1,1) -- cycle node[below right] {$(\\gamma)$};
  \\draw[thick, teal, fill=teal!10] (0,1.5) -- (4,1.5) -- (5,2.5) -- (1,2.5) -- cycle node[below right] {$(\\beta)$};
  \\draw[thick, purple, fill=purple!10] (0,3) -- (4,3) -- (5,4) -- (1,4) -- cycle node[below right] {$(\\alpha)$};
  % Cát tuyến d1 và d2
  \\draw[very thick, red] (1.5,4.3) -- (2.2,-0.3) node[below] {$d_1$};
  \\draw[very thick, violet] (3.8,4.3) -- (3.2,-0.3) node[below] {$d_2$};
  % Nhãn điểm
  \\filldraw[red] (1.65,3.3) circle (1.5pt) node[left] {$A$};
  \\filldraw[red] (1.85,1.8) circle (1.5pt) node[left] {$B$};
  \\filldraw[red] (2.05,0.3) circle (1.5pt) node[left] {$C$};
  \\filldraw[violet] (3.65,3.3) circle (1.5pt) node[right] {$A'$};
  \\filldraw[violet] (3.48,1.8) circle (1.5pt) node[right] {$B'$};
  \\filldraw[violet] (3.30,0.3) circle (1.5pt) node[right] {$C'$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-line-plane-perp",
    grade: 11,
    chapterId: "g11-c7",
    lessonId: "g11-c7-l23",
    title: "Đường thẳng vuông góc với mặt phẳng",
    topic: "Hình học không gian",
    desc: "Đường thẳng d vuông góc với hai đường thẳng cắt nhau a và b cùng nằm trong mặt phẳng (P) thì d vuông góc với (P).",
    formula: "d \\perp a, \\ d \\perp b, \\ a \\cap b = O, \\ a, b \\subset (P) \\implies d \\perp (P)",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Plane (P) parallelogram: (50,170), (220,170), (290,100), (120,100) -->
      <polygon points="50,170 220,170 290,100 120,100" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>
      <text x="65" y="160" font-size="13" font-weight="black" fill="#475569">(P)</text>
      <!-- Line a and b in (P) crossing at O(180, 135) -->
      <line x1="100" y1="145" x2="260" y2="125" stroke="#2563eb" stroke-width="2"/>
      <text x="265" y="128" font-size="12" font-weight="bold" fill="#2563eb">a</text>
      <line x1="140" y1="110" x2="220" y2="160" stroke="#059669" stroke-width="2"/>
      <text x="225" y="165" font-size="12" font-weight="bold" fill="#059669">b</text>
      <!-- Point O -->
      <circle cx="180" cy="135" r="3.5" fill="#1e1b4b"/><text x="188" y="146" font-size="12" font-weight="bold">O</text>
      <!-- Line d perpendicular to (P) at O -->
      <line x1="180" y1="20" x2="180" y2="135" stroke="#dc2626" stroke-width="2.8"/>
      <line x1="180" y1="135" x2="180" y2="180" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 3"/>
      <line x1="180" y1="180" x2="180" y2="220" stroke="#dc2626" stroke-width="2.5"/>
      <text x="188" y="30" font-size="14" font-weight="black" fill="#dc2626">d</text>
      <!-- Right angle markers -->
      <path d="M 180,123 L 192,121 L 192,133" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    </svg>`,
    tikzCode: `% --- ĐƯỜNG THẲNG VUÔNG GÓC MẶT PHẲNG LỚP 11 ---
\\begin{tikzpicture}[scale=1]
  % Mặt phẳng (P)
  \\draw[thick, gray, fill=gray!10] (0,0) -- (4,0) -- (5.5,1.5) -- (1.5,1.5) -- cycle;
  \\node[above right] at (0,0) {$(P)$};
  % Hai đường thẳng cắt nhau a, b tại O
  \\coordinate (O) at (2.8,0.75);
  \\draw[thick, blue] (1,0.6) -- (4.5,0.9) node[right] {$a$};
  \\draw[thick, teal] (1.8,1.3) -- (3.8,0.2) node[right] {$b$};
  \\fill (O) circle (1.5pt) node[below right] {$O$};
  % Đường thẳng d vuông góc tại O
  \\draw[very thick, red] (O) -- (2.8,3) node[above] {$d$};
  \\draw[dashed, red] (O) -- (2.8,-0.5);
  \\draw[very thick, red] (2.8,-0.5) -- (2.8,-1.2);
  % Góc vuông
  \\draw[red] (2.8, 1) -- (3, 1) -- (3, 0.75);
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-perp-lines-cube",
    grade: 11,
    chapterId: "g11-c7",
    lessonId: "g11-c7-l22",
    title: "Hai đường thẳng vuông góc trong không gian (Hình lập phương ABCD.A'B'C'D')",
    topic: "Hình học không gian - Quan hệ vuông góc",
    desc: "Trong hình lập phương ABCD.A'B'C'D', vì B'D' // BD và AC ⊥ BD (hai đường chéo hình vuông) nên góc giữa hai đường thẳng chéo nhau AC và B'D' bằng 90°, tức AC ⊥ B'D'.",
    formula: "AC \\perp BD, \\ B'D' \\parallel BD \\implies (AC, B'D') = 90^\\circ \\iff AC \\perp B'D'",
    svg: `<svg viewBox="0 0 340 245" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Cube ABCD.A'B'C'D': Bottom A(95,155), B(55,200), C(205,200), D(245,155); Top A'(95,45), B'(55,90), C'(205,90), D'(245,45) -->
      <polygon points="95,45 245,45 205,90 55,90" fill="#e0e7ff" fill-opacity="0.55" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Hidden edges (dashed): AA', AB, AD, AC, BD -->
      <line x1="95" y1="45" x2="95" y2="155" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="95" y1="155" x2="55" y2="200" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="95" y1="155" x2="245" y2="155" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="95" y1="155" x2="205" y2="200" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5 3"/>
      <line x1="55" y1="200" x2="245" y2="155" stroke="#059669" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Top diagonal B'D' (solid red) -->
      <line x1="55" y1="90" x2="245" y2="45" stroke="#dc2626" stroke-width="2.8"/>
      <!-- Visible cube edges -->
      <line x1="55" y1="90" x2="55" y2="200" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="205" y1="90" x2="205" y2="200" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="245" y1="45" x2="245" y2="155" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="55" y1="200" x2="205" y2="200" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="205" y1="200" x2="245" y2="155" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Labels -->
      <text x="80" y="154" font-size="12" font-weight="bold">A</text>
      <text x="38" y="208" font-size="12" font-weight="bold">B</text>
      <text x="208" y="216" font-size="12" font-weight="bold">C</text>
      <text x="254" y="160" font-size="12" font-weight="bold">D</text>
      <text x="80" y="38" font-size="12" font-weight="bold">A'</text>
      <text x="35" y="92" font-size="12" font-weight="bold" fill="#dc2626">B'</text>
      <text x="210" y="88" font-size="12" font-weight="bold">C'</text>
      <text x="252" y="45" font-size="12" font-weight="bold" fill="#dc2626">D'</text>
      <text x="150" y="62" font-size="11" font-weight="black" fill="#dc2626">B'D' ⊥ AC</text>
    </svg>`,
    tikzCode: `% --- HAI ĐƯỜNG THẲNG VUÔNG GÓC TRONG HÌNH LẬP PHƯƠNG LỚP 11 ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (-1,-1.1);
  \\coordinate (D) at (3,0);
  \\coordinate (C) at ($(B)+(D)-(A)$);
  \\coordinate (A') at (0,2.7);
  \\coordinate (B') at ($(B)+(A')-(A)$);
  \\coordinate (C') at ($(C)+(A')-(A)$);
  \\coordinate (D') at ($(D)+(A')-(A)$);
  \\draw[dashed] (A) -- (B) (A) -- (D) (A) -- (A') (B) -- (D);
  \\draw[dashed, very thick, blue] (A) -- (C);
  \\draw[very thick, red] (B') -- (D');
  \\draw[thick] (B) -- (C) -- (D) -- (D') -- (A') -- (B') -- (B) (B') -- (C') -- (D') (C) -- (C');
  \\foreach \\p/\\pos in {A/left, B/below left, C/below right, D/right, A'/above left, B'/left, C'/above, D'/right}
    \\fill (\\p) circle (1.3pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-perp-planes-pyramid",
    grade: 11,
    chapterId: "g11-c7",
    lessonId: "g11-c7-l24",
    title: "Hai mặt phẳng vuông góc: Hình chóp S.ABCD có SA ⊥ (ABCD)",
    topic: "Hình học không gian - Quan hệ vuông góc",
    desc: "Hình chóp S.ABCD có cạnh bên SA ⊥ (ABCD) và đáy ABCD là hình chữ nhật. Khi đó (SAB) ⊥ (ABCD), (SAD) ⊥ (ABCD) và BC ⊥ (SAB) nên (SBC) ⊥ (SAB).",
    formula: "SA \\perp (ABCD), \\ BC \\perp AB \\implies BC \\perp (SAB) \\implies (SBC) \\perp (SAB)",
    svg: `<svg viewBox="0 0 340 245" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base ABCD: A(85,155), B(50,205), C(225,205), D(260,155); Apex S(85,30) directly above A -->
      <polygon points="85,30 50,205 225,205" fill="#eff6ff" fill-opacity="0.5"/>
      <polygon points="85,30 225,205 260,155" fill="#e0e7ff" fill-opacity="0.5"/>
      <!-- Hidden lines (dashed): SA, AB, AD -->
      <line x1="85" y1="30" x2="85" y2="155" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 3"/>
      <line x1="85" y1="155" x2="50" y2="205" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="85" y1="155" x2="260" y2="155" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <!-- Right angle markers at A -->
      <path d="M 85,140 L 98,140 L 98,155" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <path d="M 85,142 L 77,153 L 77,166" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <!-- Visible edges: SB, SC, SD, BC, CD -->
      <line x1="85" y1="30" x2="50" y2="205" stroke="#1e293b" stroke-width="2.3"/>
      <line x1="85" y1="30" x2="225" y2="205" stroke="#4f46e5" stroke-width="2.3"/>
      <line x1="85" y1="30" x2="260" y2="155" stroke="#1e293b" stroke-width="2.3"/>
      <line x1="50" y1="205" x2="225" y2="205" stroke="#1e293b" stroke-width="2.3"/>
      <line x1="225" y1="205" x2="260" y2="155" stroke="#1e293b" stroke-width="2.3"/>
      <!-- Vertices -->
      <circle cx="85" cy="30" r="4" fill="#dc2626"/><text x="85" y="18" font-size="13" font-weight="black" text-anchor="middle" fill="#dc2626">S</text>
      <circle cx="85" cy="155" r="3.5" fill="#dc2626"/><text x="68" y="153" font-size="12" font-weight="black" fill="#dc2626">A</text>
      <circle cx="50" cy="205" r="3.5" fill="#1e293b"/><text x="34" y="212" font-size="12" font-weight="bold">B</text>
      <circle cx="225" cy="205" r="3.5" fill="#1e293b"/><text x="228" y="222" font-size="12" font-weight="bold">C</text>
      <circle cx="260" cy="155" r="3.5" fill="#1e293b"/><text x="268" y="160" font-size="12" font-weight="bold">D</text>
      <text x="94" y="98" font-size="11" font-weight="bold" fill="#dc2626">SA ⊥ (ABCD)</text>
    </svg>`,
    tikzCode: `% --- HÌNH CHÓP S.ABCD CÓ SA VUÔNG GÓC ĐÁY LỚP 11 ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (-1,-1.2);
  \\coordinate (D) at (3.6,0);
  \\coordinate (C) at ($(B)+(D)-(A)$);
  \\coordinate (S) at (0,3.2);
  \\draw[dashed, very thick, red] (S) -- (A) node[midway, right] {$h$};
  \\draw[dashed] (A) -- (B) (A) -- (D);
  \\draw[red] (0,0.3) -| (0.3,0);
  \\draw[thick] (S) -- (B) -- (C) -- (D) -- (S) -- (C);
  \\foreach \\p/\\pos in {S/above, A/left, B/below left, C/below right, D/right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-distance-pyramid",
    grade: 11,
    chapterId: "g11-c7",
    lessonId: "g11-c7-l25",
    title: "Khoảng cách từ chân đường cao A đến mặt bên (SBC): d(A, (SBC)) = AK",
    topic: "Hình học không gian - Khoảng cách",
    desc: "Cho hình chóp S.ABC có SA ⊥ (ABC). Kẻ AH ⊥ BC tại H và kẻ AK ⊥ SH tại K thì AK ⊥ (SBC), suy ra khoảng cách d(A, (SBC)) = AK.",
    formula: "d(A, (SBC)) = AK, \\quad \\frac{1}{AK^2} = \\frac{1}{SA^2} + \\frac{1}{AH^2}",
    svg: `<svg viewBox="0 0 340 245" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- S(75,30), A(75,165), B(155,215), C(275,165); H on BC(215,190); K on SH(145,110) -->
      <polygon points="75,30 155,215 275,165" fill="#e0e7ff" fill-opacity="0.55"/>
      <!-- Hidden lines: AC, AH, AK -->
      <line x1="75" y1="165" x2="275" y2="165" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="75" y1="165" x2="215" y2="190" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="75" y1="165" x2="145" y2="110" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="4 3"/>
      <!-- Visible lines: SA, SB, SC, AB, BC, SH -->
      <line x1="75" y1="30" x2="75" y2="165" stroke="#1e293b" stroke-width="2.3"/>
      <line x1="75" y1="30" x2="155" y2="215" stroke="#1e293b" stroke-width="2.3"/>
      <line x1="75" y1="30" x2="275" y2="165" stroke="#1e293b" stroke-width="2.3"/>
      <line x1="75" y1="165" x2="155" y2="215" stroke="#1e293b" stroke-width="2.3"/>
      <line x1="155" y1="215" x2="275" y2="165" stroke="#1e293b" stroke-width="2.3"/>
      <line x1="75" y1="30" x2="215" y2="190" stroke="#059669" stroke-width="2.2"/>
      <!-- Right angles at A and K -->
      <path d="M 75,152 L 88,152 L 88,165" fill="none" stroke="#1e293b" stroke-width="1.5"/>
      <!-- Vertices -->
      <circle cx="75" cy="30" r="3.5" fill="#1e293b"/><text x="75" y="18" font-size="13" font-weight="black" text-anchor="middle">S</text>
      <circle cx="75" cy="165" r="3.5" fill="#1e293b"/><text x="56" y="170" font-size="12" font-weight="bold">A</text>
      <circle cx="155" cy="215" r="3.5" fill="#1e293b"/><text x="150" y="232" font-size="12" font-weight="bold">B</text>
      <circle cx="275" cy="165" r="3.5" fill="#1e293b"/><text x="284" y="170" font-size="12" font-weight="bold">C</text>
      <circle cx="215" cy="190" r="3.5" fill="#059669"/><text x="222" y="205" font-size="12" font-weight="bold" fill="#059669">H</text>
      <circle cx="145" cy="110" r="4" fill="#dc2626"/><text x="155" y="108" font-size="12" font-weight="black" fill="#dc2626">K</text>
      <text x="95" y="128" font-size="11" font-weight="black" fill="#dc2626">AK = d</text>
    </svg>`,
    tikzCode: `% --- KHOẢNG CÁCH TỪ CHÂN ĐƯỜNG CAO A ĐẾN MẶT BÊN (SBC) LỚP 11 ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.6,-1.1);
  \\coordinate (C) at (4,0);
  \\coordinate (S) at (0,3.2);
  \\coordinate (H) at ($(B)!0.5!(C)$);
  \\coordinate (K) at ($(S)!0.48!(H)$);
  \\draw[dashed] (A) -- (C) (A) -- (H);
  \\draw[dashed, very thick, red] (A) -- (K) node[midway, above left] {$AK$};
  \\draw[thick, teal] (S) -- (H);
  \\draw[thick] (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, H/below right, K/above right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-angle-line-plane",
    grade: 11,
    chapterId: "g11-c7",
    lessonId: "g11-c7-l26",
    title: "Góc giữa đường thẳng SM và mặt phẳng (P): φ = ∠SMH",
    topic: "Hình học không gian - Góc trong không gian",
    desc: "Góc giữa đường thẳng SM và mặt phẳng (P) là góc giữa SM và hình chiếu vuông góc MH của nó lên (P): tan φ = SH / MH.",
    formula: "SH \\perp (P) \\text{ tại } H \\implies (SM, (P)) = (SM, MH) = \\widehat{SMH} = \\varphi",
    svg: `<svg viewBox="0 0 340 235" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Plane (P) -->
      <polygon points="40,195 245,195 305,125 100,125" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>
      <text x="60" y="185" font-size="13" font-weight="black" fill="#475569">(P)</text>
      <!-- S(115,40), H(115,160), M(235,160) -->
      <polygon points="115,40 115,160 235,160" fill="#fef3c7" fill-opacity="0.55"/>
      <line x1="115" y1="40" x2="115" y2="160" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 3"/>
      <line x1="115" y1="160" x2="235" y2="160" stroke="#059669" stroke-width="2.5"/>
      <line x1="115" y1="40" x2="235" y2="160" stroke="#4f46e5" stroke-width="2.8"/>
      <!-- Right angle at H & angle arc at M -->
      <path d="M 115,146 L 129,146 L 129,160" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <path d="M 205,160 A 30,30 0 0,1 214,139" fill="none" stroke="#d97706" stroke-width="2.4"/>
      <text x="192" y="153" font-size="13" font-weight="black" fill="#d97706">φ</text>
      <!-- Points -->
      <circle cx="115" cy="40" r="4" fill="#4f46e5"/><text x="115" y="27" font-size="13" font-weight="black" text-anchor="middle">S</text>
      <circle cx="115" cy="160" r="3.5" fill="#dc2626"/><text x="98" y="168" font-size="12" font-weight="bold" fill="#dc2626">H</text>
      <circle cx="235" cy="160" r="4" fill="#1e293b"/><text x="244" y="165" font-size="13" font-weight="black">M</text>
      <text x="98" y="105" font-size="12" font-weight="bold" fill="#dc2626">h</text>
    </svg>`,
    tikzCode: `% --- GÓC GIỮA ĐƯỜNG THẲNG VÀ MẶT PHẲNG LỚP 11 ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, gray, fill=gray!10] (0,0) -- (4.5,0) -- (5.7,1.4) -- (1.2,1.4) -- cycle;
  \\node[above right] at (0.1,0.1) {$(P)$};
  \\coordinate (H) at (1.8,0.7);
  \\coordinate (M) at (4.0,0.7);
  \\coordinate (S) at (1.8,2.9);
  \\draw[dashed, very thick, red] (S) -- (H) node[midway, left] {$h$};
  \\draw[very thick, teal] (H) -- (M);
  \\draw[very thick, indigo] (S) -- (M);
  \\draw[red] (1.8,0.95) -| (2.05,0.7);
  \\draw[orange, thick] (3.5,0.7) arc (180:135:0.5) node[midway, left] {$\\varphi$};
  \\foreach \\p/\\pos in {S/above, H/below left, M/below right}
    \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g11-volume-pyramid-prism",
    grade: 11,
    chapterId: "g11-c7",
    lessonId: "g11-c7-l27",
    title: "Thể tích khối chóp V = 1/3 B·h và khối lăng trụ V = B·h",
    topic: "Hình học không gian - Thể tích khối đa diện",
    desc: "Thể tích khối chóp bằng một phần ba tích diện tích mặt đáy B và chiều cao h. Thể tích khối lăng trụ bằng tích diện tích đáy B và chiều cao h.",
    formula: "V_{\\text{chóp}} = \\frac{1}{3} S_{\\text{đáy}} \\cdot h, \\quad V_{\\text{lăng trụ}} = S_{\\text{đáy}} \\cdot h",
    svg: `<svg viewBox="0 0 340 245" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Pyramid S.ABC with altitude SH: A(55,175), B(150,218), C(275,175), H(155,185), S(155,32) -->
      <polygon points="55,175 150,218 275,175" fill="#dbeafe" fill-opacity="0.65"/>
      <polygon points="155,32 55,175 150,218" fill="#eff6ff" fill-opacity="0.45"/>
      <polygon points="155,32 150,218 275,175" fill="#e0e7ff" fill-opacity="0.5"/>
      <!-- Hidden base edge AC and height SH -->
      <line x1="55" y1="175" x2="275" y2="175" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
      <line x1="155" y1="32" x2="155" y2="185" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="5 3"/>
      <!-- Right angle at H -->
      <path d="M 155,172 L 168,172 L 168,185" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <!-- Visible edges -->
      <line x1="155" y1="32" x2="55" y2="175" stroke="#4f46e5" stroke-width="2.4"/>
      <line x1="155" y1="32" x2="150" y2="218" stroke="#4f46e5" stroke-width="2.4"/>
      <line x1="155" y1="32" x2="275" y2="175" stroke="#4f46e5" stroke-width="2.4"/>
      <line x1="55" y1="175" x2="150" y2="218" stroke="#1e293b" stroke-width="2.3"/>
      <line x1="150" y1="218" x2="275" y2="175" stroke="#1e293b" stroke-width="2.3"/>
      <!-- Labels -->
      <circle cx="155" cy="32" r="4" fill="#4f46e5"/><text x="155" y="20" font-size="13" font-weight="black" text-anchor="middle">S</text>
      <circle cx="55" cy="175" r="3.5" fill="#1e293b"/><text x="38" y="180" font-size="12" font-weight="bold">A</text>
      <circle cx="150" cy="218" r="3.5" fill="#1e293b"/><text x="145" y="236" font-size="12" font-weight="bold">B</text>
      <circle cx="275" cy="175" r="3.5" fill="#1e293b"/><text x="284" y="180" font-size="12" font-weight="bold">C</text>
      <circle cx="155" cy="185" r="3.5" fill="#dc2626"/><text x="163" y="198" font-size="12" font-weight="black" fill="#dc2626">H</text>
      <text x="138" y="115" font-size="13" font-weight="black" fill="#dc2626">h</text>
      <text x="208" y="195" font-size="12" font-weight="black" fill="#1e40af">B = Sđáy</text>
    </svg>`,
    tikzCode: `% --- THỂ TÍCH KHỐI CHÓP V = 1/3 B.h LỚP 11 ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.7,-1.1);
  \\coordinate (C) at (4.2,0);
  \\coordinate (H) at (1.9,-0.35);
  \\coordinate (S) at (1.9,3.1);
  \\fill[blue!10] (A) -- (B) -- (C) -- cycle;
  \\draw[dashed] (A) -- (C);
  \\draw[dashed, very thick, red] (S) -- (H) node[midway, left] {$h$};
  \\draw[red] (1.9,-0.1) -| (2.15,-0.35);
  \\draw[thick] (A) -- (B) -- (C) (S) -- (A) (S) -- (B) (S) -- (C);
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, H/below right}
    \\fill (\\p) circle (1.4pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  // ------------------------------------------------------------------------
  // LỚP 12: KHẢO SÁT HÀM SỐ, HÌNH HỌC OXYZ & ỨNG DỤNG TÍCH PHÂN
  // ------------------------------------------------------------------------
  {
    id: "tikz-g12-cubic-graph",
    grade: 12,
    chapterId: "g12-c1",
    lessonId: "g12-c1-l1",
    title: "Đồ thị hàm số bậc ba y = ax³ + bx² + cx + d có 2 cực trị",
    topic: "Ứng dụng đạo hàm",
    desc: "Hàm số có hai điểm cực trị x_CĐ, x_CT khi phương trình y' = 0 có hai nghiệm phân biệt (Δ' > 0).",
    formula: "y' = 3ax^2 + 2bx + c = 0, \\ \\Delta'_{y'} = b^2 - 3ac > 0",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Axes: Origin (150, 130) -->
      <line x1="20" y1="130" x2="320" y2="130" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="230" x2="150" y2="20" stroke="#334155" stroke-width="2"/>
      <text x="325" y="134" font-size="12" font-weight="bold">x</text>
      <text x="155" y="25" font-size="12" font-weight="bold">y</text>
      <text x="138" y="145" font-size="12" font-weight="bold">O</text>
      <!-- Cubic Curve: Local Max at (95, 60), Inflection at (150, 110), Local Min at (205, 160) -->
      <path d="M 50,210 C 75,120 85,60 100,60 C 120,60 135,110 150,110 C 165,110 180,160 200,160 C 215,160 225,100 250,-10" fill="none" stroke="#4f46e5" stroke-width="3"/>
      <!-- Critical points -->
      <!-- Max (100, 60) -->
      <circle cx="100" cy="60" r="4" fill="#dc2626"/>
      <line x1="100" y1="60" x2="100" y2="130" stroke="#dc2626" stroke-dasharray="3 3"/>
      <line x1="100" y1="60" x2="150" y2="60" stroke="#dc2626" stroke-dasharray="3 3"/>
      <text x="80" y="52" font-size="11" font-weight="bold" fill="#dc2626">Cực Đại</text>
      <text x="95" y="145" font-size="11" font-weight="bold" fill="#dc2626">x₁</text>
      <!-- Min (200, 160) -->
      <circle cx="200" cy="160" r="4" fill="#059669"/>
      <line x1="200" y1="160" x2="200" y2="130" stroke="#059669" stroke-dasharray="3 3"/>
      <line x1="200" y1="160" x2="150" y2="160" stroke="#059669" stroke-dasharray="3 3"/>
      <text x="195" y="180" font-size="11" font-weight="bold" fill="#059669">Cực Tiểu</text>
      <text x="198" y="125" font-size="11" font-weight="bold" fill="#059669">x₂</text>
      <!-- Inflection point I (150, 110) -->
      <circle cx="150" cy="110" r="3.5" fill="#f59e0b"/>
      <text x="156" y="112" font-size="11" font-weight="bold" fill="#d97706">Uốn I</text>
    </svg>`,
    tikzCode: `% --- ĐỒ THỊ BẬC BA LỚP 12 ---
\\begin{tikzpicture}[>=stealth, scale=0.9]
  \\draw[->] (-3,0) -- (3.5,0) node[right] {$x$};
  \\draw[->] (0,-2.5) -- (0,3) node[above] {$y$};
  \\node[below left] at (0,0) {$O$};
  % Vẽ đồ thị f(x) = x^3 - 3x
  \\draw[very thick, indigo, domain=-2.1:2.1, samples=100] plot (\\x, {\\x*\\x*\\x - 3*\\x});
  % Điểm cực đại (-1, 2)
  \\filldraw[red] (-1,2) circle (2pt) node[above left] {Cực đại $(-1; 2)$};
  \\draw[dashed, red] (-1,0) node[below] {$-1$} -- (-1,2) -- (0,2) node[right] {$2$};
  % Điểm cực tiểu (1, -2)
  \\filldraw[teal] (1,-2) circle (2pt) node[below right] {Cực tiểu $(1; -2)$};
  \\draw[dashed, teal] (1,0) node[above] {$1$} -- (1,-2) -- (0,-2) node[left] {$-2$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g12-oxyz-vectors",
    grade: 12,
    chapterId: "g12-c2",
    lessonId: "g12-c2-l7",
    title: "Hệ trục toạ độ không gian Oxyz và Toạ độ của điểm, vectơ",
    topic: "Toạ độ của vectơ trong không gian",
    desc: "Hệ toạ độ Oxyz gồm 3 trục Ox, Oy, Oz đôi một vuông góc với 3 vectơ đơn vị i, j, k. Điểm M(x; y; z) biểu diễn qua hình hộp chữ nhật.",
    formula: "\\vec{OM} = x\\vec{i} + y\\vec{j} + z\\vec{k} \\iff M(x; y; z)",
    svg: `<svg viewBox="0 0 340 250" class="w-full h-auto max-h-60 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr-v12" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#dc2626"/>
        </marker>
      </defs>
      <!-- Axes O(130, 155) -->
      <line x1="130" y1="155" x2="130" y2="20" stroke="#1e293b" stroke-width="2.2"/>
      <text x="136" y="25" font-size="13" font-weight="black">z</text>
      <line x1="130" y1="155" x2="310" y2="155" stroke="#1e293b" stroke-width="2.2"/>
      <text x="315" y="160" font-size="13" font-weight="black">y</text>
      <line x1="130" y1="155" x2="45" y2="230" stroke="#1e293b" stroke-width="2.2"/>
      <text x="32" y="235" font-size="13" font-weight="black">x</text>
      <text x="115" y="170" font-size="13" font-weight="black">O</text>
      <!-- Projections: x on Ox(80,199), y on Oy(230,155), M'(180,199), z on Oz(130,75), M(180,119) -->
      <line x1="80" y1="199" x2="180" y2="199" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.5"/>
      <line x1="230" y1="155" x2="180" y2="199" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.5"/>
      <line x1="130" y1="155" x2="180" y2="199" stroke="#2563eb" stroke-dasharray="3 3" stroke-width="1.5"/>
      <line x1="180" y1="199" x2="180" y2="119" stroke="#059669" stroke-dasharray="4 3" stroke-width="1.8"/>
      <line x1="130" y1="75" x2="180" y2="119" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.5"/>
      <!-- Vector OM -->
      <line x1="130" y1="155" x2="180" y2="119" stroke="#dc2626" stroke-width="2.8" marker-end="url(#arr-v12)"/>
      <circle cx="180" cy="119" r="4" fill="#dc2626"/><text x="188" y="116" font-size="12" font-weight="black" fill="#dc2626">M(x; y; z)</text>
      <circle cx="180" cy="199" r="3" fill="#2563eb"/><text x="186" y="212" font-size="11" font-weight="bold" fill="#2563eb">M'(x; y; 0)</text>
      <text x="65" y="195" font-size="11" font-weight="bold">x</text>
      <text x="230" y="148" font-size="11" font-weight="bold">y</text>
      <text x="115" y="78" font-size="11" font-weight="bold">z</text>
    </svg>`,
    tikzCode: `% --- HỆ TRỤC TỌA ĐỘ OXYZ & TỌA ĐỘ ĐIỂM M(x;y;z) LỚP 12 ---
\\begin{tikzpicture}[>=stealth, scale=1]
  \\draw[->, thick] (0,0,0) -- (4,0,0) node[right] {$y$};
  \\draw[->, thick] (0,0,0) -- (0,3.5,0) node[above] {$z$};
  \\draw[->, thick] (0,0,0) -- (0,0,4) node[below left] {$x$};
  \\node[below left] at (0,0,0) {$O$};
  \\coordinate (M) at (2.5,2,2);
  \\coordinate (Mxy) at (2.5,0,2);
  \\draw[dashed, gray] (2.5,0,0) node[above] {$y$} -- (Mxy) -- (0,0,2) node[left] {$x$};
  \\draw[dashed, teal] (Mxy) node[below right] {$M'(x;y;0)$} -- (M) -- (0,2,0) node[left] {$z$};
  \\draw[->, very thick, red] (0,0,0) -- (M) node[above right] {$M(x;y;z)$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g12-oxyz-plane",
    grade: 12,
    chapterId: "g12-c5",
    lessonId: "g12-c5-l14",
    title: "Hệ trục toạ độ không gian Oxyz và Vectơ pháp tuyến mặt phẳng",
    topic: "Phương pháp toạ độ trong không gian",
    desc: "Mặt phẳng (P) trong không gian Oxyz hoàn toàn được xác định khi biết một điểm M₀(x₀; y₀; z₀) đi qua và một vectơ pháp tuyến n = (A; B; C).",
    formula: "\\vec{n} = (A; B; C) \\perp (P), \\quad (P): A(x-x_0) + B(y-y_0) + C(z-z_0) = 0",
    svg: `<svg viewBox="0 0 340 260" class="w-full h-auto max-h-60 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr-xyz" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1e293b"/>
        </marker>
        <marker id="arr-norm" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#dc2626"/>
        </marker>
      </defs>
      <!-- Axes Oxyz: Origin O(130, 160) -->
      <line x1="130" y1="160" x2="130" y2="25" stroke="#1e293b" stroke-width="2.5" marker-end="url(#arr-xyz)"/>
      <text x="135" y="25" font-size="14" font-weight="black">z</text>
      <line x1="130" y1="160" x2="310" y2="160" stroke="#1e293b" stroke-width="2.5" marker-end="url(#arr-xyz)"/>
      <text x="315" y="165" font-size="14" font-weight="black">y</text>
      <line x1="130" y1="160" x2="45" y2="235" stroke="#1e293b" stroke-width="2.5" marker-end="url(#arr-xyz)"/>
      <text x="35" y="240" font-size="14" font-weight="black">x</text>
      <text x="115" y="175" font-size="14" font-weight="black">O</text>
      <!-- Plane (P) floating in space -->
      <polygon points="170,120 280,100 240,190 140,210" fill="#e0e7ff" fill-opacity="0.6" stroke="#4f46e5" stroke-width="2"/>
      <text x="155" y="200" font-size="13" font-weight="black" fill="#4338ca">(P)</text>
      <!-- Point M0 on (P) -->
      <circle cx="210" cy="155" r="3.5" fill="#1e1b4b"/><text x="218" y="165" font-size="12" font-weight="bold">M₀(x₀;y₀;z₀)</text>
      <!-- Normal vector n perpendicular to (P) -->
      <line x1="210" y1="155" x2="225" y2="70" stroke="#dc2626" stroke-width="3" marker-end="url(#arr-norm)"/>
      <text x="232" y="75" font-size="13" font-weight="black" fill="#dc2626">n⃗ = (A; B; C)</text>
      <!-- Right angle marker -->
      <path d="M 213,142 L 222,143 L 220,154" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    </svg>`,
    tikzCode: `% --- HỆ TRỤC OXYZ VÀ MẶT PHẲNG LỚP 12 ---
\\begin{tikzpicture}[>=stealth, scale=1]
  % Hệ trục tọa độ Oxyz
  \\draw[->, thick] (0,0,0) -- (4,0,0) node[right] {$y$};
  \\draw[->, thick] (0,0,0) -- (0,4,0) node[above] {$z$};
  \\draw[->, thick] (0,0,0) -- (0,0,4) node[below left] {$x$};
  \\node[below left] at (0,0,0) {$O$};
  % Mặt phẳng (P)
  \\coordinate (M) at (2,1.5,1);
  \\filldraw[indigo!15, draw=indigo, thick] (1,0.5,1) -- (3.5,0.8,0.5) -- (3,2.5,1) -- (0.5,2.2,1.5) -- cycle;
  \\node[above right, indigo] at (0.5,2.2,1.5) {$(P)$};
  % Vectơ pháp tuyến n
  \\fill (M) circle (1.5pt) node[below] {$M_0$};
  \\draw[->, very thick, red] (M) -- ++(0,1.8,0) node[above] {$\\vec{n} = (A; B; C)$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g12-box-vector-rule",
    grade: 12,
    chapterId: "g12-c2",
    lessonId: "g12-c2-l6",
    title: "Vectơ trong không gian & Quy tắc hình hộp ABCD.A'B'C'D'",
    topic: "Toạ độ của vectơ trong không gian",
    desc: "Trong hình hộp ABCD.A'B'C'D', tổng ba vectơ xuất phát từ cùng một đỉnh A theo 3 cạnh bằng vectơ đường chéo chính AC'.",
    formula: "\\vec{AB} + \\vec{AD} + \\vec{AA'} = \\vec{AC'}",
    svg: `<svg viewBox="0 0 340 245" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr-box-r" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#dc2626"/>
        </marker>
        <marker id="arr-box-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb"/>
        </marker>
      </defs>
      <!-- Bottom A(90,155), B(50,200), C(210,200), D(250,155); Top A'(90,50), B'(50,95), C'(210,95), D'(250,50) -->
      <polygon points="90,50 250,50 210,95 50,95" fill="#e0e7ff" fill-opacity="0.55" stroke="#1e293b" stroke-width="2"/>
      <!-- 3 Edge Vectors from A: AB, AD, AA' (blue) and Diagonal Vector AC' (red) -->
      <line x1="90" y1="155" x2="53" y2="197" stroke="#2563eb" stroke-width="2.6" stroke-dasharray="5 3" marker-end="url(#arr-box-b)"/>
      <line x1="90" y1="155" x2="246" y2="155" stroke="#2563eb" stroke-width="2.6" stroke-dasharray="5 3" marker-end="url(#arr-box-b)"/>
      <line x1="90" y1="155" x2="90" y2="55" stroke="#2563eb" stroke-width="2.6" stroke-dasharray="5 3" marker-end="url(#arr-box-b)"/>
      <line x1="90" y1="155" x2="206" y2="97" stroke="#dc2626" stroke-width="3" marker-end="url(#arr-box-r)"/>
      <!-- Visible box edges -->
      <line x1="50" y1="95" x2="50" y2="200" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="210" y1="95" x2="210" y2="200" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="250" y1="50" x2="250" y2="155" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="50" y1="200" x2="210" y2="200" stroke="#1e293b" stroke-width="2.2"/>
      <line x1="210" y1="200" x2="250" y2="155" stroke="#1e293b" stroke-width="2.2"/>
      <!-- Labels -->
      <circle cx="90" cy="155" r="4" fill="#dc2626"/><text x="73" y="155" font-size="12" font-weight="black" fill="#dc2626">A</text>
      <text x="34" y="208" font-size="12" font-weight="bold" fill="#2563eb">B</text>
      <text x="214" y="215" font-size="12" font-weight="bold">C</text>
      <text x="258" y="160" font-size="12" font-weight="bold" fill="#2563eb">D</text>
      <text x="72" y="45" font-size="12" font-weight="bold" fill="#2563eb">A'</text>
      <text x="32" y="95" font-size="12" font-weight="bold">B'</text>
      <text x="215" y="92" font-size="12" font-weight="black" fill="#dc2626">C'</text>
      <text x="258" y="50" font-size="12" font-weight="bold">D'</text>
      <text x="155" y="120" font-size="12" font-weight="black" fill="#dc2626">AC'⃗</text>
    </svg>`,
    tikzCode: `% --- QUY TẮC HÌNH HỘP TRONG KHÔNG GIAN LỚP 12 ---
\\begin{tikzpicture}[>=stealth, scale=1, line join=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (-1,-1.1);
  \\coordinate (D) at (3.4,0);
  \\coordinate (C) at ($(B)+(D)-(A)$);
  \\coordinate (A') at (0,2.5);
  \\coordinate (B') at ($(B)+(A')-(A)$);
  \\coordinate (C') at ($(C)+(A')-(A)$);
  \\coordinate (D') at ($(D)+(A')-(A)$);
  \\draw[->, dashed, very thick, blue] (A) -- (B);
  \\draw[->, dashed, very thick, blue] (A) -- (D);
  \\draw[->, dashed, very thick, blue] (A) -- (A');
  \\draw[->, very thick, red] (A) -- (C') node[midway, above] {$\\vec{AC'}$};
  \\draw[thick] (B) -- (C) -- (D) -- (D') -- (A') -- (B') -- (B) (B') -- (C') -- (D') (C) -- (C');
  \\foreach \\p/\\pos in {A/left, B/below left, C/below right, D/right, A'/above left, B'/left, C'/above, D'/right}
    \\fill (\\p) circle (1.3pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g12-cross-product-oxyz",
    grade: 12,
    chapterId: "g12-c2",
    lessonId: "g12-c2-l8",
    title: "Biểu thức toạ độ các phép toán vectơ & Tích có hướng [u⃗, v⃗]",
    topic: "Toạ độ của vectơ trong không gian",
    desc: "Vectơ tích có hướng n = [u, v] vuông góc với cả hai vectơ u và v; độ dài |[u, v]| bằng diện tích hình bình hành tạo bởi u và v.",
    formula: "\\vec{u}\\cdot\\vec{v} = x_1x_2+y_1y_2+z_1z_2, \\quad S_{ABC} = \\frac{1}{2}|[\\vec{AB}, \\vec{AC}]|",
    svg: `<svg viewBox="0 0 340 240" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr-cp-r" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#dc2626"/>
        </marker>
        <marker id="arr-cp-b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb"/>
        </marker>
        <marker id="arr-cp-g" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#059669"/>
        </marker>
      </defs>
      <!-- Parallelogram formed by u and v from A(95,175): B(245,175), D(145,125), C(295,125) -->
      <polygon points="95,175 245,175 295,125 145,125" fill="#dbeafe" fill-opacity="0.6" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
      <!-- Vector u = AB, Vector v = AD -->
      <line x1="95" y1="175" x2="240" y2="175" stroke="#2563eb" stroke-width="3" marker-end="url(#arr-cp-b)"/>
      <line x1="95" y1="175" x2="142" y2="128" stroke="#059669" stroke-width="3" marker-end="url(#arr-cp-g)"/>
      <!-- Cross product n = [u, v] perpendicular at A -->
      <line x1="95" y1="175" x2="95" y2="40" stroke="#dc2626" stroke-width="3.2" marker-end="url(#arr-cp-r)"/>
      <!-- Right angle markers at A -->
      <path d="M 95,160 L 110,160 L 110,175" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <circle cx="95" cy="175" r="4" fill="#1e293b"/><text x="76" y="182" font-size="13" font-weight="black">A</text>
      <text x="170" y="195" font-size="13" font-weight="black" fill="#2563eb">u⃗ = AB⃗</text>
      <text x="100" y="138" font-size="13" font-weight="black" fill="#059669">v⃗ = AC⃗</text>
      <text x="106" y="52" font-size="13" font-weight="black" fill="#dc2626">n⃗ = [u⃗, v⃗]</text>
    </svg>`,
    tikzCode: `% --- TÍCH CÓ HƯỚNG CỦA HAI VECTƠ TRONG KHÔNG GIAN LỚP 12 ---
\\begin{tikzpicture}[>=stealth, scale=1]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (3.2,0);
  \\coordinate (C) at (1.2,1.3);
  \\coordinate (D) at ($(B)+(C)-(A)$);
  \\filldraw[blue!10, dashed, draw=gray] (A) -- (B) -- (D) -- (C) -- cycle;
  \\draw[->, very thick, blue] (A) -- (B) node[midway, below] {$\\vec{u}$};
  \\draw[->, very thick, teal] (A) -- (C) node[midway, above left] {$\\vec{v}$};
  \\draw[->, very thick, red] (A) -- (0,2.8) node[right] {$\\vec{n}=[\\vec{u},\\vec{v}]$};
  \\draw[red] (0,0.3) -| (0.3,0);
\\end{tikzpicture}`
  },

  {
    id: "tikz-g12-oxyz-line",
    grade: 12,
    chapterId: "g12-c5",
    lessonId: "g12-c5-l15",
    title: "Phương trình đường thẳng Δ trong không gian Oxyz và VTCP u⃗",
    topic: "Phương pháp toạ độ trong không gian",
    desc: "Đường thẳng Δ trong không gian Oxyz đi qua điểm M₀(x₀; y₀; z₀) và nhận vectơ u = (a; b; c) làm vectơ chỉ phương (giá của u song song hoặc trùng với Δ).",
    formula: "\\Delta: \\frac{x-x_0}{a} = \\frac{y-y_0}{b} = \\frac{z-z_0}{c}, \\quad \\vec{u} = (a; b; c)",
    svg: `<svg viewBox="0 0 340 250" class="w-full h-auto max-h-60 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr-line-u" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#dc2626"/>
        </marker>
      </defs>
      <!-- Axes Oxyz: Origin O(115, 165) -->
      <line x1="115" y1="165" x2="115" y2="22" stroke="#1e293b" stroke-width="2.2"/>
      <text x="122" y="28" font-size="13" font-weight="black">z</text>
      <line x1="115" y1="165" x2="310" y2="165" stroke="#1e293b" stroke-width="2.2"/>
      <text x="315" y="170" font-size="13" font-weight="black">y</text>
      <line x1="115" y1="165" x2="35" y2="235" stroke="#1e293b" stroke-width="2.2"/>
      <text x="22" y="240" font-size="13" font-weight="black">x</text>
      <text x="100" y="178" font-size="13" font-weight="black">O</text>
      <!-- Line Delta in space -->
      <line x1="135" y1="135" x2="295" y2="55" stroke="#2563eb" stroke-width="2.5"/>
      <text x="300" y="55" font-size="14" font-weight="black" fill="#2563eb">Δ</text>
      <!-- Point M0 and direction vector u -->
      <circle cx="175" cy="115" r="4" fill="#1e293b"/><text x="155" y="135" font-size="12" font-weight="bold">M₀(x₀;y₀;z₀)</text>
      <line x1="175" y1="115" x2="255" y2="75" stroke="#dc2626" stroke-width="3.2" marker-end="url(#arr-line-u)"/>
      <text x="200" y="72" font-size="13" font-weight="black" fill="#dc2626">u⃗ = (a; b; c)</text>
    </svg>`,
    tikzCode: `% --- PHƯƠNG TRÌNH ĐƯỜNG THẲNG TRONG KHÔNG GIAN OXYZ LỚP 12 ---
\\begin{tikzpicture}[>=stealth, scale=1]
  \\draw[->, thick] (0,0,0) -- (4,0,0) node[right] {$y$};
  \\draw[->, thick] (0,0,0) -- (0,3.5,0) node[above] {$z$};
  \\draw[->, thick] (0,0,0) -- (0,0,4) node[below left] {$x$};
  \\node[below left] at (0,0,0) {$O$};
  \\draw[thick, blue] (0.8,1.0,1.2) -- (3.8,2.6,0.4) node[right] {$\\Delta$};
  \\coordinate (M) at (1.6,1.43,1.0);
  \\fill (M) circle (1.5pt) node[below right] {$M_0(x_0;y_0;z_0)$};
  \\draw[->, very thick, red] (M) -- (3.0,2.17,0.6) node[above left] {$\\vec{u}=(a;b;c)$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g12-oxyz-distance-angle",
    grade: 12,
    chapterId: "g12-c5",
    lessonId: "g12-c5-l16",
    title: "Góc và Khoảng cách từ điểm M₀ đến mặt phẳng (P) trong Oxyz",
    topic: "Phương pháp toạ độ trong không gian",
    desc: "Khoảng cách d(M₀, (P)) = M₀H tính theo toạ độ tâm/điểm và VTPT n = (A; B; C). Góc giữa đường thẳng d và mặt phẳng (P) thoả mãn sin(d, (P)) = |u·n| / (|u|·|n|).",
    formula: "d(M_0,(P)) = \\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}, \\quad \\sin(d,(P)) = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}",
    svg: `<svg viewBox="0 0 340 245" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr-da-n" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#dc2626"/>
        </marker>
        <marker id="arr-da-u" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb"/>
        </marker>
      </defs>
      <!-- Plane (P) -->
      <polygon points="40,195 245,195 305,125 100,125" fill="#e0e7ff" fill-opacity="0.6" stroke="#4f46e5" stroke-width="2"/>
      <text x="60" y="185" font-size="13" font-weight="black" fill="#4338ca">(P)</text>
      <!-- Point M0(125,45), Foot H(125,160), Intersection I(230,160) -->
      <line x1="125" y1="45" x2="125" y2="160" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="5 3"/>
      <line x1="125" y1="160" x2="230" y2="160" stroke="#059669" stroke-width="2.2"/>
      <line x1="100" y1="20" x2="250" y2="180" stroke="#2563eb" stroke-width="2.4"/>
      <line x1="125" y1="45" x2="185" y2="110" stroke="#2563eb" stroke-width="3.2" marker-end="url(#arr-da-u)"/>
      <!-- Normal vector n at H -->
      <line x1="125" y1="160" x2="125" y2="85" stroke="#dc2626" stroke-width="3" marker-end="url(#arr-da-n)"/>
      <!-- Right angle at H -->
      <path d="M 125,147 L 138,147 L 138,160" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <!-- Labels -->
      <circle cx="125" cy="45" r="4" fill="#1e293b"/><text x="70" y="45" font-size="12" font-weight="black">M₀(x₀;y₀;z₀)</text>
      <circle cx="125" cy="160" r="3.5" fill="#dc2626"/><text x="108" y="175" font-size="12" font-weight="bold" fill="#dc2626">H</text>
      <circle cx="230" cy="160" r="3.5" fill="#1e293b"/><text x="238" y="162" font-size="12" font-weight="bold">I</text>
      <text x="88" y="112" font-size="12" font-weight="black" fill="#dc2626">n⃗</text>
      <text x="186" y="96" font-size="12" font-weight="black" fill="#2563eb">u⃗</text>
      <text x="195" y="153" font-size="12" font-weight="black" fill="#059669">φ</text>
    </svg>`,
    tikzCode: `% --- GÓC VÀ KHOẢNG CÁCH TRONG OXYZ LỚP 12 ---
\\begin{tikzpicture}[>=stealth, scale=1]
  \\draw[thick, indigo, fill=indigo!10] (0,0) -- (4.5,0) -- (5.7,1.4) -- (1.2,1.4) -- cycle;
  \\node[above right, indigo] at (0.1,0.1) {$(P)$};
  \\coordinate (H) at (1.8,0.7);
  \\coordinate (I) at (3.9,0.7);
  \\coordinate (M0) at (1.8,2.9);
  \\draw[dashed, very thick, red] (M0) -- (H) node[midway, left] {$d$};
  \\draw[->, very thick, red] (H) -- (1.8,1.9) node[right] {$\\vec{n}$};
  \\draw[thick, blue] (M0) -- (I);
  \\draw[->, very thick, blue] (M0) -- ($(M0)!0.55!(I)$) node[above right] {$\\vec{u}$};
  \\draw[very thick, teal] (H) -- (I);
  \\foreach \\p/\\pos in {M0/above, H/below left, I/below right}
    \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g12-oxyz-sphere",
    grade: 12,
    chapterId: "g12-c5",
    lessonId: "g12-c5-l17",
    title: "Phương trình mặt cầu (S) tâm I(a; b; c) bán kính R trong không gian Oxyz",
    topic: "Phương pháp toạ độ trong không gian",
    desc: "Mặt cầu (S) tâm I(a; b; c) bán kính R là tập hợp các điểm M(x; y; z) trong không gian Oxyz cách tâm I một khoảng không đổi IM = R.",
    formula: "(S): (x-a)^2 + (y-b)^2 + (z-c)^2 = R^2, \\quad IM = R",
    svg: `<svg viewBox="0 0 340 250" class="w-full h-auto max-h-60 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Axes Oxyz: Origin O(105, 175) -->
      <line x1="105" y1="175" x2="105" y2="20" stroke="#1e293b" stroke-width="2.2"/>
      <text x="112" y="26" font-size="13" font-weight="black">z</text>
      <line x1="105" y1="175" x2="315" y2="175" stroke="#1e293b" stroke-width="2.2"/>
      <text x="320" y="180" font-size="13" font-weight="black">y</text>
      <line x1="105" y1="175" x2="30" y2="238" stroke="#1e293b" stroke-width="2.2"/>
      <text x="18" y="242" font-size="13" font-weight="black">x</text>
      <text x="90" y="188" font-size="13" font-weight="black">O</text>
      <!-- Sphere (S) centered at I(215, 105), R=68 -->
      <circle cx="215" cy="105" r="68" fill="#e0e7ff" fill-opacity="0.55" stroke="#4f46e5" stroke-width="2.5"/>
      <path d="M 147,105 A 68,20 0 0,1 283,105" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5 3"/>
      <path d="M 147,105 A 68,20 0 0,0 283,105" fill="none" stroke="#4f46e5" stroke-width="2"/>
      <!-- Radius IM -->
      <line x1="215" y1="105" x2="283" y2="105" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="4 3"/>
      <circle cx="215" cy="105" r="4" fill="#dc2626"/><text x="175" y="96" font-size="12" font-weight="black" fill="#dc2626">I(a; b; c)</text>
      <circle cx="283" cy="105" r="3.5" fill="#1e293b"/><text x="288" y="109" font-size="12" font-weight="bold">M(x;y;z)</text>
      <text x="246" y="98" font-size="12" font-weight="black" fill="#dc2626">R</text>
    </svg>`,
    tikzCode: `% --- MẶT CẦU TÂM I(a;b;c) BÁN KÍNH R TRONG OXYZ LỚP 12 ---
\\begin{tikzpicture}[>=stealth, scale=1]
  \\draw[->, thick] (0,0,0) -- (4.2,0,0) node[right] {$y$};
  \\draw[->, thick] (0,0,0) -- (0,3.5,0) node[above] {$z$};
  \\draw[->, thick] (0,0,0) -- (0,0,4) node[below left] {$x$};
  \\node[below left] at (0,0,0) {$O$};
  \\coordinate (I) at (2.2,1.8,0.8);
  \\shade[ball color=indigo!20, opacity=0.45] (I) circle (1.35cm);
  \\draw[thick, indigo] (I) circle (1.35cm);
  \\draw[dashed] ($(I)+(1.35,0)$) arc (0:180:1.35cm and 0.4cm);
  \\draw[thick, indigo] ($(I)+(-1.35,0)$) arc (180:360:1.35cm and 0.4cm);
  \\draw[dashed, very thick, red] (I) -- ($(I)+(1.35,0)$) node[midway, above] {$R$};
  \\fill (I) circle (1.5pt) node[below left] {$I(a;b;c)$};
\\end{tikzpicture}`
  },

  {
    id: "tikz-g12-integral-area",
    grade: 12,
    chapterId: "g12-c4",
    lessonId: "g12-c4-l13",
    title: "Ứng dụng hình học của Tích phân tính diện tích hình phẳng",
    topic: "Nguyên hàm & Tích phân",
    desc: "Diện tích hình phẳng giới hạn bởi đồ thị hàm số y = f(x), trục hoành Ox và hai đường thẳng x = a, x = b.",
    formula: "S = \\int_{a}^{b} |f(x)| dx",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Axes: Origin (50, 160) -->
      <line x1="20" y1="160" x2="320" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="50" y1="200" x2="50" y2="20" stroke="#334155" stroke-width="2"/>
      <text x="325" y="164" font-size="12" font-weight="bold">x</text>
      <text x="55" y="25" font-size="12" font-weight="bold">y</text>
      <text x="38" y="175" font-size="12" font-weight="bold">O</text>
      <path d="M 90,160 C 110,80 140,50 165,50 C 190,50 220,90 240,160 Z" fill="#dbeafe" stroke="none"/>
      <g stroke="#93c5fd" stroke-width="1.2">
        <line x1="110" y1="160" x2="110" y2="105"/>
        <line x1="130" y1="160" x2="130" y2="72"/>
        <line x1="150" y1="160" x2="150" y2="55"/>
        <line x1="170" y1="160" x2="170" y2="52"/>
        <line x1="190" y1="160" x2="190" y2="65"/>
        <line x1="210" y1="160" x2="210" y2="92"/>
        <line x1="230" y1="160" x2="230" y2="135"/>
      </g>
      <path d="M 60,190 C 100,60 140,45 165,45 C 195,45 230,80 270,200" fill="none" stroke="#2563eb" stroke-width="2.8"/>
      <text x="180" y="38" font-size="13" font-weight="bold" fill="#2563eb">y = f(x)</text>
      <line x1="90" y1="160" x2="90" y2="105" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 3"/>
      <line x1="240" y1="160" x2="240" y2="150" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 3"/>
      <circle cx="90" cy="160" r="3.5" fill="#dc2626"/><text x="88" y="178" font-size="13" font-weight="black" fill="#dc2626">a</text>
      <circle cx="240" cy="160" r="3.5" fill="#dc2626"/><text x="238" y="178" font-size="13" font-weight="black" fill="#dc2626">b</text>
      <text x="165" y="115" font-size="14" font-weight="black" fill="#1e40af" text-anchor="middle">S = ∫ₐᵇ f(x)dx</text>
    </svg>`,
    tikzCode: `% --- ỨNG DỤNG TÍCH PHÂN TÍNH DIỆN TÍCH LỚP 12 ---
\\begin{tikzpicture}[>=stealth, scale=1]
  \\draw[->] (-0.5,0) -- (5,0) node[right] {$x$};
  \\draw[->] (0,-0.5) -- (0,3.5) node[above] {$y$};
  \\node[below left] at (0,0) {$O$};
  % Miền gạch chéo tích phân
  \\fill[indigo!20, domain=1:3.8, variable=\\x]
    (1,0) -- plot (\\x, {-0.4*(\\x-2.4)*(\\x-2.4) + 2.8}) -- (3.8,0) -- cycle;
  % Đồ thị hàm số y = f(x)
  \\draw[very thick, blue, domain=0.5:4.2, samples=80]
    plot (\\x, {-0.4*(\\x-2.4)*(\\x-2.4) + 2.8}) node[above] {$y=f(x)$};
  % Hai cận x = a, x = b
  \\draw[dashed, red] (1,0) node[below] {$a$} -- (1, 2.01);
  \\draw[dashed, red] (3.8,0) node[below] {$b$} -- (3.8, 2.01);
  \\node at (2.4, 1.2) [indigo!80!black] {$S = \\int_a^b f(x)dx$};
\\end{tikzpicture}`
  },

    // --- 1. LÝ THUYẾT 1: CÁC TÍNH CHẤT THỪA NHẬN & XÁC ĐỊNH MẶT PHẲNG ---
  {
    id: "tikz-g11-l10-theory-axioms",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Ba điểm không thẳng hàng & Bốn điểm không đồng phẳng (Tứ diện)",
    topic: "Hình học không gian - Lý thuyết trọng tâm",
    desc: "Ba điểm phân biệt không thẳng hàng A, B, C xác định duy nhất một mặt phẳng (ABC). Điểm S nằm ngoài mặt phẳng (ABC) cùng 3 điểm A, B, C tạo thành 4 điểm không đồng phẳng và xác định khối tứ diện S.ABC.",
    formula: "A, B, C \\text{ không thẳng hàng } \\implies \\exists! (ABC); \\quad S \\notin (ABC) \\implies S.ABC \\text{ là tứ diện}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="g11-ax-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#818cf8" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#4f46e5" stop-opacity="0.08"/>
        </radialGradient>
      </defs>
      <!-- Base plane (ABC) rendered as a subtle parallelogram backdrop -->
      <polygon points="30,175 140,135 320,135 210,175" fill="url(#g11-ax-grad)" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
      <text x="290" y="155" font-size="11" font-weight="bold" fill="#6366f1">(ABC)</text>
      <!-- Hidden base edge AC -->
      <line x1="80" y1="170" x2="260" y2="145" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Visible base edges AB, BC -->
      <line x1="80" y1="170" x2="160" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="195" x2="260" y2="145" stroke="#334155" stroke-width="2"/>
      <!-- Edges connecting S to A, B, C -->
      <line x1="170" y1="35" x2="80" y2="170" stroke="#334155" stroke-width="2"/>
      <line x1="170" y1="35" x2="160" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="170" y1="35" x2="260" y2="145" stroke="#334155" stroke-width="2"/>
      <!-- Points S, A, B, C -->
      <circle cx="170" cy="35" r="4.5" fill="#ef4444"/>
      <text x="170" y="24" font-size="13" font-weight="bold" fill="#dc2626" text-anchor="middle">S ∉ (ABC)</text>
      <circle cx="80" cy="170" r="4" fill="#2563eb"/>
      <text x="64" y="174" font-size="12" font-weight="bold" fill="#1e40af">A</text>
      <circle cx="160" cy="195" r="4" fill="#2563eb"/>
      <text x="160" y="212" font-size="12" font-weight="bold" fill="#1e40af" text-anchor="middle">B</text>
      <circle cx="260" cy="145" r="4" fill="#2563eb"/>
      <text x="272" y="148" font-size="12" font-weight="bold" fill="#1e40af">C</text>
      <text x="180" y="105" font-size="11" font-weight="bold" fill="#475569">4 điểm không đồng phẳng</text>
    </svg>`,
    tikzCode: `% --- LÝ THUYẾT: BA ĐIỂM XÁC ĐỊNH MẶT PHẲNG & TỨ DIỆN ---
\\begin{tikzpicture}[scale=1.1, line join=round, line cap=round]
  \\coordinate (A) at (0, 0);
  \\coordinate (B) at (1.8, -0.6);
  \\coordinate (C) at (4.2, 0.4);
  \\coordinate (S) at (2.0, 3.2);
  % Vẽ đáy
  \\draw[dashed, thick, black!60] (A) -- (C);
  \\draw[thick] (A) -- (B) -- (C);
  % Vẽ cạnh bên
  \\draw[thick] (S) -- (A);
  \\draw[thick] (S) -- (B);
  \\draw[thick] (S) -- (C);
  % Đỉnh
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right}
    \\filldraw[fill=blue!70, draw=black] (\\p) circle (1.8pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  // --- 2. LÝ THUYẾT 2: PHƯƠNG PHÁP TÌM GIAO TUYẾN HAI MẶT PHẲNG ---
  {
    id: "tikz-g11-l10-theory-intersection",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Phương pháp tìm giao tuyến của hai mặt phẳng (P) ∩ (Q) = d = AB",
    topic: "Hình học không gian - Lý thuyết trọng tâm",
    desc: "Để tìm đường giao tuyến giữa hai mặt phẳng (P) và (Q), ta xác định hai điểm chung phân biệt A và B. Khi đó đường thẳng nối AB chính là giao tuyến duy nhất: (P) ∩ (Q) = AB.",
    formula: "A \\in (P) \\cap (Q), \\ B \\in (P) \\cap (Q) \\ (A \\neq B) \\implies (P) \\cap (Q) = AB",
    svg: `<svg viewBox="0 0 340 200" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Plane P (blue tint) -->
      <polygon points="20,130 180,30 310,60 150,160" fill="#3b82f6" fill-opacity="0.12" stroke="#2563eb" stroke-width="1.8"/>
      <text x="35" y="125" font-size="13" font-weight="bold" fill="#1d4ed8">(P)</text>
      <!-- Plane Q (emerald tint) intersecting P -->
      <polygon points="70,185 180,30 260,35 150,190" fill="#10b981" fill-opacity="0.12" stroke="#059669" stroke-width="1.8"/>
      <text x="80" y="180" font-size="13" font-weight="bold" fill="#047857">(Q)</text>
      <!-- Common intersection line d = AB -->
      <line x1="180" y1="30" x2="150" y2="160" stroke="#ef4444" stroke-width="2.6"/>
      <!-- Common points A and B -->
      <circle cx="170" cy="73" r="4.5" fill="#dc2626"/>
      <text x="185" y="76" font-size="12" font-weight="bold" fill="#dc2626">A (điểm chung 1)</text>
      <circle cx="157" cy="130" r="4.5" fill="#dc2626"/>
      <text x="172" y="133" font-size="12" font-weight="bold" fill="#dc2626">B (điểm chung 2)</text>
      <text x="175" y="24" font-size="12" font-weight="extrabold" fill="#b91c1c">Giao tuyến d = AB</text>
    </svg>`,
    tikzCode: `% --- LÝ THUYẾT: GIAO TUYẾN HAI MẶT PHẲNG CẮT NHAU ---
\\begin{tikzpicture}[scale=1.2, line join=round]
  % Mặt phẳng P
  \\draw[thick, fill=blue!10] (0,2) -- (3,3.5) -- (5,2) -- (2,0.5) -- cycle;
  \\node[blue!80!black] at (0.5, 2.2) {$(P)$};
  % Mặt phẳng Q
  \\draw[thick, fill=green!10, fill opacity=0.7] (1.5, -0.2) -- (3,3.5) -- (4,3.2) -- (2.5,-0.5) -- cycle;
  \\node[green!60!black] at (1.8, -0.2) {$(Q)$};
  % Giao tuyến d = AB
  \\draw[very thick, red] (3, 3.5) -- (2.25, 0.88) node[midway, right] {$d = AB$};
  \\filldraw[red] (2.7, 2.4) circle (1.5pt) node[left] {$A$};
  \\filldraw[red] (2.4, 1.4) circle (1.5pt) node[left] {$B$};
\\end{tikzpicture}`
  },

  // --- 3. LÝ THUYẾT 3: TÌM GIAO ĐIỂM ĐƯỜNG THẲNG VÀ MẶT PHẲNG & THIẾT DIỆN ---
  {
    id: "tikz-g11-l10-theory-secant",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Phương pháp tìm giao điểm d ∩ (P) = M qua mặt phẳng phụ (Q)",
    topic: "Hình học không gian - Lý thuyết trọng tâm",
    desc: "Muốn tìm giao điểm của d và (P), ta chọn mặt phẳng phụ (Q) chứa d. Tìm giao tuyến a = (P) ∩ (Q). Trong (Q), đường thẳng d cắt giao tuyến a tại điểm M. Khi đó M = d ∩ (P).",
    formula: "(Q) \\supset d, \\ a = (P) \\cap (Q), \\ M = d \\cap a \\implies M = d \\cap (P)",
    svg: `<svg viewBox="0 0 340 210" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Main Plane P -->
      <polygon points="30,160 130,70 320,70 220,160" fill="#f8fafc" stroke="#334155" stroke-width="1.8"/>
      <text x="45" y="150" font-size="13" font-weight="bold" fill="#0f172a">(P)</text>
      <!-- Auxiliary Plane Q containing d -->
      <polygon points="110,195 200,20 270,30 180,205" fill="#a855f7" fill-opacity="0.12" stroke="#9333ea" stroke-width="1.5" stroke-dasharray="3 3"/>
      <text x="215" y="28" font-size="12" font-weight="bold" fill="#7e22ce">Mp phụ (Q) ⊃ d</text>
      <!-- Intersection line a = (P) ∩ (Q) -->
      <line x1="135" y1="140" x2="235" y2="85" stroke="#059669" stroke-width="2"/>
      <text x="240" y="90" font-size="11" font-weight="bold" fill="#047857">a = (P) ∩ (Q)</text>
      <!-- Line d penetrating plane P at M -->
      <line x1="140" y1="35" x2="185" y2="112" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="185" y1="112" x2="198" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 3"/>
      <line x1="198" y1="135" x2="225" y2="185" stroke="#2563eb" stroke-width="2.2"/>
      <text x="125" y="38" font-size="12" font-weight="bold" fill="#1d4ed8">d</text>
      <!-- Piercing Point M = d ∩ (P) -->
      <circle cx="185" cy="112" r="5" fill="#ef4444"/>
      <text x="195" y="117" font-size="13" font-weight="extrabold" fill="#dc2626">M = d ∩ (P)</text>
    </svg>`,
    tikzCode: `% --- LÝ THUYẾT: TÌM GIAO ĐIỂM D VÀ (P) QUA MẶT PHẲNG PHỤ (Q) ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  % Mặt phẳng (P)
  \\draw[thick] (0,0) -- (4,0) -- (5.5,2) -- (1.5,2) -- cycle;
  \\node at (0.5, 0.4) {$(P)$};
  % Giao tuyến a
  \\draw[thick, green!60!black] (1.8, 1.2) -- (4.2, 0.8) node[right] {$a$};
  % Đường thẳng d cắt a tại M
  \\coordinate (M) at (3.0, 1.0);
  \\draw[thick, blue] (2.2, 2.5) node[above] {$d$} -- (M);
  \\draw[thick, blue, dashed] (M) -- (3.3, 0.4);
  \\draw[thick, blue] (3.3, 0.4) -- (3.6, -0.2);
  % Điểm giao M
  \\filldraw[red] (M) circle (2pt) node[above right] {$M = d \\cap (P)$};
\\end{tikzpicture}`
  },

  // --- 4. BÀI TẬP DẠNG 1 BÀI 1: KIỀNG 3 CHÂN ĐỨNG VỮNG TRÊN MẶT ĐẤT ---
  {
    id: "tikz-g11-tripod-3points",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Mô hình chiếc kiềng 3 chân và mặt phẳng đất",
    topic: "Hình học không gian - Dạng 1",
    desc: "Ba điểm không thẳng hàng luôn xác định duy nhất một mặt phẳng, giúp chiếc kiềng 3 chân hay giá đỡ máy ảnh luôn đứng vững trên mọi bề mặt gồ ghề mà không bị khập khiễng.",
    formula: "\\text{Cứ } 3 \\text{ điểm không thẳng hàng xác định duy nhất } 1 \\text{ mặt phẳng}",
    svg: `<svg viewBox="0 0 320 200" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Ground plane -->
      <ellipse cx="160" cy="165" rx="130" ry="25" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 2"/>
      <text x="260" y="165" font-size="11" font-weight="bold" fill="#64748b">Mặt đất</text>
      <!-- Tripod legs from apex T -->
      <line x1="160" y1="40" x2="90" y2="160" stroke="#1e293b" stroke-width="2.5"/>
      <line x1="160" y1="40" x2="160" y2="175" stroke="#1e293b" stroke-width="2.5"/>
      <line x1="160" y1="40" x2="230" y2="155" stroke="#1e293b" stroke-width="2.5"/>
      <!-- Triangle joining 3 feet A, B, C on ground -->
      <polygon points="90,160 160,175 230,155" fill="#3b82f6" fill-opacity="0.15" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3 3"/>
      <!-- Apex T and feet A, B, C -->
      <circle cx="160" cy="40" r="4.5" fill="#6366f1"/>
      <text x="160" y="28" font-size="12" font-weight="bold" fill="#4338ca" text-anchor="middle">Đỉnh kiềng (T)</text>
      <circle cx="90" cy="160" r="4.5" fill="#ef4444"/>
      <text x="75" y="164" font-size="11" font-weight="bold" fill="#dc2626">A</text>
      <circle cx="160" cy="175" r="4.5" fill="#ef4444"/>
      <text x="160" y="192" font-size="11" font-weight="bold" fill="#dc2626" text-anchor="middle">B</text>
      <circle cx="230" cy="155" r="4.5" fill="#ef4444"/>
      <text x="242" y="158" font-size="11" font-weight="bold" fill="#dc2626">C</text>
      <text x="160" y="125" font-size="11" font-weight="bold" fill="#2563eb" text-anchor="middle">Mặt phẳng (ABC) duy nhất</text>
    </svg>`,
    tikzCode: `% --- DẠNG 1 BÀI 1: KIỀNG 3 CHÂN ĐỨNG VỮNG TRÊN MẶT ĐẤT ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (T) at (2, 3);
  \\coordinate (A) at (0.5, 0.3);
  \\coordinate (B) at (2, -0.2);
  \\coordinate (C) at (3.5, 0.4);
  \\draw[dashed, fill=blue!10] (A) -- (B) -- (C) -- cycle;
  \\draw[very thick] (T) -- (A);
  \\draw[very thick] (T) -- (B);
  \\draw[very thick] (T) -- (C);
  \\filldraw[red] (A) circle (2pt) node[left] {$A$};
  \\filldraw[red] (B) circle (2pt) node[below] {$B$};
  \\filldraw[red] (C) circle (2pt) node[right] {$C$};
  \\filldraw[blue] (T) circle (2pt) node[above] {$T$};
\\end{tikzpicture}`
  },

  // --- 5. BÀI TẬP DẠNG 1 BÀI 3: MẶT PHẲNG XÁC ĐỊNH BỞI ĐIỂM A VÀ ĐƯỜNG THẲNG d ---
  {
    id: "tikz-g11-point-line-plane",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Mặt phẳng xác định bởi điểm A và đường thẳng d không qua A",
    topic: "Hình học không gian - Dạng 1",
    desc: "Một điểm A nằm ngoài đường thẳng d cùng với d xác định duy nhất một mặt phẳng (A, d).",
    formula: "A \\notin d \\implies \\exists! (P) = (A, d)",
    svg: `<svg viewBox="0 0 320 190" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Plane (A, d) -->
      <polygon points="30,150 110,40 300,40 220,150" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="45" y="140" font-size="12" font-weight="bold" fill="#1e40af">Mp (A, d)</text>
      <!-- Line d lying in the plane -->
      <line x1="70" y1="125" x2="260" y2="85" stroke="#334155" stroke-width="2.4"/>
      <text x="268" y="88" font-size="13" font-weight="bold" fill="#0f172a">d</text>
      <!-- Point A on the plane but outside d -->
      <circle cx="160" cy="65" r="4.5" fill="#ef4444"/>
      <text x="160" y="54" font-size="13" font-weight="extrabold" fill="#dc2626" text-anchor="middle">A ∉ d</text>
      <!-- Points B and C on d -->
      <circle cx="120" cy="114" r="3.5" fill="#2563eb"/>
      <text x="115" y="132" font-size="11" font-weight="bold" fill="#1d4ed8">B</text>
      <circle cx="210" cy="95" r="3.5" fill="#2563eb"/>
      <text x="205" y="113" font-size="11" font-weight="bold" fill="#1d4ed8">C</text>
      <line x1="160" y1="65" x2="120" y2="114" stroke="#94a3b8" stroke-dasharray="3 3"/>
      <line x1="160" y1="65" x2="210" y2="95" stroke="#94a3b8" stroke-dasharray="3 3"/>
    </svg>`,
    tikzCode: `% --- DẠNG 1 BÀI 3: MẶT PHẲNG QUA ĐIỂM VÀ ĐƯỜNG THẲNG ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\draw[thick, fill=blue!5] (0,0) -- (4,0) -- (5.5,2) -- (1.5,2) -- cycle;
  \\node at (0.6, 0.4) {$(A, d)$};
  \\draw[thick] (1, 0.8) -- (4.5, 0.5) node[right] {$d$};
  \\filldraw[red] (2.8, 1.6) circle (2pt) node[above] {$A \\notin d$};
\\end{tikzpicture}`
  },

  // --- 6. BÀI TẬP DẠNG 1 BÀI 4: HÌNH CHÓP S.ABCD & ĐIỂM O, E ---
  {
    id: "tikz-g11-pyramid-point-o-e",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Hình chóp S.ABCD và các điểm O, E thuộc mặt phẳng",
    topic: "Hình học không gian - Dạng 1",
    desc: "Trong hình chóp S.ABCD, O = AC ∩ BD và E = AB ∩ CD. Điểm O thuộc (SAC), (SBD), (ABCD) và điểm E thuộc (SAB), (SCD), (ABCD).",
    formula: "O = AC \\cap BD \\in (SAC) \\cap (SBD); \\quad E = AB \\cap CD \\in (SAB) \\cap (SCD)",
    svg: `<svg viewBox="0 0 350 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Apex S -->
      <circle cx="150" cy="25" r="4.5" fill="#ef4444"/>
      <text x="150" y="16" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="middle">S</text>
      <!-- Base vertices A, B, C, D -->
      <!-- Hidden base edges AD, CD -->
      <line x1="60" y1="140" x2="190" y2="125" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="125" x2="250" y2="175" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Visible base edges AB, BC -->
      <line x1="60" y1="140" x2="110" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="110" y1="185" x2="250" y2="175" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges SA, SB, SC, SD -->
      <line x1="150" y1="25" x2="60" y2="140" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="25" x2="110" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="25" x2="250" y2="175" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="25" x2="190" y2="125" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Diagonals AC and BD meeting at O -->
      <line x1="60" y1="140" x2="250" y2="175" stroke="#3b82f6" stroke-width="1.5" stroke-dasharray="3 3"/>
      <line x1="110" y1="185" x2="190" y2="125" stroke="#3b82f6" stroke-width="1.5" stroke-dasharray="3 3"/>
      <circle cx="155" cy="157" r="4" fill="#2563eb"/>
      <text x="145" y="165" font-size="11" font-weight="bold" fill="#1e40af">O</text>
      <!-- Extended edges AB and DC meeting at E -->
      <line x1="110" y1="185" x2="310" y2="200" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3 3"/>
      <line x1="250" y1="175" x2="310" y2="200" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3 3"/>
      <circle cx="310" cy="200" r="4" fill="#d97706"/>
      <text x="320" y="205" font-size="11" font-weight="bold" fill="#b45309">E</text>
      <!-- Labels -->
      <text x="46" y="145" font-size="11" font-weight="bold">A</text>
      <text x="105" y="200" font-size="11" font-weight="bold">B</text>
      <text x="258" y="180" font-size="11" font-weight="bold">C</text>
      <text x="195" y="122" font-size="11" font-weight="bold">D</text>
    </svg>`,
    tikzCode: `% --- DẠNG 1 BÀI 4: HÌNH CHÓP S.ABCD & ĐIỂM O, E ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (0, 0);
  \\coordinate (B) at (1.5, -1);
  \\coordinate (C) at (4.5, -0.8);
  \\coordinate (D) at (3.5, 0.5);
  \\coordinate (S) at (2.2, 3);
  \\coordinate (O) at (intersection of A--C and B--D);
  \\coordinate (E) at (intersection of A--B and D--C);
  \\draw[dashed] (A) -- (D) -- (C) (A) -- (C) (B) -- (D) (S) -- (D);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[dashed, orange] (B) -- (E) (C) -- (E);
  \\filldraw[red] (S) circle (1.5pt) node[above] {$S$};
  \\filldraw[blue] (O) circle (1.5pt) node[below] {$O$};
  \\filldraw[orange] (E) circle (1.5pt) node[right] {$E$};
\\end{tikzpicture}`
  },

  // --- 7. BÀI TẬP DẠNG 1 BÀI 6: 5 ĐIỂM KHÔNG ĐỒNG PHẲNG TẠO 10 MẶT PHẲNG ---
  {
    id: "tikz-g11-5points-space",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "5 điểm không đồng phẳng tạo C(5,3) = 10 mặt phẳng",
    topic: "Hình học không gian - Dạng 1",
    desc: "Trong không gian, cứ 3 điểm không thẳng hàng xác định một mặt phẳng. Với 5 điểm không có 4 điểm nào đồng phẳng, số mặt phẳng tạo thành là C(5,3) = 10 mặt phẳng.",
    formula: "C_5^3 = \\dfrac{5!}{3!2!} = 10 \\text{ mặt phẳng}",
    svg: `<svg viewBox="0 0 320 200" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 5 points forming a double-tetrahedron / bipyramid wireframe -->
      <polygon points="160,25 60,110 160,165 260,110" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
      <line x1="160" y1="25" x2="160" y2="165" stroke="#cbd5e1" stroke-dasharray="3 3"/>
      <line x1="60" y1="110" x2="260" y2="110" stroke="#cbd5e1" stroke-dasharray="3 3"/>
      <line x1="160" y1="190" x2="60" y2="110" stroke="#334155" stroke-width="1.8"/>
      <line x1="160" y1="190" x2="160" y2="165" stroke="#334155" stroke-width="1.8"/>
      <line x1="160" y1="190" x2="260" y2="110" stroke="#334155" stroke-width="1.8"/>
      <line x1="160" y1="25" x2="60" y2="110" stroke="#334155" stroke-width="1.8"/>
      <line x1="160" y1="25" x2="260" y2="110" stroke="#334155" stroke-width="1.8"/>
      <!-- Points A, B, C, D, E -->
      <circle cx="160" cy="25" r="4.5" fill="#ef4444"/>
      <text x="160" y="16" font-size="11" font-weight="bold" fill="#dc2626" text-anchor="middle">A</text>
      <circle cx="60" cy="110" r="4" fill="#2563eb"/>
      <text x="45" y="114" font-size="11" font-weight="bold" fill="#1e40af">B</text>
      <circle cx="160" cy="165" r="4" fill="#2563eb"/>
      <text x="148" y="160" font-size="11" font-weight="bold" fill="#1e40af">C</text>
      <circle cx="260" cy="110" r="4" fill="#2563eb"/>
      <text x="272" y="114" font-size="11" font-weight="bold" fill="#1e40af">D</text>
      <circle cx="160" cy="190" r="4.5" fill="#10b981"/>
      <text x="160" y="206" font-size="11" font-weight="bold" fill="#047857" text-anchor="middle">E</text>
      <text x="220" y="55" font-size="11" font-weight="bold" fill="#4f46e5">C₅³ = 10 mp</text>
    </svg>`,
    tikzCode: `% --- DẠNG 1 BÀI 6: 5 ĐIỂM KHÔNG ĐỒNG PHẲNG TẠO 10 MP ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (0, 2.2);
  \\coordinate (B) at (-1.8, 0.2);
  \\coordinate (C) at (0, -0.6);
  \\coordinate (D) at (1.8, 0.2);
  \\coordinate (E) at (0, -2.0);
  \\draw[dashed] (B) -- (D) (A) -- (C);
  \\draw (A) -- (B) -- (E) -- (D) -- (A) -- (C) -- (E);
  \\draw (B) -- (C) -- (D);
  \\foreach \\p/\\pos in {A/above, B/left, C/below right, D/right, E/below}
    \\filldraw[fill=blue!60] (\\p) circle (2pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  // --- 8. BÀI TẬP DẠNG 1 BÀI 10: n ĐIỂM KHÔNG ĐỒNG PHẲNG TẠO C(n,3) MẶT PHẲNG ---
  {
    id: "tikz-g11-n-points-space",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "n điểm không đồng phẳng tạo C(n,3) mặt phẳng",
    topic: "Hình học không gian - Dạng 1",
    desc: "Với n điểm phân biệt trong không gian (n ≥ 4) trong đó không có 4 điểm nào đồng phẳng, số mặt phẳng phân biệt được tạo thành là C(n,3) = n(n-1)(n-2)/6.",
    formula: "N = C_n^3 = \\dfrac{n(n-1)(n-2)}{6} \\text{ mặt phẳng}",
    svg: `<svg viewBox="0 0 320 200" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Cluster of points in 3D perspective forming planes -->
      <polygon points="60,60 260,40 210,160 80,170" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
      <!-- Connecting triangles showing selection of 3 points -->
      <polygon points="100,55 160,115 220,70" fill="#6366f1" fill-opacity="0.18" stroke="#4f46e5" stroke-width="1.8"/>
      <polygon points="160,115 110,165 210,150" fill="#10b981" fill-opacity="0.15" stroke="#059669" stroke-width="1.8"/>
      <!-- Points P1 to P8 -->
      <circle cx="100" cy="55" r="4" fill="#ef4444"/><text x="88" y="50" font-size="10" font-weight="bold">A₁</text>
      <circle cx="220" cy="70" r="4" fill="#ef4444"/><text x="228" y="68" font-size="10" font-weight="bold">A₂</text>
      <circle cx="160" cy="115" r="4.5" fill="#2563eb"/><text x="168" y="118" font-size="11" font-weight="bold" fill="#1e40af">A₃</text>
      <circle cx="110" cy="165" r="4" fill="#10b981"/><text x="96" y="172" font-size="10" font-weight="bold">A₄</text>
      <circle cx="210" cy="150" r="4" fill="#10b981"/><text x="218" y="156" font-size="10" font-weight="bold">A₅</text>
      <circle cx="60" cy="100" r="3.5" fill="#64748b"/><text x="46" y="104" font-size="10">A₆</text>
      <circle cx="260" cy="120" r="3.5" fill="#64748b"/><text x="268" y="124" font-size="10">A₇</text>
      <text x="160" y="32" font-size="12" font-weight="extrabold" fill="#4338ca" text-anchor="middle">Tổng số mp = C_n^3</text>
    </svg>`,
    tikzCode: `% --- DẠNG 1 BÀI 10: n ĐIỂM TẠO C(n,3) MP ---
\\begin{tikzpicture}[scale=1]
  \\node at (2, 2.5) {$\\displaystyle N = C_n^3 = \\frac{n(n-1)(n-2)}{6}$};
\\end{tikzpicture}`
  },

  // --- 9. BÀI TẬP DẠNG 2 BÀI 2: TỨ DIỆN ABCD, (ADM) ∩ (BCD) = DH ---
  {
    id: "tikz-g11-tetra-adm-bcd-dh",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Tứ diện ABCD: Giao tuyến (ADM) ∩ (BCD) = DH",
    topic: "Hình học không gian - Dạng 2",
    desc: "Trong tứ diện ABCD, điểm M ∈ △ABC, gọi H = AM ∩ BC. Giao tuyến của mặt phẳng (ADM) và mặt phẳng đáy (BCD) là đường thẳng DH.",
    formula: "(ADM) \\cap (BCD) = DH \\quad (H = AM \\cap BC)",
    svg: `<svg viewBox="0 0 320 210" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Tetrahedron A.BCD with apex A at top -->
      <!-- Base BCD -->
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges AB, AC, AD -->
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Median/ray AM cutting BC at H -->
      <line x1="150" y1="30" x2="105" y2="180" stroke="#2563eb" stroke-width="1.6"/>
      <!-- Intersection DH in plane (BCD) -->
      <line x1="260" y1="150" x2="105" y2="180" stroke="#ef4444" stroke-width="2.4"/>
      <!-- Point M on AM -->
      <circle cx="128" cy="105" r="4" fill="#3b82f6"/>
      <text x="138" y="108" font-size="11" font-weight="bold" fill="#1d4ed8">M</text>
      <!-- Point H = AM ∩ BC -->
      <circle cx="105" cy="180" r="4.5" fill="#ef4444"/>
      <text x="95" y="196" font-size="11" font-weight="bold" fill="#dc2626">H</text>
      <!-- Vertices A, B, C, D -->
      <circle cx="150" cy="30" r="4.5" fill="#334155"/><text x="150" y="20" font-size="12" font-weight="bold" text-anchor="middle">A</text>
      <circle cx="60" cy="160" r="4" fill="#334155"/><text x="46" y="164" font-size="11" font-weight="bold">B</text>
      <circle cx="140" cy="195" r="4" fill="#334155"/><text x="140" y="210" font-size="11" font-weight="bold" text-anchor="middle">C</text>
      <circle cx="260" cy="150" r="4" fill="#334155"/><text x="270" y="154" font-size="11" font-weight="bold">D</text>
      <text x="200" y="180" font-size="11" font-weight="extrabold" fill="#b91c1c">Giao tuyến DH</text>
    </svg>`,
    tikzCode: `% --- DẠNG 2 BÀI 2: TỨ DIỆN ABCD, (ADM) ∩ (BCD) = DH ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (1.5, 3);
  \\coordinate (B) at (0, 0.5);
  \\coordinate (C) at (1.2, -0.6);
  \\coordinate (D) at (3.5, 0.2);
  \\coordinate (H) at ($(B)!0.6!(C)$);
  \\coordinate (M) at ($(A)!0.55!(H)$);
  \\draw[dashed] (B) -- (D) (D) -- (H);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[blue] (A) -- (H);
  \\draw[very thick, red] (D) -- (H);
  \\filldraw[red] (H) circle (1.5pt) node[below] {$H$};
  \\filldraw[blue] (M) circle (1.5pt) node[left] {$M$};
\\end{tikzpicture}`
  },

  // --- 10. BÀI TẬP DẠNG 2 BÀI 10: TỨ DIỆN ABCD, 3 ĐIỂM I, K, L THẲNG HÀNG ---
  {
    id: "tikz-g11-tetra-4points-ikl",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Tứ diện ABCD: Ba điểm giao tuyến I, K, L thẳng hàng",
    topic: "Hình học không gian - Dạng 2",
    desc: "Trong tứ diện ABCD, 4 điểm M, N, P, Q trên 4 cạnh. Các giao điểm I = MN ∩ PQ, K = MP ∩ NQ, L = MQ ∩ NP cùng thuộc giao tuyến của hai mặt phẳng nên thẳng hàng.",
    formula: "I, K, L \\in (MNPQ) \\cap (ABCD) \\implies I, K, L \\text{ thẳng hàng}",
    svg: `<svg viewBox="0 0 340 210" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Wireframe of tetrahedron ABCD -->
      <line x1="60" y1="150" x2="260" y2="135" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 3"/>
      <line x1="60" y1="150" x2="140" y2="185" stroke="#334155" stroke-width="1.8"/>
      <line x1="140" y1="185" x2="260" y2="135" stroke="#334155" stroke-width="1.8"/>
      <line x1="160" y1="25" x2="60" y2="150" stroke="#334155" stroke-width="1.8"/>
      <line x1="160" y1="25" x2="140" y2="185" stroke="#334155" stroke-width="1.8"/>
      <line x1="160" y1="25" x2="260" y2="135" stroke="#334155" stroke-width="1.8"/>
      <!-- Quadrilateral MNPQ on faces -->
      <polygon points="105,95 148,110 215,75 190,140" fill="#6366f1" fill-opacity="0.15" stroke="#4f46e5" stroke-width="1.5"/>
      <!-- Collinear line of I, K, L -->
      <line x1="40" y1="205" x2="310" y2="165" stroke="#ef4444" stroke-width="2.2" stroke-dasharray="4 2"/>
      <circle cx="75" cy="200" r="4" fill="#dc2626"/><text x="75" y="215" font-size="11" font-weight="bold" fill="#dc2626">I</text>
      <circle cx="170" cy="186" r="4" fill="#dc2626"/><text x="170" y="202" font-size="11" font-weight="bold" fill="#dc2626">K</text>
      <circle cx="265" cy="172" r="4" fill="#dc2626"/><text x="265" y="188" font-size="11" font-weight="bold" fill="#dc2626">L</text>
      <text x="220" y="205" font-size="11" font-weight="extrabold" fill="#b91c1c">I, K, L thẳng hàng</text>
    </svg>`,
    tikzCode: `% --- DẠNG 2 BÀI 10: TỨ DIỆN ABCD, I, K, L THẲNG HÀNG ---
\\begin{tikzpicture}[scale=1]
  \\node at (2, 2) {I, K, L thẳng hàng trên giao tuyến};
\\end{tikzpicture}`
  },

  // --- 11. BÀI TẬP DẠNG 3 BÀI 2: HÌNH CHÓP S.ABCD, THIẾT DIỆN TỨ GIÁC A'B'C'D' ---
  {
    id: "tikz-g11-pyramid-section-a-b-c-d",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l10",
    title: "Hình chóp S.ABCD: Thiết diện tứ giác A'B'C'D' cắt qua 4 cạnh bên",
    topic: "Hình học không gian - Dạng 3",
    desc: "Mặt phẳng (α) cắt 4 cạnh bên SA, SB, SC, SD của hình chóp tứ giác lần lượt tại A', B', C', D'. Thiết diện tạo thành là tứ giác phẳng A'B'C'D'.",
    formula: "\\text{Thiết diện} = A'B'C'D' = (\\alpha) \\cap S.ABCD",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base ABCD -->
      <line x1="50" y1="150" x2="200" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="200" y1="135" x2="270" y2="180" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="50" y1="150" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="110" y1="195" x2="270" y2="180" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges SA, SB, SC, SD -->
      <line x1="160" y1="25" x2="50" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="270" y2="180" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="200" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Cross section A'B'C'D' (colored fill) -->
      <polygon points="95,98 132,125 220,112 182,88" fill="#ec4899" fill-opacity="0.25" stroke="#db2777" stroke-width="2.2"/>
      <!-- Vertices of cross section A', B', C', D' -->
      <circle cx="95" cy="98" r="3.5" fill="#db2777"/><text x="82" y="96" font-size="11" font-weight="bold" fill="#be185d">A'</text>
      <circle cx="132" cy="125" r="3.5" fill="#db2777"/><text x="122" y="140" font-size="11" font-weight="bold" fill="#be185d">B'</text>
      <circle cx="220" cy="112" r="3.5" fill="#db2777"/><text x="228" y="115" font-size="11" font-weight="bold" fill="#be185d">C'</text>
      <circle cx="182" cy="88" r="3.5" fill="#db2777"/><text x="185" y="82" font-size="11" font-weight="bold" fill="#be185d">D'</text>
      <!-- Apex S -->
      <circle cx="160" cy="25" r="4.5" fill="#ef4444"/>
      <text x="160" y="16" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="middle">S</text>
      <text x="155" y="105" font-size="11" font-weight="extrabold" fill="#9d174d" text-anchor="middle">Thiết diện A'B'C'D'</text>
    </svg>`,
    tikzCode: `% --- DẠNG 3 BÀI 2: HÌNH CHÓP S.ABCD, THIẾT DIỆN A'B'C'D' ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.5,-1);
  \\coordinate (C) at (4.5,-0.7);
  \\coordinate (D) at (3.5,0.6);
  \\coordinate (S) at (2.2,3.2);
  % Thiết diện qua A', B', C', D'
  \\coordinate (A1) at ($(S)!0.5!(A)$);
  \\coordinate (B1) at ($(S)!0.55!(B)$);
  \\coordinate (C1) at ($(S)!0.6!(C)$);
  \\coordinate (D1) at ($(S)!0.52!(D)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D) (A1) -- (D1) -- (C1);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[very thick, magenta, fill=magenta!20, fill opacity=0.5] (A1) -- (B1) -- (C1) -- (D1) -- cycle;
\\end{tikzpicture}`
  },

  // ==========================================================================
  // BÀI 11: HAI ĐƯỜNG THẲNG SONG SONG (HÌNH HỌC KHÔNG GIAN LỚP 11)
  // ==========================================================================

  // --- LÝ THUYẾT 1: 4 VỊ TRÍ TƯƠNG ĐỐI CỦA HAI ĐƯỜNG THẲNG ---
  {
    id: "tikz-g11-l11-theory-positions",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Bốn vị trí tương đối của hai đường thẳng trong không gian",
    topic: "Hình học không gian - Lý thuyết Bài 11",
    desc: "Trong không gian, hai đường thẳng có 4 vị trí tương đối: cắt nhau (1 điểm chung), song song (đồng phẳng, 0 điểm chung), trùng nhau (vô số điểm chung), và chéo nhau (không đồng phẳng).",
    formula: "a \\cap b = \\{I\\}; \\quad a \\parallel b; \\quad a \\equiv b; \\quad a, b \\text{ chéo nhau}",
    svg: `<svg viewBox="0 0 350 210" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Plane P -->
      <polygon points="20,160 120,40 330,40 230,160" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
      <text x="35" y="150" font-size="12" font-weight="bold" fill="#64748b">(P)</text>
      <!-- Two parallel lines a and b on plane P -->
      <line x1="70" y1="130" x2="190" y2="60" stroke="#2563eb" stroke-width="2"/>
      <text x="60" y="135" font-size="11" font-weight="bold" fill="#1d4ed8">a</text>
      <line x1="110" y1="145" x2="230" y2="75" stroke="#2563eb" stroke-width="2"/>
      <text x="100" y="152" font-size="11" font-weight="bold" fill="#1d4ed8">b</text>
      <text x="175" y="120" font-size="10" font-weight="bold" fill="#2563eb">a ∥ b (đồng phẳng)</text>
      <!-- Skew line d piercing plane P at I outside c -->
      <line x1="270" y1="30" x2="250" y2="105" stroke="#ef4444" stroke-width="2.2"/>
      <line x1="250" y1="105" x2="242" y2="135" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 3"/>
      <line x1="242" y1="135" x2="230" y2="185" stroke="#ef4444" stroke-width="2.2"/>
      <circle cx="250" cy="105" r="3.5" fill="#ef4444"/>
      <text x="258" y="108" font-size="10" font-weight="bold" fill="#dc2626">I</text>
      <text x="275" y="35" font-size="11" font-weight="bold" fill="#dc2626">d</text>
      <text x="255" y="165" font-size="10" font-weight="bold" fill="#dc2626">d chéo b</text>
    </svg>`,
    tikzCode: `% --- LÝ THUYẾT BÀI 11: VỊ TRÍ TƯƠNG ĐỐI HAI ĐƯỜNG THẲNG ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\draw[thick, fill=blue!5] (0,0) -- (4,0) -- (5.5,2) -- (1.5,2) -- cycle;
  \\node at (0.5,0.3) {$(P)$};
  \\draw[thick, blue] (1,0.5) -- (3,1.8) node[above] {$a$};
  \\draw[thick, blue] (1.8,0.3) -- (3.8,1.6) node[above] {$b$};
  \\draw[thick, red] (4.5,2.5) node[above] {$d$} -- (4.2,1.2);
  \\draw[dashed, red] (4.2,1.2) -- (4.0,0.5);
  \\draw[thick, red] (4.0,0.5) -- (3.8,-0.2);
  \\filldraw[red] (4.2,1.2) circle (1.5pt) node[right] {$I$};
\\end{tikzpicture}`
  },

  // --- LÝ THUYẾT 2: TÍNH CHẤT BẮC CẦU CỦA HAI ĐƯỜNG THẲNG SONG SONG ---
  {
    id: "tikz-g11-l11-theory-transitive",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Tính chất bắc cầu: a ∥ c và b ∥ c ⟹ a ∥ b",
    topic: "Hình học không gian - Lý thuyết Bài 11",
    desc: "Hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì song song với nhau trong không gian.",
    formula: "a \\parallel c \\text{ và } b \\parallel c \\implies a \\parallel b",
    svg: `<svg viewBox="0 0 340 190" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 3 parallel lines in 3D direction -->
      <line x1="50" y1="150" x2="260" y2="40" stroke="#2563eb" stroke-width="2.5"/>
      <text x="270" y="45" font-size="13" font-weight="extrabold" fill="#1d4ed8">a</text>
      <line x1="70" y1="170" x2="280" y2="60" stroke="#059669" stroke-width="2.5"/>
      <text x="290" y="65" font-size="13" font-weight="extrabold" fill="#047857">c (đường thẳng thứ ba)</text>
      <line x1="90" y1="190" x2="300" y2="80" stroke="#2563eb" stroke-width="2.5"/>
      <text x="310" y="85" font-size="13" font-weight="extrabold" fill="#1d4ed8">b</text>
      <!-- Arrows and annotations -->
      <path d="M 120,80 Q 150,110 180,120" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
      <text x="95" y="70" font-size="11" font-weight="bold" fill="#1e293b">a ∥ c và b ∥ c</text>
      <text x="140" y="160" font-size="12" font-weight="extrabold" fill="#4338ca">⟹ a ∥ b (Bắc cầu)</text>
    </svg>`,
    tikzCode: `% --- LÝ THUYẾT BÀI 11: TÍNH CHẤT BẮC CẦU ---
\\begin{tikzpicture}[scale=1]
  \\draw[very thick, blue] (0,2) -- (4,3.5) node[right] {$a$};
  \\draw[very thick, green!60!black] (0,1) -- (4,2.5) node[right] {$c$};
  \\draw[very thick, blue] (0,0) -- (4,1.5) node[right] {$b$};
  \\node at (2, -0.6) {$a \\parallel c \\text{ và } b \\parallel c \\implies a \\parallel b$};
\\end{tikzpicture}`
  },

  // --- LÝ THUYẾT 3: ĐỊNH LÝ BA GIAO TUYẾN SONG SONG ---
  {
    id: "tikz-g11-l11-theory-parallel-intersections",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Định lý ba giao tuyến song song của ba mặt phẳng",
    topic: "Hình học không gian - Lý thuyết Bài 11",
    desc: "Nếu ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến đó hoặc đồng quy hoặc đôi một song song.",
    formula: "d_1 = (P) \\cap (Q), \\ d_2 = (Q) \\cap (R), \\ d_3 = (R) \\cap (P) \\implies d_1 \\parallel d_2 \\parallel d_3",
    svg: `<svg viewBox="0 0 340 210" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 3 intersecting planes forming a prism channel -->
      <polygon points="50,160 120,40 280,40 210,160" fill="#3b82f6" fill-opacity="0.1" stroke="#2563eb" stroke-width="1.5"/>
      <polygon points="120,40 280,40 240,110 80,110" fill="#10b981" fill-opacity="0.12" stroke="#059669" stroke-width="1.5"/>
      <polygon points="50,160 210,160 240,110 80,110" fill="#f59e0b" fill-opacity="0.1" stroke="#d97706" stroke-width="1.5"/>
      <!-- Three parallel intersection lines d1, d2, d3 -->
      <line x1="120" y1="40" x2="280" y2="40" stroke="#ef4444" stroke-width="2.5"/>
      <text x="290" y="44" font-size="11" font-weight="bold" fill="#dc2626">d₁</text>
      <line x1="80" y1="110" x2="240" y2="110" stroke="#ef4444" stroke-width="2.5"/>
      <text x="250" y="114" font-size="11" font-weight="bold" fill="#dc2626">d₂</text>
      <line x1="50" y1="160" x2="210" y2="160" stroke="#ef4444" stroke-width="2.5"/>
      <text x="220" y="164" font-size="11" font-weight="bold" fill="#dc2626">d₃</text>
      <text x="140" y="195" font-size="11" font-weight="extrabold" fill="#b91c1c" text-anchor="middle">Ba giao tuyến d₁ ∥ d₂ ∥ d₃</text>
    </svg>`,
    tikzCode: `% --- LÝ THUYẾT BÀI 11: ĐỊNH LÝ 3 GIAO TUYẾN SONG SONG ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A1) at (0,2); \\coordinate (A2) at (4,2);
  \\coordinate (B1) at (-0.8,0.5); \\coordinate (B2) at (3.2,0.5);
  \\coordinate (C1) at (0.8,-0.5); \\coordinate (C2) at (4.8,-0.5);
  \\draw[fill=blue!10, opacity=0.7] (A1)--(A2)--(B2)--(B1)--cycle;
  \\draw[fill=green!10, opacity=0.7] (A1)--(A2)--(C2)--(C1)--cycle;
  \\draw[fill=orange!10, opacity=0.7] (B1)--(B2)--(C2)--(C1)--cycle;
  \\draw[very thick, red] (A1)--(A2) node[right]{$d_1$};
  \\draw[very thick, red] (B1)--(B2) node[right]{$d_2$};
  \\draw[very thick, red] (C1)--(C2) node[right]{$d_3$};
\\end{tikzpicture}`
  },

  // --- DẠNG 1: VÍ DỤ 1 & BÀI 3: TỨ DIỆN ABCD, AB VÀ CD CHÉO NHAU ---
  {
    id: "tikz-g11-l11-d1-tetra-ab-cd",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Tứ diện ABCD: Cặp cạnh đối AB và CD chéo nhau",
    topic: "Hình học không gian - Dạng 1",
    desc: "Trong tứ diện ABCD, hai đường thẳng AB và CD không cùng thuộc bất kỳ mặt phẳng nào nên là hai đường thẳng chéo nhau.",
    formula: "AB \\text{ và } CD \\text{ chéo nhau trong tứ diện } ABCD",
    svg: `<svg viewBox="0 0 330 210" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base BCD -->
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="150" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="195" x2="260" y2="150" stroke="#ef4444" stroke-width="2.6"/>
      <!-- Lateral edges from apex A -->
      <line x1="140" y1="30" x2="60" y2="160" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="140" y1="30" x2="150" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Vertices -->
      <circle cx="140" cy="30" r="4.5" fill="#2563eb"/><text x="140" y="20" font-size="12" font-weight="bold" fill="#1d4ed8" text-anchor="middle">A</text>
      <circle cx="60" cy="160" r="4.5" fill="#2563eb"/><text x="46" y="165" font-size="12" font-weight="bold" fill="#1d4ed8">B</text>
      <circle cx="150" cy="195" r="4.5" fill="#ef4444"/><text x="150" y="210" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="middle">C</text>
      <circle cx="260" cy="150" r="4.5" fill="#ef4444"/><text x="272" y="154" font-size="12" font-weight="bold" fill="#dc2626">D</text>
      <text x="75" y="90" font-size="12" font-weight="extrabold" fill="#2563eb">Cạnh AB</text>
      <text x="210" y="190" font-size="12" font-weight="extrabold" fill="#ef4444">Cạnh đối CD</text>
      <text x="175" y="110" font-size="11" font-weight="bold" fill="#475569">AB và CD chéo nhau</text>
    </svg>`,
    tikzCode: `% --- DẠNG 1: TỨ DIỆN ABCD, AB VÀ CD CHÉO NHAU ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (1.5, 3);
  \\coordinate (B) at (0, 0.5);
  \\coordinate (C) at (1.3, -0.6);
  \\coordinate (D) at (3.5, 0.2);
  \\draw[dashed] (B) -- (D);
  \\draw[thick] (A) -- (C) (A) -- (D) (B) -- (C);
  \\draw[very thick, blue] (A) -- (B) node[midway, left] {$AB$};
  \\draw[very thick, red] (C) -- (D) node[midway, below right] {$CD$};
  \\foreach \\p/\\pos in {A/above, B/left, C/below, D/right}
    \\filldraw (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  // --- DẠNG 1: VÍ DỤ 2 & BÀI 5: HÌNH CHÓP S.ABCD, SA VÀ CD CHÉO NHAU ---
  {
    id: "tikz-g11-l11-d1-pyramid-sa-cd",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Hình chóp S.ABCD: Cạnh bên SA và cạnh đáy CD chéo nhau",
    topic: "Hình học không gian - Dạng 1",
    desc: "Đường thẳng CD nằm trong mặt đáy (ABCD), đường thẳng SA cắt đáy tại điểm A ∉ CD. Do đó SA và CD là hai đường thẳng chéo nhau.",
    formula: "CD \\subset (ABCD), \\ SA \\cap (ABCD) = A \\notin CD \\implies SA, CD \\text{ chéo nhau}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Apex S -->
      <circle cx="160" cy="25" r="4.5" fill="#ef4444"/>
      <text x="160" y="16" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="middle">S</text>
      <!-- Base edges -->
      <line x1="50" y1="140" x2="190" y2="125" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="125" x2="260" y2="175" stroke="#ef4444" stroke-width="2.6"/>
      <line x1="50" y1="140" x2="110" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="110" y1="185" x2="260" y2="175" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges -->
      <line x1="160" y1="25" x2="50" y2="140" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="160" y1="25" x2="110" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="175" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="125" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Vertices -->
      <circle cx="50" cy="140" r="4" fill="#2563eb"/><text x="36" y="145" font-size="11" font-weight="bold" fill="#1d4ed8">A</text>
      <circle cx="110" cy="185" r="4" fill="#334155"/><text x="105" y="200" font-size="11" font-weight="bold">B</text>
      <circle cx="260" cy="175" r="4" fill="#ef4444"/><text x="270" y="180" font-size="11" font-weight="bold" fill="#dc2626">C</text>
      <circle cx="190" cy="125" r="4" fill="#ef4444"/><text x="195" y="120" font-size="11" font-weight="bold" fill="#dc2626">D</text>
      <text x="85" y="75" font-size="12" font-weight="extrabold" fill="#2563eb">SA</text>
      <text x="235" y="145" font-size="12" font-weight="extrabold" fill="#ef4444">CD</text>
      <text x="180" y="100" font-size="11" font-weight="bold" fill="#475569">SA và CD chéo nhau</text>
    </svg>`,
    tikzCode: `% --- DẠNG 1: CHÓP S.ABCD, SA VÀ CD CHÉO NHAU ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (0, 0);
  \\coordinate (B) at (1.5, -1);
  \\coordinate (C) at (4.5, -0.8);
  \\coordinate (D) at (3.5, 0.5);
  \\coordinate (S) at (2.2, 3);
  \\draw[dashed] (A) -- (D) (S) -- (D);
  \\draw[very thick, red] (D) -- (C) node[midway, above right] {$CD$};
  \\draw[thick] (A) -- (B) -- (C) (S) -- (B) (S) -- (C);
  \\draw[very thick, blue] (S) -- (A) node[midway, left] {$SA$};
  \\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, D/above right}
    \\filldraw (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 1: KHÁI NIỆM HAI ĐƯỜNG THẲNG CHÉO NHAU ---
  {
    id: "tikz-g11-l11-d1-skew-def",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Mô hình hai đường thẳng chéo nhau trong không gian",
    topic: "Hình học không gian - Dạng 1",
    desc: "Đường thẳng a nằm hoàn toàn trong mặt phẳng (P). Đường thẳng b cắt mặt phẳng (P) tại điểm I không thuộc a. Khi đó a và b không cùng thuộc mặt phẳng nào nên chéo nhau.",
    formula: "a \\subset (P), \\ b \\cap (P) = I \\notin a \\implies a, b \\text{ chéo nhau}",
    svg: `<svg viewBox="0 0 330 190" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Plane P -->
      <polygon points="20,150 110,35 310,35 220,150" fill="#f1f5f9" stroke="#64748b" stroke-width="1.8"/>
      <text x="35" y="140" font-size="12" font-weight="bold" fill="#475569">(P)</text>
      <!-- Line a on plane P -->
      <line x1="50" y1="120" x2="200" y2="65" stroke="#2563eb" stroke-width="2.4"/>
      <text x="205" y="68" font-size="12" font-weight="bold" fill="#1d4ed8">a ⊂ (P)</text>
      <!-- Line b cutting plane P at I outside a -->
      <line x1="220" y1="20" x2="220" y2="100" stroke="#ef4444" stroke-width="2.4"/>
      <line x1="220" y1="100" x2="220" y2="125" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3 3"/>
      <line x1="220" y1="125" x2="220" y2="175" stroke="#ef4444" stroke-width="2.4"/>
      <circle cx="220" cy="100" r="4" fill="#dc2626"/>
      <text x="228" y="104" font-size="12" font-weight="extrabold" fill="#dc2626">I ∉ a</text>
      <text x="226" y="25" font-size="12" font-weight="bold" fill="#dc2626">b</text>
      <text x="80" y="170" font-size="11" font-weight="extrabold" fill="#334155">a và b không đồng phẳng (chéo nhau)</text>
    </svg>`,
    tikzCode: `% --- DẠNG 1 BÀI 1: KHÁI NIỆM HAI ĐƯỜNG THẲNG CHÉO NHAU ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, fill=gray!10] (0,0) -- (4,0) -- (5.5,2) -- (1.5,2) -- cycle;
  \\node at (0.5,0.3) {$(P)$};
  \\draw[thick, blue] (1,0.6) -- (3.5,1.2) node[right] {$a$};
  \\draw[thick, red] (3.8,2.5) node[above] {$b$} -- (3.8,1.0);
  \\draw[dashed, red] (3.8,1.0) -- (3.8,0.3);
  \\draw[thick, red] (3.8,0.3) -- (3.8,-0.5);
  \\filldraw[red] (3.8,1.0) circle (1.5pt) node[right] {$I \\notin a$};
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 2: KHÁI NIỆM HAI ĐƯỜNG THẲNG SONG SONG ---
  {
    id: "tikz-g11-l11-d1-parallel-def",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Hai đường thẳng song song trong không gian",
    topic: "Hình học không gian - Dạng 1",
    desc: "Hai đường thẳng song song trong không gian là hai đường thẳng cùng thuộc một mặt phẳng và không có điểm chung.",
    formula: "a \\parallel b \\iff a, b \\subset (P) \\text{ và } a \\cap b = \\varnothing",
    svg: `<svg viewBox="0 0 330 180" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Plane P -->
      <polygon points="20,145 110,35 310,35 220,145" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="35" y="135" font-size="12" font-weight="bold" fill="#1e40af">(P)</text>
      <!-- Line a -->
      <line x1="60" y1="115" x2="230" y2="55" stroke="#2563eb" stroke-width="2.4"/>
      <text x="238" y="58" font-size="12" font-weight="bold" fill="#1d4ed8">a</text>
      <!-- Line b parallel to a -->
      <line x1="90" y1="135" x2="260" y2="75" stroke="#2563eb" stroke-width="2.4"/>
      <text x="268" y="78" font-size="12" font-weight="bold" fill="#1d4ed8">b</text>
      <!-- Label -->
      <text x="160" y="110" font-size="11" font-weight="bold" fill="#1e3a8a" text-anchor="middle">a ∥ b (Cùng thuộc (P) và không cắt nhau)</text>
    </svg>`,
    tikzCode: `% --- DẠNG 1 BÀI 2: HAI ĐƯỜNG THẲNG SONG SONG ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, fill=blue!5] (0,0) -- (4,0) -- (5.5,2) -- (1.5,2) -- cycle;
  \\node at (0.5,0.3) {$(P)$};
  \\draw[thick, blue] (1,0.5) -- (3.5,1.5) node[right] {$a$};
  \\draw[thick, blue] (1.8,0.2) -- (4.3,1.2) node[right] {$b$};
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 4 & DẠNG 2 BÀI 4: TÍNH CHẤT BẮC CẦU 3 ĐƯỜNG THẲNG ---
  {
    id: "tikz-g11-l11-d1-transitive-abc",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Ba đường thẳng phân biệt: a ∥ b và b ∥ c ⟹ a ∥ c",
    topic: "Hình học không gian - Dạng 1",
    desc: "Tính chất bắc cầu: Trong không gian, hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau.",
    formula: "a \\parallel b \\text{ và } b \\parallel c \\implies a \\parallel c",
    svg: `<svg viewBox="0 0 320 180" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="40" y1="140" x2="250" y2="35" stroke="#2563eb" stroke-width="2.4"/>
      <text x="258" y="40" font-size="12" font-weight="bold" fill="#1d4ed8">a</text>
      <line x1="60" y1="155" x2="270" y2="50" stroke="#059669" stroke-width="2.4"/>
      <text x="278" y="55" font-size="12" font-weight="bold" fill="#047857">b</text>
      <line x1="80" y1="170" x2="290" y2="65" stroke="#2563eb" stroke-width="2.4"/>
      <text x="298" y="70" font-size="12" font-weight="bold" fill="#1d4ed8">c</text>
      <text x="160" y="125" font-size="11" font-weight="extrabold" fill="#4338ca" text-anchor="middle">a ∥ b ∥ c</text>
    </svg>`,
    tikzCode: `% --- BẮC CẦU 3 ĐƯỜNG THẲNG ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, blue] (0,1.6) -- (3.5,2.8) node[right] {$a$};
  \\draw[thick, green!60!black] (0,0.8) -- (3.5,2.0) node[right] {$b$};
  \\draw[thick, blue] (0,0) -- (3.5,1.2) node[right] {$c$};
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 6: TỨ DIỆN ABCD CÓ 3 CẶP CẠNH ĐỐI CHÉO NHAU ---
  {
    id: "tikz-g11-l11-d1-tetra-3pairs",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Tứ diện ABCD có đúng 3 cặp cạnh đối chéo nhau",
    topic: "Hình học không gian - Dạng 1",
    desc: "Tứ diện ABCD có 6 cạnh đôi một tạo thành 3 cặp cạnh chéo nhau: (AB, CD), (AC, BD) và (AD, BC).",
    formula: "\\text{3 cặp chéo nhau: } (AB, CD); \\ (AC, BD); \\ (AD, BC)",
    svg: `<svg viewBox="0 0 340 210" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base BCD -->
      <line x1="60" y1="155" x2="260" y2="145" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="155" x2="150" y2="190" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="190" x2="260" y2="145" stroke="#ef4444" stroke-width="2.4"/>
      <!-- Lateral edges from A -->
      <line x1="140" y1="30" x2="60" y2="155" stroke="#ef4444" stroke-width="2.4"/>
      <line x1="140" y1="30" x2="150" y2="190" stroke="#2563eb" stroke-width="2"/>
      <line x1="140" y1="30" x2="260" y2="145" stroke="#10b981" stroke-width="2"/>
      <!-- Points -->
      <circle cx="140" cy="30" r="4" fill="#334155"/><text x="140" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <circle cx="60" cy="155" r="4" fill="#334155"/><text x="46" y="160" font-size="11" font-weight="bold">B</text>
      <circle cx="150" cy="190" r="4" fill="#334155"/><text x="150" y="205" font-size="11" font-weight="bold" text-anchor="middle">C</text>
      <circle cx="260" cy="145" r="4" fill="#334155"/><text x="270" y="150" font-size="11" font-weight="bold">D</text>
      <text x="175" y="80" font-size="11" font-weight="bold" fill="#ef4444">Cặp 1: (AB, CD)</text>
      <text x="175" y="100" font-size="11" font-weight="bold" fill="#2563eb">Cặp 2: (AC, BD)</text>
      <text x="175" y="120" font-size="11" font-weight="bold" fill="#047857">Cặp 3: (AD, BC)</text>
    </svg>`,
    tikzCode: `% --- 3 CẶP CẠNH CHÉO NHAU CỦA TỨ DIỆN ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (1.5, 3);
  \\coordinate (B) at (0, 0.5);
  \\coordinate (C) at (1.3, -0.6);
  \\coordinate (D) at (3.5, 0.2);
  \\draw[dashed, thick, blue] (B) -- (D);
  \\draw[thick, red] (A) -- (B) (C) -- (D);
  \\draw[thick, green!60!black] (A) -- (D) (B) -- (C);
  \\draw[thick, blue] (A) -- (C);
  \\foreach \\p/\\pos in {A/above, B/left, C/below, D/right}
    \\filldraw (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 7: HÌNH LĂNG TRỤ TAM GIÁC, AA' VÀ BC CHÉO NHAU ---
  {
    id: "tikz-g11-l11-d1-prism-aa-bc",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Lăng trụ tam giác ABC.A'B'C': Cạnh bên AA' và cạnh đáy BC chéo nhau",
    topic: "Hình học không gian - Dạng 1",
    desc: "Cạnh bên AA' nằm trong mặt bên (ABB'A'), cạnh đáy BC cắt mặt bên này tại B ∉ AA'. Do đó AA' và BC là hai đường thẳng chéo nhau.",
    formula: "BC \\cap (ABB'A') = B \\notin AA' \\implies AA' \\text{ và } BC \\text{ chéo nhau}",
    svg: `<svg viewBox="0 0 330 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Top base A'B'C' -->
      <polygon points="70,50 140,80 230,40" fill="#f8fafc" stroke="#334155" stroke-width="1.8"/>
      <!-- Bottom base ABC -->
      <line x1="70" y1="160" x2="230" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="70" y1="160" x2="140" y2="190" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="190" x2="230" y2="150" stroke="#ef4444" stroke-width="2.6"/>
      <!-- Lateral edges -->
      <line x1="70" y1="50" x2="70" y2="160" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="140" y1="80" x2="140" y2="190" stroke="#334155" stroke-width="2"/>
      <line x1="230" y1="40" x2="230" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Vertices -->
      <circle cx="70" cy="50" r="3.5" fill="#2563eb"/><text x="56" y="48" font-size="11" font-weight="bold" fill="#1d4ed8">A'</text>
      <circle cx="140" cy="80" r="3.5" fill="#334155"/><text x="145" y="80" font-size="11" font-weight="bold">B'</text>
      <circle cx="230" cy="40" r="3.5" fill="#334155"/><text x="238" y="42" font-size="11" font-weight="bold">C'</text>
      <circle cx="70" cy="160" r="3.5" fill="#2563eb"/><text x="56" y="165" font-size="11" font-weight="bold" fill="#1d4ed8">A</text>
      <circle cx="140" cy="190" r="3.5" fill="#ef4444"/><text x="135" y="205" font-size="11" font-weight="bold" fill="#dc2626">B</text>
      <circle cx="230" cy="150" r="3.5" fill="#ef4444"/><text x="238" y="155" font-size="11" font-weight="bold" fill="#dc2626">C</text>
      <text x="45" y="105" font-size="11" font-weight="extrabold" fill="#2563eb">AA'</text>
      <text x="195" y="185" font-size="11" font-weight="extrabold" fill="#ef4444">BC</text>
    </svg>`,
    tikzCode: `% --- DẠNG 1 BÀI 7: LĂNG TRỤ TAM GIÁC, AA' VÀ BC CHÉO NHAU ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (0,0); \\coordinate (B) at (1.5,-0.6); \\coordinate (C) at (3.2,0.2);
  \\coordinate (A1) at (0,2.5); \\coordinate (B1) at (1.5,1.9); \\coordinate (C1) at (3.2,2.7);
  \\draw[dashed] (A) -- (C);
  \\draw[very thick, red] (B) -- (C) node[midway, below right] {$BC$};
  \\draw (A) -- (B) (A1) -- (B1) -- (C1) -- cycle;
  \\draw[very thick, blue] (A) -- (A1) node[midway, left] {$AA'$};
  \\draw (B) -- (B1) (C) -- (C1);
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 8: TỨ DIỆN ABCD, MN VÀ BC CHÉO NHAU ---
  {
    id: "tikz-g11-l11-d1-tetra-mn-bc",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Tứ diện ABCD: Đoạn thẳng nối trung điểm MN chéo nhau với BC",
    topic: "Hình học không gian - Dạng 1",
    desc: "M là trung điểm AB, N là trung điểm CD. Hai đường thẳng MN và BC không cùng thuộc mặt phẳng nào nên là hai đường thẳng chéo nhau.",
    formula: "M \\text{ là trung điểm } AB, \\ N \\text{ là trung điểm } CD \\implies MN, BC \\text{ chéo nhau}",
    svg: `<svg viewBox="0 0 330 210" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base BCD -->
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#ef4444" stroke-width="2.6"/>
      <!-- Lateral edges from A -->
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Midpoint M of AB and N of CD -->
      <circle cx="105" cy="95" r="4" fill="#2563eb"/><text x="92" y="96" font-size="11" font-weight="bold" fill="#1d4ed8">M</text>
      <circle cx="200" cy="172" r="4" fill="#2563eb"/><text x="205" y="188" font-size="11" font-weight="bold" fill="#1d4ed8">N</text>
      <!-- Line MN -->
      <line x1="105" y1="95" x2="200" y2="172" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="4 2"/>
      <!-- Vertices -->
      <circle cx="150" cy="30" r="3.5" fill="#334155"/><text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <circle cx="60" cy="160" r="3.5" fill="#ef4444"/><text x="46" y="164" font-size="11" font-weight="bold" fill="#dc2626">B</text>
      <circle cx="140" cy="195" r="3.5" fill="#ef4444"/><text x="135" y="210" font-size="11" font-weight="bold" fill="#dc2626">C</text>
      <circle cx="260" cy="150" r="3.5" fill="#334155"/><text x="270" y="154" font-size="11" font-weight="bold">D</text>
      <text x="160" y="125" font-size="11" font-weight="extrabold" fill="#2563eb">MN</text>
      <text x="215" y="195" font-size="11" font-weight="extrabold" fill="#ef4444">BC</text>
    </svg>`,
    tikzCode: `% --- DẠNG 1 BÀI 8: TỨ DIỆN ABCD, MN VÀ BC CHÉO NHAU ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (1.5, 3); \\coordinate (B) at (0, 0.5);
  \\coordinate (C) at (1.2, -0.6); \\coordinate (D) at (3.5, 0.2);
  \\coordinate (M) at ($(A)!0.5!(B)$);
  \\coordinate (N) at ($(C)!0.5!(D)$);
  \\draw[dashed] (B) -- (D) (M) -- (N);
  \\draw (A) -- (B) (A) -- (C) (A) -- (D) (B) -- (C);
  \\draw[very thick, red] (C) -- (D);
  \\filldraw[blue] (M) circle (1.5pt) node[left] {$M$};
  \\filldraw[blue] (N) circle (1.5pt) node[below] {$N$};
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 9: HÌNH CHÓP S.ABCD, CM VÀ BD CHÉO NHAU ---
  {
    id: "tikz-g11-l11-d1-pyramid-cm-bd",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Hình chóp S.ABCD: Đường thẳng CM và đường chéo BD chéo nhau",
    topic: "Hình học không gian - Dạng 1",
    desc: "Đường chéo BD nằm trong đáy (ABCD). CM cắt đáy tại duy nhất điểm C ∉ BD. Do đó CM và BD là hai đường thẳng chéo nhau.",
    formula: "BD \\subset (ABCD), \\ CM \\cap (ABCD) = C \\notin BD \\implies CM, BD \\text{ chéo nhau}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Apex S -->
      <circle cx="160" cy="25" r="4" fill="#334155"/><text x="160" y="16" font-size="11" font-weight="bold" text-anchor="middle">S</text>
      <!-- Base edges -->
      <line x1="50" y1="140" x2="190" y2="125" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="125" x2="260" y2="175" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="50" y1="140" x2="110" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="110" y1="185" x2="260" y2="175" stroke="#334155" stroke-width="2"/>
      <!-- Diagonal BD in base -->
      <line x1="110" y1="185" x2="190" y2="125" stroke="#ef4444" stroke-width="2.4" stroke-dasharray="4 2"/>
      <!-- Lateral edges -->
      <line x1="160" y1="25" x2="50" y2="140" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="110" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="175" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="125" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Point M on SA -->
      <circle cx="105" cy="82" r="4" fill="#2563eb"/><text x="92" y="82" font-size="11" font-weight="bold" fill="#1d4ed8">M</text>
      <!-- Line CM crossing space -->
      <line x1="105" y1="82" x2="260" y2="175" stroke="#2563eb" stroke-width="2.2"/>
      <!-- Vertices -->
      <circle cx="50" cy="140" r="3.5" fill="#334155"/><text x="36" y="144" font-size="11">A</text>
      <circle cx="110" cy="185" r="4" fill="#ef4444"/><text x="105" y="200" font-size="11" font-weight="bold" fill="#dc2626">B</text>
      <circle cx="260" cy="175" r="4" fill="#2563eb"/><text x="270" y="180" font-size="11" font-weight="bold" fill="#1d4ed8">C</text>
      <circle cx="190" cy="125" r="4" fill="#ef4444"/><text x="195" y="120" font-size="11" font-weight="bold" fill="#dc2626">D</text>
      <text x="175" y="95" font-size="11" font-weight="extrabold" fill="#2563eb">CM</text>
      <text x="160" y="165" font-size="11" font-weight="extrabold" fill="#ef4444">BD</text>
    </svg>`,
    tikzCode: `% --- DẠNG 1 BÀI 9: CHÓP S.ABCD, CM VÀ BD CHÉO NHAU ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (0, 0); \\coordinate (B) at (1.5, -1);
  \\coordinate (C) at (4.5, -0.8); \\coordinate (D) at (3.5, 0.5);
  \\coordinate (S) at (2.2, 3);
  \\coordinate (M) at ($(S)!0.5!(A)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw[very thick, dashed, red] (B) -- (D) node[midway, above] {$BD$};
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[very thick, blue] (M) -- (C) node[midway, above] {$CM$};
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 10: 4 ĐƯỜNG THẲNG SONG SONG TẠO 6 MẶT PHẲNG ---
  {
    id: "tikz-g11-l11-d1-4parallel-lines",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Bốn đường thẳng song song tạo tối đa C(4,2) = 6 mặt phẳng",
    topic: "Hình học không gian - Dạng 1",
    desc: "Cứ mỗi cặp 2 đường thẳng song song xác định duy nhất 1 mặt phẳng. Với 4 đường thẳng phân biệt đôi một song song, số mặt phẳng tạo thành tối đa là 6.",
    formula: "C_4^2 = \\dfrac{4 \\times 3}{2} = 6 \\text{ mặt phẳng}",
    svg: `<svg viewBox="0 0 340 190" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 4 parallel lines d1, d2, d3, d4 in prism arrangement -->
      <line x1="50" y1="130" x2="240" y2="30" stroke="#2563eb" stroke-width="2.2"/>
      <text x="248" y="34" font-size="11" font-weight="bold" fill="#1d4ed8">d₁</text>
      <line x1="70" y1="155" x2="260" y2="55" stroke="#2563eb" stroke-width="2.2"/>
      <text x="268" y="58" font-size="11" font-weight="bold" fill="#1d4ed8">d₂</text>
      <line x1="120" y1="175" x2="310" y2="75" stroke="#2563eb" stroke-width="2.2"/>
      <text x="318" y="78" font-size="11" font-weight="bold" fill="#1d4ed8">d₃</text>
      <line x1="90" y1="110" x2="280" y2="15" stroke="#059669" stroke-width="2.2"/>
      <text x="288" y="18" font-size="11" font-weight="bold" fill="#047857">d₄</text>
      <!-- Cross connector polygons -->
      <polygon points="50,130 70,155 120,175 90,110" fill="#6366f1" fill-opacity="0.15" stroke="#4f46e5" stroke-dasharray="3 3"/>
      <text x="160" y="150" font-size="11" font-weight="extrabold" fill="#4338ca" text-anchor="middle">Tối đa C₄² = 6 mặt phẳng</text>
    </svg>`,
    tikzCode: `% --- DẠNG 1 BÀI 10: 4 ĐƯỜNG THẲNG SONG SONG TẠO 6 MP ---
\\begin{tikzpicture}[scale=1]
  \\node at (2, 1.5) {$N = C_4^2 = \\frac{4 \\times 3}{2} = 6 \\text{ mặt phẳng}$};
\\end{tikzpicture}`
  },

  // ==========================================================================
  // DẠNG 2: CHỨNG MINH HAI ĐƯỜNG THẲNG SONG SONG TRONG KHÔNG GIAN
  // ==========================================================================

  // --- DẠNG 2 VÍ DỤ 1 & BÀI 7: TỨ DIỆN ABCD, HÌNH BÌNH HÀNH PQRS ---
  {
    id: "tikz-g11-l11-d2-tetra-pqrs",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Tứ diện ABCD: Tứ giác trung điểm PQRS là hình bình hành",
    topic: "Hình học không gian - Dạng 2",
    desc: "P, Q, R, S lần lượt là trung điểm của AB, BC, CD, DA. Khi đó PQ ∥ SR ∥ AC và PQ = SR = 1/2 AC nên PQRS là hình bình hành.",
    formula: "PQ \\parallel SR \\parallel AC \\text{ và } PQ = SR = \\dfrac{1}{2}AC \\implies PQRS \\text{ là hình bình hành}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base BCD -->
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges from A -->
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Parallelogram PQRS -->
      <polygon points="105,95 100,177 200,172 205,90" fill="#10b981" fill-opacity="0.2" stroke="#059669" stroke-width="2.2"/>
      <!-- Midpoints -->
      <circle cx="105" cy="95" r="4" fill="#059669"/><text x="92" y="95" font-size="11" font-weight="bold" fill="#047857">P</text>
      <circle cx="100" cy="177" r="4" fill="#059669"/><text x="86" y="185" font-size="11" font-weight="bold" fill="#047857">Q</text>
      <circle cx="200" cy="172" r="4" fill="#059669"/><text x="205" y="188" font-size="11" font-weight="bold" fill="#047857">R</text>
      <circle cx="205" cy="90" r="4" fill="#059669"/><text x="215" y="90" font-size="11" font-weight="bold" fill="#047857">S</text>
      <!-- Diagonal AC backdrop -->
      <line x1="150" y1="30" x2="140" y2="195" stroke="#6366f1" stroke-width="1.5" stroke-dasharray="3 3"/>
      <!-- Vertices -->
      <circle cx="150" cy="30" r="3.5" fill="#334155"/><text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <circle cx="60" cy="160" r="3.5" fill="#334155"/><text x="46" y="164" font-size="11">B</text>
      <circle cx="140" cy="195" r="3.5" fill="#334155"/><text x="140" y="210" font-size="11" text-anchor="middle">C</text>
      <circle cx="260" cy="150" r="3.5" fill="#334155"/><text x="270" y="154" font-size="11">D</text>
      <text x="150" y="135" font-size="11" font-weight="extrabold" fill="#047857" text-anchor="middle">Hbh PQRS</text>
    </svg>`,
    tikzCode: `% --- DẠNG 2: TỨ DIỆN ABCD, HÌNH BÌNH HÀNH PQRS ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (1.5, 3); \\coordinate (B) at (0, 0.5);
  \\coordinate (C) at (1.2, -0.6); \\coordinate (D) at (3.5, 0.2);
  \\coordinate (P) at ($(A)!0.5!(B)$); \\coordinate (Q) at ($(B)!0.5!(C)$);
  \\coordinate (R) at ($(C)!0.5!(D)$); \\coordinate (S) at ($(A)!0.5!(D)$);
  \\draw[dashed] (B) -- (D) (A) -- (C);
  \\draw (A) -- (B) -- (C) -- (D) -- (A);
  \\draw[very thick, green!60!black, fill=green!15, opacity=0.7] (P) -- (Q) -- (R) -- (S) -- cycle;
\\end{tikzpicture}`
  },

  // --- DẠNG 2 VÍ DỤ 2 & BÀI 6: CHÓP S.ABCD, MN ∥ CD ---
  {
    id: "tikz-g11-l11-d2-pyramid-mn-parallel-cd",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Hình chóp S.ABCD: Đường trung bình MN ∥ AB ∥ CD",
    topic: "Hình học không gian - Dạng 2",
    desc: "M, N lần lượt là trung điểm của SA và SB. MN là đường trung bình của △SAB nên MN ∥ AB. Vì ABCD là hình bình hành nên AB ∥ CD. Do đó MN ∥ CD.",
    formula: "MN \\parallel AB \\text{ và } AB \\parallel CD \\implies MN \\parallel CD",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Apex S -->
      <circle cx="160" cy="25" r="4.5" fill="#ef4444"/><text x="160" y="16" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="middle">S</text>
      <!-- Base edges -->
      <line x1="50" y1="140" x2="190" y2="125" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="125" x2="260" y2="175" stroke="#059669" stroke-width="2.6"/>
      <line x1="50" y1="140" x2="110" y2="185" stroke="#2563eb" stroke-width="2.4"/>
      <line x1="110" y1="185" x2="260" y2="175" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges -->
      <line x1="160" y1="25" x2="50" y2="140" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="110" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="175" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="125" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Midpoints M on SA and N on SB -->
      <circle cx="105" cy="82" r="4" fill="#059669"/><text x="92" y="82" font-size="11" font-weight="bold" fill="#047857">M</text>
      <circle cx="135" cy="105" r="4" fill="#059669"/><text x="145" y="110" font-size="11" font-weight="bold" fill="#047857">N</text>
      <!-- Midsegment MN parallel to AB and CD -->
      <line x1="105" y1="82" x2="135" y2="105" stroke="#059669" stroke-width="2.6"/>
      <!-- Labels -->
      <text x="36" y="145" font-size="11" font-weight="bold">A</text>
      <text x="105" y="200" font-size="11" font-weight="bold">B</text>
      <text x="270" y="180" font-size="11" font-weight="bold">C</text>
      <text x="195" y="120" font-size="11" font-weight="bold">D</text>
      <text x="120" y="85" font-size="11" font-weight="extrabold" fill="#059669">MN</text>
      <text x="80" y="170" font-size="11" font-weight="bold" fill="#2563eb">AB</text>
      <text x="235" y="145" font-size="11" font-weight="bold" fill="#059669">CD</text>
      <text x="160" y="140" font-size="11" font-weight="extrabold" fill="#047857" text-anchor="middle">MN ∥ AB ∥ CD</text>
    </svg>`,
    tikzCode: `% --- DẠNG 2: CHÓP S.ABCD, MN ∥ CD ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (0, 0); \\coordinate (B) at (1.5, -1);
  \\coordinate (C) at (4.5, -0.8); \\coordinate (D) at (3.5, 0.5);
  \\coordinate (S) at (2.2, 3);
  \\coordinate (M) at ($(S)!0.5!(A)$);
  \\coordinate (N) at ($(S)!0.5!(B)$);
  \\draw[dashed] (A) -- (D) (S) -- (D);
  \\draw[very thick, green!60!black] (D) -- (C) node[midway, above right] {$CD$};
  \\draw[thick] (A) -- (B) -- (C) (S) -- (B) (S) -- (C) (S) -- (A);
  \\draw[very thick, green!60!black] (M) -- (N) node[midway, above] {$MN$};
\\end{tikzpicture}`
  },

  // --- DẠNG 2 BÀI 1 & BÀI 5: ĐƯỜNG TRUNG BÌNH TAM GIÁC MN ∥ BC ---
  {
    id: "tikz-g11-l11-d2-midsegment-mn-bc",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Đường trung bình tam giác: MN ∥ BC và MN = 1/2 BC",
    topic: "Hình học không gian - Dạng 2",
    desc: "Trong tam giác ABC (hoặc mặt bên của tứ diện), đoạn thẳng nối hai trung điểm M của AB và N của AC song song với cạnh đáy BC.",
    formula: "M, N \\text{ là trung điểm } AB, AC \\implies MN \\parallel BC, \\ MN = \\dfrac{1}{2}BC",
    svg: `<svg viewBox="0 0 320 190" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Triangle ABC -->
      <polygon points="160,25 50,165 270,165" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
      <!-- Midsegment MN -->
      <line x1="105" y1="95" x2="215" y2="95" stroke="#2563eb" stroke-width="2.6"/>
      <!-- Points A, B, C, M, N -->
      <circle cx="160" cy="25" r="4.5" fill="#334155"/><text x="160" y="16" font-size="12" font-weight="bold" text-anchor="middle">A</text>
      <circle cx="50" cy="165" r="4" fill="#334155"/><text x="36" y="170" font-size="12" font-weight="bold">B</text>
      <circle cx="270" cy="165" r="4" fill="#334155"/><text x="278" y="170" font-size="12" font-weight="bold">C</text>
      <circle cx="105" cy="95" r="4" fill="#2563eb"/><text x="90" y="98" font-size="11" font-weight="bold" fill="#1d4ed8">M</text>
      <circle cx="215" cy="95" r="4" fill="#2563eb"/><text x="225" y="98" font-size="11" font-weight="bold" fill="#1d4ed8">N</text>
      <!-- Base line BC highlight -->
      <line x1="50" y1="165" x2="270" y2="165" stroke="#ef4444" stroke-width="2.6"/>
      <text x="160" y="85" font-size="12" font-weight="extrabold" fill="#2563eb" text-anchor="middle">MN ∥ BC</text>
      <text x="160" y="182" font-size="11" font-weight="bold" fill="#dc2626" text-anchor="middle">BC = 2MN</text>
    </svg>`,
    tikzCode: `% --- DẠNG 2: ĐƯỜNG TRUNG BÌNH TAM GIÁC ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (2,3); \\coordinate (B) at (0,0); \\coordinate (C) at (4,0);
  \\coordinate (M) at ($(A)!0.5!(B)$); \\coordinate (N) at ($(A)!0.5!(C)$);
  \\draw (A) -- (B) -- (C) -- cycle;
  \\draw[very thick, blue] (M) -- (N) node[midway, above] {$MN$};
  \\draw[very thick, red] (B) -- (C) node[midway, below] {$BC$};
\\end{tikzpicture}`
  },

  // --- DẠNG 2 BÀI 2: ĐỊNH LÝ VỀ GIAO TUYẾN 3 MẶT PHẲNG ---
  {
    id: "tikz-g11-l11-d2-three-planes",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Định lý 3 giao tuyến: Đồng quy hoặc đôi một song song",
    topic: "Hình học không gian - Dạng 2",
    desc: "Nếu ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến đó hoặc đồng quy tại một điểm, hoặc đôi một song song.",
    formula: "a = (P) \\cap (Q), \\ b = (Q) \\cap (R), \\ c = (R) \\cap (P) \\implies a, b, c \\text{ đồng quy hoặc } a \\parallel b \\parallel c",
    svg: `<svg viewBox="0 0 340 200" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 3 intersecting planes along a parallel prism wireframe -->
      <polygon points="40,150 110,40 270,40 200,150" fill="#3b82f6" fill-opacity="0.12" stroke="#2563eb" stroke-width="1.5"/>
      <polygon points="110,40 270,40 230,100 70,100" fill="#10b981" fill-opacity="0.12" stroke="#059669" stroke-width="1.5"/>
      <!-- Intersection lines -->
      <line x1="110" y1="40" x2="270" y2="40" stroke="#ef4444" stroke-width="2.4"/>
      <text x="280" y="44" font-size="11" font-weight="bold" fill="#dc2626">a</text>
      <line x1="70" y1="100" x2="230" y2="100" stroke="#ef4444" stroke-width="2.4"/>
      <text x="240" y="104" font-size="11" font-weight="bold" fill="#dc2626">b</text>
      <line x1="40" y1="150" x2="200" y2="150" stroke="#ef4444" stroke-width="2.4"/>
      <text x="210" y="154" font-size="11" font-weight="bold" fill="#dc2626">c</text>
      <text x="150" y="180" font-size="11" font-weight="extrabold" fill="#b91c1c" text-anchor="middle">Ba giao tuyến a ∥ b ∥ c</text>
    </svg>`,
    tikzCode: `% --- DẠNG 2 BÀI 2: ĐỊNH LÝ 3 GIAO TUYẾN ---
\\begin{tikzpicture}[scale=1]
  \\node at (2,1) {Định lý 3 giao tuyến song song hoặc đồng quy};
\\end{tikzpicture}`
  },

  // --- DẠNG 2 BÀI 3: HÌNH BÌNH HÀNH PHẲNG ABCD ---
  {
    id: "tikz-g11-l11-d2-parallelogram-plane",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Hình bình hành ABCD: Cặp cạnh đối diện song song",
    topic: "Hình học không gian - Dạng 2",
    desc: "Theo định nghĩa hình bình hành, hai cặp cạnh đối luôn song song và bằng nhau: AB ∥ CD và AD ∥ BC.",
    formula: "AB \\parallel CD \\text{ và } AD \\parallel BC; \\quad AB = CD \\text{ và } AD = BC",
    svg: `<svg viewBox="0 0 320 180" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="60,140 120,50 280,50 220,140" fill="#f0fdf4" stroke="#059669" stroke-width="2.2"/>
      <circle cx="120" cy="50" r="4" fill="#059669"/><text x="120" y="38" font-size="12" font-weight="bold" text-anchor="middle">A</text>
      <circle cx="280" cy="50" r="4" fill="#059669"/><text x="290" y="52" font-size="12" font-weight="bold">B</text>
      <circle cx="220" cy="140" r="4" fill="#059669"/><text x="225" y="155" font-size="12" font-weight="bold">C</text>
      <circle cx="60" cy="140" r="4" fill="#059669"/><text x="46" y="145" font-size="12" font-weight="bold">D</text>
      <text x="200" y="42" font-size="11" font-weight="bold" fill="#047857">AB ∥ CD</text>
      <text x="75" y="95" font-size="11" font-weight="bold" fill="#047857">AD ∥ BC</text>
    </svg>`,
    tikzCode: `% --- HÌNH BÌNH HÀNH ABCD ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (D) at (0,0); \\coordinate (C) at (3,0);
  \\coordinate (A) at (1,1.5); \\coordinate (B) at (4,1.5);
  \\draw[thick, green!60!black] (A) -- (B) -- (C) -- (D) -- cycle;
\\end{tikzpicture}`
  },

  // --- DẠNG 2 BÀI 8: CHÓP S.ABCD, TRỌNG TÂM G1G2 ∥ BD ---
  {
    id: "tikz-g11-l11-d2-pyramid-centroids-g1g2",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Hình chóp S.ABCD: Đoạn nối hai trọng tâm G₁G₂ ∥ BD",
    topic: "Hình học không gian - Dạng 2",
    desc: "G₁ là trọng tâm △SAB, G₂ là trọng tâm △SAD. Theo định lý Thalès đảo: SG₁/SM = SG₂/SN = 2/3 nên G₁G₂ ∥ MN ∥ BD.",
    formula: "\\dfrac{SG_1}{SM} = \\dfrac{SG_2}{SN} = \\dfrac{2}{3} \\implies G_1G_2 \\parallel MN \\parallel BD",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Apex S -->
      <circle cx="160" cy="25" r="4" fill="#334155"/><text x="160" y="16" font-size="11" font-weight="bold" text-anchor="middle">S</text>
      <!-- Base edges -->
      <line x1="50" y1="140" x2="190" y2="125" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="125" x2="260" y2="175" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="50" y1="140" x2="110" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="110" y1="185" x2="260" y2="175" stroke="#334155" stroke-width="2"/>
      <!-- Diagonal BD in base -->
      <line x1="110" y1="185" x2="190" y2="125" stroke="#ef4444" stroke-width="2.4" stroke-dasharray="4 2"/>
      <!-- Lateral edges -->
      <line x1="160" y1="25" x2="50" y2="140" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="110" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="175" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="125" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Medians SM and SN -->
      <line x1="160" y1="25" x2="80" y2="162" stroke="#64748b" stroke-width="1" stroke-dasharray="2 2"/>
      <line x1="160" y1="25" x2="120" y2="132" stroke="#64748b" stroke-width="1" stroke-dasharray="2 2"/>
      <!-- Centroids G1 and G2 -->
      <circle cx="106" cy="116" r="4" fill="#2563eb"/><text x="94" y="118" font-size="11" font-weight="bold" fill="#1d4ed8">G₁</text>
      <circle cx="133" cy="96" r="4" fill="#2563eb"/><text x="142" y="98" font-size="11" font-weight="bold" fill="#1d4ed8">G₂</text>
      <!-- Line G1G2 parallel to BD -->
      <line x1="106" y1="116" x2="133" y2="96" stroke="#2563eb" stroke-width="2.4"/>
      <!-- Labels -->
      <text x="36" y="145" font-size="11">A</text>
      <text x="105" y="200" font-size="11" font-weight="bold" fill="#dc2626">B</text>
      <text x="270" y="180" font-size="11">C</text>
      <text x="195" y="120" font-size="11" font-weight="bold" fill="#dc2626">D</text>
      <text x="130" y="112" font-size="11" font-weight="extrabold" fill="#2563eb">G₁G₂</text>
      <text x="165" y="165" font-size="11" font-weight="extrabold" fill="#ef4444">BD</text>
      <text x="175" y="70" font-size="11" font-weight="extrabold" fill="#4338ca">G₁G₂ ∥ BD</text>
    </svg>`,
    tikzCode: `% --- DẠNG 2 BÀI 8: CHÓP S.ABCD, G1G2 ∥ BD ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (0, 0); \\coordinate (B) at (1.5, -1);
  \\coordinate (C) at (4.5, -0.8); \\coordinate (D) at (3.5, 0.5);
  \\coordinate (S) at (2.2, 3);
  \\coordinate (M) at ($(A)!0.5!(B)$); \\coordinate (N) at ($(A)!0.5!(D)$);
  \\coordinate (G1) at ($(S)!0.67!(M)$); \\coordinate (G2) at ($(S)!0.67!(N)$);
  \\draw[dashed] (A) -- (D) (S) -- (D) (B) -- (D);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[very thick, blue] (G1) -- (G2) node[midway, above] {$G_1G_2$};
\\end{tikzpicture}`
  },

  // --- DẠNG 2 BÀI 9: HAI HÌNH BÌNH HÀNH ABCD VÀ ABEF, O1O2 ∥ CE ∥ DF ---
  {
    id: "tikz-g11-l11-d2-two-parallelograms-o1o2",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Hai hình bình hành ABCD và ABEF: O₁O₂ ∥ CE và O₁O₂ ∥ DF",
    topic: "Hình học không gian - Dạng 2",
    desc: "ABCD và ABEF là hai hình bình hành không đồng phẳng có chung cạnh AB. O₁, O₂ là tâm. O₁O₂ là đường trung bình của △ACE và △BDF nên O₁O₂ ∥ CE và O₁O₂ ∥ DF.",
    formula: "O_1O_2 \\parallel CE \\text{ và } O_1O_2 \\parallel DF, \\quad O_1O_2 = \\dfrac{1}{2}CE = \\dfrac{1}{2}DF",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Common edge AB -->
      <line x1="80" y1="120" x2="220" y2="120" stroke="#334155" stroke-width="2.5"/>
      <!-- Parallelogram ABCD (tilted down) -->
      <polygon points="80,120 220,120 180,185 40,185" fill="#3b82f6" fill-opacity="0.12" stroke="#2563eb" stroke-width="1.8"/>
      <!-- Parallelogram ABEF (tilted up) -->
      <polygon points="80,120 220,120 260,55 120,55" fill="#10b981" fill-opacity="0.12" stroke="#059669" stroke-width="1.8"/>
      <!-- Centers O1 and O2 -->
      <circle cx="130" cy="152" r="4" fill="#2563eb"/><text x="115" y="156" font-size="11" font-weight="bold" fill="#1d4ed8">O₁</text>
      <circle cx="170" cy="88" r="4" fill="#059669"/><text x="180" y="90" font-size="11" font-weight="bold" fill="#047857">O₂</text>
      <!-- Line O1O2 -->
      <line x1="130" y1="152" x2="170" y2="88" stroke="#ef4444" stroke-width="2.5"/>
      <!-- Line CE connecting opposite vertices -->
      <line x1="180" y1="185" x2="260" y2="55" stroke="#ef4444" stroke-width="2" stroke-dasharray="3 3"/>
      <!-- Labels -->
      <text x="65" y="122" font-size="11" font-weight="bold">A</text>
      <text x="228" y="122" font-size="11" font-weight="bold">B</text>
      <text x="185" y="198" font-size="11" font-weight="bold">C</text>
      <text x="26" y="190" font-size="11" font-weight="bold">D</text>
      <text x="268" y="55" font-size="11" font-weight="bold">E</text>
      <text x="110" y="52" font-size="11" font-weight="bold">F</text>
      <text x="160" y="125" font-size="11" font-weight="extrabold" fill="#dc2626">O₁O₂ ∥ CE</text>
    </svg>`,
    tikzCode: `% --- DẠNG 2 BÀI 9: HAI HÌNH BÌNH HÀNH ABCD VÀ ABEF ---
\\begin{tikzpicture}[scale=1, line join=round]
  \\coordinate (A) at (0,1); \\coordinate (B) at (3,1);
  \\coordinate (C) at (2.2, -0.5); \\coordinate (D) at (-0.8, -0.5);
  \\coordinate (E) at (3.8, 2.5); \\coordinate (F) at (0.8, 2.5);
  \\coordinate (O1) at ($(A)!0.5!(C)$); \\coordinate (O2) at ($(A)!0.5!(E)$);
  \\draw (A) -- (B) -- (C) -- (D) -- cycle;
  \\draw (A) -- (B) -- (E) -- (F) -- cycle;
  \\draw[very thick, red] (O1) -- (O2) node[midway, left] {$O_1O_2$};
  \\draw[dashed, red] (C) -- (E);
\\end{tikzpicture}`
  },

  // --- DẠNG 2 BÀI 10: TỨ DIỆN ABCD, TỈ SỐ THALÈS MN ∥ PQ ---
  {
    id: "tikz-g11-l11-d2-tetra-thales-mn-pq",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Tứ diện ABCD: Định lý Thalès suy ra MN ∥ PQ ∥ BC",
    topic: "Hình học không gian - Dạng 2",
    desc: "AM/AB = AN/AC = 1/3 ⟹ MN ∥ BC và MN = 1/3 BC. DP/DB = DQ/DC = 2/3 ⟹ PQ ∥ BC và PQ = 2/3 BC. Suy ra MN ∥ PQ và MN/PQ = 1/2.",
    formula: "MN \\parallel BC \\text{ và } PQ \\parallel BC \\implies MN \\parallel PQ, \\quad \\dfrac{MN}{PQ} = \\dfrac{1}{2}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base BCD -->
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges from A -->
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Segment MN (ratio 1/3) -->
      <circle cx="120" cy="73" r="3.5" fill="#2563eb"/><text x="108" y="72" font-size="10" font-weight="bold" fill="#1d4ed8">M</text>
      <circle cx="147" cy="85" r="3.5" fill="#2563eb"/><text x="155" y="86" font-size="10" font-weight="bold" fill="#1d4ed8">N</text>
      <line x1="120" y1="73" x2="147" y2="85" stroke="#2563eb" stroke-width="2.4"/>
      <!-- Segment PQ in base (ratio 2/3 from D) -->
      <circle cx="127" cy="153" r="3.5" fill="#059669"/><text x="118" y="150" font-size="10" font-weight="bold" fill="#047857">P</text>
      <circle cx="180" cy="180" r="3.5" fill="#059669"/><text x="186" y="195" font-size="10" font-weight="bold" fill="#047857">Q</text>
      <line x1="127" y1="153" x2="180" y2="180" stroke="#059669" stroke-width="2.4"/>
      <!-- Base edge BC -->
      <line x1="60" y1="160" x2="140" y2="195" stroke="#ef4444" stroke-width="2.4"/>
      <!-- Vertices -->
      <circle cx="150" cy="30" r="3.5" fill="#334155"/><text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <circle cx="60" cy="160" r="3.5" fill="#334155"/><text x="46" y="164" font-size="11">B</text>
      <circle cx="140" cy="195" r="3.5" fill="#334155"/><text x="140" y="210" font-size="11" text-anchor="middle">C</text>
      <circle cx="260" cy="150" r="3.5" fill="#334155"/><text x="270" y="154" font-size="11">D</text>
      <text x="180" y="115" font-size="11" font-weight="extrabold" fill="#4338ca">MN ∥ PQ ∥ BC</text>
      <text x="180" y="132" font-size="10" font-weight="bold" fill="#64748b">MN/PQ = 1/2</text>
    </svg>`,
    tikzCode: `% --- DẠNG 2 BÀI 10: TỨ DIỆN ABCD, MN ∥ PQ ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (1.5, 3); \\coordinate (B) at (0, 0.5);
  \\coordinate (C) at (1.2, -0.6); \\coordinate (D) at (3.5, 0.2);
  \\coordinate (M) at ($(A)!0.33!(B)$); \\coordinate (N) at ($(A)!0.33!(C)$);
  \\coordinate (P) at ($(D)!0.67!(B)$); \\coordinate (Q) at ($(D)!0.67!(C)$);
  \\draw[dashed] (B) -- (D);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[very thick, blue] (M) -- (N);
  \\draw[very thick, green!60!black] (P) -- (Q);
\\end{tikzpicture}`
  },

  // ==========================================================================
  // DẠNG 3: GIAO TUYẾN SONG SONG & THIẾT DIỆN
  // ==========================================================================

  // --- DẠNG 3 VÍ DỤ 1 & BÀI 2: CHÓP S.ABCD, GIAO TUYẾN d QUA S SONG SONG AB, CD ---
  {
    id: "tikz-g11-l11-d3-pyramid-intersection-s-ab-cd",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Hình chóp S.ABCD: Giao tuyến d đi qua S song song với AB và CD",
    topic: "Hình học không gian - Dạng 3",
    desc: "Mặt phẳng (SAB) và (SCD) có điểm chung S và lần lượt chứa hai đường thẳng song song AB ∥ CD. Giao tuyến của chúng là đường thẳng d qua S song song với AB và CD.",
    formula: "(SAB) \\cap (SCD) = d \\quad (d \\parallel AB \\parallel CD)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Line d through S parallel to AB, CD -->
      <line x1="40" y1="25" x2="280" y2="25" stroke="#ef4444" stroke-width="2.6"/>
      <text x="288" y="29" font-size="12" font-weight="extrabold" fill="#dc2626">d ∥ AB ∥ CD</text>
      <!-- Apex S -->
      <circle cx="160" cy="25" r="4.5" fill="#ef4444"/><text x="160" y="15" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="middle">S</text>
      <!-- Base edges -->
      <line x1="50" y1="140" x2="190" y2="125" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="125" x2="260" y2="175" stroke="#2563eb" stroke-width="2.4"/>
      <line x1="50" y1="140" x2="110" y2="185" stroke="#2563eb" stroke-width="2.4"/>
      <line x1="110" y1="185" x2="260" y2="175" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges -->
      <line x1="160" y1="25" x2="50" y2="140" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="110" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="175" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="125" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Vertices -->
      <circle cx="50" cy="140" r="3.5" fill="#334155"/><text x="36" y="145" font-size="11">A</text>
      <circle cx="110" cy="185" r="3.5" fill="#334155"/><text x="105" y="200" font-size="11">B</text>
      <circle cx="260" cy="175" r="3.5" fill="#334155"/><text x="270" y="180" font-size="11">C</text>
      <circle cx="190" cy="125" r="3.5" fill="#334155"/><text x="195" y="120" font-size="11">D</text>
      <text x="80" y="170" font-size="11" font-weight="bold" fill="#2563eb">AB</text>
      <text x="235" y="145" font-size="11" font-weight="bold" fill="#2563eb">CD</text>
      <text x="160" y="100" font-size="11" font-weight="bold" fill="#475569">Giao tuyến qua đỉnh S</text>
    </svg>`,
    tikzCode: `% --- DẠNG 3: GIAO TUYẾN D QUA S SONG SONG AB, CD ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (0, 0); \\coordinate (B) at (1.5, -1);
  \\coordinate (C) at (4.5, -0.8); \\coordinate (D) at (3.5, 0.5);
  \\coordinate (S) at (2.2, 3);
  \\draw[dashed] (A) -- (D) (S) -- (D);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B) (D) -- (C);
  \\draw[very thick, red] (0.5, 3) -- (4, 3) node[right] {$d \\parallel AB \\parallel CD$};
  \\filldraw[red] (S) circle (1.5pt) node[above] {$S$};
\\end{tikzpicture}`
  },

  // --- DẠNG 3 VÍ DỤ 2 & BÀI 3 & BÀI 7: TỨ DIỆN ABCD, THIẾT DIỆN HÌNH BÌNH HÀNH MNPQ ---
  {
    id: "tikz-g11-l11-d3-tetra-section-mnpq",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Tứ diện ABCD: Thiết diện hình bình hành MNPQ song song BC và AD",
    topic: "Hình học không gian - Dạng 3",
    desc: "Mặt phẳng (α) đi qua M ∈ AB và song song với hai cạnh đối BC và AD. Thiết diện cắt khối tứ diện là hình bình hành MNPQ (MN ∥ PQ ∥ BC và NP ∥ MQ ∥ AD).",
    formula: "MN \\parallel PQ \\parallel BC \\text{ và } NP \\parallel MQ \\parallel AD \\implies MNPQ \\text{ là hình bình hành}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base BCD -->
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges from A -->
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Cross Section Parallelogram MNPQ -->
      <polygon points="110,90 145,105 210,170 170,155" fill="#f59e0b" fill-opacity="0.25" stroke="#d97706" stroke-width="2.2"/>
      <!-- Points M, N, P, Q -->
      <circle cx="110" cy="90" r="3.5" fill="#d97706"/><text x="96" y="90" font-size="11" font-weight="bold" fill="#b45309">M</text>
      <circle cx="145" cy="105" r="3.5" fill="#d97706"/><text x="155" y="108" font-size="11" font-weight="bold" fill="#b45309">N</text>
      <circle cx="210" cy="170" r="3.5" fill="#d97706"/><text x="218" y="180" font-size="11" font-weight="bold" fill="#b45309">P</text>
      <circle cx="170" cy="155" r="3.5" fill="#d97706"/><text x="160" y="150" font-size="11" font-weight="bold" fill="#b45309">Q</text>
      <!-- Vertices -->
      <circle cx="150" cy="30" r="3.5" fill="#334155"/><text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <circle cx="60" cy="160" r="3.5" fill="#334155"/><text x="46" y="164" font-size="11">B</text>
      <circle cx="140" cy="195" r="3.5" fill="#334155"/><text x="140" y="210" font-size="11" text-anchor="middle">C</text>
      <circle cx="260" cy="150" r="3.5" fill="#334155"/><text x="270" y="154" font-size="11">D</text>
      <text x="160" y="135" font-size="11" font-weight="extrabold" fill="#b45309" text-anchor="middle">Thiết diện MNPQ</text>
    </svg>`,
    tikzCode: `% --- DẠNG 3: TỨ DIỆN ABCD, THIẾT DIỆN HÌNH BÌNH HÀNH MNPQ ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (1.5, 3); \\coordinate (B) at (0, 0.5);
  \\coordinate (C) at (1.2, -0.6); \\coordinate (D) at (3.5, 0.2);
  \\coordinate (M) at ($(A)!0.4!(B)$); \\coordinate (N) at ($(A)!0.4!(C)$);
  \\coordinate (P) at ($(D)!0.4!(C)$); \\coordinate (Q) at ($(D)!0.4!(B)$);
  \\draw[dashed] (B) -- (D) (M) -- (Q) (Q) -- (P);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[very thick, orange, fill=orange!20, opacity=0.7] (M) -- (N) -- (P) -- (Q) -- cycle;
\\end{tikzpicture}`
  },

  // --- DẠNG 3 BÀI 1: ĐỊNH LÝ GIAO TUYẾN HAI MẶT PHẲNG CHỨA HAI ĐƯỜNG THẲNG SONG SONG ---
  {
    id: "tikz-g11-l11-d3-theorem-parallel-intersection",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Định lý: Hai mặt phẳng chứa hai đường song song cắt nhau theo giao tuyến song song",
    topic: "Hình học không gian - Dạng 3",
    desc: "Nếu (P) ⊃ a, (Q) ⊃ b và a ∥ b thì giao tuyến d = (P) ∩ (Q) (nếu có) sẽ song song với a và b.",
    formula: "a \\subset (P), \\ b \\subset (Q), \\ a \\parallel b \\implies (P) \\cap (Q) = d \\parallel a \\parallel b",
    svg: `<svg viewBox="0 0 340 200" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Roof shape of two intersecting planes P and Q -->
      <polygon points="50,150 160,35 300,35 190,150" fill="#3b82f6" fill-opacity="0.1" stroke="#2563eb" stroke-width="1.5"/>
      <polygon points="160,35 300,35 240,165 100,165" fill="#10b981" fill-opacity="0.1" stroke="#059669" stroke-width="1.5"/>
      <!-- Line a in plane P -->
      <line x1="70" y1="120" x2="210" y2="120" stroke="#2563eb" stroke-width="2.2"/>
      <text x="218" y="124" font-size="11" font-weight="bold" fill="#1d4ed8">a ⊂ (P)</text>
      <!-- Line b in plane Q -->
      <line x1="120" y1="140" x2="260" y2="140" stroke="#059669" stroke-width="2.2"/>
      <text x="268" y="144" font-size="11" font-weight="bold" fill="#047857">b ⊂ (Q)</text>
      <!-- Intersection line d -->
      <line x1="160" y1="35" x2="300" y2="35" stroke="#ef4444" stroke-width="2.6"/>
      <text x="308" y="39" font-size="12" font-weight="extrabold" fill="#dc2626">d ∥ a ∥ b</text>
    </svg>`,
    tikzCode: `% --- ĐỊNH LÝ GIAO TUYẾN SONG SONG ---
\\begin{tikzpicture}[scale=1]
  \\node at (2,1) {$(P) \\cap (Q) = d \\parallel a \\parallel b$};
\\end{tikzpicture}`
  },

  // --- DẠNG 3 BÀI 4: CHÓP S.ABCD, GIAO TUYẾN d' QUA S SONG SONG AD, BC ---
  {
    id: "tikz-g11-l11-d3-pyramid-intersection-s-ad-bc",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Hình chóp S.ABCD: Giao tuyến d' qua S song song với AD và BC",
    topic: "Hình học không gian - Dạng 3",
    desc: "Mặt bên (SAD) và (SBC) có điểm chung S và lần lượt chứa AD ∥ BC. Do đó giao tuyến của chúng là đường thẳng d' qua S song song với AD và BC.",
    formula: "(SAD) \\cap (SBC) = d' \\quad (d' \\parallel AD \\parallel BC)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Line d' through S parallel to AD and BC -->
      <line x1="80" y1="50" x2="240" y2="0" stroke="#ef4444" stroke-width="2.6"/>
      <text x="245" y="10" font-size="12" font-weight="extrabold" fill="#dc2626">d' ∥ AD ∥ BC</text>
      <!-- Apex S -->
      <circle cx="160" cy="25" r="4.5" fill="#ef4444"/><text x="160" y="16" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="middle">S</text>
      <!-- Base edges -->
      <line x1="50" y1="140" x2="190" y2="125" stroke="#ef4444" stroke-width="2.4" stroke-dasharray="4 3"/>
      <line x1="190" y1="125" x2="260" y2="175" stroke="#334155" stroke-width="2"/>
      <line x1="50" y1="140" x2="110" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="110" y1="185" x2="260" y2="175" stroke="#ef4444" stroke-width="2.4"/>
      <!-- Lateral edges -->
      <line x1="160" y1="25" x2="50" y2="140" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="110" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="175" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="125" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Vertices -->
      <circle cx="50" cy="140" r="3.5" fill="#334155"/><text x="36" y="145" font-size="11">A</text>
      <circle cx="110" cy="185" r="3.5" fill="#334155"/><text x="105" y="200" font-size="11">B</text>
      <circle cx="260" cy="175" r="3.5" fill="#334155"/><text x="270" y="180" font-size="11">C</text>
      <circle cx="190" cy="125" r="3.5" fill="#334155"/><text x="195" y="120" font-size="11">D</text>
      <text x="110" y="130" font-size="11" font-weight="bold" fill="#ef4444">AD</text>
      <text x="180" y="190" font-size="11" font-weight="bold" fill="#ef4444">BC</text>
    </svg>`,
    tikzCode: `% --- DẠNG 3 BÀI 4: GIAO TUYẾN D' QUA S SONG SONG AD, BC ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (0, 0); \\coordinate (B) at (1.5, -1);
  \\coordinate (C) at (4.5, -0.8); \\coordinate (D) at (3.5, 0.5);
  \\coordinate (S) at (2.2, 3);
  \\draw[dashed] (A) -- (D) (S) -- (D);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B) (D) -- (C);
  \\draw[very thick, red] (1.0, 3.5) -- (3.4, 2.5) node[right] {$d' \\parallel AD \\parallel BC$};
\\end{tikzpicture}`
  },

  // --- DẠNG 3 BÀI 5: CHÓP S.ABCD ĐÁY HÌNH THANG, GIAO TUYẾN d QUA S SONG SONG HAI ĐÁY ---
  {
    id: "tikz-g11-l11-d3-pyramid-trapezoid-intersection-s",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Chóp S.ABCD đáy hình thang: Giao tuyến d qua S song song hai đáy AB, CD",
    topic: "Hình học không gian - Dạng 3",
    desc: "Đáy ABCD là hình thang với AB ∥ CD. Giao tuyến của hai mặt phẳng (SAB) và (SCD) đi qua đỉnh S và song song với hai đáy AB và CD.",
    formula: "(SAB) \\cap (SCD) = d \\quad (d \\parallel AB \\parallel CD)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Line d through S parallel to trapezoid bases -->
      <line x1="40" y1="25" x2="280" y2="25" stroke="#ef4444" stroke-width="2.6"/>
      <text x="288" y="29" font-size="12" font-weight="extrabold" fill="#dc2626">d ∥ AB ∥ CD</text>
      <!-- Apex S -->
      <circle cx="160" cy="25" r="4.5" fill="#ef4444"/><text x="160" y="16" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="middle">S</text>
      <!-- Trapezoid base: AB large base, CD small base -->
      <line x1="40" y1="175" x2="160" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="160" y1="135" x2="230" y2="135" stroke="#2563eb" stroke-width="2.4"/>
      <line x1="40" y1="175" x2="280" y2="175" stroke="#2563eb" stroke-width="2.4"/>
      <line x1="280" y1="175" x2="230" y2="135" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges -->
      <line x1="160" y1="25" x2="40" y2="175" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="280" y2="175" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="230" y2="135" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="160" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Labels -->
      <text x="28" y="180" font-size="11">A</text>
      <text x="288" y="180" font-size="11">B</text>
      <text x="238" y="135" font-size="11">C</text>
      <text x="150" y="130" font-size="11">D</text>
      <text x="160" y="190" font-size="11" font-weight="bold" fill="#2563eb" text-anchor="middle">Đáy lớn AB</text>
      <text x="195" y="125" font-size="11" font-weight="bold" fill="#2563eb">Đáy bé CD</text>
    </svg>`,
    tikzCode: `% --- DẠNG 3 BÀI 5: CHÓP ĐÁY HÌNH THANG, GIAO TUYẾN D QUA S ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (0, 0); \\coordinate (B) at (4, 0);
  \\coordinate (C) at (3, 1); \\coordinate (D) at (1.5, 1);
  \\coordinate (S) at (2, 3);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[very thick, red] (0.5, 3) -- (3.5, 3) node[right] {$d \\parallel AB \\parallel CD$};
\\end{tikzpicture}`
  },

  // --- DẠNG 3 BÀI 6: TỨ DIỆN ABCD, GIAO TUYẾN MN ∥ BC TRÊN MẶT (ABC) ---
  {
    id: "tikz-g11-l11-d3-tetra-mn-parallel-bc",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Tứ diện ABCD: Giao tuyến MN song song với BC trên mặt (ABC)",
    topic: "Hình học không gian - Dạng 3",
    desc: "Mặt phẳng (α) đi qua M ∈ AB và song song với BC. Giao tuyến của (α) với mặt bên (ABC) là đường thẳng qua M song song BC, cắt AC tại N.",
    formula: "(\\alpha) \\cap (ABC) = MN \\quad (MN \\parallel BC, \\ N \\in AC)",
    svg: `<svg viewBox="0 0 330 210" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base BCD -->
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#ef4444" stroke-width="2.6"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges from A -->
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Segment MN parallel to BC -->
      <line x1="105" y1="95" x2="145" y2="112" stroke="#2563eb" stroke-width="2.6"/>
      <circle cx="105" cy="95" r="4" fill="#2563eb"/><text x="92" y="95" font-size="11" font-weight="bold" fill="#1d4ed8">M</text>
      <circle cx="145" cy="112" r="4" fill="#2563eb"/><text x="155" y="115" font-size="11" font-weight="bold" fill="#1d4ed8">N</text>
      <!-- Labels -->
      <text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <text x="46" y="164" font-size="11">B</text>
      <text x="140" y="210" font-size="11" text-anchor="middle">C</text>
      <text x="270" y="154" font-size="11">D</text>
      <text x="125" y="90" font-size="11" font-weight="extrabold" fill="#2563eb">MN</text>
      <text x="90" y="190" font-size="11" font-weight="extrabold" fill="#ef4444">BC</text>
      <text x="175" y="140" font-size="11" font-weight="extrabold" fill="#4338ca">MN ∥ BC</text>
    </svg>`,
    tikzCode: `% --- DẠNG 3 BÀI 6: TỨ DIỆN ABCD, MN ∥ BC ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (1.5, 3); \\coordinate (B) at (0, 0.5);
  \\coordinate (C) at (1.2, -0.6); \\coordinate (D) at (3.5, 0.2);
  \\coordinate (M) at ($(A)!0.5!(B)$); \\coordinate (N) at ($(A)!0.5!(C)$);
  \\draw[dashed] (B) -- (D);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[very thick, blue] (M) -- (N) node[midway, above] {$MN \\parallel BC$};
\\end{tikzpicture}`
  },

  // --- DẠNG 3 BÀI 8: CHÓP S.ABCD, THIẾT DIỆN TAM GIÁC MPQ ---
  {
    id: "tikz-g11-l11-d3-pyramid-triangle-section-mpq",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Hình chóp S.ABCD: Thiết diện tam giác MPQ qua M ∥ BD và ∥ SA",
    topic: "Hình học không gian - Dạng 3",
    desc: "M là trung điểm SC. Mặt phẳng (α) qua M song song SA và BD. Mặt phẳng cắt các cạnh BC và CD lần lượt tại P và Q. Thiết diện tạo thành là tam giác phẳng MPQ.",
    formula: "\\text{Thiết diện} = \\triangle MPQ \\quad (PQ \\parallel BD, \\ MO' \\parallel SA)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Apex S -->
      <circle cx="160" cy="25" r="4" fill="#334155"/><text x="160" y="16" font-size="11" font-weight="bold" text-anchor="middle">S</text>
      <!-- Base edges -->
      <line x1="50" y1="140" x2="190" y2="125" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="125" x2="260" y2="175" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="50" y1="140" x2="110" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="110" y1="185" x2="260" y2="175" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges -->
      <line x1="160" y1="25" x2="50" y2="140" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="110" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="175" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="125" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Midpoint M on SC -->
      <circle cx="210" cy="100" r="4" fill="#ec4899"/><text x="218" y="98" font-size="11" font-weight="bold" fill="#be185d">M</text>
      <!-- Triangle cross section MPQ -->
      <polygon points="210,100 185,180 225,150" fill="#ec4899" fill-opacity="0.3" stroke="#db2777" stroke-width="2.2"/>
      <circle cx="185" cy="180" r="3.5" fill="#db2777"/><text x="180" y="195" font-size="11" font-weight="bold" fill="#be185d">P</text>
      <circle cx="225" cy="150" r="3.5" fill="#db2777"/><text x="232" y="152" font-size="11" font-weight="bold" fill="#be185d">Q</text>
      <!-- Labels -->
      <text x="36" y="145" font-size="11">A</text>
      <text x="105" y="200" font-size="11">B</text>
      <text x="270" y="180" font-size="11">C</text>
      <text x="195" y="120" font-size="11">D</text>
      <text x="150" y="125" font-size="11" font-weight="extrabold" fill="#be185d">Thiết diện △MPQ</text>
    </svg>`,
    tikzCode: `% --- DẠNG 3 BÀI 8: THIẾT DIỆN TAM GIÁC MPQ ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (0, 0); \\coordinate (B) at (1.5, -1);
  \\coordinate (C) at (4.5, -0.8); \\coordinate (D) at (3.5, 0.5);
  \\coordinate (S) at (2.2, 3);
  \\coordinate (M) at ($(S)!0.5!(C)$);
  \\coordinate (P) at ($(B)!0.5!(C)$); \\coordinate (Q) at ($(D)!0.5!(C)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[very thick, magenta, fill=magenta!20, opacity=0.7] (M) -- (P) -- (Q) -- cycle;
\\end{tikzpicture}`
  },

  // --- DẠNG 3 BÀI 9 & BÀI 10: TỨ DIỆN ĐỀU ABCD, THIẾT DIỆN HÌNH CHỮ NHẬT S = x(a-x) ---
  {
    id: "tikz-g11-l11-d3-tetra-regular-rectangle-section",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l11",
    title: "Tứ diện đều ABCD: Thiết diện hình chữ nhật MNPQ (S = ax - x²)",
    topic: "Hình học không gian - Dạng 3",
    desc: "Mặt phẳng song song AB và CD cắt tứ diện đều cạnh a. Do AB ⊥ CD nên thiết diện là hình chữ nhật MNPQ. Diện tích S(x) = x(a - x), đạt giá trị lớn nhất a²/4 khi M là trung điểm AC.",
    formula: "S(x) = x(a - x) \\le \\dfrac{a^2}{4}, \\quad S_{\\max} = \\dfrac{a^2}{4} \\iff x = \\dfrac{a}{2}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base BCD -->
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges from A -->
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Rectangle cross section MNPQ -->
      <polygon points="105,112 145,112 200,172 160,172" fill="#8b5cf6" fill-opacity="0.25" stroke="#7c3aed" stroke-width="2.2"/>
      <!-- Points M, N, P, Q -->
      <circle cx="145" cy="112" r="3.5" fill="#7c3aed"/><text x="155" y="115" font-size="11" font-weight="bold" fill="#6d28d9">M (x)</text>
      <circle cx="105" cy="112" r="3.5" fill="#7c3aed"/><text x="92" y="112" font-size="11" font-weight="bold" fill="#6d28d9">N</text>
      <circle cx="160" cy="172" r="3.5" fill="#7c3aed"/><text x="150" y="185" font-size="11" font-weight="bold" fill="#6d28d9">P</text>
      <circle cx="200" cy="172" r="3.5" fill="#7c3aed"/><text x="210" y="175" font-size="11" font-weight="bold" fill="#6d28d9">Q</text>
      <!-- Vertices -->
      <circle cx="150" cy="30" r="3.5" fill="#334155"/><text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <circle cx="60" cy="160" r="3.5" fill="#334155"/><text x="46" y="164" font-size="11">B</text>
      <circle cx="140" cy="195" r="3.5" fill="#334155"/><text x="140" y="210" font-size="11" text-anchor="middle">C</text>
      <circle cx="260" cy="150" r="3.5" fill="#334155"/><text x="270" y="154" font-size="11">D</text>
      <text x="150" y="145" font-size="11" font-weight="extrabold" fill="#6d28d9" text-anchor="middle">Hình chữ nhật MNPQ</text>
    </svg>`,
    tikzCode: `% --- DẠNG 3 BÀI 9 & 10: TỨ DIỆN ĐỀU, THIẾT DIỆN HÌNH CHỮ NHẬT ---
\\begin{tikzpicture}[scale=1.1, line join=round]
  \\coordinate (A) at (1.5, 3); \\coordinate (B) at (0, 0.5);
  \\coordinate (C) at (1.2, -0.6); \\coordinate (D) at (3.5, 0.2);
  \\coordinate (M) at ($(A)!0.5!(C)$); \\coordinate (N) at ($(B)!0.5!(C)$);
  \\coordinate (P) at ($(B)!0.5!(D)$); \\coordinate (Q) at ($(A)!0.5!(D)$);
  \\draw[dashed] (B) -- (D) (P) -- (Q);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[very thick, purple, fill=purple!20, opacity=0.7] (M) -- (N) -- (P) -- (Q) -- cycle;
\\end{tikzpicture}`
  },



  // ==========================================================================
  // BÀI 12: ĐƯỜNG THẲNG VÀ MẶT PHẲNG SONG SONG (39 HÌNH VẼ CHUẨN ĐỀ BÀI)
  // ==========================================================================
// --- 1. LÝ THUYẾT: BA VỊ TRÍ TƯƠNG ĐỐI ---
  {
    id: "tikz-g11-l12-theory-positions",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Ba vị trí tương đối giữa đường thẳng d và mặt phẳng (P)",
    topic: "Hình học không gian - Lý thuyết Bài 12",
    desc: "1. d nằm trong (P) (d ⊂ (P)): vô số điểm chung. 2. d cắt (P) (d ∩ (P) = {A}): đúng 1 điểm chung. 3. d song song với (P) (d // (P)): không có điểm chung.",
    formula: "d \\subset (P) \\quad | \\quad d \\cap (P) = \\{A\\} \\quad | \\quad d \\parallel (P) \\iff d \\cap (P) = \\varnothing",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Plane (P) -->
      <polygon points="35,175 220,175 295,100 110,100" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
      <text x="55" y="165" font-size="12" font-weight="black" fill="#4338ca">(P)</text>
      <!-- Case 1: d1 subset of (P) -->
      <line x1="80" y1="135" x2="190" y2="135" stroke="#16a34a" stroke-width="2.4"/>
      <text x="195" y="139" font-size="11" font-weight="bold" fill="#15803d">d₁ ⊂ (P)</text>
      <!-- Case 2: d2 intersects (P) at A -->
      <line x1="160" y1="40" x2="200" y2="115" stroke="#ea580c" stroke-width="2.2"/>
      <line x1="200" y1="115" x2="225" y2="165" stroke="#ea580c" stroke-width="2" stroke-dasharray="3 3"/>
      <circle cx="200" cy="115" r="3.5" fill="#ea580c"/><text x="206" y="115" font-size="11" font-weight="bold" fill="#ea580c">A</text>
      <text x="145" y="38" font-size="11" font-weight="bold" fill="#ea580c">d₂ ∩ (P) = {A}</text>
      <!-- Case 3: d3 parallel to (P) -->
      <line x1="60" y1="65" x2="250" y2="65" stroke="#2563eb" stroke-width="2.6"/>
      <text x="256" y="69" font-size="12" font-weight="black" fill="#1d4ed8">d₃ // (P)</text>
      <text x="160" y="205" font-size="11" font-weight="bold" fill="#4338ca" text-anchor="middle">Ba vị trí tương đối: Nằm trong - Cắt nhau - Song song</text>
    </svg>`,
    tikzCode: `% --- LÝ THUYẾT: BA VỊ TRÍ TƯƠNG ĐỐI ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, indigo, fill=indigo!10] (0,0) -- (4,0) -- (5.2,1.5) -- (1.2,1.5) -- cycle;
  \\node[above right, indigo] at (0.1,0.1) {$(P)$};
  \\draw[thick, green!60!black] (1,0.7) -- (3.5,0.7) node[right] {$d_1 \\subset (P)$};
  \\draw[thick, orange] (2.5,2.2) -- (3.2,0.8);
  \\draw[dashed, orange] (3.2,0.8) -- (3.6,0.1);
  \\fill[orange] (3.2,0.8) circle (1.5pt) node[right] {$A$};
  \\draw[very thick, blue] (0.8,2.3) -- (4.2,2.3) node[right] {$d_3 \\parallel (P)$};
\\end{tikzpicture}`
  },

  // --- 2. LÝ THUYẾT: ĐỊNH LÝ DẤU HIỆU NHẬN BIẾT ---
  {
    id: "tikz-g11-l12-theory-criteria",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Định lý nhận biết: d ⊄ (P), d // a ⊂ (P) ⇒ d // (P)",
    topic: "Hình học không gian - Lý thuyết Bài 12",
    desc: "Nếu đường thẳng d không nằm trong mặt phẳng (P) và d song song với một đường thẳng a nằm trong (P) thì d song song với mặt phẳng (P).",
    formula: "\\begin{cases} d \\not\\subset (P) \\\\ d \\parallel a \\\\ a \\subset (P) \\end{cases} \\implies d \\parallel (P)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="40,180 230,180 295,110 105,110" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
      <text x="60" y="170" font-size="12" font-weight="black" fill="#15803d">(P)</text>
      <!-- Line a inside (P) -->
      <line x1="85" y1="145" x2="255" y2="145" stroke="#16a34a" stroke-width="2.4"/>
      <text x="262" y="149" font-size="12" font-weight="black" fill="#15803d">a ⊂ (P)</text>
      <!-- Plane (Q) containing d and a -->
      <polygon points="75,55 245,55 255,145 85,145" fill="#fef3c7" fill-opacity="0.35" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3 3"/>
      <!-- Line d above (P) -->
      <line x1="75" y1="55" x2="245" y2="55" stroke="#dc2626" stroke-width="2.8"/>
      <text x="253" y="59" font-size="13" font-weight="black" fill="#dc2626">d // a</text>
      <text x="165" y="40" font-size="11" font-weight="bold" fill="#dc2626" text-anchor="middle">d // a ⊂ (P) ⇒ d // (P)</text>
    </svg>`,
    tikzCode: `% --- LÝ THUYẾT: DẤU HIỆU NHẬN BIẾT d // (P) ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, green!60!black, fill=green!5] (0,0) -- (4,0) -- (5.2,1.4) -- (1.2,1.4) -- cycle;
  \\node[above right, green!60!black] at (0.1,0.1) {$(P)$};
  \\draw[very thick, green!60!black] (0.8,0.7) -- (4.4,0.7) node[right] {$a \\subset (P)$};
  \\draw[very thick, red] (0.8,2.2) -- (4.4,2.2) node[right] {$d \\parallel a$};
  \\draw[dashed, orange] (0.8,2.2) -- (0.8,0.7) (4.4,2.2) -- (4.4,0.7);
\\end{tikzpicture}`
  },

  // --- 3. LÝ THUYẾT: TÍNH CHẤT GIAO TUYẾN SONG SONG ---
  {
    id: "tikz-g11-l12-theory-property",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Tính chất: d // (P), (Q) ⊃ d, (Q) ∩ (P) = a ⇒ a // d",
    topic: "Hình học không gian - Lý thuyết Bài 12",
    desc: "Nếu đường thẳng d song song với mặt phẳng (P), mặt phẳng (Q) chứa d và cắt (P) theo giao tuyến a thì giao tuyến a song song với d.",
    formula: "\\begin{cases} d \\parallel (P) \\\\ d \\subset (Q) \\\\ (Q) \\cap (P) = a \\end{cases} \\implies a \\parallel d",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base Plane (P) -->
      <polygon points="35,185 225,185 295,115 105,115" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
      <text x="55" y="175" font-size="12" font-weight="black" fill="#1d4ed8">(P)</text>
      <!-- Intersecting Plane (Q) -->
      <polygon points="85,45 255,45 235,145 65,145" fill="#fdf2f8" fill-opacity="0.5" stroke="#db2777" stroke-width="1.8"/>
      <text x="262" y="55" font-size="12" font-weight="bold" fill="#be185d">(Q)</text>
      <!-- Line d in (Q) -->
      <line x1="75" y1="55" x2="265" y2="55" stroke="#dc2626" stroke-width="2.6"/>
      <text x="272" y="59" font-size="12" font-weight="black" fill="#dc2626">d ⊂ (Q)</text>
      <!-- Line a = (P) ∩ (Q) -->
      <line x1="65" y1="145" x2="235" y2="145" stroke="#2563eb" stroke-width="2.6"/>
      <text x="242" y="149" font-size="12" font-weight="black" fill="#1d4ed8">a = (P) ∩ (Q)</text>
      <text x="165" y="205" font-size="11" font-weight="bold" fill="#4338ca" text-anchor="middle">Giao tuyến a song song với d</text>
    </svg>`,
    tikzCode: `% --- LÝ THUYẾT: TÍNH CHẤT GIAO TUYẾN SONG SONG ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, blue, fill=blue!5] (0,0) -- (4,0) -- (5.2,1.5) -- (1.2,1.5) -- cycle;
  \\node[above right, blue] at (0.1,0.1) {$(P)$};
  \\draw[thick, magenta, fill=magenta!10, opacity=0.8] (1,2) -- (4.5,2) -- (3.5,0.8) -- (0,0.8) -- cycle;
  \\draw[very thick, red] (0.8,2) -- (4.7,2) node[right] {$d$};
  \\draw[very thick, blue] (0,0.8) -- (3.5,0.8) node[right] {$a = (P) \\cap (Q)$};
\\end{tikzpicture}`
  },

  // --- VÍ DỤ 1 DẠNG 1: CHÓP S.ABCD, OM // (SAD) ---
  {
    id: "tikz-g11-l12-d1-ex-om-sad",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Chóp S.ABCD: OM là đường trung bình △SAC ⇒ OM ∥ (SAD)",
    topic: "Hình học không gian - Dạng 1",
    desc: "Đáy ABCD là hình bình hành tâm O, M là trung điểm SC. Trong tam giác SAC, OM là đường trung bình nên OM // SA. Do SA nằm trong (SAD) nên OM // (SAD).",
    formula: "OM \\parallel SA, \\ SA \\subset (SAD) \\implies OM \\parallel (SAD)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base ABCD -->
      <line x1="50" y1="150" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="135" x2="260" y2="185" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="50" y1="150" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="110" y1="195" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <!-- Diagonals AC, BD intersect at O -->
      <line x1="50" y1="150" x2="260" y2="185" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
      <line x1="110" y1="195" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
      <!-- Apex S and lateral edges -->
      <line x1="160" y1="30" x2="50" y2="150" stroke="#2563eb" stroke-width="2.4"/>
      <line x1="160" y1="30" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="30" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="30" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Midpoint M of SC and OM -->
      <line x1="145" y1="167" x2="210" y2="107" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="4 2"/>
      <circle cx="145" cy="167" r="3.5" fill="#dc2626"/><text x="145" y="182" font-size="11" font-weight="black" fill="#dc2626">O</text>
      <circle cx="210" cy="107" r="3.5" fill="#dc2626"/><text x="218" y="110" font-size="11" font-weight="black" fill="#dc2626">M</text>
      <!-- Labels -->
      <text x="160" y="20" font-size="12" font-weight="black" text-anchor="middle">S</text>
      <text x="36" y="155" font-size="11" font-weight="bold" fill="#2563eb">A</text>
      <text x="105" y="210" font-size="11">B</text>
      <text x="268" y="190" font-size="11">C</text>
      <text x="195" y="130" font-size="11">D</text>
      <text x="190" y="80" font-size="11" font-weight="extrabold" fill="#dc2626">OM ∥ SA ⇒ OM ∥ (SAD)</text>
    </svg>`,
    tikzCode: `% --- VÍ DỤ 1 DẠNG 1: OM // (SAD) ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (1.2,-1.2);
  \\coordinate (C) at (4.2,-1); \\coordinate (D) at (3,0.2);
  \\coordinate (S) at (2,3); \\coordinate (O) at ($(A)!0.5!(C)$);
  \\coordinate (M) at ($(S)!0.5!(C)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D) (A) -- (C) (B) -- (D);
  \\draw[very thick, blue] (S) -- (A);
  \\draw (S) -- (B) -- (C) -- (S) (A) -- (B);
  \\draw[very thick, red, dashed] (O) -- (M) node[midway, right] {$OM \\parallel SA$};
\\end{tikzpicture}`
  },

  // --- VÍ DỤ 2 DẠNG 1: TỨ DIỆN ABCD, MN // (BCD) ---
  {
    id: "tikz-g11-l12-d1-ex-tetra-mn-bcd",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Tứ diện ABCD: MN là đường trung bình △ABC ⇒ MN ∥ (BCD)",
    topic: "Hình học không gian - Dạng 1",
    desc: "M, N lần lượt là trung điểm của AB và AC. MN là đường trung bình trong △ABC nên MN // BC. Vì BC nằm trong mặt phẳng đáy (BCD) nên MN // (BCD).",
    formula: "MN \\parallel BC, \\ BC \\subset (BCD) \\implies MN \\parallel (BCD)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base BCD -->
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges from A -->
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Midpoints M on AB, N on AC and line MN -->
      <circle cx="105" cy="95" r="3.5" fill="#dc2626"/><text x="92" y="95" font-size="11" font-weight="black" fill="#dc2626">M</text>
      <circle cx="145" cy="112" r="3.5" fill="#dc2626"/><text x="155" y="115" font-size="11" font-weight="black" fill="#dc2626">N</text>
      <line x1="105" y1="95" x2="145" y2="112" stroke="#dc2626" stroke-width="2.6"/>
      <!-- Highlighted BC in base -->
      <line x1="60" y1="160" x2="140" y2="195" stroke="#2563eb" stroke-width="2.6"/>
      <!-- Vertices -->
      <circle cx="150" cy="30" r="3.5" fill="#334155"/><text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <circle cx="60" cy="160" r="3.5" fill="#334155"/><text x="46" y="164" font-size="11">B</text>
      <circle cx="140" cy="195" r="3.5" fill="#334155"/><text x="140" y="210" font-size="11" text-anchor="middle">C</text>
      <circle cx="260" cy="150" r="3.5" fill="#334155"/><text x="270" y="154" font-size="11">D</text>
      <text x="175" y="85" font-size="11" font-weight="extrabold" fill="#dc2626">MN ∥ BC ⇒ MN ∥ (BCD)</text>
    </svg>`,
    tikzCode: `% --- VÍ DỤ 2 DẠNG 1: TỨ DIỆN ABCD, MN // (BCD) ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (1.5,3); \\coordinate (B) at (0,0.5);
  \\coordinate (C) at (1.2,-0.6); \\coordinate (D) at (3.5,0.2);
  \\coordinate (M) at ($(A)!0.5!(B)$); \\coordinate (N) at ($(A)!0.5!(C)$);
  \\draw[dashed] (B) -- (D);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[very thick, red] (M) -- (N) node[midway, above] {$MN \\parallel BC$};
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 1: DẤU HIỆU NHẬN BIẾT ĐƯỜNG THẲNG SONG SONG MẶT PHẲNG ---
  {
    id: "tikz-g11-l12-d1-ex1",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Dấu hiệu nhận biết: d ⊄ (P) và d // d' ⊂ (P) ⇒ d // (P)",
    topic: "Hình học không gian - Dạng 1",
    desc: "Điều kiện cần và đủ để d // (P): chỉ cần tìm một đường thẳng d' nằm trong (P) sao cho d // d'.",
    formula: "d \\not\\subset (P), \\ d \\parallel d' \\subset (P) \\implies d \\parallel (P)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="40,180 230,180 295,110 105,110" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
      <text x="60" y="170" font-size="12" font-weight="black" fill="#15803d">(P)</text>
      <line x1="85" y1="145" x2="255" y2="145" stroke="#16a34a" stroke-width="2.4"/>
      <text x="262" y="149" font-size="12" font-weight="black" fill="#15803d">d' ⊂ (P)</text>
      <line x1="75" y1="55" x2="245" y2="55" stroke="#dc2626" stroke-width="2.8"/>
      <text x="253" y="59" font-size="13" font-weight="black" fill="#dc2626">d // d'</text>
      <line x1="160" y1="55" x2="170" y2="145" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
      <text x="165" y="40" font-size="11" font-weight="bold" fill="#dc2626" text-anchor="middle">d // d' ⊂ (P) ⇒ d // (P)</text>
    </svg>`,
    tikzCode: `% --- BÀI 1 DẠNG 1: DẤU HIỆU NHẬN BIẾT ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, green!60!black, fill=green!5] (0,0) -- (4,0) -- (5.2,1.4) -- (1.2,1.4) -- cycle;
  \\draw[very thick, green!60!black] (0.8,0.7) -- (4.4,0.7) node[right] {$d' \\subset (P)$};
  \\draw[very thick, red] (0.8,2.2) -- (4.4,2.2) node[right] {$d \\parallel d'$};
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 2: BA VỊ TRÍ TƯƠNG ĐỐI ---
  {
    id: "tikz-g11-l12-d1-ex2",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Vị trí tương đối của đường thẳng d và mặt phẳng (P)",
    topic: "Hình học không gian - Dạng 1",
    desc: "Có 3 vị trí tương đối: d cắt (P) (1 điểm chung), d // (P) (0 điểm chung), d ⊂ (P) (vô số điểm chung).",
    formula: "d \\cap (P) = \\{M\\} \\quad | \\quad d \\cap (P) = \\varnothing \\quad | \\quad d \\subset (P)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="35,175 220,175 295,100 110,100" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
      <text x="55" y="165" font-size="12" font-weight="black" fill="#4338ca">(P)</text>
      <line x1="80" y1="135" x2="190" y2="135" stroke="#16a34a" stroke-width="2.4"/>
      <text x="195" y="139" font-size="11" font-weight="bold" fill="#15803d">d ⊂ (P)</text>
      <line x1="160" y1="40" x2="200" y2="115" stroke="#ea580c" stroke-width="2.2"/>
      <line x1="200" y1="115" x2="225" y2="165" stroke="#ea580c" stroke-width="2" stroke-dasharray="3 3"/>
      <circle cx="200" cy="115" r="3.5" fill="#ea580c"/><text x="206" y="115" font-size="11" font-weight="bold" fill="#ea580c">M</text>
      <line x1="60" y1="65" x2="250" y2="65" stroke="#2563eb" stroke-width="2.6"/>
      <text x="256" y="69" font-size="12" font-weight="black" fill="#1d4ed8">d // (P)</text>
    </svg>`,
    tikzCode: `% --- BÀI 2 DẠNG 1: BA VỊ TRÍ TƯƠNG ĐỐI ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, indigo, fill=indigo!10] (0,0) -- (4,0) -- (5.2,1.5) -- (1.2,1.5) -- cycle;
  \\draw[thick, green!60!black] (1,0.7) -- (3.5,0.7) node[right] {$d \\subset (P)$};
  \\draw[very thick, blue] (0.8,2.3) -- (4.2,2.3) node[right] {$d \\parallel (P)$};
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 3: CHÓP S.ABCD, AB // (SCD) ---
  {
    id: "tikz-g11-l12-d1-ex3",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Chóp S.ABCD: AB ∥ CD ⊂ (SCD) ⇒ AB ∥ (SCD)",
    topic: "Hình học không gian - Dạng 1",
    desc: "Đáy ABCD là hình bình hành nên AB // CD. Vì CD nằm trong mặt phẳng (SCD) và AB không nằm trong (SCD), suy ra AB // (SCD).",
    formula: "AB \\parallel CD, \\ CD \\subset (SCD) \\implies AB \\parallel (SCD)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="160,25 260,185 190,135" fill="#e0e7ff" fill-opacity="0.5"/>
      <line x1="50" y1="150" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="135" x2="260" y2="185" stroke="#2563eb" stroke-width="2.6" stroke-dasharray="4 3"/>
      <line x1="50" y1="150" x2="110" y2="195" stroke="#dc2626" stroke-width="2.6"/>
      <line x1="110" y1="195" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="50" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <circle cx="160" cy="25" r="3.5" fill="#334155"/><text x="160" y="15" font-size="11" font-weight="black" text-anchor="middle">S</text>
      <circle cx="50" cy="150" r="3.5" fill="#dc2626"/><text x="36" y="155" font-size="11" font-weight="black" fill="#dc2626">A</text>
      <circle cx="110" cy="195" r="3.5" fill="#dc2626"/><text x="105" y="210" font-size="11" font-weight="black" fill="#dc2626">B</text>
      <circle cx="260" cy="185" r="3.5" fill="#2563eb"/><text x="268" y="190" font-size="11" font-weight="black" fill="#2563eb">C</text>
      <circle cx="190" cy="135" r="3.5" fill="#2563eb"/><text x="195" y="130" font-size="11" font-weight="black" fill="#2563eb">D</text>
      <text x="180" y="70" font-size="11" font-weight="extrabold" fill="#4338ca">AB ∥ CD ⇒ AB ∥ (SCD)</text>
    </svg>`,
    tikzCode: `% --- BÀI 3 DẠNG 1: AB // (SCD) ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (1.2,-1.2);
  \\coordinate (C) at (4.2,-1); \\coordinate (D) at (3,0.2);
  \\coordinate (S) at (2,3);
  \\draw[dashed] (A) -- (D) (S) -- (D);
  \\draw[very thick, red] (A) -- (B);
  \\draw[very thick, blue, dashed] (C) -- (D);
  \\draw (S) -- (A) (S) -- (B) -- (C) -- (S);
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 4: TỨ DIỆN ABCD, MN // (BCD) ---
  {
    id: "tikz-g11-l12-d1-ex4",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Tứ diện ABCD: MN là đường trung bình △ABC ⇒ MN ∥ (BCD)",
    topic: "Hình học không gian - Dạng 1",
    desc: "M, N là trung điểm của AB và AC nên MN // BC. Cạnh BC nằm trong đáy (BCD) nên MN // (BCD).",
    formula: "MN \\parallel BC \\subset (BCD) \\implies MN \\parallel (BCD)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <circle cx="105" cy="95" r="3.5" fill="#dc2626"/><text x="92" y="95" font-size="11" font-weight="black" fill="#dc2626">M</text>
      <circle cx="145" cy="112" r="3.5" fill="#dc2626"/><text x="155" y="115" font-size="11" font-weight="black" fill="#dc2626">N</text>
      <line x1="105" y1="95" x2="145" y2="112" stroke="#dc2626" stroke-width="2.6"/>
      <circle cx="150" cy="30" r="3.5" fill="#334155"/><text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <circle cx="60" cy="160" r="3.5" fill="#334155"/><text x="46" y="164" font-size="11">B</text>
      <circle cx="140" cy="195" r="3.5" fill="#334155"/><text x="140" y="210" font-size="11" text-anchor="middle">C</text>
      <circle cx="260" cy="150" r="3.5" fill="#334155"/><text x="270" y="154" font-size="11">D</text>
      <text x="175" y="85" font-size="11" font-weight="extrabold" fill="#dc2626">MN ∥ BC ⇒ MN ∥ (BCD)</text>
    </svg>`,
    tikzCode: `% --- BÀI 4 DẠNG 1: MN // (BCD) ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (1.5,3); \\coordinate (B) at (0,0.5);
  \\coordinate (C) at (1.2,-0.6); \\coordinate (D) at (3.5,0.2);
  \\coordinate (M) at ($(A)!0.5!(B)$); \\coordinate (N) at ($(A)!0.5!(C)$);
  \\draw[dashed] (B) -- (D);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[very thick, red] (M) -- (N);
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 5: CHÓP S.ABCD, OM // (SAD) ---
  {
    id: "tikz-g11-l12-d1-ex5",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Chóp S.ABCD: OM ∥ SA ⊂ (SAD) ⇒ OM ∥ (SAD)",
    topic: "Hình học không gian - Dạng 1",
    desc: "O là tâm đáy hình bình hành, M là trung điểm SC. OM là đường trung bình trong tam giác SAC nên OM // SA. Do đó OM // (SAD).",
    formula: "OM \\parallel SA, \\ SA \\subset (SAD) \\implies OM \\parallel (SAD)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="160,25 50,150 190,135" fill="#e0e7ff" fill-opacity="0.45"/>
      <line x1="50" y1="150" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="135" x2="260" y2="185" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="50" y1="150" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="110" y1="195" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="50" y1="150" x2="260" y2="185" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
      <line x1="110" y1="195" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
      <line x1="160" y1="25" x2="50" y2="150" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="160" y1="25" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="145" y1="167" x2="210" y2="105" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="4 2"/>
      <circle cx="145" cy="167" r="3.5" fill="#dc2626"/><text x="145" y="182" font-size="11" font-weight="black" fill="#dc2626">O</text>
      <circle cx="210" cy="105" r="3.5" fill="#dc2626"/><text x="218" y="108" font-size="11" font-weight="black" fill="#dc2626">M</text>
      <circle cx="160" cy="25" r="3.5" fill="#334155"/><text x="160" y="15" font-size="11" font-weight="black" text-anchor="middle">S</text>
      <circle cx="50" cy="150" r="3.5" fill="#2563eb"/><text x="36" y="155" font-size="11" font-weight="bold" fill="#2563eb">A</text>
      <text x="105" y="210" font-size="11">B</text><text x="268" y="190" font-size="11">C</text><text x="195" y="130" font-size="11">D</text>
      <text x="190" y="75" font-size="11" font-weight="extrabold" fill="#dc2626">OM ∥ SA ⇒ OM ∥ (SAD)</text>
    </svg>`,
    tikzCode: `% --- BÀI 5 DẠNG 1: OM // (SAD) ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (1.2,-1.2);
  \\coordinate (C) at (4.2,-1); \\coordinate (D) at (3,0.2);
  \\coordinate (S) at (2,3); \\coordinate (O) at ($(A)!0.5!(C)$);
  \\coordinate (M) at ($(S)!0.5!(C)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D) (A) -- (C) (B) -- (D);
  \\draw[very thick, blue] (S) -- (A);
  \\draw (S) -- (B) -- (C) -- (S) (A) -- (B);
  \\draw[very thick, red, dashed] (O) -- (M);
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 6: TỨ DIỆN ABCD, GM // (ACD) ---
  {
    id: "tikz-g11-l12-d1-ex6",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Tứ diện ABCD: GM ∥ IC ⊂ (ACD) ⇒ GM ∥ (ACD)",
    topic: "Hình học không gian - Dạng 1",
    desc: "G là trọng tâm △ABD, BM = 2MC. Gọi I là trung điểm AD. Trong △BIC có BG/BI = BM/BC = 2/3 nên GM // IC theo Thalès đảo. Mà IC ⊂ (ACD) nên GM // (ACD).",
    formula: "\\dfrac{BG}{BI} = \\dfrac{BM}{BC} = \\dfrac{2}{3} \\implies GM \\parallel IC \\subset (ACD) \\implies GM \\parallel (ACD)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- I is midpoint of AD -->
      <circle cx="205" cy="90" r="3" fill="#64748b"/><text x="215" y="90" font-size="11" font-weight="bold">I</text>
      <!-- Median BI (dashed) -->
      <line x1="60" y1="160" x2="205" y2="90" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
      <!-- Centroid G on BI -->
      <circle cx="157" cy="113" r="3.5" fill="#dc2626"/><text x="157" y="103" font-size="11" font-weight="black" fill="#dc2626">G</text>
      <!-- Point M on BC (BM = 2/3 BC) -->
      <circle cx="113" cy="183" r="3.5" fill="#dc2626"/><text x="113" y="200" font-size="11" font-weight="black" fill="#dc2626">M</text>
      <!-- Line GM and line IC -->
      <line x1="157" y1="113" x2="113" y2="183" stroke="#dc2626" stroke-width="2.6"/>
      <line x1="205" y1="90" x2="140" y2="195" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="4 2"/>
      <!-- Vertices -->
      <text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <text x="46" y="164" font-size="11">B</text><text x="140" y="212" font-size="11" text-anchor="middle">C</text><text x="270" y="154" font-size="11">D</text>
      <text x="175" y="60" font-size="11" font-weight="extrabold" fill="#dc2626">GM ∥ IC ⇒ GM ∥ (ACD)</text>
    </svg>`,
    tikzCode: `% --- BÀI 6 DẠNG 1: GM // (ACD) ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (1.5,3); \\coordinate (B) at (0,0.5);
  \\coordinate (C) at (1.2,-0.6); \\coordinate (D) at (3.5,0.2);
  \\coordinate (I) at ($(A)!0.5!(D)$); \\coordinate (G) at ($(B)!0.67!(I)$);
  \\coordinate (M) at ($(B)!0.67!(C)$);
  \\draw[dashed] (B) -- (D) (B) -- (I) (I) -- (C);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[very thick, red] (G) -- (M) node[midway, left] {$GM \\parallel IC$};
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 7: HAI HÌNH BÌNH HÀNH ABCD VÀ ABEF, CD // (ABEF) ---
  {
    id: "tikz-g11-l12-d1-ex7",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Hai hình bình hành ABCD và ABEF: CD ∥ AB ⇒ CD ∥ (ABEF)",
    topic: "Hình học không gian - Dạng 1",
    desc: "Hai hình bình hành có chung cạnh AB không đồng phẳng. Vì CD // AB và AB nằm trong mặt phẳng (ABEF) nên CD // (ABEF).",
    formula: "CD \\parallel AB, \\ AB \\subset (ABEF) \\implies CD \\parallel (ABEF)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Plane (ABEF) top oblique -->
      <polygon points="120,40 250,40 200,105 70,105" fill="#fef3c7" fill-opacity="0.5" stroke="#d97706" stroke-width="1.8"/>
      <!-- Common edge AB -->
      <line x1="70" y1="105" x2="200" y2="105" stroke="#2563eb" stroke-width="2.8"/>
      <!-- Parallelogram ABCD lower oblique -->
      <polygon points="70,105 200,105 260,175 130,175" fill="#eff6ff" fill-opacity="0.5" stroke="#3b82f6" stroke-width="1.8"/>
      <!-- Parallel line CD -->
      <line x1="130" y1="175" x2="260" y2="175" stroke="#dc2626" stroke-width="2.8"/>
      <!-- Vertices -->
      <circle cx="70" cy="105" r="3.5" fill="#2563eb"/><text x="54" y="108" font-size="11" font-weight="black" fill="#2563eb">A</text>
      <circle cx="200" cy="105" r="3.5" fill="#2563eb"/><text x="206" y="108" font-size="11" font-weight="black" fill="#2563eb">B</text>
      <circle cx="260" cy="175" r="3.5" fill="#dc2626"/><text x="268" y="180" font-size="11" font-weight="black" fill="#dc2626">C</text>
      <circle cx="130" cy="175" r="3.5" fill="#dc2626"/><text x="116" y="180" font-size="11" font-weight="black" fill="#dc2626">D</text>
      <circle cx="250" cy="40" r="3" fill="#d97706"/><text x="256" y="42" font-size="11">E</text>
      <circle cx="120" cy="40" r="3" fill="#d97706"/><text x="108" y="42" font-size="11">F</text>
      <text x="180" y="205" font-size="11" font-weight="extrabold" fill="#dc2626" text-anchor="middle">CD ∥ AB ⊂ (ABEF) ⇒ CD ∥ (ABEF)</text>
    </svg>`,
    tikzCode: `% --- BÀI 7 DẠNG 1: CD // (ABEF) ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (3,0);
  \\coordinate (C) at (4,-1.5); \\coordinate (D) at (1,-1.5);
  \\coordinate (E) at (3.8,1.5); \\coordinate (F) at (0.8,1.5);
  \\draw[thick, fill=yellow!10] (A) -- (B) -- (E) -- (F) -- cycle;
  \\draw[thick, fill=blue!10] (A) -- (B) -- (C) -- (D) -- cycle;
  \\draw[very thick, blue] (A) -- (B);
  \\draw[very thick, red] (D) -- (C) node[midway, below] {$CD \\parallel AB$};
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 8: CHÓP S.ABCD, ĐÁY THANG AB = 2CD, SD // (MBC) ---
  {
    id: "tikz-g11-l12-d1-ex8",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Chóp S.ABCD đáy thang AB = 2CD: SD ∥ (MBC)",
    topic: "Hình học không gian - Dạng 1",
    desc: "M là trung điểm SA. Gọi I là trung điểm AB ⇒ IBCD là hình bình hành ⇒ DI // BC. MI là đường trung bình △SAB ⇒ MI // SB ⇒ (MDI) // (SBC) ⇒ SD // (MBC).",
    formula: "SD \\parallel (MBC) \\iff (MDI) \\parallel (SBC)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Base ABCD: trapezoid AB = 2CD -->
      <line x1="50" y1="150" x2="160" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="160" y1="135" x2="215" y2="155" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="50" y1="150" x2="160" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="195" x2="270" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="270" y1="195" x2="215" y2="155" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges from S -->
      <line x1="150" y1="25" x2="50" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="25" x2="270" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="25" x2="160" y2="135" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="4 2"/>
      <!-- Midpoint M of SA -->
      <circle cx="100" cy="87" r="3.5" fill="#2563eb"/><text x="86" y="87" font-size="11" font-weight="black" fill="#2563eb">M</text>
      <!-- Plane (MBC) -->
      <polygon points="100,87 270,195 215,155" fill="#bfdbfe" fill-opacity="0.35"/>
      <line x1="100" y1="87" x2="270" y2="195" stroke="#2563eb" stroke-width="2"/>
      <line x1="100" y1="87" x2="215" y2="155" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="3 3"/>
      <!-- Labels -->
      <circle cx="150" cy="25" r="3.5" fill="#334155"/><text x="150" y="15" font-size="11" font-weight="bold" text-anchor="middle">S</text>
      <text x="36" y="155" font-size="11">A</text><text x="276" y="200" font-size="11">B</text>
      <text x="222" y="155" font-size="11">C</text><text x="150" y="130" font-size="11" font-weight="bold" fill="#dc2626">D</text>
      <text x="180" y="75" font-size="11" font-weight="extrabold" fill="#dc2626">SD ∥ (MBC)</text>
    </svg>`,
    tikzCode: `% --- BÀI 8 DẠNG 1: SD // (MBC) ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (4,0);
  \\coordinate (C) at (3,1); \\coordinate (D) at (1,1);
  \\coordinate (S) at (2,3); \\coordinate (M) at ($(S)!0.5!(A)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[very thick, red, dashed] (S) -- (D);
  \\draw[thick, blue] (M) -- (B);
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 9: CHÓP S.ABCD, MN // (ABCD) ---
  {
    id: "tikz-g11-l12-d1-ex9",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Chóp S.ABCD: M, N là trọng tâm △SAB, △SCD ⇒ MN ∥ (ABCD)",
    topic: "Hình học không gian - Dạng 1",
    desc: "P, Q là trung điểm AB, CD. Trong △SPQ, SM/SP = SN/SQ = 2/3 ⇒ MN // PQ theo Thalès đảo. Mà PQ nằm trong (ABCD) nên MN // (ABCD).",
    formula: "\\dfrac{SM}{SP} = \\dfrac{SN}{SQ} = \\dfrac{2}{3} \\implies MN \\parallel PQ \\subset (ABCD) \\implies MN \\parallel (ABCD)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="150" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="135" x2="260" y2="185" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="50" y1="150" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="110" y1="195" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <!-- Midpoints P of AB, Q of CD, line PQ -->
      <circle cx="80" cy="172" r="3" fill="#64748b"/><text x="68" y="180" font-size="10">P</text>
      <circle cx="225" cy="160" r="3" fill="#64748b"/><text x="233" y="160" font-size="10">Q</text>
      <line x1="80" y1="172" x2="225" y2="160" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 2"/>
      <!-- Apex S and medians SP, SQ -->
      <line x1="160" y1="25" x2="80" y2="172" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
      <line x1="160" y1="25" x2="225" y2="160" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
      <!-- Centroids M, N and line MN -->
      <circle cx="107" cy="123" r="3.5" fill="#dc2626"/><text x="96" y="125" font-size="11" font-weight="black" fill="#dc2626">M</text>
      <circle cx="203" cy="115" r="3.5" fill="#dc2626"/><text x="210" y="117" font-size="11" font-weight="black" fill="#dc2626">N</text>
      <line x1="107" y1="123" x2="203" y2="115" stroke="#dc2626" stroke-width="2.6"/>
      <!-- Lateral edges -->
      <line x1="160" y1="25" x2="50" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Labels -->
      <circle cx="160" cy="25" r="3.5" fill="#334155"/><text x="160" y="15" font-size="11" font-weight="bold" text-anchor="middle">S</text>
      <text x="36" y="155" font-size="11">A</text><text x="105" y="210" font-size="11">B</text>
      <text x="268" y="190" font-size="11">C</text><text x="195" y="130" font-size="11">D</text>
      <text x="180" y="70" font-size="11" font-weight="extrabold" fill="#dc2626">MN ∥ PQ ⇒ MN ∥ (ABCD)</text>
    </svg>`,
    tikzCode: `% --- BÀI 9 DẠNG 1: MN // (ABCD) ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (1.2,-1.2);
  \\coordinate (C) at (4.2,-1); \\coordinate (D) at (3,0.2);
  \\coordinate (S) at (2,3);
  \\coordinate (P) at ($(A)!0.5!(B)$); \\coordinate (Q) at ($(C)!0.5!(D)$);
  \\coordinate (M) at ($(S)!0.67!(P)$); \\coordinate (N) at ($(S)!0.67!(Q)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D) (P) -- (Q);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[very thick, red] (M) -- (N);
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 10: TỨ DIỆN ABCD, TỈ SỐ 1/3, PI // (BCD) ---
  {
    id: "tikz-g11-l12-d1-ex10",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Tứ diện ABCD: (MNP) ∥ (BCD) ⇒ PI ∥ (BCD)",
    topic: "Hình học không gian - Dạng 1",
    desc: "AM/AB = AN/AC = AP/AD = 1/3 ⇒ (MNP) // (BCD). Vì I ∈ MN nên đường thẳng PI nằm trong mặt phẳng (MNP). Do đó PI // (BCD).",
    formula: "(MNP) \\parallel (BCD), \\ PI \\subset (MNP) \\implies PI \\parallel (BCD)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges -->
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Parallel plane MNP (1/3 from A) -->
      <polygon points="120,73 147,85 187,70" fill="#a78bfa" fill-opacity="0.35" stroke="#7c3aed" stroke-width="1.8"/>
      <circle cx="120" cy="73" r="3" fill="#7c3aed"/><text x="108" y="75" font-size="10" font-weight="bold" fill="#7c3aed">M</text>
      <circle cx="147" cy="85" r="3" fill="#7c3aed"/><text x="147" y="98" font-size="10" font-weight="bold" fill="#7c3aed">N</text>
      <circle cx="187" cy="70" r="3" fill="#7c3aed"/><text x="195" y="70" font-size="10" font-weight="bold" fill="#7c3aed">P</text>
      <!-- Point I on MN and line PI -->
      <circle cx="133" cy="79" r="3.5" fill="#dc2626"/><text x="127" y="93" font-size="10" font-weight="black" fill="#dc2626">I</text>
      <line x1="187" y1="70" x2="133" y2="79" stroke="#dc2626" stroke-width="2.6"/>
      <!-- Vertices -->
      <circle cx="150" cy="30" r="3.5" fill="#334155"/><text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <text x="46" y="164" font-size="11">B</text><text x="140" y="212" font-size="11" text-anchor="middle">C</text><text x="270" y="154" font-size="11">D</text>
      <text x="180" y="125" font-size="11" font-weight="extrabold" fill="#7c3aed">PI ⊂ (MNP) ∥ (BCD) ⇒ PI ∥ (BCD)</text>
    </svg>`,
    tikzCode: `% --- BÀI 10 DẠNG 1: PI // (BCD) ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (1.5,3); \\coordinate (B) at (0,0.5);
  \\coordinate (C) at (1.2,-0.6); \\coordinate (D) at (3.5,0.2);
  \\coordinate (M) at ($(A)!0.33!(B)$); \\coordinate (N) at ($(A)!0.33!(C)$);
  \\coordinate (P) at ($(A)!0.33!(D)$); \\coordinate (I) at ($(M)!0.5!(N)$);
  \\draw[dashed] (B) -- (D);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[thick, purple, fill=purple!20] (M) -- (N) -- (P) -- cycle;
  \\draw[very thick, red] (P) -- (I);
\\end{tikzpicture}`
  }
  ,
// --- VÍ DỤ 1 DẠNG 2: CHÓP S.ABCD, THIẾT DIỆN HÌNH THANG MNPQ ---
  {
    id: "tikz-g11-l12-d2-ex-pyramid-section-mnpq",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Chóp S.ABCD: Thiết diện hình thang MNPQ song song AB và SC",
    topic: "Hình học không gian - Dạng 2",
    desc: "M thuộc cạnh SB. Mặt phẳng (α) qua M song song với AB và SC cắt các mặt chóp theo các đoạn giao tuyến MN // AB, MP // SC, PQ // CD, QN // SC, tạo thành hình thang MNPQ.",
    formula: "MN \\parallel PQ \\parallel AB \\implies MNPQ \\text{ là hình thang}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="150" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="135" x2="260" y2="185" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="50" y1="150" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="110" y1="195" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="50" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Cross-section MNPQ -->
      <polygon points="127,135 90,105 145,140 185,190" fill="#f43f5e" fill-opacity="0.3" stroke="#e11d48" stroke-width="2.2"/>
      <circle cx="127" cy="135" r="3.5" fill="#e11d48"/><text x="135" y="137" font-size="10" font-weight="black" fill="#e11d48">M</text>
      <circle cx="90" cy="105" r="3.5" fill="#e11d48"/><text x="76" y="105" font-size="10" font-weight="black" fill="#e11d48">N</text>
      <circle cx="185" cy="190" r="3.5" fill="#e11d48"/><text x="185" y="204" font-size="10" font-weight="black" fill="#e11d48">P</text>
      <circle cx="145" cy="140" r="3.5" fill="#e11d48"/><text x="145" y="130" font-size="10" font-weight="black" fill="#e11d48">Q</text>
      <text x="160" y="15" font-size="11" font-weight="bold" text-anchor="middle">S</text>
      <text x="36" y="155" font-size="11">A</text><text x="105" y="210" font-size="11">B</text>
      <text x="268" y="190" font-size="11">C</text><text x="195" y="130" font-size="11">D</text>
      <text x="180" y="70" font-size="11" font-weight="extrabold" fill="#e11d48">Thiết diện hình thang MNPQ</text>
    </svg>`,
    tikzCode: `% --- VÍ DỤ 1 DẠNG 2: THIẾT DIỆN HÌNH THANG MNPQ ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (1.2,-1.2);
  \\coordinate (C) at (4.2,-1); \\coordinate (D) at (3,0.2);
  \\coordinate (S) at (2,3); \\coordinate (M) at ($(S)!0.6!(B)$);
  \\coordinate (N) at ($(S)!0.6!(A)$); \\coordinate (P) at ($(B)!0.5!(C)$);
  \\coordinate (Q) at ($(A)!0.5!(D)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D) (N) -- (Q) -- (P);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[very thick, red, fill=red!20] (M) -- (N) -- (Q) -- (P) -- cycle;
\\end{tikzpicture}`
  },

  // --- VÍ DỤ 2 DẠNG 2: TỨ DIỆN ĐỀU ABCD, THIẾT DIỆN CHỮ NHẬT S = x(a - x) ---
  {
    id: "tikz-g11-l12-d2-ex-tetra-rectangle-section",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Tứ diện đều ABCD: Thiết diện hình chữ nhật MNPQ, S = x(a - x)",
    topic: "Hình học không gian - Dạng 2",
    desc: "Mặt phẳng (α) song song AB và CD cắt tứ diện đều cạnh a. Do AB ⊥ CD nên MNPQ là hình chữ nhật. Diện tích S = MN . MQ = x(a - x).",
    formula: "MN \\parallel AB, \\ MQ \\parallel CD, \\ AB \\perp CD \\implies MNPQ \\text{ là hình chữ nhật}, \\ S = x(a - x)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <polygon points="105,112 145,112 200,172 160,172" fill="#8b5cf6" fill-opacity="0.25" stroke="#7c3aed" stroke-width="2.2"/>
      <circle cx="145" cy="112" r="3.5" fill="#7c3aed"/><text x="155" y="115" font-size="11" font-weight="bold" fill="#6d28d9">M (x)</text>
      <circle cx="105" cy="112" r="3.5" fill="#7c3aed"/><text x="92" y="112" font-size="11" font-weight="bold" fill="#6d28d9">N</text>
      <circle cx="160" cy="172" r="3.5" fill="#7c3aed"/><text x="150" y="185" font-size="11" font-weight="bold" fill="#6d28d9">P</text>
      <circle cx="200" cy="172" r="3.5" fill="#7c3aed"/><text x="210" y="175" font-size="11" font-weight="bold" fill="#6d28d9">Q</text>
      <text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <text x="46" y="164" font-size="11">B</text><text x="140" y="210" font-size="11" text-anchor="middle">C</text><text x="270" y="154" font-size="11">D</text>
      <text x="150" y="145" font-size="11" font-weight="extrabold" fill="#6d28d9" text-anchor="middle">Hình chữ nhật MNPQ: S = x(a - x)</text>
    </svg>`,
    tikzCode: `% --- VÍ DỤ 2 DẠNG 2: THIẾT DIỆN CHỮ NHẬT ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (1.5,3); \\coordinate (B) at (0,0.5);
  \\coordinate (C) at (1.2,-0.6); \\coordinate (D) at (3.5,0.2);
  \\coordinate (M) at ($(A)!0.5!(C)$); \\coordinate (N) at ($(B)!0.5!(C)$);
  \\coordinate (P) at ($(B)!0.5!(D)$); \\coordinate (Q) at ($(A)!0.5!(D)$);
  \\draw[dashed] (B) -- (D) (P) -- (Q);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[thick, purple, fill=purple!20] (M) -- (N) -- (P) -- (Q) -- cycle;
\\end{tikzpicture}`
  },

  // --- DẠNG 2 BÀI 1: ĐỊNH LÝ GIAO TUYẾN a // (P) ---
  {
    id: "tikz-g11-l12-d2-ex1",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Định lý: a ∥ (P), (Q) ⊃ a, (Q) ∩ (P) = b ⇒ b ∥ a",
    topic: "Hình học không gian - Dạng 2",
    desc: "Mặt phẳng (Q) chứa đường thẳng a song song với (P). Khi đó giao tuyến b của (Q) và (P) song song với a.",
    formula: "a \\parallel (P), \\ a \\subset (Q), \\ (Q) \\cap (P) = b \\implies b \\parallel a",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="35,185 225,185 295,115 105,115" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
      <text x="55" y="175" font-size="12" font-weight="black" fill="#1d4ed8">(P)</text>
      <polygon points="85,45 255,45 235,145 65,145" fill="#fdf2f8" fill-opacity="0.5" stroke="#db2777" stroke-width="1.8"/>
      <text x="262" y="55" font-size="12" font-weight="bold" fill="#be185d">(Q)</text>
      <line x1="75" y1="55" x2="265" y2="55" stroke="#dc2626" stroke-width="2.6"/>
      <text x="272" y="59" font-size="12" font-weight="black" fill="#dc2626">a</text>
      <line x1="65" y1="145" x2="235" y2="145" stroke="#2563eb" stroke-width="2.6"/>
      <text x="242" y="149" font-size="12" font-weight="black" fill="#1d4ed8">b = (P) ∩ (Q)</text>
      <text x="165" y="205" font-size="11" font-weight="bold" fill="#4338ca" text-anchor="middle">Giao tuyến b song song với a</text>
    </svg>`,
    tikzCode: `% --- BÀI 1 DẠNG 2: ĐỊNH LÝ GIAO TUYẾN ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, blue, fill=blue!5] (0,0) -- (4,0) -- (5.2,1.5) -- (1.2,1.5) -- cycle;
  \\draw[very thick, red] (0.8,2) -- (4.7,2) node[right] {$a$};
  \\draw[very thick, blue] (0,0.8) -- (3.5,0.8) node[right] {$b \\parallel a$};
\\end{tikzpicture}`
  },

  // --- DẠNG 2 BÀI 2: HAI MẶT PHẲNG PHÂN BIỆT CÙNG SONG SONG ĐƯỜNG THẲNG d ---
  {
    id: "tikz-g11-l12-d2-ex2",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Hai mặt phẳng phân biệt cùng song song với d: Giao tuyến b ∥ d",
    topic: "Hình học không gian - Dạng 2",
    desc: "Nếu hai mặt phẳng phân biệt (P) và (Q) cùng song song với một đường thẳng d thì giao tuyến của chúng b (nếu có) song song với d.",
    formula: "\\begin{cases} (P) \\parallel d \\\\ (Q) \\parallel d \\\\ (P) \\cap (Q) = b \\end{cases} \\implies b \\parallel d",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Roof shape: two intersecting planes along apex line b -->
      <polygon points="60,160 170,80 230,80 120,160" fill="#fef3c7" fill-opacity="0.5" stroke="#d97706" stroke-width="1.8"/>
      <polygon points="170,80 280,160 340,160 230,80" fill="#e0e7ff" fill-opacity="0.5" stroke="#4f46e5" stroke-width="1.8"/>
      <!-- Intersection line b -->
      <line x1="170" y1="80" x2="230" y2="80" stroke="#2563eb" stroke-width="3"/>
      <text x="238" y="84" font-size="12" font-weight="black" fill="#1d4ed8">b = (P) ∩ (Q)</text>
      <!-- Line d parallel below -->
      <line x1="130" y1="190" x2="270" y2="190" stroke="#dc2626" stroke-width="2.6"/>
      <text x="278" y="194" font-size="13" font-weight="black" fill="#dc2626">d</text>
      <text x="70" y="130" font-size="12" font-weight="bold" fill="#d97706">(P)</text>
      <text x="310" y="130" font-size="12" font-weight="bold" fill="#4f46e5">(Q)</text>
      <text x="180" y="50" font-size="11" font-weight="extrabold" fill="#2563eb" text-anchor="middle">(P) // d, (Q) // d ⇒ Giao tuyến b // d</text>
    </svg>`,
    tikzCode: `% --- BÀI 2 DẠNG 2: GIAO TUYẾN SONG SONG d ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, fill=yellow!10] (0,0) -- (1.5,1.5) -- (3.5,1.5) -- (2,0) -- cycle;
  \\draw[thick, fill=blue!10] (1.5,1.5) -- (3.5,1.5) -- (4.5,0) -- (2.5,0) -- cycle;
  \\draw[very thick, blue] (1.5,1.5) -- (3.5,1.5) node[right] {$b$};
  \\draw[very thick, red] (1,-0.5) -- (3.5,-0.5) node[right] {$d \\parallel b$};
\\end{tikzpicture}`
  },

  // --- DẠNG 2 BÀI 3: VÔ SỐ ĐƯỜNG THẲNG QUA M SONG SONG (P) ---
  {
    id: "tikz-g11-l12-d2-ex3",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Qua điểm M ngoài (P): Vô số đường thẳng song song với (P)",
    topic: "Hình học không gian - Dạng 2",
    desc: "Tất cả các đường thẳng đi qua điểm M và song song với mặt phẳng (P) đều cùng nằm trong một mặt phẳng duy nhất (Q) đi qua M và song song với (P).",
    formula: "d \\ni M, \\ d \\parallel (P) \\implies d \\subset (Q) \\text{ với } M \\in (Q) \\parallel (P)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="40,190 220,190 290,130 110,130" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
      <text x="60" y="180" font-size="12" font-weight="black" fill="#1d4ed8">(P)</text>
      <!-- Parallel plane (Q) through M -->
      <polygon points="40,90 220,90 290,30 110,30" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
      <text x="60" y="80" font-size="12" font-weight="black" fill="#15803d">(Q) // (P)</text>
      <!-- Point M and radiating lines in (Q) -->
      <circle cx="165" cy="60" r="4" fill="#dc2626"/><text x="165" y="52" font-size="11" font-weight="black" fill="#dc2626" text-anchor="middle">M</text>
      <line x1="80" y1="60" x2="250" y2="60" stroke="#dc2626" stroke-width="2"/>
      <line x1="100" y1="80" x2="230" y2="40" stroke="#d97706" stroke-width="2"/>
      <line x1="120" y1="40" x2="210" y2="80" stroke="#7c3aed" stroke-width="2"/>
      <text x="170" y="210" font-size="11" font-weight="bold" fill="#4338ca" text-anchor="middle">Các đường thẳng qua M song song (P) cùng thuộc (Q)</text>
    </svg>`,
    tikzCode: `% --- BÀI 3 DẠNG 2: CÁC ĐƯỜNG QUA M SONG SONG (P) ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, blue, fill=blue!5] (0,0) -- (4,0) -- (5.2,1.2) -- (1.2,1.2) -- cycle;
  \\draw[thick, green!60!black, fill=green!5] (0,1.8) -- (4,1.8) -- (5.2,3) -- (1.2,3) -- cycle;
  \\fill[red] (2.6,2.4) circle (2pt) node[above] {$M$};
  \\draw[thick, red] (1.2,2.4) -- (4,2.4);
\\end{tikzpicture}`
  },

  // --- DẠNG 2 BÀI 4: CHÓP S.ABCD, M ∈ SC, GIAO TUYẾN SONG SONG AB ---
  {
    id: "tikz-g11-l12-d2-ex4",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Chóp S.ABCD: Mặt phẳng qua M ∈ SC song song AB",
    topic: "Hình học không gian - Dạng 2",
    desc: "Mặt phẳng (α) qua M song song với AB. Giao tuyến của (α) với đáy (ABCD) là đường thẳng d qua hình chiếu của M song song với AB.",
    formula: "(\\alpha) \\parallel AB, \\ (ABCD) \\supset AB \\implies d = (\\alpha) \\cap (ABCD) \\parallel AB",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="150" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="135" x2="260" y2="185" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="50" y1="150" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="110" y1="195" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="50" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <circle cx="210" cy="105" r="3.5" fill="#dc2626"/><text x="218" y="108" font-size="11" font-weight="black" fill="#dc2626">M</text>
      <!-- Line MN parallel to CD/AB through M -->
      <line x1="175" y1="80" x2="210" y2="105" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="4 2"/>
      <line x1="50" y1="150" x2="110" y2="195" stroke="#2563eb" stroke-width="2.6"/>
      <text x="36" y="155" font-size="11" font-weight="bold" fill="#2563eb">A</text>
      <text x="105" y="210" font-size="11" font-weight="bold" fill="#2563eb">B</text>
      <text x="268" y="190" font-size="11">C</text><text x="195" y="130" font-size="11">D</text>
      <text x="160" y="15" font-size="11" font-weight="bold" text-anchor="middle">S</text>
      <text x="180" y="60" font-size="11" font-weight="extrabold" fill="#dc2626">Giao tuyến qua M ∥ AB</text>
    </svg>`,
    tikzCode: `% --- BÀI 4 DẠNG 2: M ∈ SC, GIAO TUYẾN ∥ AB ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (1.2,-1.2);
  \\coordinate (C) at (4.2,-1); \\coordinate (D) at (3,0.2);
  \\coordinate (S) at (2,3); \\coordinate (M) at ($(S)!0.5!(C)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\fill[red] (M) circle (1.5pt) node[right] {$M$};
\\end{tikzpicture}`
  },

  // --- DẠNG 2 BÀI 5: TỨ DIỆN ABCD, (α) // BC, AD ⇒ THIẾT DIỆN HÌNH BÌNH HÀNH ---
  {
    id: "tikz-g11-l12-d2-ex5",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Tứ diện ABCD: Thiết diện hình bình hành MNPQ song song BC và AD",
    topic: "Hình học không gian - Dạng 2",
    desc: "Mặt phẳng (α) song song với cả BC và AD cắt 4 mặt tứ diện theo các đoạn thẳng MN // PQ // BC và MQ // NP // AD. Thiết diện MNPQ là hình bình hành.",
    formula: "MN \\parallel PQ \\parallel BC, \\quad MQ \\parallel NP \\parallel AD \\implies MNPQ \\text{ là hình bình hành}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Cross-section parallelogram MNPQ -->
      <polygon points="105,112 145,112 200,172 160,172" fill="#10b981" fill-opacity="0.3" stroke="#059669" stroke-width="2.2"/>
      <circle cx="105" cy="112" r="3.5" fill="#059669"/><text x="92" y="112" font-size="10" font-weight="bold">M</text>
      <circle cx="145" cy="112" r="3.5" fill="#059669"/><text x="155" y="112" font-size="10" font-weight="bold">N</text>
      <circle cx="160" cy="172" r="3.5" fill="#059669"/><text x="150" y="185" font-size="10" font-weight="bold">P</text>
      <circle cx="200" cy="172" r="3.5" fill="#059669"/><text x="210" y="175" font-size="10" font-weight="bold">Q</text>
      <text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <text x="46" y="164" font-size="11">B</text><text x="140" y="210" font-size="11" text-anchor="middle">C</text><text x="270" y="154" font-size="11">D</text>
      <text x="150" y="145" font-size="11" font-weight="extrabold" fill="#059669" text-anchor="middle">Thiết diện hình bình hành MNPQ</text>
    </svg>`,
    tikzCode: `% --- BÀI 5 DẠNG 2: THIẾT DIỆN HÌNH BÌNH HÀNH ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (1.5,3); \\coordinate (B) at (0,0.5);
  \\coordinate (C) at (1.2,-0.6); \\coordinate (D) at (3.5,0.2);
  \\coordinate (M) at ($(A)!0.5!(B)$); \\coordinate (N) at ($(A)!0.5!(C)$);
  \\coordinate (P) at ($(C)!0.5!(D)$); \\coordinate (Q) at ($(B)!0.5!(D)$);
  \\draw[dashed] (B) -- (D) (Q) -- (P);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[thick, green!60!black, fill=green!20] (M) -- (N) -- (P) -- (Q) -- cycle;
\\end{tikzpicture}`
  },

  // --- DẠNG 2 BÀI 6: TỨ DIỆN ABCD, (α) QUA M SONG SONG CD ---
  {
    id: "tikz-g11-l12-d2-ex6",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Tứ diện ABCD: Mặt phẳng qua M ∈ AB song song CD",
    topic: "Hình học không gian - Dạng 2",
    desc: "Mặt phẳng (α) qua M song song CD cắt mặt bên (ACD) và (BCD) theo các đoạn giao tuyến lần lượt song song với CD.",
    formula: "NP \\parallel CD \\implies (\\alpha) \\parallel CD",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="160" x2="260" y2="150" stroke="#2563eb" stroke-width="2.6" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- M on AB, N on AC, P on AD: NP // CD -->
      <circle cx="105" cy="95" r="3.5" fill="#dc2626"/><text x="92" y="95" font-size="10" font-weight="bold">M</text>
      <circle cx="145" cy="112" r="3.5" fill="#dc2626"/><text x="155" y="112" font-size="10" font-weight="bold">N</text>
      <circle cx="205" cy="90" r="3.5" fill="#dc2626"/><text x="215" y="90" font-size="10" font-weight="bold">P</text>
      <line x1="145" y1="112" x2="205" y2="90" stroke="#dc2626" stroke-width="2.6"/>
      <line x1="105" y1="95" x2="145" y2="112" stroke="#dc2626" stroke-width="2"/>
      <text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <text x="46" y="164" font-size="11">B</text><text x="140" y="210" font-size="11" text-anchor="middle">C</text>
      <text x="270" y="154" font-size="11" font-weight="bold" fill="#2563eb">D</text>
      <text x="175" y="70" font-size="11" font-weight="extrabold" fill="#dc2626">NP ∥ CD</text>
    </svg>`,
    tikzCode: `% --- BÀI 6 DẠNG 2: NP // CD ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (1.5,3); \\coordinate (B) at (0,0.5);
  \\coordinate (C) at (1.2,-0.6); \\coordinate (D) at (3.5,0.2);
  \\coordinate (M) at ($(A)!0.5!(B)$); \\coordinate (N) at ($(A)!0.5!(C)$);
  \\coordinate (P) at ($(A)!0.5!(D)$);
  \\draw[very thick, blue, dashed] (B) -- (D);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[very thick, red] (N) -- (P) node[midway, above] {$NP \\parallel CD$};
\\end{tikzpicture}`
  },

  // --- DẠNG 2 BÀI 7: CHÓP S.ABCD ĐÁY THANG, GIAO TUYẾN QUA ĐỈNH SONG SONG AB ---
  {
    id: "tikz-g11-l12-d2-ex7",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Chóp S.ABCD đáy thang: Giao tuyến với (SAB) song song AB",
    topic: "Hình học không gian - Dạng 2",
    desc: "M thuộc cạnh bên SD, mặt phẳng (α) qua M song song AB. Giao tuyến của (α) với (SAB) là đường thẳng song song với AB.",
    formula: "(\\alpha) \\parallel AB, \\ AB \\subset (SAB) \\implies (\\alpha) \\cap (SAB) \\parallel AB",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="150" x2="160" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="160" y1="135" x2="215" y2="155" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="50" y1="150" x2="270" y2="195" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="270" y1="195" x2="215" y2="155" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="25" x2="50" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="25" x2="270" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="25" x2="160" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <circle cx="155" cy="80" r="3.5" fill="#dc2626"/><text x="163" y="80" font-size="10" font-weight="black" fill="#dc2626">M</text>
      <!-- Parallel line through M -->
      <line x1="100" y1="87" x2="190" y2="87" stroke="#dc2626" stroke-width="2.6"/>
      <text x="150" y="15" font-size="11" font-weight="bold" text-anchor="middle">S</text>
      <text x="36" y="155" font-size="11">A</text><text x="276" y="200" font-size="11">B</text>
      <text x="222" y="155" font-size="11">C</text><text x="150" y="130" font-size="11">D</text>
      <text x="190" y="65" font-size="11" font-weight="extrabold" fill="#dc2626">Giao tuyến ∥ AB</text>
    </svg>`,
    tikzCode: `% --- BÀI 7 DẠNG 2: GIAO TUYẾN ∥ AB ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (4,0);
  \\coordinate (C) at (3,1); \\coordinate (D) at (1,1);
  \\coordinate (S) at (2,3); \\coordinate (M) at ($(S)!0.5!(D)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\fill[red] (M) circle (1.5pt) node[right] {$M$};
\\end{tikzpicture}`
  },

  // --- DẠNG 2 BÀI 8: CHÓP S.ABCD, M TRUNG ĐIỂM SA, THIẾT DIỆN HÌNH THANG MNRQ ---
  {
    id: "tikz-g11-l12-d2-ex8",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Chóp S.ABCD: Thiết diện hình thang MNRQ qua M song song AB, SC",
    topic: "Hình học không gian - Dạng 2",
    desc: "M là trung điểm SA. Mặt phẳng (α) qua M song song AB và SC cắt các mặt chóp theo các đoạn giao tuyến MN // AB, MP // SC, QR // AB. Thiết diện là hình thang MNRQ.",
    formula: "MN \\parallel QR \\parallel AB \\implies MNRQ \\text{ là hình thang}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="150" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="135" x2="260" y2="185" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="50" y1="150" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="110" y1="195" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="50" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Cross-section MNRQ -->
      <polygon points="105,87 135,110 205,190 145,172" fill="#38bdf8" fill-opacity="0.35" stroke="#0284c7" stroke-width="2.2"/>
      <circle cx="105" cy="87" r="3.5" fill="#0284c7"/><text x="92" y="87" font-size="10" font-weight="black">M</text>
      <circle cx="135" cy="110" r="3.5" fill="#0284c7"/><text x="142" y="112" font-size="10" font-weight="black">N</text>
      <circle cx="205" cy="190" r="3.5" fill="#0284c7"/><text x="212" y="195" font-size="10" font-weight="black">R</text>
      <circle cx="145" cy="172" r="3.5" fill="#0284c7"/><text x="135" y="172" font-size="10" font-weight="black">Q</text>
      <text x="160" y="15" font-size="11" font-weight="bold" text-anchor="middle">S</text>
      <text x="36" y="155" font-size="11">A</text><text x="105" y="210" font-size="11">B</text>
      <text x="268" y="190" font-size="11">C</text><text x="195" y="130" font-size="11">D</text>
      <text x="180" y="60" font-size="11" font-weight="extrabold" fill="#0284c7">Hình thang MNRQ</text>
    </svg>`,
    tikzCode: `% --- BÀI 8 DẠNG 2: HÌNH THANG MNRQ ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (1.2,-1.2);
  \\coordinate (C) at (4.2,-1); \\coordinate (D) at (3,0.2);
  \\coordinate (S) at (2,3); \\coordinate (M) at ($(S)!0.5!(A)$);
  \\coordinate (N) at ($(S)!0.5!(B)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[thick, cyan, fill=cyan!20] (M) -- (N);
\\end{tikzpicture}`
  },

  // --- DẠNG 2 BÀI 9: TỨ DIỆN ABCD, CHU VI THIẾT DIỆN P = 12 + 0.4x ---
  {
    id: "tikz-g11-l12-d2-ex9",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Tứ diện ABCD: Chu vi thiết diện chữ nhật P = 12 + 0.4x (cm)",
    topic: "Hình học không gian - Dạng 2",
    desc: "AB ⊥ CD, AB = 6 cm, CD = 8 cm, AC = 10 cm, AM = x cm. Thiết diện là hình chữ nhật có kích thước MN = 6 - 0.6x và MQ = 0.8x. Chu vi P = 2(MN + MQ) = 12 + 0.4x (cm).",
    formula: "P(x) = 2(MN + MQ) = 12 + 0.4x \\text{ (cm)}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Cross-section rectangle -->
      <polygon points="105,112 145,112 200,172 160,172" fill="#f59e0b" fill-opacity="0.25" stroke="#d97706" stroke-width="2.2"/>
      <circle cx="145" cy="112" r="3.5" fill="#d97706"/><text x="155" y="115" font-size="10" font-weight="bold">M (x)</text>
      <text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <text x="46" y="164" font-size="11">B (6cm)</text><text x="140" y="210" font-size="11" text-anchor="middle">C</text>
      <text x="270" y="154" font-size="11">D (8cm)</text>
      <text x="150" y="145" font-size="11" font-weight="extrabold" fill="#d97706" text-anchor="middle">P = 12 + 0.4x (cm)</text>
    </svg>`,
    tikzCode: `% --- BÀI 9 DẠNG 2: CHU VI THIẾT DIỆN ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (1.5,3); \\coordinate (B) at (0,0.5);
  \\coordinate (C) at (1.2,-0.6); \\coordinate (D) at (3.5,0.2);
  \\coordinate (M) at ($(A)!0.4!(C)$);
  \\draw[dashed] (B) -- (D);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
\\end{tikzpicture}`
  },

  // --- DẠNG 2 BÀI 10: TỨ DIỆN ABCD, AB = CD = a, CHU VI KHÔNG ĐỔI 2a ---
  {
    id: "tikz-g11-l12-d2-ex10",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Tứ diện ABCD, AB = CD = a: Chu vi thiết diện không đổi P = 2a",
    topic: "Hình học không gian - Dạng 2",
    desc: "Khi AB = CD = a, chu vi hình chữ nhật thiết diện là P = 2(MN + MQ) = 2a, là hằng số hoàn toàn không phụ thuộc vào vị trí của điểm M trên cạnh AC.",
    formula: "P = 2(MN + MQ) = 2a = \\text{const}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Cross-section rectangle -->
      <polygon points="105,112 145,112 200,172 160,172" fill="#ec4899" fill-opacity="0.25" stroke="#db2777" stroke-width="2.2"/>
      <circle cx="145" cy="112" r="3.5" fill="#db2777"/><text x="155" y="115" font-size="10" font-weight="bold">M</text>
      <text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <text x="46" y="164" font-size="11">B (a)</text><text x="140" y="210" font-size="11" text-anchor="middle">C</text>
      <text x="270" y="154" font-size="11">D (a)</text>
      <text x="150" y="145" font-size="11" font-weight="extrabold" fill="#db2777" text-anchor="middle">Chu vi không đổi P = 2a</text>
    </svg>`,
    tikzCode: `% --- BÀI 10 DẠNG 2: CHU VI KHÔNG ĐỔI 2a ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (1.5,3); \\coordinate (B) at (0,0.5);
  \\coordinate (C) at (1.2,-0.6); \\coordinate (D) at (3.5,0.2);
  \\coordinate (M) at ($(A)!0.5!(C)$);
  \\draw[dashed] (B) -- (D);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
\\end{tikzpicture}`
  },

  // --- VÍ DỤ 1 DẠNG 3: MÉP TRẦN NHÀ SONG SONG VỚI MẶT SÀN ---
  {
    id: "tikz-g11-l12-d3-ex-ceiling-floor",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Mô hình thực tế: Mép trần nhà song song với mặt sàn phòng học",
    topic: "Hình học không gian - Dạng 3",
    desc: "Mép giao giữa trần nhà và tường bên là đường thẳng d nằm trên trần nhà (P). Vì trần nhà (P) song song với mặt sàn (Q) nên d song song với mặt sàn.",
    formula: "d \\subset (P), \\ (P) \\parallel (Q) \\implies d \\parallel (Q)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Ceiling (P) -->
      <polygon points="60,35 240,35 290,75 110,75" fill="#e0e7ff" stroke="#4338ca" stroke-width="1.8"/>
      <!-- Floor (Q) -->
      <polygon points="60,155 240,155 290,195 110,195" fill="#f1f5f9" stroke="#64748b" stroke-width="1.8"/>
      <!-- Vertical pillar edges -->
      <line x1="60" y1="35" x2="60" y2="155" stroke="#334155" stroke-width="1.5"/>
      <line x1="240" y1="35" x2="240" y2="155" stroke="#334155" stroke-width="1.5"/>
      <line x1="290" y1="75" x2="290" y2="195" stroke="#334155" stroke-width="1.5"/>
      <line x1="110" y1="75" x2="110" y2="195" stroke="#334155" stroke-width="1.5"/>
      <!-- Highlighted ceiling edge d -->
      <line x1="60" y1="35" x2="240" y2="35" stroke="#dc2626" stroke-width="3"/>
      <text x="150" y="27" font-size="11" font-weight="black" fill="#dc2626" text-anchor="middle">Mép trần d // Mặt sàn</text>
      <text x="250" y="48" font-size="11" font-weight="bold" fill="#4338ca">Trần (P)</text>
      <text x="250" y="170" font-size="11" font-weight="bold" fill="#64748b">Sàn (Q)</text>
    </svg>`,
    tikzCode: `% --- VÍ DỤ 1 DẠNG 3: MÉP TRẦN SONG SONG SÀN ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, fill=blue!10] (0,2.5) -- (3,2.5) -- (4,3.2) -- (1,3.2) -- cycle;
  \\draw[thick, fill=gray!10] (0,0) -- (3,0) -- (4,0.7) -- (1,0.7) -- cycle;
  \\draw (0,2.5) -- (0,0) (3,2.5) -- (3,0) (4,3.2) -- (4,0.7) (1,3.2) -- (1,0.7);
  \\draw[very thick, red] (0,2.5) -- (3,2.5) node[midway, above] {$d \\parallel \\text{Sàn}$};
\\end{tikzpicture}`
  },

  // --- VÍ DỤ 2 DẠNG 3: THANH XÀ GỒ NÓC MÁI NHÀ SONG SONG MẶT ĐẤT ---
  {
    id: "tikz-g11-l12-d3-ex-roof-ridge-ground",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Mô hình thực tế: Thanh xà gồ nóc mái nhà song song với mặt đất",
    topic: "Hình học không gian - Dạng 3",
    desc: "Xà gồ nóc là giao tuyến của hai mái nghiêng đối xứng. Do hai bức tường hồi song song và thẳng đứng nên thanh xà gồ song song với mặt đất.",
    formula: "d_{\\text{xà gồ}} \\parallel \\text{Mặt đất}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Ground plane -->
      <polygon points="40,195 240,195 300,160 100,160" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
      <!-- Front gable triangle -->
      <polygon points="70,140 130,70 190,140" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <!-- Back gable triangle -->
      <polygon points="160,110 220,40 280,110" fill="#fef3c7" fill-opacity="0.5" stroke="#d97706" stroke-width="1.5"/>
      <!-- Roof ridge line -->
      <line x1="130" y1="70" x2="220" y2="40" stroke="#dc2626" stroke-width="3"/>
      <text x="180" y="45" font-size="11" font-weight="black" fill="#dc2626">Xà gồ nóc</text>
      <!-- Roof surface lines -->
      <line x1="70" y1="140" x2="160" y2="110" stroke="#334155" stroke-width="1.5"/>
      <line x1="190" y1="140" x2="280" y2="110" stroke="#334155" stroke-width="1.5"/>
      <text x="170" y="210" font-size="11" font-weight="extrabold" fill="#4338ca" text-anchor="middle">Xà gồ nóc song song mặt đất</text>
    </svg>`,
    tikzCode: `% --- VÍ DỤ 2 DẠNG 3: XÀ GỒ NÓC MÁI NHÀ ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick] (0,1) -- (1,2) -- (2,1) -- cycle;
  \\draw[thick] (1.5,1.5) -- (2.5,2.5) -- (3.5,1.5);
  \\draw[very thick, red] (1,2) -- (2.5,2.5) node[midway, above] {Xà gồ nóc};
\\end{tikzpicture}`
  },

  // --- DẠNG 3 BÀI 1: MÉP GIAO TRẦN VÀ TƯỜNG SONG SONG SÀN PHÒNG HỌC ---
  {
    id: "tikz-g11-l12-d3-ex1",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Phòng học: Mép giao trần nhà và tường bên song song sàn phòng",
    topic: "Hình học không gian - Dạng 3",
    desc: "Mép giao giữa trần nhà và tường bên là một đường thẳng d thuộc mặt phẳng trần nhà. Vì trần nhà song song với sàn nhà nên mép giao này song song với sàn phòng học.",
    formula: "d \\subset (P)_{\\text{trần}}, \\ (P) \\parallel (Q)_{\\text{sàn}} \\implies d \\parallel (Q)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="60,35 240,35 290,75 110,75" fill="#e0e7ff" stroke="#4338ca" stroke-width="1.8"/>
      <polygon points="60,155 240,155 290,195 110,195" fill="#f1f5f9" stroke="#64748b" stroke-width="1.8"/>
      <line x1="60" y1="35" x2="60" y2="155" stroke="#334155" stroke-width="1.5"/>
      <line x1="240" y1="35" x2="240" y2="155" stroke="#334155" stroke-width="1.5"/>
      <line x1="290" y1="75" x2="290" y2="195" stroke="#334155" stroke-width="1.5"/>
      <line x1="110" y1="75" x2="110" y2="195" stroke="#334155" stroke-width="1.5"/>
      <line x1="60" y1="35" x2="240" y2="35" stroke="#dc2626" stroke-width="3"/>
      <text x="150" y="27" font-size="11" font-weight="black" fill="#dc2626" text-anchor="middle">Mép trần d // Sàn phòng học</text>
    </svg>`,
    tikzCode: `% --- BÀI 1 DẠNG 3: MÉP TRẦN SONG SONG SÀN ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, fill=blue!10] (0,2.5) -- (3,2.5) -- (4,3.2) -- (1,3.2) -- cycle;
  \\draw[thick, fill=gray!10] (0,0) -- (3,0) -- (4,0.7) -- (1,0.7) -- cycle;
  \\draw[very thick, red] (0,2.5) -- (3,2.5) node[midway, above] {$d \\parallel \\text{Sàn}$};
\\end{tikzpicture}`
  },

  // --- DẠNG 3 BÀI 2: THANH XÀ GỒ NÓC MÁI NHÀ SONG SONG MẶT SÀN ---
  {
    id: "tikz-g11-l12-d3-ex2",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Thanh xà gồ ngang đỉnh mái nhà song song mặt sàn",
    topic: "Hình học không gian - Dạng 3",
    desc: "Khi lắp đặt đúng kỹ thuật, thanh xà gồ nóc nằm ngang và song song với các tường móng, do đó song song với mặt sàn nhà.",
    formula: "d_{\\text{xà gồ}} \\parallel \\text{Mặt sàn}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="70,140 130,70 190,140" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <polygon points="160,110 220,40 280,110" fill="#fef3c7" fill-opacity="0.5" stroke="#d97706" stroke-width="1.5"/>
      <line x1="130" y1="70" x2="220" y2="40" stroke="#dc2626" stroke-width="3"/>
      <text x="180" y="45" font-size="11" font-weight="black" fill="#dc2626">Xà gồ nóc</text>
      <line x1="70" y1="140" x2="160" y2="110" stroke="#334155" stroke-width="1.5"/>
      <line x1="190" y1="140" x2="280" y2="110" stroke="#334155" stroke-width="1.5"/>
      <text x="170" y="200" font-size="11" font-weight="extrabold" fill="#4338ca" text-anchor="middle">Xà gồ nóc song song mặt sàn</text>
    </svg>`,
    tikzCode: `% --- BÀI 2 DẠNG 3: XÀ GỒ NÓC SONG SONG SÀN ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick] (0,1) -- (1,2) -- (2,1) -- cycle;
  \\draw[very thick, red] (1,2) -- (2.5,2.5) node[midway, above] {Xà gồ nóc};
\\end{tikzpicture}`
  },

  // --- DẠNG 3 BÀI 3: RAY TRƯỢT THANG MÁY CẮT VUÔNG GÓC CÁC SÀN TẦNG ---
  {
    id: "tikz-g11-l12-d3-ex3",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Ray trượt thang máy thẳng đứng cắt các mặt sàn tầng",
    topic: "Hình học không gian - Dạng 3",
    desc: "Ray dẫn hướng thẳng đứng cắt các mặt sàn tầng nằm ngang tại các lỗ kỹ thuật thang máy.",
    formula: "d_{\\text{ray}} \\cap (P)_{\\text{tầng}} = \\{H\\}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- 3 Floors -->
      <polygon points="60,60 220,60 270,90 110,90" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
      <polygon points="60,110 220,110 270,140 110,140" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
      <polygon points="60,160 220,160 270,190 110,190" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
      <!-- Vertical guide rail -->
      <line x1="165" y1="20" x2="165" y2="200" stroke="#dc2626" stroke-width="3"/>
      <circle cx="165" cy="75" r="3.5" fill="#dc2626"/>
      <circle cx="165" cy="125" r="3.5" fill="#dc2626"/>
      <circle cx="165" cy="175" r="3.5" fill="#dc2626"/>
      <text x="175" y="30" font-size="11" font-weight="black" fill="#dc2626">Ray trượt thang máy</text>
      <text x="70" y="80" font-size="10">Tầng 3</text><text x="70" y="130" font-size="10">Tầng 2</text><text x="70" y="180" font-size="10">Tầng 1</text>
    </svg>`,
    tikzCode: `% --- BÀI 3 DẠNG 3: RAY THANG MÁY CẮT SÀN ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick] (0,2) -- (3,2); \\draw[thick] (0,1) -- (3,1); \\draw[thick] (0,0) -- (3,0);
  \\draw[very thick, red] (1.5,2.5) -- (1.5,-0.5) node[right] {Ray thẳng đứng};
\\end{tikzpicture}`
  },

  // --- DẠNG 3 BÀI 4: TAY VỊN CẦU THANG SONG SONG DỐC BẢN THANG ---
  {
    id: "tikz-g11-l12-d3-ex4",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Tay vịn cầu thang song song với mặt nghiêng dốc bản thang",
    topic: "Hình học không gian - Dạng 3",
    desc: "Tay vịn cầu thang được thiết kế cách mặt bậc thang một khoảng không đổi, do đó đường tay vịn song song với mặt phẳng nghiêng của bản thang.",
    formula: "d_{\\text{tay vịn}} \\parallel \\text{Bản thang}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Stairs steps -->
      <path d="M 60,180 L 100,180 L 100,150 L 140,150 L 140,120 L 180,120 L 180,90 L 220,90 L 220,60 L 260,60" fill="none" stroke="#64748b" stroke-width="2"/>
      <!-- Inclined concrete slab line -->
      <line x1="60" y1="180" x2="260" y2="60" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="4 2"/>
      <!-- Handrail parallel above -->
      <line x1="60" y1="140" x2="260" y2="20" stroke="#dc2626" stroke-width="3"/>
      <!-- Balusters -->
      <line x1="80" y1="180" x2="80" y2="128" stroke="#94a3b8" stroke-width="1.2"/>
      <line x1="120" y1="150" x2="120" y2="104" stroke="#94a3b8" stroke-width="1.2"/>
      <line x1="160" y1="120" x2="160" y2="80" stroke="#94a3b8" stroke-width="1.2"/>
      <line x1="200" y1="90" x2="200" y2="56" stroke="#94a3b8" stroke-width="1.2"/>
      <text x="180" y="35" font-size="11" font-weight="black" fill="#dc2626">Tay vịn song song dốc thang</text>
    </svg>`,
    tikzCode: `% --- BÀI 4 DẠNG 3: TAY VỊN CẦU THANG ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, blue, dashed] (0,0) -- (3,2) node[right] {Dốc thang};
  \\draw[very thick, red] (0,0.8) -- (3,2.8) node[right] {Tay vịn};
\\end{tikzpicture}`
  },

  // --- DẠNG 3 BÀI 5: ỐNG TI-Ô NƯỚC THỢ XÂY CÂN CHỈNH SONG SONG MẶT NƯỚC TĨNH ---
  {
    id: "tikz-g11-l12-d3-ex5",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Ống ti-ô nước thợ xây: Thanh đòn song song với mặt phẳng ngang",
    topic: "Hình học không gian - Dạng 3",
    desc: "Nguyên lý bình thông nhau: mực nước ở hai đầu ống tự do luôn nằm trên một mặt phẳng nằm ngang. Khi căn thanh đòn cách mực nước bằng nhau ở hai đầu thì thanh đòn song song với mặt phẳng nằm ngang chuẩn.",
    formula: "d_{\\text{thanh}} \\parallel (P)_{\\text{nước tĩnh}}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Water level horizontal dashed -->
      <line x1="50" y1="140" x2="290" y2="140" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="295" y="144" font-size="10" font-weight="bold" fill="#0284c7">Mực nước</text>
      <!-- Clear U-tube with water -->
      <path d="M 70,70 L 70,160 Q 70,180 90,180 L 250,180 Q 270,180 270,160 L 270,70" fill="none" stroke="#64748b" stroke-width="3"/>
      <!-- Water meniscus in tube -->
      <line x1="65" y1="140" x2="75" y2="140" stroke="#0284c7" stroke-width="4"/>
      <line x1="265" y1="140" x2="275" y2="140" stroke="#0284c7" stroke-width="4"/>
      <!-- Wooden beam balanced above -->
      <rect x="50" y="80" width="240" height="10" fill="#d97706" rx="2"/>
      <text x="170" y="70" font-size="11" font-weight="black" fill="#b45309" text-anchor="middle">Thanh ngang // Mặt phẳng ngang chuẩn</text>
      <text x="170" y="205" font-size="11" font-weight="bold" fill="#0284c7" text-anchor="middle">Ống ti-ô nước cân thăng bằng hai đầu</text>
    </svg>`,
    tikzCode: `% --- BÀI 5 DẠNG 3: ỐNG TI-Ô THỢ XÂY ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, blue, dashed] (0,1) -- (4,1) node[right] {Mực nước};
  \\draw[very thick, orange] (0,1.8) -- (4,1.8) node[right] {Thanh đòn};
\\end{tikzpicture}`
  },

  // --- DẠNG 3 BÀI 6: DÂY PHƠI QUẦN ÁO SONG SONG MẶT ĐẤT ---
  {
    id: "tikz-g11-l12-d3-ex6",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Dây phơi quần áo căng ngang song song với mặt đất",
    topic: "Hình học không gian - Dạng 3",
    desc: "Hai cọc thẳng đứng có cùng chiều cao h cắm vuông góc với mặt đất. Đoạn dây phơi nối đỉnh hai cọc tạo thành hình chữ nhật với mặt đất, do đó dây phơi song song với mặt đất.",
    formula: "d_{\\text{dây}} \\parallel \\text{Mặt đất}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Ground line -->
      <polygon points="40,190 240,190 300,160 100,160" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
      <!-- Two vertical posts -->
      <line x1="90" y1="70" x2="90" y2="175" stroke="#334155" stroke-width="4"/>
      <line x1="250" y1="70" x2="250" y2="175" stroke="#334155" stroke-width="4"/>
      <!-- Clothesline -->
      <line x1="90" y1="70" x2="250" y2="70" stroke="#dc2626" stroke-width="2.6"/>
      <!-- Clothes hanging -->
      <rect x="120" y="75" width="30" height="40" fill="#38bdf8" rx="2"/>
      <rect x="180" y="75" width="35" height="45" fill="#f43f5e" rx="2"/>
      <text x="170" y="55" font-size="11" font-weight="black" fill="#dc2626" text-anchor="middle">Dây phơi // Mặt đất</text>
    </svg>`,
    tikzCode: `% --- BÀI 6 DẠNG 3: DÂY PHƠI QUẦN ÁO ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick] (0,0) -- (4,0) node[right] {Mặt đất};
  \\draw[thick] (0.8,0) -- (0.8,2) (3.2,0) -- (3.2,2);
  \\draw[very thick, red] (0.8,2) -- (3.2,2) node[midway, above] {Dây phơi};
\\end{tikzpicture}`
  },

  // --- DẠNG 3 BÀI 7: TẤM PIN MẶT TRỜI TRÊN MÁI NHÀ ---
  {
    id: "tikz-g11-l12-d3-ex7",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Tấm pin năng lượng mặt trời: Mép trên song song mặt phẳng mái",
    topic: "Hình học không gian - Dạng 3",
    desc: "Tấm pin hình chữ nhật có mép trên song song mép dưới. Vì mép dưới tựa sát mặt phẳng mái nhà nên mép trên song song với mặt phẳng mái nhà.",
    formula: "d_{\\text{trên}} \\parallel d_{\\text{dưới}} \\subset (P)_{\\text{mái}} \\implies d_{\\text{trên}} \\parallel (P)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Roof incline plane -->
      <polygon points="50,180 230,180 280,60 100,60" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <!-- Solar panel tilted slightly -->
      <polygon points="90,140 210,140 240,80 120,80" fill="#1e3a8a" stroke="#2563eb" stroke-width="2"/>
      <!-- Grid lines on solar panel -->
      <line x1="150" y1="140" x2="180" y2="80" stroke="#60a5fa" stroke-width="1"/>
      <line x1="105" y1="110" x2="225" y2="110" stroke="#60a5fa" stroke-width="1"/>
      <!-- Highlighted top edge -->
      <line x1="120" y1="80" x2="240" y2="80" stroke="#dc2626" stroke-width="2.6"/>
      <text x="180" y="70" font-size="11" font-weight="black" fill="#dc2626" text-anchor="middle">Mép trên pin // Mái nhà</text>
    </svg>`,
    tikzCode: `% --- BÀI 7 DẠNG 3: TẤM PIN MẶT TRỜI ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, fill=yellow!10] (0,0) -- (3,0) -- (4,2) -- (1,2) -- cycle;
  \\draw[thick, fill=blue!30] (0.8,0.5) -- (2.6,0.5) -- (3.2,1.5) -- (1.4,1.5) -- cycle;
  \\draw[very thick, red] (1.4,1.5) -- (3.2,1.5);
\\end{tikzpicture}`
  },

  // --- DẠNG 3 BÀI 8: LỀU DÃ NGOẠI CHÓP ĐỀU, THANH GIẰNG EF // NỀN ĐẤT ---
  {
    id: "tikz-g11-l12-d3-ex8",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Khung lều chóp đều S.ABCD: Thanh giằng EF = 1.2m ∥ Nền đất",
    topic: "Hình học không gian - Dạng 3",
    desc: "Khung lều chóp tứ giác đều cạnh đáy AB = 2.4m. Thanh giằng EF nối trung điểm SA và SB nên EF // AB và EF = 1/2 AB = 1.2m. Do đó EF // (ABCD).",
    formula: "EF = \\dfrac{1}{2}AB = 1.2\\text{ m}, \\quad EF \\parallel AB \\subset (ABCD) \\implies EF \\parallel (ABCD)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Square base ABCD in perspective -->
      <line x1="50" y1="150" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="135" x2="260" y2="185" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="50" y1="150" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="110" y1="195" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <!-- Apex S -->
      <line x1="160" y1="25" x2="50" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Brace EF on SA and SB -->
      <circle cx="105" cy="87" r="3.5" fill="#dc2626"/><text x="92" y="87" font-size="11" font-weight="black" fill="#dc2626">E</text>
      <circle cx="135" cy="110" r="3.5" fill="#dc2626"/><text x="142" y="112" font-size="11" font-weight="black" fill="#dc2626">F</text>
      <line x1="105" y1="87" x2="135" y2="110" stroke="#dc2626" stroke-width="3"/>
      <text x="160" y="15" font-size="11" font-weight="bold" text-anchor="middle">S</text>
      <text x="36" y="155" font-size="11">A</text><text x="105" y="210" font-size="11">B (2.4m)</text>
      <text x="268" y="190" font-size="11">C</text><text x="195" y="130" font-size="11">D</text>
      <text x="190" y="65" font-size="11" font-weight="extrabold" fill="#dc2626">EF = 1.2m ∥ Nền đất</text>
    </svg>`,
    tikzCode: `% --- BÀI 8 DẠNG 3: LỀU DÃ NGOẠI, THANH GIẰNG EF ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (1.2,-1.2);
  \\coordinate (C) at (4.2,-1); \\coordinate (D) at (3,0.2);
  \\coordinate (S) at (2,3);
  \\coordinate (E) at ($(S)!0.5!(A)$); \\coordinate (F) at ($(S)!0.5!(B)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[very thick, red] (E) -- (F) node[midway, above] {$EF = 1.2\\text{m}$};
\\end{tikzpicture}`
  },

  // --- DẠNG 3 BÀI 9: MÁI LĂNG TRỤ TAM GIÁC, XÀ GỒ PHỤ MN = 3m ---
  {
    id: "tikz-g11-l12-d3-ex9",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Mái nhà lăng trụ ABC.A'B'C': Xà gồ phụ MN = 3m ∥ Mặt đáy",
    topic: "Hình học không gian - Dạng 3",
    desc: "Mái nhà lăng trụ tam giác cân AB = AC = 5m, BC = 6m. Xà gồ phụ MN nối trung điểm AB và AC có độ dài MN = 3m và song song với mặt đáy (BCC'B').",
    formula: "MN = \\dfrac{1}{2}BC = 3\\text{ m}, \\quad MN \\parallel (BCC'B')",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Gable triangle ABC front -->
      <polygon points="100,50 60,170 140,170" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <!-- Ridge line AA' -->
      <line x1="100" y1="50" x2="240" y2="50" stroke="#334155" stroke-width="2"/>
      <!-- Back gable triangle A'B'C' -->
      <polygon points="240,50 200,170 280,170" fill="#fef3c7" fill-opacity="0.5" stroke="#d97706" stroke-width="1.5"/>
      <!-- Eaves lines BB', CC' -->
      <line x1="60" y1="170" x2="200" y2="170" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="170" x2="280" y2="170" stroke="#334155" stroke-width="2"/>
      <!-- Sub-purlin MN on AB and AC -->
      <circle cx="80" cy="110" r="3.5" fill="#dc2626"/><text x="68" y="110" font-size="10" font-weight="black">M</text>
      <circle cx="120" cy="110" r="3.5" fill="#dc2626"/><text x="126" y="110" font-size="10" font-weight="black">N</text>
      <line x1="80" y1="110" x2="120" y2="110" stroke="#dc2626" stroke-width="3"/>
      <text x="100" y="40" font-size="11" font-weight="bold">A</text>
      <text x="50" y="180" font-size="11">B</text><text x="145" y="180" font-size="11">C (6m)</text>
      <text x="190" y="105" font-size="11" font-weight="extrabold" fill="#dc2626">MN = 3m ∥ Đáy (BCC'B')</text>
    </svg>`,
    tikzCode: `% --- BÀI 9 DẠNG 3: MÁI LĂNG TRỤ, XÀ GỒ PHỤ MN ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick] (1,2) -- (0,0) -- (2,0) -- cycle;
  \\draw[thick] (3.5,2) -- (2.5,0) -- (4.5,0) -- cycle;
  \\draw (1,2) -- (3.5,2) (0,0) -- (2.5,0) (2,0) -- (4.5,0);
  \\draw[very thick, red] (0.5,1) -- (1.5,1) node[midway, above] {$MN = 3\\text{m}$};
\\end{tikzpicture}`
  },

  // --- DẠNG 3 BÀI 10: MÁI CHE CHÓP CỤT, CÁP TREO ĐÈN MN // SÀN SÂN KHẤU ---
  {
    id: "tikz-g11-l12-d3-ex10",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l12",
    title: "Mái che chóp cụt: Cáp treo đèn MN ∥ Mặt sàn sân khấu",
    topic: "Hình học không gian - Dạng 3",
    desc: "Hai đáy của mái che hình chóp cụt song song với sàn sân khấu. Cáp treo đèn MN nối 2 cạnh bên đối diện theo cùng tỉ số 1/3 nên song song với các đáy, suy ra MN song song với mặt sàn sân khấu.",
    formula: "\\dfrac{A_1M}{A_1B_1} = \\dfrac{A_2N}{A_2B_2} = \\dfrac{1}{3} \\implies MN \\parallel \\text{Sàn sân khấu}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Truncated pyramid top square -->
      <polygon points="120,40 220,40 245,65 145,65" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <!-- Truncated pyramid bottom square (stage floor) -->
      <polygon points="60,170 240,170 290,205 110,205" fill="#f1f5f9" stroke="#64748b" stroke-width="1.8"/>
      <!-- Lateral edges -->
      <line x1="120" y1="40" x2="60" y2="170" stroke="#334155" stroke-width="2"/>
      <line x1="220" y1="40" x2="240" y2="170" stroke="#334155" stroke-width="2"/>
      <line x1="245" y1="65" x2="290" y2="205" stroke="#334155" stroke-width="2"/>
      <line x1="145" y1="65" x2="110" y2="205" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Cable MN on lateral edges (1/3 from top) -->
      <circle cx="100" cy="83" r="3.5" fill="#dc2626"/><text x="88" y="83" font-size="10" font-weight="black" fill="#dc2626">M</text>
      <circle cx="227" cy="83" r="3.5" fill="#dc2626"/><text x="235" y="83" font-size="10" font-weight="black" fill="#dc2626">N</text>
      <line x1="100" y1="83" x2="227" y2="83" stroke="#dc2626" stroke-width="2.6"/>
      <!-- Hanging lamp -->
      <line x1="163" y1="83" x2="163" y2="110" stroke="#f59e0b" stroke-width="1.5"/>
      <circle cx="163" cy="115" r="5" fill="#f59e0b"/>
      <text x="165" y="70" font-size="11" font-weight="extrabold" fill="#dc2626" text-anchor="middle">Cáp đèn MN // Sàn sân khấu</text>
    </svg>`,
    tikzCode: `% --- BÀI 10 DẠNG 3: MÁI CHE CHÓP CỤT, CÁP ĐÈN MN ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick] (1,2) -- (2.5,2) -- (3,1.5) -- (1.5,1.5) -- cycle;
  \\draw[thick] (0,0) -- (3.5,0) -- (4,-0.5) -- (0.5,-0.5) -- cycle;
  \\draw (1,2) -- (0,0) (2.5,2) -- (3.5,0) (3,1.5) -- (4,-0.5);
  \\draw[very thick, red] (0.7,1.33) -- (2.8,1.33) node[midway, above] {$MN \\parallel \\text{Sàn}$};
\\end{tikzpicture}`
  }
  ,
  // ==========================================================================
  // BÀI 13: HAI MẶT PHẲNG SONG SONG (39 HÌNH VẼ CHUẨN ĐỀ BÀI)
  // ==========================================================================
// --- 1. LÝ THUYẾT: ĐỊNH LÝ DẤU HIỆU NHẬN BIẾT HAI MẶT PHẲNG SONG SONG ---
  {
    id: "tikz-g11-l13-theory-criteria",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Dấu hiệu nhận biết: (P) chứa a, b cắt nhau cùng song song (Q) ⇒ (P) ∥ (Q)",
    topic: "Hình học không gian - Lý thuyết Bài 13",
    desc: "Nếu mặt phẳng (P) chứa hai đường thẳng cắt nhau a, b và hai đường thẳng này cùng song song với mặt phẳng (Q) thì (P) // (Q).",
    formula: "\\begin{cases} a, b \\subset (P), \\ a \\cap b = \\{I\\} \\\\ a \\parallel (Q), \\ b \\parallel (Q) \\end{cases} \\implies (P) \\parallel (Q)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Upper plane (P) -->
      <polygon points="50,45 230,45 290,95 110,95" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
      <text x="65" y="65" font-size="12" font-weight="black" fill="#4338ca">(P)</text>
      <!-- Two intersecting lines a, b in (P) -->
      <line x1="90" y1="80" x2="250" y2="60" stroke="#dc2626" stroke-width="2.2"/>
      <line x1="120" y1="50" x2="220" y2="90" stroke="#dc2626" stroke-width="2.2"/>
      <circle cx="170" cy="70" r="3" fill="#dc2626"/><text x="175" y="68" font-size="10" font-weight="bold" fill="#dc2626">I</text>
      <text x="255" y="63" font-size="11" font-weight="black" fill="#dc2626">a</text>
      <text x="225" y="95" font-size="11" font-weight="black" fill="#dc2626">b</text>
      <!-- Lower plane (Q) -->
      <polygon points="50,145 230,145 290,195 110,195" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
      <text x="65" y="165" font-size="12" font-weight="black" fill="#15803d">(Q)</text>
      <!-- Corresponding parallel lines a', b' in (Q) -->
      <line x1="90" y1="180" x2="250" y2="160" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4 2"/>
      <line x1="120" y1="150" x2="220" y2="190" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4 2"/>
      <text x="170" y="27" font-size="11" font-weight="extrabold" fill="#4338ca" text-anchor="middle">a ∩ b = {I}, a // (Q), b // (Q) ⇒ (P) ∥ (Q)</text>
    </svg>`,
    tikzCode: `% --- LÝ THUYẾT: DẤU HIỆU NHẬN BIẾT (P) // (Q) ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, indigo, fill=indigo!10] (0,2) -- (3.5,2) -- (4.5,3) -- (1,3) -- cycle;
  \\draw[thick, green!60!black, fill=green!10] (0,0) -- (3.5,0) -- (4.5,1) -- (1,1) -- cycle;
  \\draw[thick, red] (0.8,2.3) -- (3.8,2.7) node[right] {$a$};
  \\draw[thick, red] (1.2,2.8) -- (3.2,2.2) node[right] {$b$};
  \\node at (0.4,2.3) {$(P)$}; \\node at (0.4,0.3) {$(Q)$};
\\end{tikzpicture}`
  },

  // --- 2. LÝ THUYẾT: TÍNH CHẤT GIAO TUYẾN SONG SONG CỦA HAI MẶT PHẲNG SONG SONG ---
  {
    id: "tikz-g11-l13-theory-intersections",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Tính chất: (P) ∥ (Q), (R) cắt (P), (Q) tại a, b ⇒ a ∥ b",
    topic: "Hình học không gian - Lý thuyết Bài 13",
    desc: "Nếu hai mặt phẳng song song bị cắt bởi một mặt phẳng thứ ba thì hai giao tuyến của chúng song song với nhau.",
    formula: "\\begin{cases} (P) \\parallel (Q) \\\\ (R) \\cap (P) = a \\\\ (R) \\cap (Q) = b \\end{cases} \\implies a \\parallel b",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Upper plane (P) -->
      <polygon points="50,40 210,40 270,85 110,85" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
      <text x="65" y="58" font-size="11" font-weight="black" fill="#1d4ed8">(P)</text>
      <!-- Lower plane (Q) -->
      <polygon points="50,140 210,140 270,185 110,185" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
      <text x="65" y="158" font-size="11" font-weight="black" fill="#1d4ed8">(Q)</text>
      <!-- Cutting plane (R) oblique -->
      <polygon points="120,25 240,25 200,200 80,200" fill="#fdf2f8" fill-opacity="0.45" stroke="#db2777" stroke-width="1.8"/>
      <text x="245" y="35" font-size="11" font-weight="bold" fill="#be185d">(R)</text>
      <!-- Intersection lines a and b -->
      <line x1="110" y1="58" x2="230" y2="58" stroke="#dc2626" stroke-width="2.8"/>
      <text x="236" y="62" font-size="11" font-weight="black" fill="#dc2626">a = (R) ∩ (P)</text>
      <line x1="90" y1="158" x2="210" y2="158" stroke="#dc2626" stroke-width="2.8"/>
      <text x="216" y="162" font-size="11" font-weight="black" fill="#dc2626">b = (R) ∩ (Q)</text>
      <text x="170" y="210" font-size="11" font-weight="extrabold" fill="#dc2626" text-anchor="middle">(P) // (Q) ⇒ Hai giao tuyến a ∥ b</text>
    </svg>`,
    tikzCode: `% --- LÝ THUYẾT: GIAO TUYẾN a // b ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, blue, fill=blue!5] (0,2) -- (3,2) -- (4,2.8) -- (1,2.8) -- cycle;
  \\draw[thick, blue, fill=blue!5] (0,0) -- (3,0) -- (4,0.8) -- (1,0.8) -- cycle;
  \\draw[very thick, red] (0.8,2.4) -- (3.5,2.4) node[right] {$a$};
  \\draw[very thick, red] (0.8,0.4) -- (3.5,0.4) node[right] {$b \\parallel a$};
\\end{tikzpicture}`
  },

  // --- 3. LÝ THUYẾT: ĐỊNH LÝ THALÈS KHÔNG GIAN & HÌNH LĂNG TRỤ ---
  {
    id: "tikz-g11-l13-theory-thales-prism",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Định lý Thalès trong không gian & Lăng trụ tam giác ABC.A'B'C'",
    topic: "Hình học không gian - Lý thuyết Bài 13",
    desc: "1. Định lý Thalès: Ba mặt phẳng song song chắn trên hai cát tuyến các đoạn thẳng tương ứng tỉ lệ. 2. Hình lăng trụ: hai mặt đáy song song, các cạnh bên song song và bằng nhau.",
    formula: "\\dfrac{AB}{A'B'} = \\dfrac{BC}{B'C'} = \\dfrac{AC}{A'C'}, \\quad (ABC) \\parallel (A'B'C')",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Prism ABC.A'B'C' -->
      <polygon points="100,50 60,80 150,80" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
      <polygon points="100,160 60,190 150,190" fill="#e0e7ff" fill-opacity="0.5" stroke="#4f46e5" stroke-width="1.8"/>
      <!-- Lateral edges -->
      <line x1="100" y1="50" x2="100" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="60" y1="80" x2="60" y2="190" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="80" x2="150" y2="190" stroke="#334155" stroke-width="2"/>
      <!-- Labels for prism -->
      <text x="100" y="42" font-size="10" font-weight="bold">A</text>
      <text x="48" y="82" font-size="10">B</text><text x="156" y="82" font-size="10">C</text>
      <text x="100" y="155" font-size="10" font-weight="bold">A'</text>
      <text x="48" y="195" font-size="10">B'</text><text x="156" y="195" font-size="10">C'</text>
      <!-- Right side: 3 parallel planes Thalès -->
      <polygon points="190,40 290,40 330,65 230,65" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
      <polygon points="190,100 290,100 330,125 230,125" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
      <polygon points="190,160 290,160 330,185 230,185" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
      <!-- Two secant lines d1, d2 -->
      <line x1="225" y1="20" x2="225" y2="200" stroke="#dc2626" stroke-width="2"/>
      <line x1="285" y1="20" x2="270" y2="200" stroke="#2563eb" stroke-width="2"/>
      <circle cx="225" cy="52" r="2.5" fill="#dc2626"/><circle cx="225" cy="112" r="2.5" fill="#dc2626"/><circle cx="225" cy="172" r="2.5" fill="#dc2626"/>
      <circle cx="283" cy="52" r="2.5" fill="#2563eb"/><circle cx="278" cy="112" r="2.5" fill="#2563eb"/><circle cx="272" cy="172" r="2.5" fill="#2563eb"/>
      <text x="215" y="212" font-size="10" font-weight="bold" fill="#dc2626">d₁</text>
      <text x="270" y="212" font-size="10" font-weight="bold" fill="#2563eb">d₂</text>
      <text x="170" y="15" font-size="11" font-weight="extrabold" fill="#4338ca" text-anchor="middle">Lăng trụ & Định lý Thalès không gian</text>
    </svg>`,
    tikzCode: `% --- LÝ THUYẾT: THALÈS & LĂNG TRỤ ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick] (0,2) -- (0.8,2.5) -- (1.5,2) -- cycle;
  \\draw[thick] (0,0) -- (0.8,0.5) -- (1.5,0) -- cycle;
  \\draw (0,2) -- (0,0) (0.8,2.5) -- (0.8,0.5) (1.5,2) -- (1.5,0);
\\end{tikzpicture}`
  },

  // --- VÍ DỤ 1 DẠNG 1: CHÓP S.ABCD, (MNP) // (ABCD) ---
  {
    id: "tikz-g11-l13-d1-ex-mnp-abcd",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Chóp S.ABCD: MN ∥ AB, NP ∥ BC ⇒ (MNP) ∥ (ABCD)",
    topic: "Hình học không gian - Dạng 1",
    desc: "M, N, P là trung điểm SA, SB, SC. MN // AB ⊂ (ABCD) và NP // BC ⊂ (ABCD). Hai đường thẳng cắt nhau MN và NP cùng song song với đáy nên (MNP) // (ABCD).",
    formula: "MN \\parallel AB, \\ NP \\parallel BC \\implies (MNP) \\parallel (ABCD)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="150" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="135" x2="260" y2="185" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="50" y1="150" x2="110" y2="195" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="110" y1="195" x2="260" y2="185" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="160" y1="25" x2="50" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Midpoints M, N, P, Q and plane MNPQ -->
      <polygon points="105,87 135,110 210,105 175,80" fill="#06b6d4" fill-opacity="0.35" stroke="#0891b2" stroke-width="2"/>
      <circle cx="105" cy="87" r="3.5" fill="#0891b2"/><text x="94" y="87" font-size="10" font-weight="black" fill="#0891b2">M</text>
      <circle cx="135" cy="110" r="3.5" fill="#0891b2"/><text x="135" y="123" font-size="10" font-weight="black" fill="#0891b2">N</text>
      <circle cx="210" cy="105" r="3.5" fill="#0891b2"/><text x="218" y="105" font-size="10" font-weight="black" fill="#0891b2">P</text>
      <text x="160" y="15" font-size="11" font-weight="bold" text-anchor="middle">S</text>
      <text x="36" y="155" font-size="11">A</text><text x="105" y="210" font-size="11">B</text>
      <text x="268" y="190" font-size="11">C</text><text x="195" y="130" font-size="11">D</text>
      <text x="180" y="60" font-size="11" font-weight="extrabold" fill="#0891b2">(MNP) ∥ (ABCD)</text>
    </svg>`,
    tikzCode: `% --- VÍ DỤ 1 DẠNG 1: (MNP) // (ABCD) ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (1.2,-1.2);
  \\coordinate (C) at (4.2,-1); \\coordinate (D) at (3,0.2);
  \\coordinate (S) at (2,3);
  \\coordinate (M) at ($(S)!0.5!(A)$); \\coordinate (N) at ($(S)!0.5!(B)$);
  \\coordinate (P) at ($(S)!0.5!(C)$); \\coordinate (Q) at ($(S)!0.5!(D)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D) (M) -- (Q) -- (P);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[thick, cyan, fill=cyan!20] (M) -- (N) -- (P) -- (Q) -- cycle;
\\end{tikzpicture}`
  },

  // --- VÍ DỤ 2 DẠNG 1: HÌNH HỘP ABCD.A'B'C'D', (BDA') // (B'D'C) ---
  {
    id: "tikz-g11-l13-d1-ex-box-bda-bdc",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Hình hộp: Mặt phẳng (BDA') song song mặt phẳng (B'D'C)",
    topic: "Hình học không gian - Dạng 1",
    desc: "BD // B'D' ⊂ (B'D'C) và BA' // CD' ⊂ (B'D'C). Hai đường thẳng cắt nhau BD và BA' trong (BDA') cùng song song với (B'D'C) nên (BDA') // (B'D'C).",
    formula: "BD \\parallel B'D', \\ BA' \\parallel CD' \\implies (BDA') \\parallel (B'D'C)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Box ABCD.A'B'C'D' -->
      <!-- Bottom base A(60,170), B(150,195), C(250,180), D(160,155) -->
      <line x1="60" y1="170" x2="160" y2="155" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="160" y1="155" x2="250" y2="180" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="170" x2="150" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="195" x2="250" y2="180" stroke="#334155" stroke-width="2"/>
      <!-- Top base A'(60,70), B'(150,95), C'(250,80), D'(160,55) -->
      <polygon points="60,70 150,95 250,80 160,55" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
      <!-- Lateral edges -->
      <line x1="60" y1="70" x2="60" y2="170" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="95" x2="150" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="250" y1="80" x2="250" y2="180" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="55" x2="160" y2="155" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Triangle BDA' (blue) -->
      <line x1="150" y1="195" x2="160" y2="155" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="4 2"/>
      <line x1="60" y1="70" x2="150" y2="195" stroke="#2563eb" stroke-width="2.4"/>
      <line x1="60" y1="70" x2="160" y2="155" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 2"/>
      <!-- Triangle B'D'C (red) -->
      <line x1="150" y1="95" x2="160" y2="55" stroke="#dc2626" stroke-width="2.4"/>
      <line x1="150" y1="95" x2="250" y2="180" stroke="#dc2626" stroke-width="2.4"/>
      <line x1="160" y1="55" x2="250" y2="180" stroke="#dc2626" stroke-width="2.4"/>
      <!-- Labels -->
      <text x="48" y="175" font-size="10">A</text><text x="145" y="210" font-size="10">B</text>
      <text x="258" y="185" font-size="10">C</text><text x="165" y="152" font-size="10">D</text>
      <text x="48" y="70" font-size="10" font-weight="bold" fill="#2563eb">A'</text>
      <text x="145" y="90" font-size="10" font-weight="bold" fill="#dc2626">B'</text>
      <text x="258" y="75" font-size="10">C'</text>
      <text x="165" y="50" font-size="10" font-weight="bold" fill="#dc2626">D'</text>
      <text x="160" y="30" font-size="11" font-weight="extrabold" fill="#4338ca" text-anchor="middle">(BDA') ∥ (B'D'C)</text>
    </svg>`,
    tikzCode: `% --- VÍ DỤ 2 DẠNG 1: (BDA') // (B'D'C) ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (2,-0.5);
  \\coordinate (C) at (4,0); \\coordinate (D) at (2,0.5);
  \\coordinate (A') at (0,2); \\coordinate (B') at (2,1.5);
  \\coordinate (C') at (4,2); \\coordinate (D') at (2,2.5);
  \\draw[dashed] (A) -- (D) -- (C) (D) -- (D') (B) -- (D) (A') -- (D);
  \\draw (A) -- (B) -- (C) (A) -- (A') (B) -- (B') (C) -- (C');
  \\draw (A') -- (B') -- (C') -- (D') -- cycle;
  \\draw[very thick, blue] (A') -- (B);
  \\draw[very thick, red] (B') -- (D') -- (C) -- cycle;
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 1: DẤU HIỆU NHẬN BIẾT HAI MẶT PHẲNG SONG SONG ---
  {
    id: "tikz-g11-l13-d1-ex1",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Dấu hiệu nhận biết hai mặt phẳng song song: a ∩ b = {I}",
    topic: "Hình học không gian - Dạng 1",
    desc: "Mặt phẳng (P) chứa hai đường thẳng cắt nhau a và b. Nếu cả a và b cùng song song với (Q) thì (P) // (Q).",
    formula: "a, b \\subset (P), \\ a \\cap b = \\{I\\}, \\ a \\parallel (Q), \\ b \\parallel (Q) \\implies (P) \\parallel (Q)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,45 230,45 290,95 110,95" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
      <text x="65" y="65" font-size="12" font-weight="black" fill="#4338ca">(P)</text>
      <line x1="90" y1="80" x2="250" y2="60" stroke="#dc2626" stroke-width="2.2"/>
      <line x1="120" y1="50" x2="220" y2="90" stroke="#dc2626" stroke-width="2.2"/>
      <circle cx="170" cy="70" r="3" fill="#dc2626"/><text x="175" y="68" font-size="10" font-weight="bold" fill="#dc2626">I</text>
      <polygon points="50,145 230,145 290,195 110,195" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
      <text x="65" y="165" font-size="12" font-weight="black" fill="#15803d">(Q)</text>
      <text x="170" y="25" font-size="11" font-weight="extrabold" fill="#4338ca" text-anchor="middle">a ∩ b = {I}, a // (Q), b // (Q) ⇒ (P) ∥ (Q)</text>
    </svg>`,
    tikzCode: `% --- BÀI 1 DẠNG 1: DẤU HIỆU NHẬN BIẾT ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, indigo, fill=indigo!10] (0,2) -- (3.5,2) -- (4.5,3) -- (1,3) -- cycle;
  \\draw[thick, green!60!black, fill=green!10] (0,0) -- (3.5,0) -- (4.5,1) -- (1,1) -- cycle;
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 2: DUY NHẤT MỘT MẶT PHẲNG QUA M SONG SONG (P) ---
  {
    id: "tikz-g11-l13-d1-ex2",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Qua điểm M ngoài (P): Có duy nhất một mặt phẳng song song với (P)",
    topic: "Hình học không gian - Dạng 1",
    desc: "Tính chất cơ bản: Qua một điểm M không thuộc mặt phẳng (P), có một và chỉ một mặt phẳng (Q) song song với mặt phẳng (P).",
    formula: "\\forall M \\notin (P), \\ \\exists ! (Q) \\text{ sao cho } M \\in (Q) \\text{ và } (Q) \\parallel (P)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,145 230,145 290,195 110,195" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>
      <text x="65" y="165" font-size="12" font-weight="black" fill="#1d4ed8">(P)</text>
      <!-- Unique Plane (Q) -->
      <polygon points="50,55 230,55 290,105 110,105" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
      <text x="65" y="75" font-size="12" font-weight="black" fill="#15803d">(Q) ∥ (P)</text>
      <circle cx="170" cy="80" r="4" fill="#dc2626"/><text x="178" y="82" font-size="12" font-weight="black" fill="#dc2626">M</text>
      <text x="170" y="35" font-size="11" font-weight="extrabold" fill="#15803d" text-anchor="middle">Mặt phẳng (Q) qua M song song (P) là DUY NHẤT</text>
    </svg>`,
    tikzCode: `% --- BÀI 2 DẠNG 1: DUY NHẤT (Q) QUA M // (P) ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, blue, fill=blue!5] (0,0) -- (3.5,0) -- (4.5,1) -- (1,1) -- cycle;
  \\draw[thick, green!60!black, fill=green!5] (0,1.8) -- (3.5,1.8) -- (4.5,2.8) -- (1,2.8) -- cycle;
  \\fill[red] (2.2,2.3) circle (2pt) node[right] {$M$};
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 3: TÍNH CHẤT BẮC CẦU CỦA HAI MẶT PHẲNG SONG SONG ---
  {
    id: "tikz-g11-l13-d1-ex3",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Tính chất bắc cầu: (P) ∥ (R) và (Q) ∥ (R) ⇒ (P) ∥ (Q)",
    topic: "Hình học không gian - Dạng 1",
    desc: "Hai mặt phẳng phân biệt (P) và (Q) cùng song song với một mặt phẳng thứ ba (R) thì song song với nhau.",
    formula: "(P) \\parallel (R) \\text{ và } (Q) \\parallel (R) \\implies (P) \\parallel (Q)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,30 230,30 290,70 110,70" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
      <text x="65" y="48" font-size="11" font-weight="black" fill="#1d4ed8">(P)</text>
      <polygon points="50,90 230,90 290,130 110,130" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
      <text x="65" y="108" font-size="11" font-weight="black" fill="#15803d">(Q)</text>
      <polygon points="50,150 230,150 290,190 110,190" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <text x="65" y="168" font-size="11" font-weight="black" fill="#b45309">(R)</text>
      <text x="170" y="210" font-size="11" font-weight="extrabold" fill="#4338ca" text-anchor="middle">(P) // (R) &amp; (Q) // (R) ⇒ (P) ∥ (Q)</text>
    </svg>`,
    tikzCode: `% --- BÀI 3 DẠNG 1: TÍNH CHẤT BẮC CẦU ---
\\begin{tikzpicture}[scale=1]
  \\draw[thick, blue, fill=blue!5] (0,2) -- (3,2) -- (4,2.7) -- (1,2.7) -- cycle;
  \\draw[thick, green!60!black, fill=green!5] (0,1) -- (3,1) -- (4,1.7) -- (1,1.7) -- cycle;
  \\draw[thick, orange, fill=orange!5] (0,0) -- (3,0) -- (4,0.7) -- (1,0.7) -- cycle;
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 4: CHÓP S.ABCD, M, N, P TRUNG ĐIỂM SA, SB, SC ⇒ (MNP) // (ABCD) ---
  {
    id: "tikz-g11-l13-d1-ex4",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Chóp S.ABCD: M, N, P là trung điểm ⇒ (MNP) ∥ (ABCD)",
    topic: "Hình học không gian - Dạng 1",
    desc: "M, N, P là trung điểm SA, SB, SC. MN // AB và NP // BC. Do đó mặt phẳng (MNP) chứa hai đường thẳng cắt nhau cùng song song đáy nên (MNP) // (ABCD).",
    formula: "MN \\parallel AB, \\ NP \\parallel BC \\implies (MNP) \\parallel (ABCD)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="150" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="135" x2="260" y2="185" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="50" y1="150" x2="110" y2="195" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="110" y1="195" x2="260" y2="185" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="160" y1="25" x2="50" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <polygon points="105,87 135,110 210,105 175,80" fill="#06b6d4" fill-opacity="0.35" stroke="#0891b2" stroke-width="2"/>
      <circle cx="105" cy="87" r="3.5" fill="#0891b2"/><text x="94" y="87" font-size="10" font-weight="black" fill="#0891b2">M</text>
      <circle cx="135" cy="110" r="3.5" fill="#0891b2"/><text x="135" y="123" font-size="10" font-weight="black" fill="#0891b2">N</text>
      <circle cx="210" cy="105" r="3.5" fill="#0891b2"/><text x="218" y="105" font-size="10" font-weight="black" fill="#0891b2">P</text>
      <text x="160" y="15" font-size="11" font-weight="bold" text-anchor="middle">S</text>
      <text x="36" y="155" font-size="11">A</text><text x="105" y="210" font-size="11">B</text>
      <text x="268" y="190" font-size="11">C</text><text x="195" y="130" font-size="11">D</text>
      <text x="180" y="60" font-size="11" font-weight="extrabold" fill="#0891b2">(MNP) ∥ (ABCD)</text>
    </svg>`,
    tikzCode: `% --- BÀI 4 DẠNG 1: (MNP) // (ABCD) ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (1.2,-1.2);
  \\coordinate (C) at (4.2,-1); \\coordinate (D) at (3,0.2);
  \\coordinate (S) at (2,3);
  \\coordinate (M) at ($(S)!0.5!(A)$); \\coordinate (N) at ($(S)!0.5!(B)$);
  \\coordinate (P) at ($(S)!0.5!(C)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[thick, cyan, fill=cyan!20] (M) -- (N) -- (P) -- cycle;
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 5: TỨ DIỆN ABCD, TRUNG ĐIỂM CÁC CẠNH ---
  {
    id: "tikz-g11-l13-d1-ex5",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Tứ diện ABCD: Mặt phẳng qua các trung điểm song song cặp cạnh đối",
    topic: "Hình học không gian - Dạng 1",
    desc: "M, N, P, Q lần lượt là trung điểm của AB, BC, CD, DA. Tứ giác MNPQ là hình bình hành song song với cả AC và BD.",
    formula: "MN \\parallel PQ \\parallel AC, \\quad MQ \\parallel NP \\parallel BD",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <polygon points="105,95 100,177 200,172 205,90" fill="#a78bfa" fill-opacity="0.3" stroke="#7c3aed" stroke-width="2"/>
      <circle cx="105" cy="95" r="3" fill="#7c3aed"/><text x="92" y="95" font-size="10">M</text>
      <circle cx="100" cy="177" r="3" fill="#7c3aed"/><text x="88" y="185" font-size="10">N</text>
      <circle cx="200" cy="172" r="3" fill="#7c3aed"/><text x="208" y="180" font-size="10">P</text>
      <circle cx="205" cy="90" r="3" fill="#7c3aed"/><text x="215" y="90" font-size="10">Q</text>
      <text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <text x="46" y="164" font-size="11">B</text><text x="140" y="210" font-size="11" text-anchor="middle">C</text><text x="270" y="154" font-size="11">D</text>
      <text x="150" y="140" font-size="11" font-weight="extrabold" fill="#7c3aed" text-anchor="middle">MNPQ là hình bình hành</text>
    </svg>`,
    tikzCode: `% --- BÀI 5 DẠNG 1: TỨ DIỆN, MNPQ HÌNH BÌNH HÀNH ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (1.5,3); \\coordinate (B) at (0,0.5);
  \\coordinate (C) at (1.2,-0.6); \\coordinate (D) at (3.5,0.2);
  \\coordinate (M) at ($(A)!0.5!(B)$); \\coordinate (N) at ($(B)!0.5!(C)$);
  \\coordinate (P) at ($(C)!0.5!(D)$); \\coordinate (Q) at ($(A)!0.5!(D)$);
  \\draw[dashed] (B) -- (D);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[thick, purple, fill=purple!20] (M) -- (N) -- (P) -- (Q) -- cycle;
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 6: TỨ DIỆN ABCD, TRỌNG TÂM G1, G2, G3 ⇒ (G1G2G3) // (BCD) ---
  {
    id: "tikz-g11-l13-d1-ex6",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Tứ diện ABCD: G₁, G₂, G₃ là trọng tâm ⇒ (G₁G₂G₃) ∥ (BCD)",
    topic: "Hình học không gian - Dạng 1",
    desc: "G₁, G₂, G₃ là trọng tâm các tam giác ABC, ACD, ADB. Tỉ số AG₁/AM = AG₂/AN = AG₃/AP = 2/3 ⇒ G₁G₂ // MN ⊂ (BCD) và G₂G₃ // NP ⊂ (BCD). Do đó (G₁G₂G₃) // (BCD).",
    formula: "\\dfrac{AG_1}{AM} = \\dfrac{AG_2}{AN} = \\dfrac{AG_3}{AP} = \\dfrac{2}{3} \\implies (G_1G_2G_3) \\parallel (BCD)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Plane G1G2G3 (purple) -->
      <polygon points="117,128 170,123 150,105" fill="#a855f7" fill-opacity="0.35" stroke="#9333ea" stroke-width="2"/>
      <circle cx="117" cy="128" r="3" fill="#9333ea"/><text x="103" y="132" font-size="10" font-weight="bold" fill="#9333ea">G₁</text>
      <circle cx="170" cy="123" r="3" fill="#9333ea"/><text x="178" y="125" font-size="10" font-weight="bold" fill="#9333ea">G₂</text>
      <circle cx="150" cy="105" r="3" fill="#9333ea"/><text x="145" y="98" font-size="10" font-weight="bold" fill="#9333ea">G₃</text>
      <text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <text x="46" y="164" font-size="11">B</text><text x="140" y="210" font-size="11" text-anchor="middle">C</text><text x="270" y="154" font-size="11">D</text>
      <text x="180" y="65" font-size="11" font-weight="extrabold" fill="#9333ea">(G₁G₂G₃) ∥ (BCD)</text>
    </svg>`,
    tikzCode: `% --- BÀI 6 DẠNG 1: (G1G2G3) // (BCD) ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (1.5,3); \\coordinate (B) at (0,0.5);
  \\coordinate (C) at (1.2,-0.6); \\coordinate (D) at (3.5,0.2);
  \\coordinate (M) at ($(B)!0.5!(C)$); \\coordinate (N) at ($(C)!0.5!(D)$);
  \\coordinate (P) at ($(B)!0.5!(D)$);
  \\coordinate (G1) at ($(A)!0.67!(M)$); \\coordinate (G2) at ($(A)!0.67!(N)$);
  \\coordinate (G3) at ($(A)!0.67!(P)$);
  \\draw[dashed] (B) -- (D);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[thick, purple, fill=purple!20] (G1) -- (G2) -- (G3) -- cycle;
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 7: HÌNH HỘP ABCD.A'B'C'D', (BDA') // (B'D'C) ---
  {
    id: "tikz-g11-l13-d1-ex7",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Hình hộp ABCD.A'B'C'D': (BDA') ∥ (B'D'C)",
    topic: "Hình học không gian - Dạng 1",
    desc: "Tứ giác BDD'B' là hình bình hành ⇒ BD // B'D'. Tứ giác A'BCD' là hình bình hành ⇒ BA' // CD'. Hai đường thẳng cắt nhau trong (BDA') cùng song song với (B'D'C) nên (BDA') // (B'D'C).",
    formula: "BD \\parallel B'D', \\ BA' \\parallel CD' \\implies (BDA') \\parallel (B'D'C)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="170" x2="160" y2="155" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="160" y1="155" x2="250" y2="180" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="170" x2="150" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="195" x2="250" y2="180" stroke="#334155" stroke-width="2"/>
      <polygon points="60,70 150,95 250,80 160,55" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
      <line x1="60" y1="70" x2="60" y2="170" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="95" x2="150" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="250" y1="80" x2="250" y2="180" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="55" x2="160" y2="155" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="150" y1="195" x2="160" y2="155" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="4 2"/>
      <line x1="60" y1="70" x2="150" y2="195" stroke="#2563eb" stroke-width="2.4"/>
      <line x1="60" y1="70" x2="160" y2="155" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 2"/>
      <line x1="150" y1="95" x2="160" y2="55" stroke="#dc2626" stroke-width="2.4"/>
      <line x1="150" y1="95" x2="250" y2="180" stroke="#dc2626" stroke-width="2.4"/>
      <line x1="160" y1="55" x2="250" y2="180" stroke="#dc2626" stroke-width="2.4"/>
      <text x="48" y="175" font-size="10">A</text><text x="145" y="210" font-size="10">B</text>
      <text x="258" y="185" font-size="10">C</text><text x="165" y="152" font-size="10">D</text>
      <text x="48" y="70" font-size="10" font-weight="bold" fill="#2563eb">A'</text>
      <text x="145" y="90" font-size="10" font-weight="bold" fill="#dc2626">B'</text>
      <text x="258" y="75" font-size="10">C'</text><text x="165" y="50" font-size="10" font-weight="bold" fill="#dc2626">D'</text>
      <text x="160" y="30" font-size="11" font-weight="extrabold" fill="#4338ca" text-anchor="middle">(BDA') ∥ (B'D'C)</text>
    </svg>`,
    tikzCode: `% --- BÀI 7 DẠNG 1: (BDA') // (B'D'C) ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (2,-0.5);
  \\coordinate (C) at (4,0); \\coordinate (D) at (2,0.5);
  \\coordinate (A') at (0,2); \\coordinate (B') at (2,1.5);
  \\coordinate (C') at (4,2); \\coordinate (D') at (2,2.5);
  \\draw[dashed] (A) -- (D) -- (C) (D) -- (D') (B) -- (D) (A') -- (D);
  \\draw (A) -- (B) -- (C) (A) -- (A') (B) -- (B') (C) -- (C');
  \\draw (A') -- (B') -- (C') -- (D') -- cycle;
  \\draw[very thick, blue] (A') -- (B);
  \\draw[very thick, red] (B') -- (D') -- (C) -- cycle;
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 8: HAI HÌNH BÌNH HÀNH ABCD VÀ ABEF, TỈ SỐ 1/3, MN // (CDEF) ---
  {
    id: "tikz-g11-l13-d1-ex8",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Hai hình bình hành ABCD và ABEF: MN ∥ (CDEF)",
    topic: "Hình học không gian - Dạng 1",
    desc: "M ∈ AC, N ∈ BF với AM/AC = BN/BF = 1/3. Kẻ MM' // AB (M' ∈ BC) và NN' // AB (N' ∈ BE). Mặt phẳng (MM'N'N) // (CDEF) chứa MN nên MN // (CDEF).",
    formula: "MN \\subset (MM'N'N) \\parallel (CDEF) \\implies MN \\parallel (CDEF)",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <polygon points="120,40 250,40 200,105 70,105" fill="#fef3c7" fill-opacity="0.4" stroke="#d97706" stroke-width="1.8"/>
      <polygon points="70,105 200,105 260,175 130,175" fill="#eff6ff" fill-opacity="0.4" stroke="#3b82f6" stroke-width="1.8"/>
      <line x1="70" y1="105" x2="200" y2="105" stroke="#334155" stroke-width="2.4"/>
      <!-- Diagonal AC in ABCD -->
      <line x1="70" y1="105" x2="260" y2="175" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
      <!-- Diagonal BF in ABEF -->
      <line x1="200" y1="105" x2="120" y2="40" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
      <!-- M on AC, N on BF (1/3) -->
      <circle cx="133" cy="128" r="3.5" fill="#dc2626"/><text x="138" y="125" font-size="10" font-weight="black" fill="#dc2626">M</text>
      <circle cx="173" cy="83" r="3.5" fill="#dc2626"/><text x="180" y="83" font-size="10" font-weight="black" fill="#dc2626">N</text>
      <line x1="133" y1="128" x2="173" y2="83" stroke="#dc2626" stroke-width="2.6"/>
      <text x="54" y="108" font-size="11">A</text><text x="206" y="108" font-size="11">B</text>
      <text x="268" y="180" font-size="11">C</text><text x="116" y="180" font-size="11">D</text>
      <text x="256" y="42" font-size="11">E</text><text x="108" y="42" font-size="11">F</text>
      <text x="180" y="205" font-size="11" font-weight="extrabold" fill="#dc2626" text-anchor="middle">MN ∥ (CDEF)</text>
    </svg>`,
    tikzCode: `% --- BÀI 8 DẠNG 1: MN // (CDEF) ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (3,0);
  \\coordinate (C) at (4,-1.5); \\coordinate (D) at (1,-1.5);
  \\coordinate (E) at (3.8,1.5); \\coordinate (F) at (0.8,1.5);
  \\draw (A) -- (B) -- (E) -- (F) -- cycle;
  \\draw (A) -- (B) -- (C) -- (D) -- cycle;
  \\draw[very thick, red] ($(A)!0.33!(C)$) -- ($(B)!0.33!(F)$) node[midway, right] {$MN$};
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 9: CHÓP S.ABCD, THIẾT DIỆN HÌNH THANG MNPQ SONG SONG (SBC) ---
  {
    id: "tikz-g11-l13-d1-ex9",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Chóp S.ABCD: Thiết diện hình thang MNPQ song song (SBC)",
    topic: "Hình học không gian - Dạng 1",
    desc: "M là trung điểm SA. Mặt phẳng (α) qua M song song (SBC) cắt các mặt chóp theo các đoạn MN // SB, NP // BC, PQ // SC, QM // AD // BC. Thiết diện MNPQ là hình thang.",
    formula: "MQ \\parallel NP \\parallel BC \\implies MNPQ \\text{ là hình thang}",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="150" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="190" y1="135" x2="260" y2="185" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="50" y1="150" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="110" y1="195" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="50" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="110" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="260" y2="185" stroke="#334155" stroke-width="2"/>
      <line x1="160" y1="25" x2="190" y2="135" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <!-- Cross section MNPQ -->
      <polygon points="105,87 80,172 225,160 175,80" fill="#f43f5e" fill-opacity="0.3" stroke="#e11d48" stroke-width="2"/>
      <circle cx="105" cy="87" r="3.5" fill="#e11d48"/><text x="94" y="87" font-size="10" font-weight="black" fill="#e11d48">M</text>
      <circle cx="80" cy="172" r="3.5" fill="#e11d48"/><text x="70" y="172" font-size="10" font-weight="black" fill="#e11d48">N</text>
      <circle cx="225" cy="160" r="3.5" fill="#e11d48"/><text x="233" y="160" font-size="10" font-weight="black" fill="#e11d48">P</text>
      <circle cx="175" cy="80" r="3.5" fill="#e11d48"/><text x="183" y="80" font-size="10" font-weight="black" fill="#e11d48">Q</text>
      <text x="160" y="15" font-size="11" font-weight="bold" text-anchor="middle">S</text>
      <text x="36" y="155" font-size="11">A</text><text x="105" y="210" font-size="11">B</text>
      <text x="268" y="190" font-size="11">C</text><text x="195" y="130" font-size="11">D</text>
      <text x="180" y="60" font-size="11" font-weight="extrabold" fill="#e11d48">Thiết diện hình thang MNPQ</text>
    </svg>`,
    tikzCode: `% --- BÀI 9 DẠNG 1: THIẾT DIỆN HÌNH THANG MNPQ ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (0,0); \\coordinate (B) at (1.2,-1.2);
  \\coordinate (C) at (4.2,-1); \\coordinate (D) at (3,0.2);
  \\coordinate (S) at (2,3); \\coordinate (M) at ($(S)!0.5!(A)$);
  \\coordinate (N) at ($(A)!0.5!(B)$); \\coordinate (P) at ($(C)!0.5!(D)$);
  \\coordinate (Q) at ($(S)!0.5!(D)$);
  \\draw[dashed] (A) -- (D) -- (C) (S) -- (D) (M) -- (Q) -- (P);
  \\draw (S) -- (A) -- (B) -- (C) -- (S) -- (B);
  \\draw[thick, red, fill=red!20] (M) -- (N) -- (P) -- (Q) -- cycle;
\\end{tikzpicture}`
  },

  // --- DẠNG 1 BÀI 10: TỨ DIỆN ABCD, (α) // (BCD) QUA M ∈ AB ---
  {
    id: "tikz-g11-l13-d1-ex10",
    grade: 11,
    chapterId: "g11-c4",
    lessonId: "g11-c4-l13",
    title: "Tứ diện ABCD: Mặt phẳng (α) ∥ (BCD) ⇒ Thiết diện △MNP ∼ △BCD",
    topic: "Hình học không gian - Dạng 1",
    desc: "Mặt phẳng (α) đi qua điểm M trên cạnh AB và song song với mặt phẳng đáy (BCD) cắt AC tại N và AD tại P. Thiết diện là tam giác MNP đồng dạng với tam giác BCD.",
    formula: "(\\alpha) \\parallel (BCD) \\implies \\triangle MNP \\sim \\triangle BCD",
    svg: `<svg viewBox="0 0 340 220" class="w-full h-auto max-h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="160" x2="260" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="60" y1="160" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="140" y1="195" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="60" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="140" y2="195" stroke="#334155" stroke-width="2"/>
      <line x1="150" y1="30" x2="260" y2="150" stroke="#334155" stroke-width="2"/>
      <!-- Cross section triangle MNP -->
      <polygon points="105,95 145,112 205,90" fill="#10b981" fill-opacity="0.35" stroke="#059669" stroke-width="2.2"/>
      <circle cx="105" cy="95" r="3.5" fill="#059669"/><text x="92" y="95" font-size="10" font-weight="black" fill="#059669">M</text>
      <circle cx="145" cy="112" r="3.5" fill="#059669"/><text x="155" y="112" font-size="10" font-weight="black" fill="#059669">N</text>
      <circle cx="205" cy="90" r="3.5" fill="#059669"/><text x="215" y="90" font-size="10" font-weight="black" fill="#059669">P</text>
      <text x="150" y="20" font-size="11" font-weight="bold" text-anchor="middle">A</text>
      <text x="46" y="164" font-size="11">B</text><text x="140" y="210" font-size="11" text-anchor="middle">C</text><text x="270" y="154" font-size="11">D</text>
      <text x="175" y="65" font-size="11" font-weight="extrabold" fill="#059669">△MNP ∼ △BCD</text>
    </svg>`,
    tikzCode: `% --- BÀI 10 DẠNG 1: △MNP ∼ △BCD ---
\\begin{tikzpicture}[scale=1]
  \\coordinate (A) at (1.5,3); \\coordinate (B) at (0,0.5);
  \\coordinate (C) at (1.2,-0.6); \\coordinate (D) at (3.5,0.2);
  \\coordinate (M) at ($(A)!0.5!(B)$); \\coordinate (N) at ($(A)!0.5!(C)$);
  \\coordinate (P) at ($(A)!0.5!(D)$);
  \\draw[dashed] (B) -- (D);
  \\draw (A) -- (B) -- (C) -- (D) -- (A) -- (C);
  \\draw[thick, green!60!black, fill=green!20] (M) -- (N) -- (P) -- cycle;
\\end{tikzpicture}`
  }
  ,
// --- DẠNG 2: VÍ DỤ MẪU ---
  {
    id: "tikz-g11-l13-d2-ex-thales-space",
    title: "Định lý Thalès không gian trên 3 mặt phẳng song song",
    caption: "Ba mặt phẳng (α) // (β) // (γ) chắn trên hai cát tuyến d1, d2 các đoạn thẳng tỉ lệ AB/A'B' = BC/B'C'",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 2: Tính chất hai mặt phẳng song song, định lý Thalès không gian & Thiết diện",
    tags: ["thales-không-gian", "ba-mặt-phẳng-song-song", "cát-tuyến", "lớp 11"],
    svg: `<svg viewBox="0 0 420 270" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="p13_th1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#eff6ff" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#bfdbfe" stop-opacity="0.6"/>
        </linearGradient>
        <linearGradient id="p13_th2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f0fdf4" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#bbf7d0" stop-opacity="0.6"/>
        </linearGradient>
        <linearGradient id="p13_th3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fdf4ff" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#f5d0fe" stop-opacity="0.6"/>
        </linearGradient>
      </defs>
      <!-- Mặt phẳng (α) ở trên -->
      <polygon points="50,45 280,45 350,90 120,90" fill="url(#p13_th1)" stroke="#3b82f6" stroke-width="1.8"/>
      <text x="70" y="65" font-size="12" font-weight="bold" fill="#1d4ed8">(α)</text>
      <!-- Mặt phẳng (β) ở giữa -->
      <polygon points="50,115 280,115 350,160 120,160" fill="url(#p13_th2)" stroke="#10b981" stroke-width="1.8"/>
      <text x="70" y="135" font-size="12" font-weight="bold" fill="#047857">(β)</text>
      <!-- Mặt phẳng (γ) ở dưới -->
      <polygon points="50,185 280,185 350,230 120,230" fill="url(#p13_th3)" stroke="#a855f7" stroke-width="1.8"/>
      <text x="70" y="205" font-size="12" font-weight="bold" fill="#7e22ce">(γ)</text>
      <!-- Cát tuyến d1 -->
      <line x1="150" y1="20" x2="175" y2="67" stroke="#dc2626" stroke-width="2"/>
      <line x1="175" y1="67" x2="200" y2="137" stroke="#dc2626" stroke-width="2"/>
      <line x1="200" y1="137" x2="225" y2="207" stroke="#dc2626" stroke-width="2"/>
      <line x1="225" y1="207" x2="245" y2="255" stroke="#dc2626" stroke-width="2"/>
      <text x="140" y="25" font-size="12" font-weight="bold" fill="#dc2626">d₁</text>
      <!-- Cát tuyến d2 -->
      <line x1="285" y1="20" x2="270" y2="67" stroke="#ea580c" stroke-width="2"/>
      <line x1="270" y1="67" x2="255" y2="137" stroke="#ea580c" stroke-width="2"/>
      <line x1="255" y1="137" x2="240" y2="207" stroke="#ea580c" stroke-width="2"/>
      <line x1="240" y1="207" x2="225" y2="255" stroke="#ea580c" stroke-width="2"/>
      <text x="295" y="25" font-size="12" font-weight="bold" fill="#ea580c">d₂</text>
      <!-- Điểm trên d1: A, B, C -->
      <circle cx="175" cy="67" r="3.5" fill="#dc2626"/>
      <text x="160" y="66" font-size="12" font-weight="bold" fill="#1e293b">A</text>
      <circle cx="200" cy="137" r="3.5" fill="#dc2626"/>
      <text x="185" y="136" font-size="12" font-weight="bold" fill="#1e293b">B</text>
      <circle cx="225" cy="207" r="3.5" fill="#dc2626"/>
      <text x="210" y="206" font-size="12" font-weight="bold" fill="#1e293b">C</text>
      <!-- Điểm trên d2: A', B', C' -->
      <circle cx="270" cy="67" r="3.5" fill="#ea580c"/>
      <text x="280" y="66" font-size="12" font-weight="bold" fill="#1e293b">A'</text>
      <circle cx="255" cy="137" r="3.5" fill="#ea580c"/>
      <text x="265" y="136" font-size="12" font-weight="bold" fill="#1e293b">B'</text>
      <circle cx="240" cy="207" r="3.5" fill="#ea580c"/>
      <text x="250" y="206" font-size="12" font-weight="bold" fill="#1e293b">C'</text>
      <!-- Ghi chú tỉ lệ -->
      <text x="220" y="250" font-size="11" fill="#475569" font-weight="bold">AB/A'B' = BC/B'C'</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[x=1cm,y=1cm,>=stealth,scale=1]
  \\fill[blue!10,draw=blue,thick] (0,2.5) -- (4,2.5) -- (5,3.3) -- (1,3.3) -- cycle;
  \\node at (0.4,2.9) {(\\alpha)};
  \\fill[green!10,draw=green!60!black,thick] (0,1.2) -- (4,1.2) -- (5,2.0) -- (1,2.0) -- cycle;
  \\node at (0.4,1.6) {(\\beta)};
  \\fill[purple!10,draw=purple,thick] (0,-0.1) -- (4,-0.1) -- (5,0.7) -- (1,0.7) -- cycle;
  \\node at (0.4,0.3) {(\\gamma)};
  \\draw[thick,red] (1.5,3.8) -- (2.3,0.3);
  \\draw[thick,orange!90!black] (3.8,3.8) -- (2.8,0.3);
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d2-ex-pyramid-square-section",
    title: "Thiết diện song song với đáy của hình chóp tứ giác",
    caption: "Mặt phẳng (α) song song đáy cắt hình chóp S.ABCD tạo thiết diện A'B'C'D' đồng dạng với đáy",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 2: Tính chất hai mặt phẳng song song, định lý Thalès không gian & Thiết diện",
    tags: ["thiết-diện-song-song-đáy", "hình-chóp", "đồng-dạng", "lớp 11"],
    svg: `<svg viewBox="0 0 400 270" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="p13_sec" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fed7aa" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#fdba74" stop-opacity="0.55"/>
        </linearGradient>
      </defs>
      <!-- Đỉnh S -->
      <circle cx="200" cy="30" r="3.5" fill="#dc2626"/>
      <text x="195" y="22" font-size="12" font-weight="bold" fill="#dc2626">S</text>
      <!-- Đáy ABCD -->
      <line x1="70" y1="190" x2="220" y2="190" stroke="#94a3b8" stroke-dasharray="4,4" stroke-width="1.5"/>
      <line x1="70" y1="190" x2="120" y2="240" stroke="#334155" stroke-width="2"/>
      <line x1="120" y1="240" x2="330" y2="240" stroke="#334155" stroke-width="2"/>
      <line x1="220" y1="190" x2="330" y2="240" stroke="#334155" stroke-width="2"/>
      <!-- Thiết diện A'B'C'D' song song đáy (tỉ số 2/3) -->
      <polygon points="113,137 213,137 287,170 147,170" fill="url(#p13_sec)" stroke="#ea580c" stroke-width="2"/>
      <!-- Các cạnh bên -->
      <line x1="200" y1="30" x2="70" y2="190" stroke="#94a3b8" stroke-dasharray="4,4" stroke-width="1.5"/>
      <line x1="200" y1="30" x2="220" y2="190" stroke="#94a3b8" stroke-dasharray="4,4" stroke-width="1.5"/>
      <line x1="200" y1="30" x2="120" y2="240" stroke="#334155" stroke-width="2"/>
      <line x1="200" y1="30" x2="330" y2="240" stroke="#334155" stroke-width="2"/>
      <!-- Nét đứt trong thiết diện nếu cần -->
      <line x1="113" y1="137" x2="213" y2="137" stroke="#ea580c" stroke-dasharray="3,3" stroke-width="1.8"/>
      <!-- Các điểm thiết diện A', B', C', D' -->
      <circle cx="113" cy="137" r="3" fill="#ea580c"/>
      <text x="95" y="135" font-size="11" font-weight="bold" fill="#ea580c">A'</text>
      <circle cx="147" cy="170" r="3" fill="#ea580c"/>
      <text x="133" y="177" font-size="11" font-weight="bold" fill="#ea580c">B'</text>
      <circle cx="287" cy="170" r="3" fill="#ea580c"/>
      <text x="295" y="174" font-size="11" font-weight="bold" fill="#ea580c">C'</text>
      <circle cx="213" cy="137" r="3" fill="#ea580c"/>
      <text x="218" y="135" font-size="11" font-weight="bold" fill="#ea580c">D'</text>
      <!-- Tên các đỉnh đáy -->
      <text x="55" y="193" font-size="12" font-weight="bold" fill="#1e293b">A</text>
      <text x="110" y="255" font-size="12" font-weight="bold" fill="#1e293b">B</text>
      <text x="338" y="248" font-size="12" font-weight="bold" fill="#1e293b">C</text>
      <text x="225" y="193" font-size="12" font-weight="bold" fill="#1e293b">D</text>
      <text x="25" y="150" font-size="11" fill="#ea580c" font-weight="bold">(A'B'C'D') // (ABCD)</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=1,>=stealth]
  \\coordinate (S) at (2.5,3.8);
  \\coordinate (A) at (0.5,1.2);
  \\coordinate (B) at (1.5,0);
  \\coordinate (C) at (4.5,0);
  \\coordinate (D) at (3.5,1.2);
  \\draw[dashed] (A) -- (D) (S) -- (A) (S) -- (D);
  \\draw[thick] (A) -- (B) -- (C) -- (D) (S) -- (B) (S) -- (C);
  \\coordinate (Ap) at ($(S)!0.66!(A)$);
  \\coordinate (Bp) at ($(S)!0.66!(B)$);
  \\coordinate (Cp) at ($(S)!0.66!(C)$);
  \\coordinate (Dp) at ($(S)!0.66!(D)$);
  \\fill[orange!20,draw=orange,thick] (Ap) -- (Bp) -- (Cp) -- (Dp) -- cycle;
\\end{tikzpicture}`
  },
  // --- 10 BÀI TẬP DẠNG 2 ---
  {
    id: "tikz-g11-l13-d2-ex1",
    title: "Mô hình Định lý Thalès không gian",
    caption: "Ba mặt phẳng song song chắn trên hai cát tuyến bất kì các đoạn thẳng tương ứng tỉ lệ",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 2: Tính chất hai mặt phẳng song song, định lý Thalès không gian & Thiết diện",
    tags: ["định-lý-thales", "song-song", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <polygon points="40,35 240,35 300,75 100,75" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
      <polygon points="40,105 240,105 300,145 100,145" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>
      <polygon points="40,175 240,175 300,215 100,215" fill="#faf5ff" stroke="#a855f7" stroke-width="1.8"/>
      <line x1="130" y1="15" x2="200" y2="235" stroke="#ef4444" stroke-width="2"/>
      <line x1="250" y1="15" x2="210" y2="235" stroke="#f97316" stroke-width="2"/>
      <text x="55" y="55" font-size="11" font-weight="bold" fill="#1d4ed8">(P)</text>
      <text x="55" y="125" font-size="11" font-weight="bold" fill="#047857">(Q)</text>
      <text x="55" y="195" font-size="11" font-weight="bold" fill="#7e22ce">(R)</text>
      <circle cx="143" cy="55" r="3" fill="#ef4444"/>
      <circle cx="165" cy="125" r="3" fill="#ef4444"/>
      <circle cx="187" cy="195" r="3" fill="#ef4444"/>
      <circle cx="243" cy="55" r="3" fill="#f97316"/>
      <circle cx="230" cy="125" r="3" fill="#f97316"/>
      <circle cx="217" cy="195" r="3" fill="#f97316"/>
      <text x="130" y="52" font-size="11" font-weight="bold" fill="#1e293b">A</text>
      <text x="152" y="122" font-size="11" font-weight="bold" fill="#1e293b">B</text>
      <text x="174" y="192" font-size="11" font-weight="bold" fill="#1e293b">C</text>
      <text x="250" y="52" font-size="11" font-weight="bold" fill="#1e293b">A'</text>
      <text x="238" y="122" font-size="11" font-weight="bold" fill="#1e293b">B'</text>
      <text x="225" y="192" font-size="11" font-weight="bold" fill="#1e293b">C'</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\draw[blue,fill=blue!10] (0,2.4) -- (3,2.4) -- (4,3.2) -- (1,3.2) -- cycle;
  \\draw[teal,fill=teal!10] (0,1.2) -- (3,1.2) -- (4,2.0) -- (1,2.0) -- cycle;
  \\draw[purple,fill=purple!10] (0,0) -- (3,0) -- (4,0.8) -- (1,0.8) -- cycle;
  \\draw[red,thick] (1.3,3.5) -- (2.2,-0.3);
  \\draw[orange,thick] (3.2,3.5) -- (2.7,-0.3);
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d2-ex2",
    title: "Hai giao tuyến của mặt phẳng thứ ba cắt hai mặt phẳng song song",
    caption: "(γ) cắt hai mặt phẳng song song (α) và (β) tạo ra hai giao tuyến song song a // b",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 2: Tính chất hai mặt phẳng song song, định lý Thalès không gian & Thiết diện",
    tags: ["hai-giao-tuyến-song-song", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,40 260,40 330,85 120,85" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
      <polygon points="50,150 260,150 330,195 120,195" fill="#f0fdf4" stroke="#10b981" stroke-width="1.8"/>
      <!-- Mặt phẳng cắt (γ) -->
      <polygon points="140,20 220,20 200,230 120,230" fill="#fef3c7" fill-opacity="0.5" stroke="#f59e0b" stroke-width="1.5"/>
      <!-- Giao tuyến a trên (α) -->
      <line x1="130" y1="58" x2="225" y2="58" stroke="#dc2626" stroke-width="2.5"/>
      <text x="235" y="55" font-size="12" font-weight="bold" fill="#dc2626">a</text>
      <!-- Giao tuyến b trên (β) -->
      <line x1="125" y1="168" x2="220" y2="168" stroke="#dc2626" stroke-width="2.5"/>
      <text x="230" y="165" font-size="12" font-weight="bold" fill="#dc2626">b // a</text>
      <text x="70" y="60" font-size="11" font-weight="bold" fill="#1d4ed8">(α)</text>
      <text x="70" y="170" font-size="11" font-weight="bold" fill="#047857">(β)</text>
      <text x="170" y="25" font-size="11" font-weight="bold" fill="#b45309">(γ)</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\draw[blue,fill=blue!10] (0,2) -- (4,2) -- (5,3) -- (1,3) -- cycle;
  \\draw[teal,fill=teal!10] (0,0) -- (4,0) -- (5,1) -- (1,1) -- cycle;
  \\draw[orange,fill=orange!15] (1.5,3.3) -- (3.5,3.3) -- (2.8,-0.3) -- (0.8,-0.3) -- cycle;
  \\draw[red,very thick] (1.3,2.5) -- (3.3,2.5) node[right]{a};
  \\draw[red,very thick] (1.0,0.5) -- (3.0,0.5) node[right]{b};
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d2-ex3",
    title: "Hai mặt phẳng song song chắn hai đường thẳng song song",
    caption: "Hai mặt phẳng song song (P) // (Q) chắn trên hai đường thẳng song song hai đoạn thẳng bằng nhau AB = A'B'",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 2: Tính chất hai mặt phẳng song song, định lý Thalès không gian & Thiết diện",
    tags: ["đoạn-thẳng-bằng-nhau", "hai-mặt-phẳng-song-song", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,40 250,40 320,85 120,85" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
      <polygon points="50,150 250,150 320,195 120,195" fill="#f0fdf4" stroke="#10b981" stroke-width="1.8"/>
      <line x1="160" y1="20" x2="160" y2="230" stroke="#dc2626" stroke-width="2"/>
      <line x1="230" y1="20" x2="230" y2="230" stroke="#dc2626" stroke-width="2"/>
      <circle cx="160" cy="62" r="3.5" fill="#dc2626"/>
      <text x="145" y="60" font-size="11" font-weight="bold" fill="#1e293b">A</text>
      <circle cx="160" cy="172" r="3.5" fill="#dc2626"/>
      <text x="145" y="175" font-size="11" font-weight="bold" fill="#1e293b">B</text>
      <circle cx="230" cy="62" r="3.5" fill="#dc2626"/>
      <text x="240" y="60" font-size="11" font-weight="bold" fill="#1e293b">A'</text>
      <circle cx="230" cy="172" r="3.5" fill="#dc2626"/>
      <text x="240" y="175" font-size="11" font-weight="bold" fill="#1e293b">B'</text>
      <text x="180" y="120" font-size="11" font-weight="bold" fill="#dc2626">AB = A'B'</text>
      <text x="70" y="60" font-size="11" font-weight="bold" fill="#1d4ed8">(P)</text>
      <text x="70" y="170" font-size="11" font-weight="bold" fill="#047857">(Q)</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\draw[blue,fill=blue!10] (0,2) -- (3.5,2) -- (4.5,2.9) -- (1,2.9) -- cycle;
  \\draw[teal,fill=teal!10] (0,0) -- (3.5,0) -- (4.5,0.9) -- (1,0.9) -- cycle;
  \\draw[red,thick] (1.8,2.7) -- (1.8,0.2) node[midway,left]{AB};
  \\draw[red,thick] (2.8,2.7) -- (2.8,0.2) node[midway,right]{A'B'};
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d2-ex4",
    title: "Khoảng cách giữa hai mặt phẳng song song",
    caption: "Đoạn thẳng vuông góc chung nối hai điểm trên (P) và (Q) đạt độ dài ngắn nhất",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 2: Tính chất hai mặt phẳng song song, định lý Thalès không gian & Thiết diện",
    tags: ["khoảng-cách", "ngắn-nhất", "vuông-góc", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,40 250,40 320,85 120,85" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
      <polygon points="50,150 250,150 320,195 120,195" fill="#f0fdf4" stroke="#10b981" stroke-width="1.8"/>
      <!-- Đoạn xiên AB -->
      <line x1="160" y1="62" x2="230" y2="172" stroke="#64748b" stroke-dasharray="3,3" stroke-width="1.8"/>
      <circle cx="230" cy="172" r="3" fill="#64748b"/>
      <text x="238" y="172" font-size="11" font-weight="bold" fill="#64748b">B (xiên)</text>
      <!-- Đoạn vuông góc AH -->
      <line x1="160" y1="62" x2="160" y2="172" stroke="#dc2626" stroke-width="2.5"/>
      <circle cx="160" cy="62" r="3.5" fill="#dc2626"/>
      <text x="145" y="60" font-size="11" font-weight="bold" fill="#dc2626">A</text>
      <circle cx="160" cy="172" r="3.5" fill="#dc2626"/>
      <text x="145" y="185" font-size="11" font-weight="bold" fill="#dc2626">H</text>
      <!-- Kí hiệu góc vuông tại H -->
      <rect x="160" y="162" width="8" height="10" fill="none" stroke="#dc2626" stroke-width="1.2"/>
      <text x="175" y="115" font-size="11" font-weight="bold" fill="#dc2626">AH ≤ AB</text>
      <text x="70" y="60" font-size="11" font-weight="bold" fill="#1d4ed8">(P)</text>
      <text x="70" y="170" font-size="11" font-weight="bold" fill="#047857">(Q)</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\draw[blue,fill=blue!10] (0,2) -- (3.5,2) -- (4.5,2.9) -- (1,2.9) -- cycle;
  \\draw[teal,fill=teal!10] (0,0) -- (3.5,0) -- (4.5,0.9) -- (1,0.9) -- cycle;
  \\draw[red,very thick] (1.8,2.45) -- (1.8,0.45) node[midway,left]{AH};
  \\draw[dashed] (1.8,2.45) -- (2.8,0.45) node[midway,right]{AB};
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d2-ex5",
    title: "Tính tỉ lệ theo Định lý Thalès không gian",
    caption: "Cho AB = 3, BC = 5, A'C' = 16. Tính A'B' = 6 và B'C' = 10",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 2: Tính chất hai mặt phẳng song song, định lý Thalès không gian & Thiết diện",
    tags: ["thales-không-gian", "tính-toán", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <polygon points="40,35 240,35 300,70 100,70" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
      <polygon points="40,95 240,95 300,130 100,130" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
      <polygon points="40,185 240,185 300,220 100,220" fill="#faf5ff" stroke="#a855f7" stroke-width="1.5"/>
      <line x1="140" y1="20" x2="190" y2="230" stroke="#ef4444" stroke-width="2"/>
      <line x1="240" y1="20" x2="220" y2="230" stroke="#f97316" stroke-width="2"/>
      <circle cx="147" cy="52" r="3" fill="#ef4444"/>
      <text x="132" y="52" font-size="11" font-weight="bold" fill="#1e293b">A</text>
      <circle cx="162" cy="112" r="3" fill="#ef4444"/>
      <text x="145" y="112" font-size="11" font-weight="bold" fill="#1e293b">B</text>
      <circle cx="184" cy="202" r="3" fill="#ef4444"/>
      <text x="168" y="202" font-size="11" font-weight="bold" fill="#1e293b">C</text>
      <circle cx="237" cy="52" r="3" fill="#f97316"/>
      <text x="245" y="52" font-size="11" font-weight="bold" fill="#1e293b">A'</text>
      <circle cx="231" cy="112" r="3" fill="#f97316"/>
      <text x="240" y="112" font-size="11" font-weight="bold" fill="#1e293b">B'</text>
      <circle cx="222" cy="202" r="3" fill="#f97316"/>
      <text x="230" y="202" font-size="11" font-weight="bold" fill="#1e293b">C'</text>
      <text x="90" y="85" font-size="10" fill="#ef4444">AB = 3</text>
      <text x="100" y="155" font-size="10" fill="#ef4444">BC = 5</text>
      <text x="250" y="85" font-size="10" fill="#f97316">A'B' = 6</text>
      <text x="250" y="155" font-size="10" fill="#f97316">B'C' = 10</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\draw[blue!60] (0,2.4) -- (3,2.4) -- (4,3.1) -- (1,3.1) -- cycle;
  \\draw[teal!60] (0,1.4) -- (3,1.4) -- (4,2.1) -- (1,2.1) -- cycle;
  \\draw[purple!60] (0,0) -- (3,0) -- (4,0.7) -- (1,0.7) -- cycle;
  \\draw[red,thick] (1.3,3.3) -- (1.9,-0.2);
  \\draw[orange,thick] (3.0,3.3) -- (2.6,-0.2);
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d2-ex6",
    title: "Thiết diện qua trung điểm cạnh bên song song đáy hình chóp vuông",
    caption: "Mặt phẳng qua M với SM/SA = 1/2 song song đáy cắt hình chóp tạo thiết diện MNPQ diện tích a²/4",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 2: Tính chất hai mặt phẳng song song, định lý Thalès không gian & Thiết diện",
    tags: ["thiết-diện-hình-chóp", "diện-tích", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="190" cy="25" r="3.5" fill="#dc2626"/>
      <text x="187" y="17" font-size="11" font-weight="bold" fill="#dc2626">S</text>
      <line x1="70" y1="180" x2="210" y2="180" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.5"/>
      <line x1="70" y1="180" x2="110" y2="230" stroke="#334155" stroke-width="1.8"/>
      <line x1="110" y1="230" x2="310" y2="230" stroke="#334155" stroke-width="1.8"/>
      <line x1="210" y1="180" x2="310" y2="230" stroke="#334155" stroke-width="1.8"/>
      <!-- Cạnh bên -->
      <line x1="190" y1="25" x2="70" y2="180" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.5"/>
      <line x1="190" y1="25" x2="210" y2="180" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.5"/>
      <line x1="190" y1="25" x2="110" y2="230" stroke="#334155" stroke-width="1.8"/>
      <line x1="190" y1="25" x2="310" y2="230" stroke="#334155" stroke-width="1.8"/>
      <!-- Thiết diện MNPQ tỉ số 1/2 -->
      <polygon points="130,102 200,102 250,127 150,127" fill="#fed7aa" fill-opacity="0.85" stroke="#ea580c" stroke-width="1.8"/>
      <circle cx="130" cy="102" r="3" fill="#ea580c"/>
      <text x="115" y="102" font-size="10" font-weight="bold" fill="#ea580c">M</text>
      <circle cx="150" cy="127" r="3" fill="#ea580c"/>
      <text x="140" y="137" font-size="10" font-weight="bold" fill="#ea580c">N</text>
      <circle cx="250" cy="127" r="3" fill="#ea580c"/>
      <text x="257" y="130" font-size="10" font-weight="bold" fill="#ea580c">P</text>
      <circle cx="200" cy="102" r="3" fill="#ea580c"/>
      <text x="205" y="102" font-size="10" font-weight="bold" fill="#ea580c">Q</text>
      <text x="22" y="115" font-size="10" fill="#ea580c" font-weight="bold">S_thiết_diện = a²/4</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\coordinate (S) at (2,3.5);
  \\coordinate (A) at (0.5,1);
  \\coordinate (B) at (1,0);
  \\coordinate (C) at (3.5,0);
  \\coordinate (D) at (3,1);
  \\draw[dashed] (A) -- (D) (S) -- (A) (S) -- (D);
  \\draw (A) -- (B) -- (C) -- (D) (S) -- (B) (S) -- (C);
  \\coordinate (M) at ($(S)!0.5!(A)$);
  \\coordinate (N) at ($(S)!0.5!(B)$);
  \\coordinate (P) at ($(S)!0.5!(C)$);
  \\coordinate (Q) at ($(S)!0.5!(D)$);
  \\fill[orange!30,draw=orange,thick] (M) -- (N) -- (P) -- (Q) -- cycle;
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d2-ex7",
    title: "Thiết diện song song đáy tam giác của tứ diện",
    caption: "Mặt phẳng (P) // (ABC) cắt DA, DB, DC tại A', B', C' với tỉ số diện tích S(A'B'C')/S(ABC) = k²",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 2: Tính chất hai mặt phẳng song song, định lý Thalès không gian & Thiết diện",
    tags: ["thiết-diện-tứ-diện", "tỉ-số-diện-tích", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="190" cy="25" r="3.5" fill="#dc2626"/>
      <text x="187" y="17" font-size="11" font-weight="bold" fill="#dc2626">D</text>
      <!-- Đáy ABC -->
      <line x1="70" y1="210" x2="310" y2="210" stroke="#334155" stroke-width="1.8"/>
      <line x1="70" y1="210" x2="160" y2="235" stroke="#334155" stroke-width="1.8"/>
      <line x1="160" y1="235" x2="310" y2="210" stroke="#334155" stroke-width="1.8"/>
      <!-- Cạnh bên -->
      <line x1="190" y1="25" x2="70" y2="210" stroke="#334155" stroke-width="1.8"/>
      <line x1="190" y1="25" x2="160" y2="235" stroke="#334155" stroke-width="1.8"/>
      <line x1="190" y1="25" x2="310" y2="210" stroke="#334155" stroke-width="1.8"/>
      <!-- Thiết diện A'B'C' song song đáy tỉ số k -->
      <polygon points="120,130 260,130 173,145" fill="#bfdbfe" fill-opacity="0.8" stroke="#2563eb" stroke-width="1.8"/>
      <circle cx="120" cy="130" r="3" fill="#2563eb"/>
      <text x="105" y="130" font-size="10" font-weight="bold" fill="#2563eb">A'</text>
      <circle cx="173" cy="145" r="3" fill="#2563eb"/>
      <text x="170" y="157" font-size="10" font-weight="bold" fill="#2563eb">B'</text>
      <circle cx="260" cy="130" r="3" fill="#2563eb"/>
      <text x="268" y="130" font-size="10" font-weight="bold" fill="#2563eb">C'</text>
      <text x="55" y="215" font-size="11" font-weight="bold" fill="#1e293b">A</text>
      <text x="155" y="247" font-size="11" font-weight="bold" fill="#1e293b">B</text>
      <text x="315" y="215" font-size="11" font-weight="bold" fill="#1e293b">C</text>
      <text x="270" y="90" font-size="11" font-weight="bold" fill="#2563eb">S'/S = k²</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\coordinate (D) at (2,3.5);
  \\coordinate (A) at (0.5,0.5);
  \\coordinate (B) at (1.5,0);
  \\coordinate (C) at (3.5,0.5);
  \\draw[thick] (A) -- (B) -- (C) -- cycle (D) -- (A) (D) -- (B) (D) -- (C);
  \\coordinate (Ap) at ($(D)!0.6!(A)$);
  \\coordinate (Bp) at ($(D)!0.6!(B)$);
  \\coordinate (Cp) at ($(D)!0.6!(C)$);
  \\fill[blue!20,draw=blue,thick] (Ap) -- (Bp) -- (Cp) -- cycle;
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d2-ex8",
    title: "Thiết diện qua tâm đáy song song mặt bên (SAB)",
    caption: "Mặt phẳng (P) đi qua tâm O của hình bình hành ABCD và song song (SAB) tạo thiết diện là hình thang",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 2: Tính chất hai mặt phẳng song song, định lý Thalès không gian & Thiết diện",
    tags: ["thiết-diện-song-song-mặt-bên", "hình-thang", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="160" cy="25" r="3.5" fill="#dc2626"/>
      <text x="155" y="17" font-size="11" font-weight="bold" fill="#dc2626">S</text>
      <!-- Đáy ABCD -->
      <line x1="70" y1="170" x2="220" y2="170" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.5"/>
      <line x1="70" y1="170" x2="110" y2="225" stroke="#334155" stroke-width="1.8"/>
      <line x1="110" y1="225" x2="310" y2="225" stroke="#334155" stroke-width="1.8"/>
      <line x1="220" y1="170" x2="310" y2="225" stroke="#334155" stroke-width="1.8"/>
      <!-- Tâm O -->
      <line x1="70" y1="170" x2="310" y2="225" stroke="#94a3b8" stroke-dasharray="2,2" stroke-width="1"/>
      <line x1="110" y1="225" x2="220" y2="170" stroke="#94a3b8" stroke-dasharray="2,2" stroke-width="1"/>
      <circle cx="190" cy="197" r="2.5" fill="#1e293b"/>
      <text x="187" y="190" font-size="10" font-weight="bold" fill="#1e293b">O</text>
      <!-- Cạnh bên -->
      <line x1="160" y1="25" x2="70" y2="170" stroke="#334155" stroke-width="1.8"/>
      <line x1="160" y1="25" x2="110" y2="225" stroke="#334155" stroke-width="1.8"/>
      <line x1="160" y1="25" x2="310" y2="225" stroke="#334155" stroke-width="1.8"/>
      <line x1="160" y1="25" x2="220" y2="170" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.5"/>
      <!-- Thiết diện qua O song song (SAB) là hình thang -->
      <polygon points="145,170 210,225 260,125 190,97" fill="#bbf7d0" fill-opacity="0.8" stroke="#16a34a" stroke-width="2"/>
      <text x="235" y="115" font-size="11" font-weight="bold" fill="#16a34a">Hình thang</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\coordinate (S) at (1.8,3.5);
  \\coordinate (A) at (0.5,1);
  \\coordinate (B) at (1,0);
  \\coordinate (C) at (3.5,0);
  \\coordinate (D) at (3,1);
  \\draw[dashed] (A) -- (D) (S) -- (D) (A) -- (C) (B) -- (D);
  \\draw (A) -- (B) -- (C) -- cycle (S) -- (A) (S) -- (B) (S) -- (C);
  \\fill[green!20,draw=green!60!black,thick] (1.75,1) -- (2.25,0) -- (2.65,1.75) -- (2.4,2.25) -- cycle;
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d2-ex9",
    title: "Định lý Thalès trên các đường thẳng chéo nhau",
    caption: "Ba mặt phẳng song song cắt hai đường thẳng chéo nhau d1, d2 định ra các tỉ lệ tương ứng",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 2: Tính chất hai mặt phẳng song song, định lý Thalès không gian & Thiết diện",
    tags: ["thales", "đường-chéo-nhau", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,40 240,40 310,75 120,75" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
      <polygon points="50,110 240,110 310,145 120,145" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
      <polygon points="50,180 240,180 310,215 120,215" fill="#faf5ff" stroke="#a855f7" stroke-width="1.5"/>
      <!-- d1 xiên trái -->
      <line x1="140" y1="25" x2="210" y2="230" stroke="#ef4444" stroke-width="2"/>
      <!-- d2 xiên phải (chéo d1) -->
      <line x1="260" y1="25" x2="160" y2="230" stroke="#f97316" stroke-width="2"/>
      <circle cx="152" cy="60" r="3" fill="#ef4444"/>
      <circle cx="177" cy="130" r="3" fill="#ef4444"/>
      <circle cx="201" cy="200" r="3" fill="#ef4444"/>
      <circle cx="242" cy="60" r="3" fill="#f97316"/>
      <circle cx="209" cy="130" r="3" fill="#f97316"/>
      <circle cx="175" cy="200" r="3" fill="#f97316"/>
      <text x="210" y="240" font-size="11" font-weight="bold" fill="#1e293b">AB/A'B' = BC/B'C'</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\draw[blue!60] (0,2.2) -- (3,2.2) -- (4,2.9) -- (1,2.9) -- cycle;
  \\draw[teal!60] (0,1.1) -- (3,1.1) -- (4,1.8) -- (1,1.8) -- cycle;
  \\draw[purple!60] (0,0) -- (3,0) -- (4,0.7) -- (1,0.7) -- cycle;
  \\draw[red,thick] (1.3,3.0) -- (2.3,-0.2);
  \\draw[orange,thick] (3.0,3.0) -- (1.7,-0.2);
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d2-ex10",
    title: "Hình chóp cụt tứ giác đều & Thiết diện song song hai đáy",
    caption: "Thiết diện song song với hai đáy của hình chóp cụt tứ giác đều là một hình vuông",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 2: Tính chất hai mặt phẳng song song, định lý Thalès không gian & Thiết diện",
    tags: ["hình-chóp-cụt", "thiết-diện-song-song", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <!-- Đáy nhỏ trên -->
      <polygon points="140,50 220,50 250,80 170,80" fill="#f1f5f9" stroke="#334155" stroke-width="1.8"/>
      <!-- Đáy lớn dưới -->
      <line x1="70" y1="180" x2="250" y2="180" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.5"/>
      <line x1="70" y1="180" x2="120" y2="230" stroke="#334155" stroke-width="1.8"/>
      <line x1="120" y1="230" x2="330" y2="230" stroke="#334155" stroke-width="1.8"/>
      <line x1="250" y1="180" x2="330" y2="230" stroke="#334155" stroke-width="1.8"/>
      <!-- Thiết diện giữa song song đáy -->
      <polygon points="105,115 235,115 290,155 145,155" fill="#fde68a" fill-opacity="0.8" stroke="#d97706" stroke-width="1.8"/>
      <!-- Cạnh bên chóp cụt -->
      <line x1="140" y1="50" x2="70" y2="180" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.5"/>
      <line x1="220" y1="50" x2="250" y2="180" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.5"/>
      <line x1="170" y1="80" x2="120" y2="230" stroke="#334155" stroke-width="1.8"/>
      <line x1="250" y1="80" x2="330" y2="230" stroke="#334155" stroke-width="1.8"/>
      <text x="180" y="42" font-size="10" font-weight="bold" fill="#475569">Đáy nhỏ: b</text>
      <text x="200" y="245" font-size="10" font-weight="bold" fill="#475569">Đáy lớn: a</text>
      <text x="295" y="140" font-size="11" font-weight="bold" fill="#d97706">Hình vuông</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\coordinate (A1) at (1.5,2);
  \\coordinate (B1) at (2,1.5);
  \\coordinate (C1) at (3.5,1.5);
  \\coordinate (D1) at (3,2);
  \\coordinate (A) at (0.5,0.7);
  \\coordinate (B) at (1.2,-0.2);
  \\coordinate (C) at (4.2,-0.2);
  \\coordinate (D) at (3.5,0.7);
  \\draw[dashed] (A) -- (D) (A1) -- (A) (D1) -- (D) (D) -- (C);
  \\draw[thick] (A1) -- (B1) -- (C1) -- (D1) -- cycle;
  \\draw[thick] (A) -- (B) -- (C) (A1) -- (B) (B1) -- (B) (C1) -- (C);
\\end{tikzpicture}`
  },

  // --- DẠNG 3: VÍ DỤ MẪU ---
  {
    id: "tikz-g11-l13-d3-ex-prism-lateral-parallelograms",
    title: "Hình lăng trụ tam giác ABC.A'B'C'",
    caption: "Hình lăng trụ tam giác có hai đáy bằng nhau song song (ABC) // (A'B'C') và các mặt bên là các hình bình hành",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 3: Hình lăng trụ, hình hộp, hình chóp cụt & Bài toán thực tế",
    tags: ["hình-lăng-trụ", "mặt-bên-hình-bình-hành", "lớp 11"],
    svg: `<svg viewBox="0 0 400 270" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="p13_pr_face" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ecfeff" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="#cffafe" stop-opacity="0.5"/>
        </linearGradient>
      </defs>
      <!-- Đáy trên A'B'C' -->
      <polygon points="120,40 220,70 320,40" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <circle cx="120" cy="40" r="3.5" fill="#0284c7"/>
      <text x="105" y="38" font-size="12" font-weight="bold" fill="#0284c7">A'</text>
      <circle cx="220" cy="70" r="3.5" fill="#0284c7"/>
      <text x="215" y="88" font-size="12" font-weight="bold" fill="#0284c7">B'</text>
      <circle cx="320" cy="40" r="3.5" fill="#0284c7"/>
      <text x="328" y="38" font-size="12" font-weight="bold" fill="#0284c7">C'</text>
      <!-- Đáy dưới ABC -->
      <line x1="120" y1="200" x2="320" y2="200" stroke="#94a3b8" stroke-dasharray="4,4" stroke-width="1.8"/>
      <line x1="120" y1="200" x2="220" y2="230" stroke="#0284c7" stroke-width="2"/>
      <line x1="220" y1="230" x2="320" y2="200" stroke="#0284c7" stroke-width="2"/>
      <circle cx="120" cy="200" r="3.5" fill="#0284c7"/>
      <text x="105" y="205" font-size="12" font-weight="bold" fill="#0284c7">A</text>
      <circle cx="220" cy="230" r="3.5" fill="#0284c7"/>
      <text x="215" y="248" font-size="12" font-weight="bold" fill="#0284c7">B</text>
      <circle cx="320" cy="200" r="3.5" fill="#0284c7"/>
      <text x="328" y="205" font-size="12" font-weight="bold" fill="#0284c7">C</text>
      <!-- Các cạnh bên AA', BB', CC' -->
      <line x1="120" y1="40" x2="120" y2="200" stroke="#0284c7" stroke-width="2"/>
      <line x1="220" y1="70" x2="220" y2="230" stroke="#0284c7" stroke-width="2"/>
      <line x1="320" y1="40" x2="320" y2="200" stroke="#0284c7" stroke-width="2"/>
      <!-- Mặt bên ABB'A' tô nhẹ -->
      <polygon points="120,40 220,70 220,230 120,200" fill="url(#p13_pr_face)" stroke="#0284c7" stroke-width="1.5"/>
      <text x="15" y="130" font-size="11" font-weight="bold" fill="#0369a1">Mặt bên:</text>
      <text x="15" y="148" font-size="11" fill="#475569">Hình bình hành</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=1,>=stealth]
  \\coordinate (A) at (0,0);
  \\coordinate (B) at (1.5,-0.5);
  \\coordinate (C) at (3,0);
  \\coordinate (Ap) at (0,2.5);
  \\coordinate (Bp) at (1.5,2.0);
  \\coordinate (Cp) at (3,2.5);
  \\draw[dashed] (A) -- (C);
  \\draw[thick] (A) -- (B) -- (C) (Ap) -- (Bp) -- (Cp) -- cycle;
  \\draw[thick] (A) -- (Ap) (B) -- (Bp) (C) -- (Cp);
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d3-ex-water-tank-truncated-pyramid",
    title: "Bể nước bê tông dạng hình chóp cụt tứ giác đều",
    caption: "Bể nước hình chóp cụt tứ giác đều có cạnh đáy lớn 4 m, cạnh đáy nhỏ 2 m và chiều cao h = 3 m",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 3: Hình lăng trụ, hình hộp, hình chóp cụt & Bài toán thực tế",
    tags: ["hình-chóp-cụt", "bài-toán-thực-tế", "thể-tích", "lớp 11"],
    svg: `<svg viewBox="0 0 400 270" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="p13_water" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.4"/>
        </linearGradient>
      </defs>
      <!-- Đáy nhỏ trên: cạnh 2m -->
      <polygon points="150,55 240,55 270,85 180,85" fill="#f8fafc" stroke="#0369a1" stroke-width="1.8"/>
      <text x="185" y="47" font-size="11" font-weight="bold" fill="#0369a1">Đáy nhỏ = 2 m</text>
      <!-- Đáy lớn dưới: cạnh 4m -->
      <line x1="70" y1="185" x2="270" y2="185" stroke="#94a3b8" stroke-dasharray="4,4" stroke-width="1.5"/>
      <line x1="70" y1="185" x2="130" y2="235" stroke="#0369a1" stroke-width="2"/>
      <line x1="130" y1="235" x2="350" y2="235" stroke="#0369a1" stroke-width="2"/>
      <line x1="270" y1="185" x2="350" y2="235" stroke="#0369a1" stroke-width="2"/>
      <text x="210" y="252" font-size="11" font-weight="bold" fill="#0369a1">Đáy lớn = 4 m</text>
      <!-- Khối chứa nước -->
      <polygon points="180,85 270,85 350,235 130,235" fill="url(#p13_water)" stroke="#0284c7" stroke-width="1.5"/>
      <!-- Cạnh bên chóp cụt -->
      <line x1="150" y1="55" x2="70" y2="185" stroke="#94a3b8" stroke-dasharray="4,4" stroke-width="1.5"/>
      <line x1="240" y1="55" x2="270" y2="185" stroke="#94a3b8" stroke-dasharray="4,4" stroke-width="1.5"/>
      <line x1="180" y1="85" x2="130" y2="235" stroke="#0369a1" stroke-width="2"/>
      <line x1="270" y1="85" x2="350" y2="235" stroke="#0369a1" stroke-width="2"/>
      <!-- Trục chiều cao h = 3m -->
      <line x1="210" y1="70" x2="210" y2="210" stroke="#dc2626" stroke-dasharray="3,3" stroke-width="1.8"/>
      <circle cx="210" cy="70" r="2.5" fill="#dc2626"/>
      <circle cx="210" cy="210" r="2.5" fill="#dc2626"/>
      <text x="218" y="145" font-size="11" font-weight="bold" fill="#dc2626">h = 3 m</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\coordinate (A1) at (1.5,2.2);
  \\coordinate (B1) at (2.0,1.7);
  \\coordinate (C1) at (3.5,1.7);
  \\coordinate (D1) at (3.0,2.2);
  \\coordinate (A) at (0.5,0.7);
  \\coordinate (B) at (1.2,-0.3);
  \\coordinate (C) at (4.5,-0.3);
  \\coordinate (D) at (3.8,0.7);
  \\draw[dashed] (A) -- (D) (A1) -- (A) (D1) -- (D) (D) -- (C);
  \\draw[thick] (A1) -- (B1) -- (C1) -- (D1) -- cycle;
  \\draw[thick] (A) -- (B) -- (C) (B1) -- (B) (C1) -- (C);
\\end{tikzpicture}`
  },

  // --- 10 BÀI TẬP DẠNG 3 ---
  {
    id: "tikz-g11-l13-d3-ex1",
    title: "Định nghĩa và các yếu tố hình lăng trụ",
    caption: "Hai mặt đáy song song bằng nhau, các cạnh bên song song và bằng nhau, các mặt bên là hình bình hành",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 3: Hình lăng trụ, hình hộp, hình chóp cụt & Bài toán thực tế",
    tags: ["định-nghĩa-hình-lăng-trụ", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <polygon points="110,40 200,65 290,40" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <line x1="110" y1="185" x2="290" y2="185" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.5"/>
      <line x1="110" y1="185" x2="200" y2="210" stroke="#2563eb" stroke-width="1.8"/>
      <line x1="200" y1="210" x2="290" y2="185" stroke="#2563eb" stroke-width="1.8"/>
      <line x1="110" y1="40" x2="110" y2="185" stroke="#2563eb" stroke-width="1.8"/>
      <line x1="200" y1="65" x2="200" y2="210" stroke="#2563eb" stroke-width="1.8"/>
      <line x1="290" y1="40" x2="290" y2="185" stroke="#2563eb" stroke-width="1.8"/>
      <text x="175" y="30" font-size="11" font-weight="bold" fill="#2563eb">Đáy trên</text>
      <text x="175" y="235" font-size="11" font-weight="bold" fill="#2563eb">Đáy dưới</text>
      <text x="210" y="140" font-size="10" fill="#475569">Cạnh bên</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\draw[thick] (0,2) -- (1,1.5) -- (2.5,2) -- cycle;
  \\draw[dashed] (0,0) -- (2.5,0);
  \\draw[thick] (0,0) -- (1,-0.5) -- (2.5,0);
  \\draw[thick] (0,2) -- (0,0) (1,1.5) -- (1,-0.5) (2.5,2) -- (2.5,0);
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d3-ex2",
    title: "Hình hộp là hình lăng trụ có đáy là hình bình hành",
    caption: "Hình hộp ABCD.A'B'C'D' có tất cả 6 mặt đều là các hình bình hành",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 3: Hình lăng trụ, hình hộp, hình chóp cụt & Bài toán thực tế",
    tags: ["hình-hộp", "đáy-hình-bình-hành", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <polygon points="100,50 220,50 280,85 160,85" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="100" y1="165" x2="220" y2="165" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.5"/>
      <line x1="100" y1="165" x2="160" y2="200" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.5"/>
      <line x1="160" y1="200" x2="280" y2="200" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="220" y1="165" x2="280" y2="200" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="100" y1="50" x2="100" y2="165" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.5"/>
      <line x1="220" y1="50" x2="220" y2="165" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="280" y1="85" x2="280" y2="200" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="160" y1="85" x2="160" y2="200" stroke="#0f172a" stroke-width="1.8"/>
      <text x="150" y="42" font-size="11" font-weight="bold" fill="#0f172a">Đáy: Hình bình hành</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\coordinate (A1) at (0.5,2);
  \\coordinate (B1) at (2,2);
  \\coordinate (C1) at (2.8,2.7);
  \\coordinate (D1) at (1.3,2.7);
  \\coordinate (A) at (0.5,0);
  \\coordinate (B) at (2,0);
  \\coordinate (C) at (2.8,0.7);
  \\coordinate (D) at (1.3,0.7);
  \\draw[dashed] (A) -- (D) -- (C) (D1) -- (D);
  \\draw (A1) -- (B1) -- (C1) -- (D1) -- cycle;
  \\draw (A) -- (B) -- (C) (A1) -- (A) (B1) -- (B) (C1) -- (C);
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d3-ex3",
    title: "Bốn đường chéo của hình hộp",
    caption: "Bốn đường chéo AC', BD', CA', DB' cắt nhau tại trung điểm của mỗi đường (tâm O của hình hộp)",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 3: Hình lăng trụ, hình hộp, hình chóp cụt & Bài toán thực tế",
    tags: ["đường-chéo-hình-hộp", "đồng-quy", "trung-điểm", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <polygon points="100,50 220,50 280,85 160,85" fill="none" stroke="#64748b" stroke-width="1.5"/>
      <line x1="100" y1="165" x2="220" y2="165" stroke="#cbd5e1" stroke-dasharray="3,3" stroke-width="1.2"/>
      <line x1="100" y1="165" x2="160" y2="200" stroke="#cbd5e1" stroke-dasharray="3,3" stroke-width="1.2"/>
      <line x1="160" y1="200" x2="280" y2="200" stroke="#64748b" stroke-width="1.5"/>
      <line x1="220" y1="165" x2="280" y2="200" stroke="#64748b" stroke-width="1.5"/>
      <line x1="100" y1="50" x2="100" y2="165" stroke="#cbd5e1" stroke-dasharray="3,3" stroke-width="1.2"/>
      <line x1="220" y1="50" x2="220" y2="165" stroke="#64748b" stroke-width="1.5"/>
      <line x1="280" y1="85" x2="280" y2="200" stroke="#64748b" stroke-width="1.5"/>
      <line x1="160" y1="85" x2="160" y2="200" stroke="#64748b" stroke-width="1.5"/>
      <!-- Đường chéo cắt nhau tại tâm O -->
      <line x1="100" y1="165" x2="280" y2="85" stroke="#dc2626" stroke-width="2"/>
      <line x1="160" y1="200" x2="220" y2="50" stroke="#2563eb" stroke-dasharray="4,4" stroke-width="1.8"/>
      <circle cx="190" cy="125" r="3.5" fill="#dc2626"/>
      <text x="198" y="128" font-size="12" font-weight="bold" fill="#dc2626">O</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\coordinate (A) at (0,0); \\coordinate (B) at (2,0);
  \\coordinate (C) at (3,0.8); \\coordinate (D) at (1,0.8);
  \\coordinate (A1) at (0,2); \\coordinate (B1) at (2,2);
  \\coordinate (C1) at (3,2.8); \\coordinate (D1) at (1,2.8);
  \\draw[dashed] (A) -- (D) -- (C) (D1) -- (D);
  \\draw (A1) -- (B1) -- (C1) -- (D1) -- cycle;
  \\draw (A) -- (B) -- (C) (A1) -- (A) (B1) -- (B) (C1) -- (C);
  \\draw[red,thick] (A) -- (C1);
  \\coordinate (O) at ($(A)!0.5!(C1)$);
  \\fill[red] (O) circle (2pt) node[right]{O};
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d3-ex4",
    title: "Hình thành hình chóp cụt từ hình chóp",
    caption: "Cắt hình chóp bởi mặt phẳng song song với đáy, phần nằm giữa đáy và mặt phẳng là hình chóp cụt",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 3: Hình lăng trụ, hình hộp, hình chóp cụt & Bài toán thực tế",
    tags: ["hình-chóp-cụt", "mặt-phẳng-cắt", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <circle cx="190" cy="20" r="3" fill="#64748b"/>
      <text x="187" y="12" font-size="10" fill="#64748b">S</text>
      <!-- Chóp nhỏ đỉnh S nét nhạt -->
      <line x1="190" y1="20" x2="135" y2="85" stroke="#94a3b8" stroke-dasharray="2,2" stroke-width="1"/>
      <line x1="190" y1="20" x2="245" y2="85" stroke="#94a3b8" stroke-dasharray="2,2" stroke-width="1"/>
      <line x1="190" y1="20" x2="165" y2="105" stroke="#94a3b8" stroke-dasharray="2,2" stroke-width="1"/>
      <!-- Hình chóp cụt đậm nét -->
      <polygon points="135,85 220,85 245,105 165,105" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <line x1="80" y1="185" x2="250" y2="185" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.2"/>
      <line x1="80" y1="185" x2="130" y2="230" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="130" y1="230" x2="310" y2="230" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="250" y1="185" x2="310" y2="230" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="135" y1="85" x2="80" y2="185" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.2"/>
      <line x1="165" y1="105" x2="130" y2="230" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="245" y1="105" x2="310" y2="230" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="220" y1="85" x2="250" y2="185" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.2"/>
      <text x="260" y="95" font-size="11" font-weight="bold" fill="#d97706">(P) // (Đáy)</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\coordinate (S) at (2,3.5);
  \\coordinate (A) at (0.5,0.7); \\coordinate (B) at (1.2,-0.2);
  \\coordinate (C) at (3.8,-0.2); \\coordinate (D) at (3.2,0.7);
  \\coordinate (Ap) at ($(S)!0.5!(A)$); \\coordinate (Bp) at ($(S)!0.5!(B)$);
  \\coordinate (Cp) at ($(S)!0.5!(C)$); \\coordinate (Dp) at ($(S)!0.5!(D)$);
  \\draw[dashed] (S) -- (Ap) (S) -- (Bp) (S) -- (Cp) (S) -- (Dp);
  \\draw[thick] (Ap) -- (Bp) -- (Cp) -- (Dp) -- cycle;
  \\draw[thick] (A) -- (B) -- (C) (Ap) -- (A) (Bp) -- (B) (Cp) -- (C);
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d3-ex5",
    title: "Ba cặp mặt đối diện song song của hình hộp chữ nhật",
    caption: "Hình hộp chữ nhật ABCD.A'B'C'D' có đúng 3 cặp mặt đối diện song song từng đôi một",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 3: Hình lăng trụ, hình hộp, hình chóp cụt & Bài toán thực tế",
    tags: ["hình-hộp-chữ-nhật", "mặt-đối-diện", "song-song", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="90" y="60" width="140" height="110" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
      <line x1="90" y1="60" x2="150" y2="30" stroke="#3b82f6" stroke-width="1.8"/>
      <line x1="230" y1="60" x2="290" y2="30" stroke="#3b82f6" stroke-width="1.8"/>
      <line x1="150" y1="30" x2="290" y2="30" stroke="#3b82f6" stroke-width="1.8"/>
      <line x1="230" y1="170" x2="290" y2="140" stroke="#3b82f6" stroke-width="1.8"/>
      <line x1="290" y1="30" x2="290" y2="140" stroke="#3b82f6" stroke-width="1.8"/>
      <line x1="90" y1="170" x2="150" y2="140" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.5"/>
      <line x1="150" y1="30" x2="150" y2="140" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.5"/>
      <line x1="150" y1="140" x2="290" y2="140" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.5"/>
      <text x="140" y="120" font-size="12" font-weight="bold" fill="#1d4ed8">3 cặp mặt</text>
      <text x="135" y="138" font-size="11" fill="#475569">song song</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\draw[thick,blue] (0,0) rectangle (2.5,1.8);
  \\draw[thick,blue] (0,1.8) -- (1,2.5) -- (3.5,2.5) -- (2.5,1.8);
  \\draw[thick,blue] (2.5,0) -- (3.5,0.7) -- (3.5,2.5);
  \\draw[dashed,gray] (0,0) -- (1,0.7) -- (3.5,0.7) (1,0.7) -- (1,2.5);
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d3-ex6",
    title: "Hình lăng trụ lục giác",
    caption: "Hình lăng trụ lục giác có 8 mặt, 12 đỉnh và 18 cạnh",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 3: Hình lăng trụ, hình hộp, hình chóp cụt & Bài toán thực tế",
    tags: ["lăng-trụ-lục-giác", "đỉnh-cạnh-mặt", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <!-- Đáy trên lục giác -->
      <polygon points="120,40 160,30 220,30 260,40 240,60 140,60" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
      <!-- Đáy dưới lục giác -->
      <polygon points="120,180 160,170 220,170 260,180 240,200 140,200" fill="none" stroke="#16a34a" stroke-width="1.8"/>
      <!-- Cạnh bên -->
      <line x1="120" y1="40" x2="120" y2="180" stroke="#16a34a" stroke-width="1.8"/>
      <line x1="140" y1="60" x2="140" y2="200" stroke="#16a34a" stroke-width="1.8"/>
      <line x1="240" y1="60" x2="240" y2="200" stroke="#16a34a" stroke-width="1.8"/>
      <line x1="260" y1="40" x2="260" y2="180" stroke="#16a34a" stroke-width="1.8"/>
      <line x1="160" y1="30" x2="160" y2="170" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.2"/>
      <line x1="220" y1="30" x2="220" y2="170" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.2"/>
      <text x="280" y="115" font-size="11" font-weight="bold" fill="#15803d">8 mặt</text>
      <text x="280" y="132" font-size="11" font-weight="bold" fill="#15803d">12 đỉnh</text>
      <text x="280" y="149" font-size="11" font-weight="bold" fill="#15803d">18 cạnh</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.8]
  \\coordinate (A1) at (0,2); \\coordinate (B1) at (0.8,1.6);
  \\coordinate (C1) at (2.2,1.6); \\coordinate (D1) at (3,2);
  \\coordinate (E1) at (2.4,2.5); \\coordinate (F1) at (0.6,2.5);
  \\draw (A1) -- (B1) -- (C1) -- (D1) -- (E1) -- (F1) -- cycle;
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d3-ex7",
    title: "Thiết diện qua trung điểm cạnh đáy lăng trụ tam giác",
    caption: "M, M' là trung điểm BC, B'C' thì tứ giác AMM'A' là hình bình hành",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 3: Hình lăng trụ, hình hộp, hình chóp cụt & Bài toán thực tế",
    tags: ["hình-bình-hành", "lăng-trụ-tam-giác", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <polygon points="100,40 180,65 260,40" fill="none" stroke="#0284c7" stroke-width="1.5"/>
      <line x1="100" y1="185" x2="260" y2="185" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.2"/>
      <line x1="100" y1="185" x2="180" y2="210" stroke="#0284c7" stroke-width="1.5"/>
      <line x1="180" y1="210" x2="260" y2="185" stroke="#0284c7" stroke-width="1.5"/>
      <line x1="100" y1="40" x2="100" y2="185" stroke="#0284c7" stroke-width="1.5"/>
      <line x1="180" y1="65" x2="180" y2="210" stroke="#0284c7" stroke-width="1.5"/>
      <line x1="260" y1="40" x2="260" y2="185" stroke="#0284c7" stroke-width="1.5"/>
      <!-- Thiết diện AMM'A' -->
      <polygon points="100,40 220,52 220,197 100,185" fill="#fed7aa" fill-opacity="0.8" stroke="#ea580c" stroke-width="2"/>
      <circle cx="220" cy="52" r="3" fill="#ea580c"/>
      <text x="228" y="52" font-size="10" font-weight="bold" fill="#ea580c">M'</text>
      <circle cx="220" cy="197" r="3" fill="#ea580c"/>
      <text x="228" y="200" font-size="10" font-weight="bold" fill="#ea580c">M</text>
      <text x="245" y="125" font-size="11" font-weight="bold" fill="#ea580c">AMM'A'</text>
      <text x="245" y="140" font-size="10" fill="#475569">là HBH</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\coordinate (A) at (0,0); \\coordinate (B) at (1.5,-0.5); \\coordinate (C) at (3,0);
  \\coordinate (Ap) at (0,2.5); \\coordinate (Bp) at (1.5,2.0); \\coordinate (Cp) at (3,2.5);
  \\coordinate (M) at ($(B)!0.5!(C)$); \\coordinate (Mp) at ($(Bp)!0.5!(Cp)$);
  \\draw[dashed] (A) -- (C);
  \\draw (A) -- (B) -- (C) (Ap) -- (Bp) -- (Cp) -- cycle (A) -- (Ap) (B) -- (Bp) (C) -- (Cp);
  \\fill[orange!25,draw=orange,thick] (A) -- (M) -- (Mp) -- (Ap) -- cycle;
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d3-ex8",
    title: "Ứng dụng sàn tầng toà nhà song song cách đều",
    caption: "Các mặt sàn song song cách đều h = 3.3m, đường cáp / thang máy cắt qua theo định lý Thalès",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 3: Hình lăng trụ, hình hộp, hình chóp cụt & Bài toán thực tế",
    tags: ["thực-tế", "sàn-tầng-song-song", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <!-- Tầng 3 -->
      <polygon points="60,45 260,45 320,75 120,75" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
      <text x="75" y="62" font-size="10" font-weight="bold" fill="#475569">Tầng 3</text>
      <!-- Tầng 2 -->
      <polygon points="60,115 260,115 320,145 120,145" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
      <text x="75" y="132" font-size="10" font-weight="bold" fill="#475569">Tầng 2</text>
      <!-- Tầng 1 -->
      <polygon points="60,185 260,185 320,215 120,215" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
      <text x="75" y="202" font-size="10" font-weight="bold" fill="#475569">Tầng 1</text>
      <!-- Cáp / thang máy nghiêng -->
      <line x1="160" y1="30" x2="220" y2="230" stroke="#dc2626" stroke-width="2.5"/>
      <text x="230" y="130" font-size="11" font-weight="bold" fill="#dc2626">d (cáp)</text>
      <text x="15" y="95" font-size="10" fill="#dc2626">3.3 m</text>
      <text x="15" y="165" font-size="10" fill="#dc2626">3.3 m</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\draw[fill=gray!15] (0,2.4) -- (3,2.4) -- (4,3) -- (1,3) -- cycle;
  \\draw[fill=gray!15] (0,1.2) -- (3,1.2) -- (4,1.8) -- (1,1.8) -- cycle;
  \\draw[fill=gray!15] (0,0) -- (3,0) -- (4,0.6) -- (1,0.6) -- cycle;
  \\draw[red,very thick] (1.5,3.3) -- (2.3,-0.3);
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d3-ex9",
    title: "Bể chứa nước bê tông hình chóp cụt tứ giác đều",
    caption: "Bể nước có đáy lớn 3m, đáy nhỏ 1.5m và chiều cao h = 2m",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 3: Hình lăng trụ, hình hộp, hình chóp cụt & Bài toán thực tế",
    tags: ["bể-nước", "hình-chóp-cụt", "thực-tế", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <polygon points="140,55 220,55 250,85 170,85" fill="#f8fafc" stroke="#0284c7" stroke-width="1.8"/>
      <line x1="80" y1="180" x2="260" y2="180" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.2"/>
      <line x1="80" y1="180" x2="130" y2="225" stroke="#0284c7" stroke-width="1.8"/>
      <line x1="130" y1="225" x2="330" y2="225" stroke="#0284c7" stroke-width="1.8"/>
      <line x1="260" y1="180" x2="330" y2="225" stroke="#0284c7" stroke-width="1.8"/>
      <line x1="140" y1="55" x2="80" y2="180" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.2"/>
      <line x1="170" y1="85" x2="130" y2="225" stroke="#0284c7" stroke-width="1.8"/>
      <line x1="250" y1="85" x2="330" y2="225" stroke="#0284c7" stroke-width="1.8"/>
      <line x1="220" y1="55" x2="260" y2="180" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.2"/>
      <!-- Nước tô xanh nhẹ -->
      <polygon points="170,85 250,85 330,225 130,225" fill="#38bdf8" fill-opacity="0.25"/>
      <text x="180" y="47" font-size="10" font-weight="bold" fill="#0284c7">Đáy = 1.5 m</text>
      <text x="200" y="240" font-size="10" font-weight="bold" fill="#0284c7">Đáy = 3 m</text>
      <text x="30" y="140" font-size="10" font-weight="bold" fill="#0369a1">h = 2 m</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.8]
  \\coordinate (A1) at (1.5,2); \\coordinate (B1) at (2,1.5);
  \\coordinate (C1) at (3.5,1.5); \\coordinate (D1) at (3,2);
  \\coordinate (A) at (0.5,0.7); \\coordinate (B) at (1.2,-0.2);
  \\coordinate (C) at (4.2,-0.2); \\coordinate (D) at (3.5,0.7);
  \\draw[dashed] (A) -- (D) (A1) -- (A) (D1) -- (D) (D) -- (C);
  \\draw[thick] (A1) -- (B1) -- (C1) -- (D1) -- cycle;
  \\draw[thick] (A) -- (B) -- (C) (B1) -- (B) (C1) -- (C);
\\end{tikzpicture}`
  },
  {
    id: "tikz-g11-l13-d3-ex10",
    title: "Cắt khối gỗ hình hộp chữ nhật theo thiết diện",
    caption: "Mặt phẳng đi qua các trung điểm tạo thiết diện chia khối hộp thành hai phần tương đương",
    grade: "11",
    chapter: "Chương IV: Quan hệ song song trong không gian",
    lesson: "Bài 13: Hai mặt phẳng song song",
    topic: "Dạng 3: Hình lăng trụ, hình hộp, hình chóp cụt & Bài toán thực tế",
    tags: ["khối-gỗ", "thiết-diện", "hình-hộp", "lớp 11"],
    svg: `<svg viewBox="0 0 380 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="90" y="60" width="140" height="110" fill="none" stroke="#78350f" stroke-width="1.8"/>
      <line x1="90" y1="60" x2="150" y2="30" stroke="#78350f" stroke-width="1.8"/>
      <line x1="230" y1="60" x2="290" y2="30" stroke="#78350f" stroke-width="1.8"/>
      <line x1="150" y1="30" x2="290" y2="30" stroke="#78350f" stroke-width="1.8"/>
      <line x1="230" y1="170" x2="290" y2="140" stroke="#78350f" stroke-width="1.8"/>
      <line x1="290" y1="30" x2="290" y2="140" stroke="#78350f" stroke-width="1.8"/>
      <line x1="90" y1="170" x2="150" y2="140" stroke="#d6d3d1" stroke-dasharray="3,3" stroke-width="1.2"/>
      <line x1="150" y1="30" x2="150" y2="140" stroke="#d6d3d1" stroke-dasharray="3,3" stroke-width="1.2"/>
      <line x1="150" y1="140" x2="290" y2="140" stroke="#d6d3d1" stroke-dasharray="3,3" stroke-width="1.2"/>
      <!-- Mặt cắt thiết diện vàng nhạt -->
      <polygon points="90,115 220,45 290,85 160,155" fill="#fef08a" fill-opacity="0.85" stroke="#ca8a04" stroke-width="2"/>
      <text x="140" y="105" font-size="11" font-weight="bold" fill="#854d0e">Mặt cắt thiết diện</text>
    </svg>`,
    tikz: `\\begin{tikzpicture}[scale=0.9]
  \\draw[thick,brown!70!black] (0,0) rectangle (2.5,1.8);
  \\draw[thick,brown!70!black] (0,1.8) -- (1,2.5) -- (3.5,2.5) -- (2.5,1.8);
  \\draw[thick,brown!70!black] (2.5,0) -- (3.5,0.7) -- (3.5,2.5);
  \\fill[yellow!40,draw=yellow!80!black,thick] (0,0.9) -- (2.0,2.15) -- (3.5,1.6) -- (1.5,0.35) -- cycle;
\\end{tikzpicture}`
  }
];

// ==========================================================================
// HÀM TIỆN ÍCH QUẢN LÝ HÌNH VẼ & TIKZ
// ==========================================================================

// Tìm hình vẽ liên quan đến đúng bài học hoặc đúng chương (TUYỆT ĐỐI không lấy hình của chương khác)
window.getTikzDiagramForLesson = function(gradeId, chapterId, lessonId) {
  // 1. Tìm khớp chính xác bài học
  if (lessonId) {
    const directMatch = window.MATH_TIKZ_LIBRARY.find(d => d.lessonId === lessonId);
    if (directMatch) return directMatch;
  }
  // 2. Tìm khớp chính xác chương của bài học đó
  if (chapterId) {
    const chMatch = window.MATH_TIKZ_LIBRARY.find(d => d.chapterId === chapterId);
    if (chMatch) return chMatch;
  }
  // Nếu chương/bài học không có hình vẽ riêng (ví dụ các bài đại số, số học thuần túy), trả về null để ẩn khung hình vẽ
  return null;
};

// Kiểm tra xem chương/bài học có phải là Hình học không gian hay không và trả về khung hình minh họa 3D trực quan đi kèm
window.SPATIAL_CHAPTER_IDS = ["g7-c8", "g8-c10", "g9-c8", "g11-c4", "g11-c7", "g12-c2", "g12-c5"];

window.getSpatialIllustrationHtml = function(questionText, gradeId, chapterId, lessonId, options) {
  const opts = options || {};
  const q = String(questionText || "").toLowerCase();

  // 0. NẾU CÓ CHỈ ĐỊNH RÕ DIAGRAM ID THEO BÀI TOÁN: TRẢ VỀ HÌNH VẼ CHÍNH XÁC ĐÓ
  if (opts.diagramId) {
    const directDiag = window.MATH_TIKZ_LIBRARY.find(d => d.id === opts.diagramId);
    if (directDiag) {
      return renderDiagramCard(directDiag, q);
    }
  }

  // Helper hàm render card hình vẽ (Tích hợp Không gian Hình học 3D Động Xoay 360 độ)
  function renderDiagramCard(diagram, questionText) {
    const model3DKey = (window.mapTo3DModelKey && typeof window.mapTo3DModelKey === 'function')
      ? window.mapTo3DModelKey(diagram.id, diagram.title, questionText)
      : null;

    if (!model3DKey) {
      return `
        <div class="my-2.5 p-3 bg-white/95 rounded-xl border border-indigo-100 shadow-2xs flex flex-col sm:flex-row items-center gap-3">
          <div class="w-full sm:w-44 shrink-0 bg-slate-50/70 rounded-lg p-1.5 border border-slate-100 flex items-center justify-center">
            ${diagram.svg}
          </div>
          <div class="text-xs text-slate-600 space-y-1 flex-1">
            <div class="font-bold text-indigo-900 flex items-center gap-1.5">
              <i data-lucide="box" class="w-3.5 h-3.5 text-indigo-600"></i>
              <span>Hình minh họa: ${diagram.title}</span>
            </div>
            <p class="text-[11px] text-slate-500 leading-relaxed">${diagram.desc}</p>
          </div>
        </div>
      `;
    }

    const cardUid = 'sp3d_' + Math.random().toString(36).substring(2, 8);

    return `
      <div class="my-3 p-3.5 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-2xl border-2 border-indigo-500/40 shadow-lg text-white">
        <!-- HEADER THANH ĐIỀU HƯỚNG TAB 3D ĐỘNG VS 2D SGK -->
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2.5 border-b border-indigo-500/30">
          <div class="flex items-center gap-2">
            <span class="w-7 h-7 rounded-xl bg-indigo-600 text-amber-300 flex items-center justify-center font-bold text-xs shrink-0 border border-indigo-400/50">
              <i data-lucide="box" class="w-4 h-4"></i>
            </span>
            <div>
              <h4 class="text-xs sm:text-sm font-black text-amber-300 leading-snug">${diagram.title}</h4>
              <p class="text-[11px] text-indigo-200/80">Hình học không gian động • Tương tác xoay 360°</p>
            </div>
          </div>

          <div class="flex items-center gap-1.5">
            <!-- TABS SWITCHER -->
            <button id="tab-btn-3d-${cardUid}" onclick="window.switchDiagramMode('${cardUid}', '3d')" 
              class="px-2.5 py-1 text-xs font-bold rounded-lg bg-indigo-600 text-white shadow-xs transition flex items-center gap-1">
              <i data-lucide="rotate-cw" class="w-3 h-3 text-amber-300"></i>
              <span>3D Động</span>
            </button>
            <button id="tab-btn-2d-${cardUid}" onclick="window.switchDiagramMode('${cardUid}', '2d')" 
              class="px-2.5 py-1 text-xs font-bold rounded-lg bg-slate-800 text-slate-300 hover:text-white transition flex items-center gap-1">
              <i data-lucide="image" class="w-3 h-3"></i>
              <span>2D SGK</span>
            </button>
            <!-- MỞ PHÒNG LAB TOÀN MÀN HÌNH -->
            <button onclick="window.openSpatial3DStudioModal('${model3DKey}')" 
              title="Mở toàn màn hình trong Phòng Lab 3D"
              class="px-2.5 py-1 text-xs font-bold rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 transition flex items-center gap-1 shadow-xs">
              <i data-lucide="maximize-2" class="w-3 h-3"></i>
              <span class="hidden sm:inline">Phòng Lab</span>
            </button>
          </div>
        </div>

        <!-- PANE 1: 3D INTERACTIVE CANVAS (KHUNG CAO LỚN CHIẾM ĐA SỐ KHUNG HÌNH) -->
        <div id="pane-3d-${cardUid}" class="space-y-2">
          <div class="relative w-full h-[450px] sm:h-[500px] md:h-[540px] bg-slate-950 rounded-2xl overflow-hidden border border-indigo-500/40 shadow-inner group">
            <canvas id="canvas-${cardUid}" data-3d-model="${model3DKey}" class="w-full h-full cursor-grab active:cursor-grabbing block"></canvas>

            <!-- Hướng dẫn góc trên bên trái -->
            <div class="absolute top-3 left-3 px-3 py-1.5 rounded-xl bg-slate-900/80 backdrop-blur-sm text-xs text-slate-300 border border-slate-700/60 pointer-events-none flex items-center gap-1.5 shadow-sm">
              <i data-lucide="move" class="w-3.5 h-3.5 text-amber-400 animate-pulse"></i>
              <span>Giữ chuột / vuốt để xoay 360° • Lăn chuột phóng to</span>
            </div>

            <!-- Thanh điều khiển thu nhỏ ở góc phải dưới (không che khuất hình đáy) -->
            <div class="absolute bottom-3 right-3 flex items-center gap-1.5 p-1.5 bg-slate-900/80 hover:bg-slate-900/95 backdrop-blur-md rounded-xl border border-slate-700/60 shadow-lg transition">
              <button onclick="window.toggleViewerAutoRotate('${cardUid}')" id="btn-rotate-${cardUid}"
                class="px-2.5 py-1.5 bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-bold rounded-lg transition flex items-center gap-1.5">
                <i data-lucide="rotate-cw" class="w-3.5 h-3.5 text-amber-400"></i>
                <span id="txt-rotate-${cardUid}">Tự Xoay</span>
              </button>
              <button onclick="window.resetViewerCam('${cardUid}')" 
                class="px-2.5 py-1.5 bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-bold rounded-lg transition flex items-center gap-1.5">
                <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i>
                <span>Góc Chuẩn</span>
              </button>
              <div class="w-px h-4 bg-slate-700 mx-0.5"></div>
              <button onclick="window.setViewerPreset('${cardUid}', 'top')" class="px-2 py-1.5 bg-white/10 hover:bg-white/20 text-slate-300 text-xs font-bold rounded-lg transition">Trên</button>
              <button onclick="window.setViewerPreset('${cardUid}', 'front')" class="px-2 py-1.5 bg-white/10 hover:bg-white/20 text-slate-300 text-xs font-bold rounded-lg transition">Trước</button>
              <button onclick="window.setViewerPreset('${cardUid}', 'side')" class="px-2 py-1.5 bg-white/10 hover:bg-white/20 text-slate-300 text-xs font-bold rounded-lg transition">Cạnh</button>
            </div>
          </div>
        </div>

        <!-- PANE 2: 2D SGK VECTOR SVG (MẶC ĐỊNH ẨN) -->
        <div id="pane-2d-${cardUid}" class="hidden bg-white p-4 rounded-xl border border-slate-200 text-slate-800">
          <div class="max-w-md mx-auto flex items-center justify-center">
            ${diagram.svg}
          </div>
        </div>

        <!-- MÔ TẢ & CÔNG THỨC GỌN GÀNG (FOOTER CHIẾM DIỆN TÍCH NHỎ) -->
        <div class="mt-2.5 px-3.5 py-2.5 bg-slate-950/70 rounded-xl border border-indigo-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs">
          <div class="flex items-center gap-2 text-indigo-200/90 leading-relaxed flex-1">
            <i data-lucide="info" class="w-4 h-4 text-indigo-400 shrink-0"></i>
            <span>${diagram.desc}</span>
          </div>
          ${diagram.formula ? `
            <div class="px-3 py-1 bg-indigo-950/90 rounded-lg border border-indigo-500/40 text-center font-mono text-amber-300 text-xs shrink-0 whitespace-nowrap shadow-xs">
              $${diagram.formula}$
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  // 1. CÁC CÂU HỎI LÝ THUYẾT / TIÊN ĐỀ / ĐẾM TỔ HỢP / ĐỊNH NGHĨA THUẦN TÚY:
  // TUYỆT ĐỐI KHÔNG GHÉP HÌNH KHÔNG PHÙ HỢP
  const isPureTheoryOrCounting = (
    /có bao nhiêu mặt phẳng đi qua 3 điểm/i.test(q) ||
    /nêu các cách xác định một mặt phẳng/i.test(q) ||
    /nếu đường thẳng d có hai điểm phân biệt thuộc/i.test(q) ||
    /cho 6 điểm phân biệt trong đó không có 4 điểm/i.test(q) ||
    /nếu hai mặt phẳng phân biệt.*có một điểm chung/i.test(q) ||
    /muốn tìm giao tuyến.*tối thiểu bao nhiêu điểm chung/i.test(q) ||
    /muốn tìm giao điểm của đường thẳng d với mặt phẳng/i.test(q) ||
    /khái niệm thiết diện/i.test(q) ||
    /thiết diện của hình chóp tứ giác.*tối đa bao nhiêu cạnh/i.test(q) ||
    /thế nào là hai đường thẳng chéo nhau/i.test(q) ||
    /hai đường thẳng song song trong không gian là hai đường thẳng/i.test(q) ||
    /trong tam giác abc, nếu m, n lần lượt là trung điểm/i.test(q) ||
    /nêu định lý về giao tuyến của ba mặt phẳng/i.test(q) ||
    /phát biểu định lý về giao tuyến/i.test(q) ||
    /phát biểu định lý thalès/i.test(q) ||
    /nêu dấu hiệu nhận biết/i.test(q) ||
    /nêu các vị trí tương đối/i.test(q) ||
    /cặp cạnh đối diện nào song song/i.test(q) ||
    /trong không gian, cho ba đường thẳng phân biệt.*nếu a.*song song.*b/i.test(q) ||
    /trong không gian, nếu a.*song song.*b và c.*song song.*b/i.test(q) ||
    /tứ diện abcd có tất cả bao nhiêu cặp cạnh chéo nhau/i.test(q) ||
    /4 đường thẳng phân biệt đôi một song song.*tối đa bao nhiêu mặt phẳng/i.test(q) ||
    /qua một điểm nằm ngoài một mặt phẳng cho trước/i.test(q) ||
    /hai mặt phẳng phân biệt cùng song song với một mặt phẳng thứ ba/i.test(q) ||
    /hai mặt phẳng song song chắn trên hai đường thẳng song song/i.test(q) ||
    /đoạn thẳng nối hai điểm bất kì thuộc hai mặt phẳng song song có độ dài ngắn nhất khi nào/i.test(q) ||
    /phép chiếu song song biến ba điểm thẳng hàng/i.test(q) ||
    /phép chiếu song song biến hai đường thẳng song song/i.test(q) ||
    /phép chiếu song song có bảo toàn tỉ số độ dài/i.test(q) ||
    /phép chiếu song song có luôn bảo toàn độ lớn của một góc/i.test(q) ||
    /nếu m là trung điểm của đoạn thẳng ab, thì hình chiếu/i.test(q) ||
    /cho hình bình hành abcd\. hình chiếu song song của hình bình hành/i.test(q) ||
    /cho đoạn thẳng ab có độ dài bằng a\. khi nào hình chiếu/i.test(q) ||
    /thiết diện của tứ diện cắt bởi mặt phẳng song song với hai cạnh đối của tứ diện là hình gì/i.test(q)
  );
  if (isPureTheoryOrCounting) {
    return "";
  }

  let matchedId = null;

  // 3. Khớp chính xác 100% theo nội dung đề bài và hình học cụ thể:
  // Bài 10: Điểm O thuộc những mặt phẳng nào trong hình chóp S.ABCD (Dạng 1 Bài 6)
  if (/điểm o thuộc những mặt phẳng nào/i.test(q) || (/o là giao điểm của hai đường chéo ac và bd/i.test(q) && /thuộc những mặt phẳng nào/i.test(q))) {
    matchedId = "tikz-g11-pyramid-point-o";
  }
  // Bài 10: Giao điểm của MN với đáy (ABCD) trong hình chóp S.ABCD (Dạng 1 Ví dụ 2 & Bài 8)
  else if (/mn không song song.*ab/i.test(q) || (/m trên cạnh sa/i.test(q) && /n trên cạnh sb/i.test(q)) || /i là giao điểm của mn và ab/i.test(q)) {
    matchedId = "tikz-g11-line-plane-intersection";
  }
  // Bài 10: Tứ diện ABCD có P trên AB, Q trên CD chứng minh PQ và BC chéo nhau (Dạng 1 Bài 9)
  else if (/p trên cạnh ab/i.test(q) && /q trên cạnh cd/i.test(q) && /chéo nhau/i.test(q)) {
    matchedId = "tikz-g11-skew-lines-pq";
  }
  // Bài 10: 4 điểm không đồng phẳng tạo thành 4 mặt phẳng của tứ diện (Dạng 1 Ví dụ 1 & Bài 5)
  else if (/4 điểm.*không đồng phẳng.*bao nhiêu mặt phẳng/i.test(q)) {
    matchedId = "tikz-g11-4points-tetra";
  }
  // Bài 10: Tứ diện ABCD có M trên AB, N trên AC thuộc (ABC) (Dạng 1 Bài 7)
  else if (/m trên cạnh ab/i.test(q) && /n trên cạnh ac/i.test(q) && /nằm trong mặt phẳng nào/i.test(q)) {
    matchedId = "tikz-g11-line-on-face-tetra";
  }
  // Bài 10: Hình chóp tứ giác S.ABCD có bao nhiêu mặt, bao nhiêu cạnh (Dạng 1 Bài 4)
  else if (/hình chóp tứ giác s\.abcd có bao nhiêu mặt/i.test(q)) {
    matchedId = "tikz-g11-pyramid-structure";
  }

  // Bài 10: Dạng 2 - Giao tuyến (SAB) ∩ (SBC) là SB (Bài 2)
  else if (/giao tuyến của mặt bên \(sab\) và mặt bên \(sbc\)/i.test(q)) {
    matchedId = "tikz-g11-pyramid-edge-sb";
  }
  // Bài 10: Dạng 2 - Giao tuyến (SCD) ∩ (ABCD) là CD (Bài 3)
  else if (/giao tuyến của mặt phẳng \(scd\) và mặt đáy \(abcd\)/i.test(q)) {
    matchedId = "tikz-g11-pyramid-edge-cd";
  }
  // Bài 10: Dạng 2 - Giao tuyến (SAC) ∩ (SBD) = SO của hình chóp S.ABCD (Ví dụ 1 & Bài 5)
  else if (/giao tuyến.*\(sac\).*\(sbd\)/i.test(q) || (/giao tuyến hai mặt phẳng/i.test(q) && /s\.abcd/i.test(q) && /o = ac/i.test(q))) {
    matchedId = "tikz-g11-pyramid-intersection";
  }
  // Bài 10: Dạng 2 - Tứ diện ABCD, giao tuyến (DMN) ∩ (BCD) = DE (Ví dụ 2 & Bài 6)
  else if ((/\(dmn\)/i.test(q) && /\(bcd\)/i.test(q)) || (/mn cắt bc tại e/i.test(q) && /tứ diện abcd/i.test(q))) {
    matchedId = "tikz-g11-tetra-intersection-de";
  }
  // Bài 10: Dạng 2 - Hình chóp đáy hình thang, giao tuyến (SAD) ∩ (SBC) = SK (Bài 7)
  else if (/đáy abcd là hình thang.*ad cắt bc tại k/i.test(q) || (/giao tuyến của hai mặt phẳng \(sad\) và \(sbc\)/i.test(q) && /k/i.test(q))) {
    matchedId = "tikz-g11-pyramid-trapezoid-sk";
  }
  // Bài 10: Dạng 2 - Hình chóp đáy tứ giác lồi, giao tuyến (ABM) ∩ (SCD) = ME (Bài 8)
  else if (/ab và cd cắt nhau tại e.*\(abm\).*\(scd\)/i.test(q) || (/giao tuyến của mặt phẳng \(abm\) và mặt phẳng \(scd\)/i.test(q) && /me/i.test(q))) {
    matchedId = "tikz-g11-pyramid-intersection-me";
  }
  // Bài 10: Dạng 2 - Tứ diện ABCD, giao tuyến IP và NJ của (MNP) (Bài 9)
  else if (/m, n, p.*mn cắt bc tại i.*mp cắt ad tại j/i.test(q) || (/giao tuyến của mặt phẳng \(mnp\)/i.test(q) && /ip/i.test(q))) {
    matchedId = "tikz-g11-tetra-intersections-ip-nj";
  }
  // Bài 10: Dạng 2 - Hình chóp đáy ABCD, giao tuyến (ABM) ∩ (SBD) = BI (Bài 10)
  else if (/\(abm\) với mặt phẳng \(sbd\)/i.test(q) && /m là trung điểm của sc/i.test(q)) {
    matchedId = "tikz-g11-pyramid-intersection-bi";
  }

  // Bài 10: Dạng 3 - Giao điểm N của SD với (ABM) (Ví dụ 1 & Bài 7)
  else if (/giao điểm của đường thẳng sd với mặt phẳng \(abm\)/i.test(q) || /tứ giác abmn là thiết diện của hình chóp/i.test(q)) {
    matchedId = (/tứ giác abmn là thiết diện/i.test(q)) ? "tikz-g11-pyramid-section-abmn" : "tikz-g11-pyramid-sd-intersection-n";
  }
  // Bài 10: Dạng 3 - Thiết diện hình thang MNQP trong hình chóp S.ABCD (Ví dụ 2 & Bài 9)
  else if ((/thiết diện của hình chóp cắt bởi mặt phẳng \(mnp\)/i.test(q) && /sp = 2pa/i.test(q)) || /tứ giác mnqp/i.test(q)) {
    matchedId = "tikz-g11-pyramid-section-mnqp";
  }
  // Bài 10: Dạng 3 - Tứ diện ABCD, giao điểm của DM với (ABC) là M (Bài 4)
  else if (/điểm m thuộc cạnh ab.*giao điểm của đường thẳng dm với mặt phẳng \(abc\)/i.test(q)) {
    matchedId = "tikz-g11-tetra-dm-intersection-m";
  }
  // Bài 10: Dạng 3 - Hình chóp S.ABCD, giao điểm AM với (SBD) là I = AM ∩ SO (Bài 5)
  else if (/lấy điểm m trên cạnh sc.*giao điểm của đường thẳng am với mặt phẳng \(sbd\)/i.test(q)) {
    matchedId = "tikz-g11-pyramid-am-so-i";
  }
  // Bài 10: Dạng 3 - Tứ diện ABCD, thiết diện (MNP) là tam giác MNP (Bài 6)
  else if (/m \\in ab, n \\in ac, p \\in ad.*thiết diện của tứ diện/i.test(q)) {
    matchedId = "tikz-g11-tetra-section-mnp";
  }
  // Bài 10: Dạng 3 - Tứ diện ABCD, G trọng tâm BCD, giao điểm DM với (ABC) là K (Bài 8)
  else if (/g là trọng tâm tam giác bcd.*giao điểm của đường thẳng dm với mặt phẳng \(abc\)/i.test(q)) {
    matchedId = "tikz-g11-tetra-dm-intersection-k";
  }
  // Bài 10: Dạng 3 - Tứ diện đều ABCD cạnh a, thiết diện hình vuông qua 4 trung điểm (Bài 10)
  else if (/tứ diện đều abcd có tất cả các cạnh bằng a.*trung điểm của 4 cạnh/i.test(q)) {
    matchedId = "tikz-g11-tetra-midsegment-parallelogram";
  }

  // Bài 11: Giao tuyến qua S song song AB, CD trong hình chóp S.ABCD (Dạng 3)
  else if ((/giao tuyến của hai mặt phẳng/i.test(q) && /(sab).*(scd)/i.test(q)) || (/giao tuyến.*(sad).*(sbc)/i.test(q)) || (/giao tuyến của hai mặt phẳng.*(sab).*(scd)/i.test(q)) || (/giao tuyến qua s/i.test(q) && /song song với ab/i.test(q))) {
    matchedId = "tikz-g11-parallel-intersection-s";
  }
  // Bài 11: Tứ diện ABCD có 4 trung điểm P, Q, R, S tạo thành hình bình hành PQRS (Dạng 2 & Dạng 3 thiết diện)
  else if ((/p, q, r, s.*trung điểm.*ab, bc, cd, da/i.test(q) && /pqrs là hình bình hành/i.test(q)) || (/thiết diện của tứ diện.*cắt bởi mặt phẳng.*song song với bc và ad/i.test(q))) {
    matchedId = "tikz-g11-tetra-midsegment-parallelogram";
  }
  // Bài 11: Tứ diện ABCD và hai đường thẳng song song (Dạng 2)
  else if (/tứ diện abcd/i.test(q) && /m, n.*trung điểm.*ab.*ac.*chứng minh mn.*bc/i.test(q)) {
    matchedId = "tikz-g11-parallel-lines-tetra";
  }

  // Bài 12: Hình chóp S.ABCD đáy hình bình hành tâm O, OM song song (SAD) (Dạng 1)
  else if ((/s\.abcd.*đáy.*hình bình hành tâm o/i.test(q) && /m là trung điểm.*sc.*chứng minh.*om.*(sad)/i.test(q)) || (/om.*song song.*(sad)/i.test(q))) {
    matchedId = "tikz-g11-line-parallel-pyramid";
  }
  // Bài 12: Dấu hiệu đường thẳng song song mặt phẳng
  else if (/d.*song song.*với một mặt phẳng/i.test(q) && /d.*song song.*a.*nằm trong/i.test(q)) {
    matchedId = "tikz-g11-line-parallel-plane";
  }

  // Bài 13: Hình chóp S.ABCD có trung điểm SA, SB, SC chứng minh (MNP) // (ABCD) (Dạng 1)
  else if ((/s\.abcd.*đáy.*hình bình hành/i.test(q) && /m, n, p.*trung điểm.*sa, sb, sc.*chứng minh.*(mnp).*(abcd)/i.test(q)) || (/(mnp).*song song.*(abcd)/i.test(q))) {
    matchedId = "tikz-g11-planes-parallel-pyramid";
  }
  // Bài 13: Định lý Thalès không gian (Dạng 2: 3 mặt phẳng song song cắt 2 cát tuyến)
  else if (/ba mặt phẳng song song.*(alpha).*(beta).*(gamma).*cắt.*đường thẳng/i.test(q) || (/định lý thalès trong không gian/i.test(q) && /cát tuyến/i.test(q)) || (/a'b'.*8\s*cm.*b'c'/i.test(q))) {
    matchedId = "tikz-g11-thales-space";
  }
  // Bài 13: Lăng trụ tam giác ABC.A'B'C' (Dạng 3)
  else if (/lăng trụ tam giác abc\.a'b'c'/i.test(q) && /hai mặt phẳng đáy/i.test(q)) {
    matchedId = "tikz-g11-parallel-planes-prism";
  }

  // Bài 14: Phép chiếu song song bảo toàn tỉ số và tính chất (Dạng 1)
  else if (/hình chiếu song song.*g'.*trọng tâm/i.test(q) || (/phép chiếu song song/i.test(q) && /theo phương l/i.test(q))) {
    matchedId = "tikz-g11-parallel-projection";
  }

  // Các khối không gian chuẩn khác:
  else if (/mặt cầu|\(s\)/i.test(q) && (gradeId === 12 || /oxyz|tâm i/i.test(q))) {
    matchedId = "tikz-g12-oxyz-sphere";
  } else if (/hình cầu|khối cầu|mặt cầu/i.test(q)) {
    matchedId = "tikz-g9-sphere";
  } else if (/hình nón|khối nón/i.test(q)) {
    matchedId = "tikz-g9-cone";
  } else if (/hình trụ|khối trụ/i.test(q)) {
    matchedId = "tikz-g9-cylinder";
  } else if (/quy tắc hình hộp|ac'/i.test(q) && gradeId === 12) {
    matchedId = "tikz-g12-box-vector-rule";
  } else if (/tích có hướng/i.test(q)) {
    matchedId = "tikz-g12-cross-product-oxyz";
  } else if (/hình hộp|lập phương|abcd\.a'b'c'd'/i.test(q)) {
    matchedId = (chapterId === "g11-c7") ? "tikz-g11-perp-lines-cube" : "tikz-g7-box-cube";
  } else if (/lăng trụ|abc\.a'b'c'/i.test(q)) {
    matchedId = (chapterId === "g11-c4") ? "tikz-g11-parallel-planes-prism" : "tikz-g7-standing-prism";
  } else if (/chóp tứ giác đều/i.test(q)) {
    matchedId = "tikz-g8-pyramid";
  } else if (/chóp tam giác đều/i.test(q)) {
    matchedId = "tikz-g8-regular-tri-pyramid";
  }

  // TUYỆT ĐỐI KHÔNG FALLBACK SANG HÌNH BÀI HỌC CHUNG CHO BÀI TẬP/VÍ DỤ
  if (!matchedId) return "";

  const diagram = window.MATH_TIKZ_LIBRARY.find(d => d.id === matchedId);
  if (!diagram) return "";

  return renderDiagramCard(diagram, q);
};

// Sao chép mã TikZ LaTeX vào clipboard
window.copyTikzCode = function(diagramId) {
  const item = window.MATH_TIKZ_LIBRARY.find(d => d.id === diagramId);
  if (!item) return;

  navigator.clipboard.writeText(item.tikzCode).then(() => {
    // Hiển thị thông báo toast
    showTikzToast(`Đã sao chép mã TikZ LaTeX cho "${item.title}"!`);
  }).catch(() => {
    // Fallback nếu trình duyệt chặn clipboard
    const textarea = document.createElement('textarea');
    textarea.value = item.tikzCode;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showTikzToast(`Đã sao chép mã TikZ LaTeX!`);
  });
};

// Bật/tắt hiển thị mã nguồn TikZ
window.toggleTikzCodeBox = function(boxId) {
  const box = document.getElementById(boxId);
  if (!box) return;
  box.classList.toggle('hidden');
};

// Hiển thị thông báo nhỏ (Toast)
function showTikzToast(msg) {
  let toast = document.getElementById('tikz-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'tikz-toast';
    toast.className = 'fixed bottom-6 right-6 z-[9999] bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 border border-indigo-400 text-xs font-bold transition transform duration-300';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i data-lucide="check-circle" class="w-4 h-4 text-emerald-400"></i> ${msg}`;
  if (window.lucide) window.lucide.createIcons({ root: toast });
  toast.classList.remove('opacity-0', 'translate-y-4', 'hidden');
  toast.classList.add('opacity-100', 'translate-y-0');

  clearTimeout(window._tikzToastTimer);
  window._tikzToastTimer = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-4');
    setTimeout(() => toast.classList.add('hidden'), 300);
  }, 2500);
}
