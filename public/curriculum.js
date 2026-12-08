// 香港中學數學（必修部分）課程課題與內置題庫
// 涵蓋初中（中一至中三）及高中 HKDSE 數學必修部分（中四至中六）

export const CURRICULUM_STRANDS = [
  { id: 'all', name: '全部範疇' },
  { id: 'NA', name: '數與代數' },
  { id: 'MS', name: '度量、圖形與空間' },
  { id: 'DH', name: '數據處理' }
];

export const CURRICULUM_TOPICS = [
  // ===== 數與代數（初中）=====
  { id: 'J-NA-01', level: 'junior', strand: 'NA', name: '有向數與代數式運算', en: 'Directed Numbers & Algebraic Manipulation' },
  { id: 'J-NA-02', level: 'junior', strand: 'NA', name: '一元一次方程與聯立二元一次方程', en: 'Linear & Simultaneous Equations' },
  { id: 'J-NA-03', level: 'junior', strand: 'NA', name: '恆等式與因式分解', en: 'Identities & Factorization' },
  { id: 'J-NA-04', level: 'junior', strand: 'NA', name: '率、比及百分法（盈利、折扣、利息）', en: 'Rate, Ratio & Percentages' },
  { id: 'J-NA-05', level: 'junior', strand: 'NA', name: '整數指數定律與科學記數法', en: 'Laws of Indices & Scientific Notation' },
  { id: 'J-NA-06', level: 'junior', strand: 'NA', name: '一元一次不等式', en: 'Linear Inequalities in One Unknown' },

  // ===== 數與代數（高中 DSE 必修）=====
  { id: 'S-NA-01', level: 'senior', strand: 'NA', name: '一元二次方程（判別式、兩根和與積）', en: 'Quadratic Equations in One Unknown' },
  { id: 'S-NA-02', level: 'senior', strand: 'NA', name: '函數與圖像（配方法、頂點、變換）', en: 'Functions and Graphs' },
  { id: 'S-NA-03', level: 'senior', strand: 'NA', name: '續多項式（餘式定理、因式定理）', en: 'More about Polynomials' },
  { id: 'S-NA-04', level: 'senior', strand: 'NA', name: '指數與對數函數', en: 'Exponential & Logarithmic Functions' },
  { id: 'S-NA-05', level: 'senior', strand: 'NA', name: '變分（正變、反變、聯變、部分變）', en: 'Variations' },
  { id: 'S-NA-06', level: 'senior', strand: 'NA', name: '等差數列與等比數列（AS / GS）', en: 'Arithmetic & Geometric Sequences' },
  { id: 'S-NA-07', level: 'senior', strand: 'NA', name: '複合不等式、二次不等式與線性規劃', en: 'Inequalities & Linear Programming' },

  // ===== 度量、圖形與空間（初中）=====
  { id: 'J-MS-01', level: 'junior', strand: 'MS', name: '平面圖形與立體的面積及體積', en: 'Areas & Volumes (Prisms, Cones, Spheres)' },
  { id: 'J-MS-02', level: 'junior', strand: 'MS', name: '直線與多邊形的角、全等及相似三角形', en: 'Angles, Congruence & Similarity' },
  { id: 'J-MS-03', level: 'junior', strand: 'MS', name: '畢氏定理與基礎三角比', en: 'Pythagoras Theorem & Basic Trigonometry' },
  { id: 'J-MS-04', level: 'junior', strand: 'MS', name: '直線坐標幾何（距離、斜率、分點）', en: 'Coordinate Geometry of Straight Lines' },

  // ===== 度量、圖形與空間（高中 DSE 必修）=====
  { id: 'S-MS-01', level: 'senior', strand: 'MS', name: '直線方程與垂直／平行條件', en: 'Equations of Straight Lines' },
  { id: 'S-MS-02', level: 'senior', strand: 'MS', name: '圓的基本性質與切線性質', en: 'Basic & Tangent Properties of Circles' },
  { id: 'S-MS-03', level: 'senior', strand: 'MS', name: '圓的方程與軌跡', en: 'Equations of Circles & Locus' },
  { id: 'S-MS-04', level: 'senior', strand: 'MS', name: '續三角學（正弦／餘弦公式、三維應用）', en: 'More about Trigonometry (2D & 3D)' },

  // ===== 數據處理（初中 + 高中 DSE 必修）=====
  { id: 'J-DH-01', level: 'junior', strand: 'DH', name: '集中趨勢的量度（平均數、中位數、眾數）', en: 'Measures of Central Tendency' },
  { id: 'J-DH-02', level: 'junior', strand: 'DH', name: '簡易概率與期望值', en: 'Simple Probability & Expected Value' },
  { id: 'S-DH-01', level: 'senior', strand: 'DH', name: '離差的量度（標準差、四分位數間距、箱形圖）', en: 'Measures of Dispersion' },
  { id: 'S-DH-02', level: 'senior', strand: 'DH', name: '排列與組合（Permutation & Combination）', en: 'Permutation and Combination' },
  { id: 'S-DH-03', level: 'senior', strand: 'DH', name: '續概率（條件概率、獨立事件）', en: 'More about Probability' }
];

export const SAMPLE_QUESTIONS = [
  {
    id: 'sample-quad-1',
    topicId: 'S-NA-01',
    level: 'senior',
    strand: 'NA',
    title: '二次方程與判別式求 k 值範圍',
    marks: 5,
    difficulty: '同級',
    prompt:
      '已知二次方程 $x^2 - 6x + (2k - 1) = 0$ 有兩個相異實根，其中 $k$ 為常數。\n(a) 求 $k$ 值的取值範圍。（3 分）\n(b) 若 $k$ 為正整數，且該方程的兩根之積為 $7$，求 $k$ 的值及該方程的兩根。（2 分）',
    markingScheme:
      '(a) 設 $\\Delta > 0$，寫出 $(-6)^2 - 4(1)(2k - 1) > 0$ (1M)；化簡得 $36 - 8k + 4 > 0 \\Rightarrow 40 > 8k$ (1M)；求得 $k < 5$ (1A)。\n(b) 利用兩根之積 $2k - 1 = 7 \\Rightarrow k = 4$ (1M)；代回方程 $x^2 - 6x + 7 = 0$，求得 $x = 3 \\pm \\sqrt{2}$（或 $4.41, 1.59$ 準確至三位有效數字）(1A)。',
    workedSolution:
      '(a) 因方程有兩個相異實根，故判別式 $\\Delta > 0$：\n$$(-6)^2 - 4(1)(2k - 1) > 0$$\n$$36 - 8k + 4 > 0$$\n$$40 > 8k$$\n$$k < 5$$\n\n(b) 方程的兩根之積為 $\\frac{c}{a} = 2k - 1$：\n$$2k - 1 = 7 \\Rightarrow 2k = 8 \\Rightarrow k = 4$$\n（符合 $k < 5$ 且為正整數）\n代 $k = 4$ 入方程得 $x^2 - 6x + 7 = 0$：\n$$x = \\frac{6 \\pm \\sqrt{(-6)^2 - 4(1)(7)}}{2} = \\frac{6 \\pm \\sqrt{8}}{2} = 3 \\pm \\sqrt{2}$$',
    finalAnswer: '(a) k < 5；(b) k = 4，兩根為 3 + √2 及 3 - √2',
    hints: '記住「兩個相異實根」對應 $\\Delta = b^2 - 4ac > 0$（嚴格大於，不包括等號）；兩根之積係 $\\frac{c}{a}$。'
  },
  {
    id: 'sample-poly-1',
    topicId: 'S-NA-03',
    level: 'senior',
    strand: 'NA',
    title: '多項式餘式定理與因式分解',
    marks: 6,
    difficulty: '同級',
    prompt:
      '設 $f(x) = 2x^3 + ax^2 - 13x + 6$，其中 $a$ 為常數。已知 $x - 2$ 是 $f(x)$ 的因式。\n(a) 求 $a$ 的值。（2 分）\n(b) 因式分解 $f(x)$。（2 分）\n(c) 由此，求 $f(x)$ 除以 $x + 1$ 時的餘數。（2 分）',
    markingScheme:
      '(a) 由因式定理寫出 $f(2) = 0$，即 $2(2)^3 + a(2)^2 - 13(2) + 6 = 0$ (1M)；解得 $16 + 4a - 26 + 6 = 0 \\Rightarrow a = 1$ (1A)。\n(b) 用長除法／綜合除法得 $f(x) = (x - 2)(2x^2 + 5x - 3)$ (1M)；再分解二次式得 $(x - 2)(2x - 1)(x + 3)$ (1A)。\n(c) 寫出餘數 $= f(-1)$ (1M)；計算得 $2(-1)^3 + (-1)^2 - 13(-1) + 6 = 18$ (1A)。',
    workedSolution:
      '(a) 因 $x - 2$ 是 $f(x)$ 的因式，由因式定理得 $f(2) = 0$：\n$$2(2)^3 + a(2)^2 - 13(2) + 6 = 0$$\n$$16 + 4a - 26 + 6 = 0$$\n$$4a = 4 \\Rightarrow a = 1$$\n\n(b) 因此 $f(x) = 2x^3 + x^2 - 13x + 6$。以長除法把 $f(x)$ 除以 $(x - 2)$：\n$$f(x) = (x - 2)(2x^2 + 5x - 3)$$\n再因式分解 $2x^2 + 5x - 3$：\n$$f(x) = (x - 2)(2x - 1)(x + 3)$$\n\n(c) 由餘式定理，所求餘數為 $f(-1)$：\n$$f(-1) = (-1 - 2)\\bigl(2(-1) - 1\\bigr)(-1 + 3) = (-3)(-3)(2) = 18$$',
    finalAnswer: '(a) a = 1；(b) (x - 2)(2x - 1)(x + 3)；(c) 18',
    hints: '因式定理：$x - c$ 是 $f(x)$ 的因式 $\\Leftrightarrow f(c) = 0$。得出二次商式後記得再檢查可唔可以十字相乘法分解！'
  },
  {
    id: 'sample-var-1',
    topicId: 'S-NA-05',
    level: 'senior',
    strand: 'NA',
    title: '部分變分求關係式與計算',
    marks: 5,
    difficulty: '同級',
    prompt:
      '已知 $y$ 一部分為常數，另一部分隨 $x^2$ 正變。當 $x = 2$ 時，$y = 17$；當 $x = 3$ 時，$y = 32$。\n(a) 試以 $x$ 表示 $y$。（3 分）\n(b) 當 $y = 53$ 時，求 $x$ 的值。（2 分）',
    markingScheme:
      '(a) 設 $y = k_1 + k_2 x^2$（其中 $k_1, k_2$ 為非零常數）(1M)；代入兩組數值解聯立方程 $k_1 + 4k_2 = 17$ 及 $k_1 + 9k_2 = 32$ 得 $k_2 = 3, k_1 = 5$ (1M)；寫出 $y = 5 + 3x^2$ (1A)。\n(b) 代 $y = 53$ 得 $5 + 3x^2 = 53 \\Rightarrow x^2 = 16$ (1M)；求得 $x = 4$ 或 $x = -4$（漏負根扣分）(1A)。',
    workedSolution:
      '(a) 設 $y = k_1 + k_2 x^2$，其中 $k_1$ 及 $k_2$ 為非零常數。\n代入 $x = 2, y = 17$ 得：$k_1 + 4k_2 = 17 \\quad \\cdots (1)$\n代入 $x = 3, y = 32$ 得：$k_1 + 9k_2 = 32 \\quad \\cdots (2)$\n$(2) - (1)$ 得：$5k_2 = 15 \\Rightarrow k_2 = 3$\n代回 $(1)$ 得：$k_1 = 17 - 4(3) = 5$\n故 $y = 5 + 3x^2$。\n\n(b) 當 $y = 53$ 時：\n$$5 + 3x^2 = 53$$\n$$3x^2 = 48 \\Rightarrow x^2 = 16$$\n$$x = 4 \\text{ 或 } x = -4$$',
    finalAnswer: '(a) y = 5 + 3x²；(b) x = 4 或 -4',
    hints: '開平方解 $x^2 = 16$ 時，千萬別漏寫負根 $-4$！'
  },
  {
    id: 'sample-circle-1',
    topicId: 'S-MS-03',
    level: 'senior',
    strand: 'MS',
    title: '圓的方程：圓心、半徑與切線距離',
    marks: 6,
    difficulty: '同級',
    prompt:
      '圓 $C$ 的方程為 $x^2 + y^2 - 8x + 6y - 11 = 0$。\n(a) 求圓 $C$ 的圓心坐標及半徑。（2 分）\n(b) 已知點 $P(10, 5)$。判斷點 $P$ 位於圓 $C$ 內、圓 $C$ 上，還是圓 $C$ 外，並解釋你的答案。（2 分）\n(c) 求由點 $P$ 至圓 $C$ 的切線長度。（2 分）',
    markingScheme:
      '(a) 圓心 $G = \\left(-\\frac{-8}{2}, -\\frac{6}{2}\\right) = (4, -3)$ (1A)；半徑 $r = \\sqrt{4^2 + (-3)^2 - (-11)} = \\sqrt{36} = 6$ (1A)。\n(b) 計算距離 $PG = \\sqrt{(10 - 4)^2 + (5 - (-3))^2} = \\sqrt{36 + 64} = 10$ (1M)；因 $PG = 10 > 6 = r$，故點 $P$ 位於圓 $C$ 外 (1A)。\n(c) 應用畢氏定理，切線長度 $= \\sqrt{PG^2 - r^2} = \\sqrt{10^2 - 6^2}$ (1M) $= \\sqrt{64} = 8$ (1A)。',
    workedSolution:
      '(a) 對 $x^2 + y^2 + Dx + Ey + F = 0$，圓心 $G = (-\\frac{D}{2}, -\\frac{E}{2}) = (4, -3)$。\n半徑 $r = \\sqrt{4^2 + (-3)^2 - (-11)} = \\sqrt{16 + 9 + 11} = \\sqrt{36} = 6$。\n\n(b) 計算 $P(10, 5)$ 與圓心 $G(4, -3)$ 的距離：\n$$PG = \\sqrt{(10 - 4)^2 + (5 - (-3))^2} = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$$\n由於 $PG = 10 > 6$（半徑），所以點 $P$ 位於圓 $C$ 外。\n\n(c) 設切點為 $T$，因切線垂直於半徑，故 $\\angle PTG = 90^\\circ$：\n$$PT = \\sqrt{PG^2 - r^2} = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8$$',
    finalAnswer: '(a) 圓心 (4, -3)，半徑 6；(b) 圓 C 外（因 PG = 10 > 6）；(c) 8',
    hints: '記得一般式 $x^2+y^2+Dx+Ey+F=0$ 的圓心係 $(-D/2, -E/2)$，半徑公式係 $\\sqrt{(D/2)^2+(E/2)^2-F}$，小心負號！'
  },
  {
    id: 'sample-sim-1',
    topicId: 'J-NA-02',
    level: 'junior',
    strand: 'NA',
    title: '聯立二元一次方程應用題（初中）',
    marks: 5,
    difficulty: '同級',
    prompt:
      '某文具店售賣原子筆與螢光筆。買 $3$ 支原子筆和 $2$ 支螢光筆共需 $\\$44$；買 $5$ 支原子筆和 $4$ 支螢光筆共需 $\\$78$。\n(a) 求每支原子筆和每支螢光筆的售價。（4 分）\n(b) 志明有 $\\$100$，他想買 $6$ 支原子筆和 $5$ 支螢光筆，問他所帶的款項是否足夠？試解釋你的答案。（1 分）',
    markingScheme:
      '(a) 設原子筆每支 $\\$x$、螢光筆每支 $\\$y$，列出 $3x + 2y = 44$ 及 $5x + 4y = 78$ (1M)；消元過程正確（如第一式乘 2 得 $6x + 4y = 88$ 再相減）(1M)；解得 $x = 10$ (1A) 及 $y = 7$ (1A)。\n(b) 計算總費用 $= 6(10) + 5(7) = 95 < 100$，答「足夠」(1A)。',
    workedSolution:
      '(a) 設每支原子筆售 $\\$x$，每支螢光筆售 $\\$y$。\n$$\\begin{cases} 3x + 2y = 44 & \\cdots (1) \\\\ 5x + 4y = 78 & \\cdots (2) \\end{cases}$$\n$(1) \\times 2$ 得：$6x + 4y = 88 \\quad \\cdots (3)$\n$(3) - (2)$ 得：$x = 10$\n代入 $(1)$ 得：$3(10) + 2y = 44 \\Rightarrow 2y = 14 \\Rightarrow y = 7$\n所以每支原子筆售 $\\$10$，每支螢光筆售 $\\$7$。\n\n(b) 所需總金額 $= 6 \\times 10 + 5 \\times 7 = 60 + 35 = \\$95$。\n因 $\\$95 < \\$100$，所以志明所帶的款項足夠。',
    finalAnswer: '(a) 原子筆 $10，螢光筆 $7；(b) 足夠（只需 $95）',
    hints: '用消元法時，把 $3x + 2y = 44$ 整條乘以 $2$，就可以輕鬆消去 $4y$。'
  },
  {
    id: 'sample-prob-1',
    topicId: 'S-DH-02',
    level: 'senior',
    strand: 'DH',
    title: '排列組合與概率（委員選出）',
    marks: 5,
    difficulty: '同級',
    prompt:
      '某數學學會共有 $6$ 名男生及 $4$ 名女生。現從中隨機選出 $4$ 人組成比賽代表隊。\n(a) 求代表隊中剛好有 $2$ 名男生及 $2$ 名女生的概率。（2 分）\n(b) 求代表隊中至少有 $1$ 名女生的概率。（3 分）',
    markingScheme:
      '(a) 列出 $\\frac{C^6_2 \\times C^4_2}{C^{10}_4}$ (1M)；計算得 $\\frac{15 \\times 6}{210} = \\frac{90}{210} = \\frac{3}{7}$（或 $0.429$）(1A)。\n(b) 利用互補事件 $1 - P(\\text{全為男生}) = 1 - \\frac{C^6_4}{C^{10}_4}$ (1M)；計算 $\\frac{15}{210} = \\frac{1}{14}$ (1M)；得 $1 - \\frac{1}{14} = \\frac{13}{14}$（或 $0.929$）(1A)。',
    workedSolution:
      '總選法數目為 $C^{10}_4 = 210$。\n\n(a) 剛好有 $2$ 名男生及 $2$ 名女生的概率：\n$$P = \\frac{C^6_2 \\times C^4_2}{C^{10}_4} = \\frac{15 \\times 6}{210} = \\frac{90}{210} = \\frac{3}{7}$$\n\n(b) 利用互補事件（全部為男生）：\n$$P(\\text{至少 } 1 \\text{ 名女生}) = 1 - \\frac{C^6_4}{C^{10}_4} = 1 - \\frac{15}{210} = 1 - \\frac{1}{14} = \\frac{13}{14}$$',
    finalAnswer: '(a) 3/7；(b) 13/14',
    hints: '遇到「至少有 1 名……」，用互補事件 $1 - P(\\text{沒有女生})$ 通常最快最不容易計漏！'
  },
  {
    id: 'sample-asgs-1',
    topicId: 'S-NA-06',
    level: 'senior',
    strand: 'NA',
    title: '等差數列首項、公差與前 n 項和',
    marks: 5,
    difficulty: '同級',
    prompt:
      '已知一個等差數列的第 $3$ 項為 $14$，第 $8$ 項為 $34$。\n(a) 求該數列的首項 $a$ 及公差 $d$。（3 分）\n(b) 求該數列首 $20$ 項之和 $S_{20}$。（2 分）',
    markingScheme:
      '(a) 列出 $a + 2d = 14$ 及 $a + 7d = 34$ (1M)；兩式相減得 $5d = 20 \\Rightarrow d = 4$ (1A)；代回得 $a = 6$ (1A)。\n(b) 代入公式 $S_{20} = \\frac{20}{2}[2(6) + (20-1)(4)]$ (1M)；計算得 $10(12 + 76) = 880$ (1A)。',
    workedSolution:
      '(a) 設首項為 $a$，公差為 $d$：\n$$\\begin{cases} a + 2d = 14 & \\cdots (1) \\\\ a + 7d = 34 & \\cdots (2) \\end{cases}$$\n$(2) - (1)$ 得：$5d = 20 \\Rightarrow d = 4$\n代 $d = 4$ 入 $(1)$ 得：$a + 8 = 14 \\Rightarrow a = 6$\n\n(b) 首 $20$ 項之和：\n$$S_{20} = \\frac{20}{2}\\bigl[2(6) + (20 - 1)(4)\\bigr] = 10(12 + 76) = 880$$',
    finalAnswer: '(a) a = 6, d = 4；(b) 880',
    hints: '等差數列第 $n$ 項係 $T(n) = a + (n-1)d$，記得係 $(n-1)$ 唔係 $n$。'
  },
  {
    id: 'sample-trig-1',
    topicId: 'S-MS-04',
    level: 'senior',
    strand: 'MS',
    title: '餘弦公式與三角形面積',
    marks: 5,
    difficulty: '同級',
    prompt:
      '在 $\\triangle ABC$ 中，已知 $AB = 7\\text{ cm}$，$AC = 10\\text{ cm}$，且 $\\angle BAC = 60^\\circ$。\n(a) 求 $BC$ 的長度，答案以根式表示（或準確至三位有效數字）。（3 分）\n(b) 求 $\\triangle ABC$ 的面積，答案準確至三位有效數字。（2 分）',
    markingScheme:
      '(a) 應用餘弦公式 $BC^2 = 7^2 + 10^2 - 2(7)(10)\\cos 60^\\circ$ (1M)；計算得 $BC^2 = 49 + 100 - 70 = 79$ (1M)；求得 $BC = \\sqrt{79} \\approx 8.89\\text{ cm}$ (1A)。\n(b) 應用面積公式 $\\frac{1}{2}(7)(10)\\sin 60^\\circ$ (1M)；計算得 $35 \\times \\frac{\\sqrt{3}}{2} \\approx 30.3\\text{ cm}^2$ (1A)。',
    workedSolution:
      '(a) 由餘弦公式：\n$$BC^2 = AB^2 + AC^2 - 2(AB)(AC)\\cos \\angle BAC$$\n$$BC^2 = 7^2 + 10^2 - 2(7)(10)\\cos 60^\\circ = 49 + 100 - 70 = 79$$\n$$BC = \\sqrt{79}\\text{ cm} \\approx 8.89\\text{ cm}$$\n\n(b) $\\triangle ABC$ 的面積：\n$$\\text{面積} = \\frac{1}{2}(7)(10)\\sin 60^\\circ = 35 \\times \\frac{\\sqrt{3}}{2} \\approx 30.3\\text{ cm}^2$$',
    finalAnswer: '(a) √79 cm (約 8.89 cm)；(b) 30.3 cm²',
    hints: '記得 $\\cos 60^\\circ = \\frac{1}{2}$，算完 $BC^2$ 千萬唔好唔記得開平方！'
  }
];

export function getTopicById(topicId) {
  return CURRICULUM_TOPICS.find(t => t.id === topicId) || null;
}

export function getTopicLabel(topicId) {
  const t = getTopicById(topicId);
  if (!t) return topicId || '中學數學（必修部分）';
  return `${t.level === 'junior' ? '初中' : '高中 DSE'} · ${t.name}`;
}

export const ERROR_TAG_OPTIONS = [
  '概念未清',
  '符號／正負號出錯',
  '代數化簡失誤',
  '開方漏負根／漏解',
  '幾何理由不足',
  '條件／審題遺漏',
  '公式代入錯誤',
  '計算粗心',
  '步驟跳步缺漏'
];

/**
 * 將任何題目的 markingScheme 文字自動拆解為可逐項勾選的 M/A 得分點清單
 * 支援例如：(a) 列出公式 (1M)；化簡得結果 (1A)。
 */
export function parseRubricItems(question) {
  if (Array.isArray(question?.rubricItems) && question.rubricItems.length > 0) {
    return question.rubricItems;
  }
  const scheme = String(question?.markingScheme || '').trim();
  const maxMarks = Math.max(1, Number(question?.marks) || 5);

  if (!scheme) {
    const mMarks = Math.ceil(maxMarks / 2);
    const aMarks = Math.max(1, maxMarks - mMarks);
    return [
      { part: '步驟分', markType: `${mMarks}M`, marks: mMarks, criterion: '正確列寫公式、方程及主要推導步驟' },
      { part: '答案分', markType: `${aMarks}A`, marks: aMarks, criterion: '最終化簡數值、符號與單位完全準確' }
    ];
  }

  const items = [];
  const lines = scheme.split(/\n+/).map(l => l.trim()).filter(Boolean);

  for (const line of lines) {
    let currentPart = '';
    const partLead = line.match(/^(\([a-z0-9]+\)|[（(][一二三四甲乙丙丁a-z0-9]+[）)])\s*/i);
    let body = line;
    if (partLead) {
      currentPart = partLead[1].replace(/[（）]/g, m => (m === '（' ? '(' : ')'));
      body = line.slice(partLead[0].length);
    }

    // Split into clauses ending with (1M), (1A), (2M), (1M+1A), etc.
    const markRegex = /([^；;。]*?)\s*[（(](\d+[MA](?:\s*\+\s*\d+[MA])?)[）)]/gi;
    let match;
    let matchedAny = false;
    while ((match = markRegex.exec(body)) !== null) {
      matchedAny = true;
      const rawCrit = match[1].replace(/^[；;。，,、\s]+|[；;。，,、\s]+$/g, '');
      const markType = match[2].toUpperCase().replace(/\s+/g, '');
      const marksSum = (markType.match(/\d+/g) || ['1']).reduce((acc, n) => acc + Number(n), 0);
      if (rawCrit) {
        items.push({
          part: currentPart || `步驟 ${items.length + 1}`,
          markType,
          marks: marksSum || 1,
          criterion: rawCrit
        });
      }
    }

    if (!matchedAny && body.trim()) {
      items.push({
        part: currentPart || `步驟 ${items.length + 1}`,
        markType: '1M',
        marks: 1,
        criterion: body.replace(/[。；;]$/, '').trim()
      });
    }
  }

  if (items.length === 0) {
    return [
      { part: '全題', markType: `${maxMarks}M/A`, marks: maxMarks, criterion: scheme }
    ];
  }
  return items;
}

