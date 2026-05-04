'use strict';

// ═══════════════════════════════════════════════════════
//  METHOD DEFINITIONS
// ═══════════════════════════════════════════════════════
const METHODS = {
  gaussian: {
    title: 'Gaussian Elimination',
    desc: 'Solve systems of linear equations step-by-step using row reduction.',
    badge: 'Linear Algebra', badgeClass: 'la', category: 'la'
  },
  inverse: {
    title: 'Matrix Inverse',
    desc: 'Find the inverse of a square matrix using Gauss-Jordan elimination.',
    badge: 'Linear Algebra', badgeClass: 'la', category: 'la'
  },
  eigenvalues: {
    title: 'Eigenvalues',
    desc: 'Compute eigenvalues of a 2×2 matrix using the characteristic polynomial.',
    badge: 'Linear Algebra', badgeClass: 'la', category: 'la'
  },
  recurrence: {
    title: 'Recurrence Relations',
    desc: 'Solve linear recurrence relations using the characteristic equation method.',
    badge: 'Numerical Methods', badgeClass: 'nm', category: 'nm'
  },
  diffeq: {
    title: 'Differential Equations',
    desc: 'Solve systems of differential equations dX/dt = AX using eigenvalues and eigenvectors.',
    badge: 'Numerical Methods', badgeClass: 'nm', category: 'nm'
  },
  chords: {
    title: 'Method of Chords',
    desc: 'Find roots iteratively using a chord (secant line) between two interval endpoints.',
    badge: 'Numerical Methods', badgeClass: 'nm', category: 'nm'
  },
  newton: {
    title: "Newton's Method",
    desc: 'Find roots fast using tangent lines — quadratic convergence with each iteration.',
    badge: 'Numerical Methods', badgeClass: 'nm', category: 'nm'
  }
};

// ═══════════════════════════════════════════════════════
//  LECTURE CONTENT
// ═══════════════════════════════════════════════════════
const LECTURE = {
  gaussian: `
    <div class="lecture-content">
      <div class="info-badge">Linear Algebra</div>
      <h2>What is Gaussian Elimination?</h2>
      <p>Gaussian Elimination is a systematic method for solving systems of linear equations. It transforms the augmented matrix of a system into <strong>row echelon form</strong> using elementary row operations, then solves via back-substitution.</p>
      <h2>Elementary Row Operations</h2>
      <ul>
        <li><strong>Swap</strong> two rows: R<sub>i</sub> ↔ R<sub>j</sub></li>
        <li><strong>Scale</strong> a row by a non-zero constant: R<sub>i</sub> → c · R<sub>i</sub></li>
        <li><strong>Add</strong> a multiple of one row to another: R<sub>i</sub> → R<sub>i</sub> + c · R<sub>j</sub></li>
      </ul>
      <h2>Algorithm — Step by Step</h2>
      <ol class="step-list">
        <li>Write the system as an augmented matrix [ A | b ].</li>
        <li>For each column (pivot column), find the row with the largest absolute value (partial pivoting) and swap it to the pivot position.</li>
        <li>Eliminate all entries below the pivot by subtracting appropriate multiples of the pivot row.</li>
        <li>Repeat for the next pivot column until the matrix is in row echelon form.</li>
        <li>Solve for variables from bottom to top using <strong>back-substitution</strong>.</li>
      </ol>
      <h2>Key Formula</h2>
      <div class="formula-box">R<sub>i</sub> = R<sub>i</sub> − (m<sub>ij</sub> / m<sub>jj</sub>) × R<sub>j</sub></div>
      <p>where m<sub>ij</sub> / m<sub>jj</sub> is the multiplier that makes the element in column j of row i equal to zero.</p>
      <h2>When Does It Work?</h2>
      <ul>
        <li>A unique solution exists when the coefficient matrix is <strong>non-singular</strong> (non-zero pivot at every step).</li>
        <li>If a pivot is zero and cannot be swapped, the system is either <strong>inconsistent</strong> (no solution) or has <strong>infinitely many solutions</strong>.</li>
      </ul>
      <h2>Example</h2>
      <p>System: 2x + y − z = 8 &nbsp;|&nbsp; −3x − y + 2z = −11 &nbsp;|&nbsp; −2x + y + 2z = −3</p>
      <p>Solution: <strong>x = 2, y = 3, z = −1</strong> — try it in Practice Mode!</p>
    </div>`,

  inverse: `
    <div class="lecture-content">
      <div class="info-badge">Linear Algebra</div>
      <h2>What is a Matrix Inverse?</h2>
      <p>The inverse of a square matrix A, written A<sup>−1</sup>, is the matrix such that:</p>
      <div class="formula-box">A · A⁻¹ = A⁻¹ · A = I</div>
      <p>where I is the <strong>identity matrix</strong>. Not every matrix has an inverse — a matrix that does is called <strong>invertible</strong> or <strong>non-singular</strong>.</p>
      <h2>When Does an Inverse Exist?</h2>
      <ul>
        <li>The matrix must be <strong>square</strong> (n × n).</li>
        <li>The <strong>determinant</strong> must be non-zero: det(A) ≠ 0.</li>
        <li>Equivalently, the matrix must have <strong>full rank</strong>.</li>
      </ul>
      <h2>Gauss-Jordan Method</h2>
      <ol class="step-list">
        <li>Form the augmented matrix [ A | I ], where I is the n×n identity matrix.</li>
        <li>Apply row operations to transform the left half to the identity matrix.</li>
        <li>The right half becomes A⁻¹.</li>
      </ol>
      <h2>Key Rule</h2>
      <div class="formula-box">[ A | I ]  →  row operations  →  [ I | A⁻¹ ]</div>
      <h2>Applications</h2>
      <ul>
        <li>Solving Ax = b as x = A<sup>−1</sup>b</li>
        <li>Computer graphics transformations</li>
        <li>Cryptography and coding theory</li>
        <li>Economic models (Leontief input-output)</li>
      </ul>
    </div>`,

  eigenvalues: `
    <div class="lecture-content">
      <div class="info-badge">Linear Algebra</div>
      <h2>What are Eigenvalues?</h2>
      <p>An <strong>eigenvalue</strong> λ of a matrix A is a scalar such that there exists a non-zero vector v (called an <strong>eigenvector</strong>) satisfying:</p>
      <div class="formula-box">A · v = λ · v</div>
      <p>The eigenvector only changes in <em>scale</em>, not direction, when multiplied by A.</p>
      <h2>Finding Eigenvalues</h2>
      <ol class="step-list">
        <li>Form the matrix (A − λI).</li>
        <li>Set det(A − λI) = 0. This is the <strong>characteristic equation</strong>.</li>
        <li>Solve the characteristic polynomial for λ.</li>
      </ol>
      <h2>For a 2×2 Matrix</h2>
      <div class="formula-box">A = [[a, b], [c, d]]<br>Characteristic equation: λ² − tr(A)λ + det(A) = 0<br>tr(A) = a + d,  det(A) = ad − bc</div>
      <h2>Discriminant</h2>
      <ul>
        <li><strong>Δ > 0</strong>: two distinct real eigenvalues</li>
        <li><strong>Δ = 0</strong>: one repeated real eigenvalue</li>
        <li><strong>Δ &lt; 0</strong>: two complex conjugate eigenvalues</li>
      </ul>
      <h2>Applications</h2>
      <ul>
        <li>Principal Component Analysis (PCA) in machine learning</li>
        <li>Vibration analysis in engineering</li>
        <li>Quantum mechanics (energy levels)</li>
        <li>Google's PageRank algorithm</li>
      </ul>
    </div>`,

  recurrence: `
    <div class="lecture-content nm-lecture">
      <div class="info-badge">Numerical Methods</div>
      <h2>What is a Recurrence Relation?</h2>
      <p>A <strong>recurrence relation</strong> defines each term of a sequence as a function of previous terms. For a second-order linear recurrence with constant coefficients:</p>
      <div class="formula-box">xₙ = α · xₙ₋₁ + β · xₙ₋₂ &nbsp;&nbsp;&nbsp; (n ≥ 2)</div>
      <p>Given initial values x₀ and x₁, every subsequent term is determined.</p>
      <h2>Characteristic Equation Method</h2>
      <ol class="step-list">
        <li>Substitute xₙ = rⁿ into the recurrence relation.</li>
        <li>Divide by rⁿ⁻² to obtain the <strong>characteristic equation</strong>: r² − α·r − β = 0.</li>
        <li>Compute the discriminant: <strong>Δ = α² + 4β</strong>.</li>
        <li>Find the roots r₁, r₂ and write the general solution.</li>
        <li>Apply initial conditions x₀, x₁ to determine constants C₁ and C₂.</li>
      </ol>
      <h2>Three Cases</h2>
      <div class="formula-box">
        Δ &gt; 0 &nbsp;(distinct real roots):&nbsp; xₙ = C₁·r₁ⁿ + C₂·r₂ⁿ<br><br>
        Δ = 0 &nbsp;(repeated root r = α/2):&nbsp; xₙ = (C₁ + C₂·n)·rⁿ<br><br>
        Δ &lt; 0 &nbsp;(complex roots ρe±iθ):&nbsp; xₙ = ρⁿ·(C₁·cos nθ + C₂·sin nθ)
      </div>
      <h2>Classic Example — Fibonacci</h2>
      <p>Fibonacci: Fₙ = Fₙ₋₁ + Fₙ₋₂, with F₀ = 0, F₁ = 1 (α = 1, β = 1).</p>
      <p>Characteristic equation: r² − r − 1 = 0 → roots r₁ = (1+√5)/2 ≈ 1.618 (golden ratio φ), r₂ = (1−√5)/2.</p>
      <div class="formula-box">Fₙ = (φⁿ − ψⁿ) / √5 &nbsp;&nbsp; where φ = (1+√5)/2, ψ = (1−√5)/2</div>
      <h2>Tower of Hanoi</h2>
      <p>Let Tₙ = number of moves to solve n disks. The recurrence: Tₙ = 2Tₙ₋₁ + 1, T₁ = 1.</p>
      <p>This is a first-order recurrence. Solution: <strong>Tₙ = 2ⁿ − 1</strong>.</p>
      <h2>System of Recurrences</h2>
      <p>A system of k coupled recurrences can be written in matrix form: Xₙ = A·Xₙ₋₁. The solution is Xₙ = Aⁿ·X₀, found by diagonalizing A using its eigenvalues.</p>
    </div>`,

  diffeq: `
    <div class="lecture-content nm-lecture">
      <div class="info-badge">Numerical Methods</div>
      <h2>Systems of Differential Equations</h2>
      <p>A <strong>linear system of first-order ODEs</strong> takes the form:</p>
      <div class="formula-box">dX/dt = A · X</div>
      <p>where A is an n×n constant matrix and X(t) is the vector of unknown functions. We seek solutions of the form <strong>X(t) = v · e<sup>λt</sup></strong>.</p>
      <h2>Eigenvalue Solution Method</h2>
      <ol class="step-list">
        <li>Find eigenvalues λ by solving <strong>det(A − λI) = 0</strong> (characteristic equation).</li>
        <li>For each eigenvalue λᵢ, solve <strong>(A − λᵢI)vᵢ = 0</strong> to get the eigenvector vᵢ.</li>
        <li>Form the general solution as a linear combination of all modes.</li>
        <li>Apply initial conditions X(0) = X₀ to determine constants C₁, C₂.</li>
      </ol>
      <h2>Three Cases (2×2 System)</h2>
      <div class="formula-box">
        Distinct real eigenvalues λ₁ ≠ λ₂:<br>
        &nbsp;&nbsp;X(t) = C₁·v₁·e<sup>λ₁t</sup> + C₂·v₂·e<sup>λ₂t</sup><br><br>
        Complex eigenvalues λ = α ± βi:<br>
        &nbsp;&nbsp;X(t) = e<sup>αt</sup>·[C₁·(Re v)cos βt − (Im v)sin βt) + C₂·((Re v)sin βt + (Im v)cos βt)]<br><br>
        Repeated eigenvalue λ (defective matrix):<br>
        &nbsp;&nbsp;X(t) = C₁·v·e<sup>λt</sup> + C₂·(w + t·v)·e<sup>λt</sup>  where (A−λI)w = v
      </div>
      <h2>Example</h2>
      <p>A = [[3, 1], [1, 3]] → tr = 6, det = 8, Δ = 36−32 = 4 → λ₁ = 4, λ₂ = 2</p>
      <p>Eigenvectors: v₁ = [1, 1], v₂ = [1, −1]</p>
      <div class="formula-box">X(t) = C₁·[1, 1]·e<sup>4t</sup> + C₂·[1, −1]·e<sup>2t</sup></div>
      <h2>Stability Analysis</h2>
      <ul>
        <li><strong>All Re(λ) &lt; 0</strong> — asymptotically stable: X(t) → 0 as t → ∞</li>
        <li><strong>Any Re(λ) &gt; 0</strong> — unstable: solutions grow without bound</li>
        <li><strong>Pure imaginary λ</strong> — center: periodic (undamped) oscillations</li>
      </ul>
    </div>`,

  chords: `
    <div class="lecture-content nm-lecture">
      <div class="info-badge">Numerical Methods</div>
      <h2>Theoretical Foundation</h2>
      <p><strong>Theorem 1 (Existence)</strong> — If f(x) is continuous on [a, b] and f(a)·f(b) &lt; 0, then f(x) = 0 has at least one root in (a, b).</p>
      <p><strong>Theorem 2 (Uniqueness)</strong> — If additionally f′(x) keeps its sign on (a, b), then the root is unique.</p>
      <h2>Root Separation</h2>
      <ol class="step-list">
        <li>Find f′(x) = 0 to locate critical points.</li>
        <li>Build a sign table of f(x) across those intervals.</li>
        <li>Each sign change confirms one root — narrow the interval by testing more points.</li>
      </ol>
      <h2>Method of Chords (Regula Falsi)</h2>
      <p>Draw the chord (straight line) through A(a, f(a)) and B(b, f(b)). Where the chord meets the x-axis is the next approximation x₁. Repeat with the new sub-interval that still brackets the root.</p>
      <div class="diagram-box">
        <svg viewBox="0 0 420 222" style="max-height:200px">
          <line x1="35" y1="158" x2="408" y2="158" stroke="#94a3b8" stroke-width="1.5"/>
          <polygon points="408,154 416,158 408,162" fill="#94a3b8"/>
          <line x1="48" y1="218" x2="48" y2="12" stroke="#94a3b8" stroke-width="1.5"/>
          <polygon points="44,12 48,4 52,12" fill="#94a3b8"/>
          <text x="412" y="162" font-size="11" fill="#64748b">x</text>
          <text x="52" y="10" font-size="11" fill="#64748b">y</text>
          <path d="M 68,198 C 88,193 155,174 230,158 C 278,146 328,94 378,56"
                fill="none" stroke="#0369a1" stroke-width="2.5" stroke-linecap="round"/>
          <text x="374" y="50" font-size="11" fill="#0369a1" font-weight="bold">f(x)</text>
          <line x1="230" y1="62" x2="230" y2="218" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/>
          <text x="222" y="218" font-size="12" fill="#64748b" font-weight="bold">ξ</text>
          <circle cx="68" cy="198" r="4.5" fill="#ea580c"/>
          <text x="38" y="196" font-size="10" fill="#ea580c" font-weight="bold">A</text>
          <circle cx="378" cy="56" r="4.5" fill="#0369a1"/>
          <text x="382" y="54" font-size="10" fill="#0369a1" font-weight="bold">B</text>
          <line x1="68" y1="198" x2="378" y2="56" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="6,3" opacity="0.85"/>
          <circle cx="162" cy="158" r="4" fill="#ea580c"/>
          <text x="156" y="175" font-size="11" fill="#ea580c" font-weight="bold">x₁</text>
          <line x1="162" y1="158" x2="162" y2="172" stroke="#ea580c" stroke-width="1" stroke-dasharray="2,2"/>
          <circle cx="162" cy="172" r="3" fill="#ea580c" opacity="0.6"/>
          <line x1="162" y1="172" x2="378" y2="56" stroke="#059669" stroke-width="1.5" stroke-dasharray="6,3" opacity="0.85"/>
          <circle cx="192" cy="158" r="4" fill="#059669"/>
          <text x="186" y="175" font-size="11" fill="#059669" font-weight="bold">x₂</text>
          <text x="58" y="148" font-size="10" fill="#ea580c" opacity="0.8">chord 1</text>
          <text x="240" y="138" font-size="10" fill="#059669" opacity="0.8">chord 2</text>
        </svg>
      </div>
      <h2>Iteration Formula</h2>
      <p>The appropriate formula depends on the sign of f′(x)·f″(x):</p>
      <div class="formula-box">
        If f′·f″ &gt; 0 &nbsp;(b fixed):<br>
        &nbsp;&nbsp;x₀ = a; &nbsp; xₙ₊₁ = xₙ − f(xₙ)/(f(b)−f(xₙ)) · (b − xₙ)<br><br>
        If f′·f″ &lt; 0 &nbsp;(a fixed):<br>
        &nbsp;&nbsp;x₀ = b; &nbsp; xₙ₊₁ = xₙ − f(xₙ)/(f(xₙ)−f(a)) · (xₙ − a)
      </div>
      <h2>Error Bound &amp; Stopping Criteria</h2>
      <div class="formula-box">
        |xₙ − ξ| ≤ (M−m)/m · |xₙ − xₙ₋₁|<br><br>
        where m = min|f′|, M = max|f′| on [a,b]<br><br>
        Stop when |xₙ−xₙ₋₁| ≤ ε &nbsp;(if M ≤ 2m) &nbsp;or&nbsp; |xₙ−xₙ₋₁| ≤ εm/(M−m)
      </div>
      <h2>Example from L5</h2>
      <p>f(x) = x³ − 0.2x² − 0.2x − 1.2 = 0, interval [1, 2], ε = 0.002</p>
      <p>Starting at x₀ = 1: iterations give 1.148 → 1.188 → 1.197 → 1.199 → <strong>ξ ≈ 1.200</strong> (5 steps)</p>
    </div>`,

  newton: `
    <div class="lecture-content nm-lecture">
      <div class="info-badge">Numerical Methods</div>
      <h2>Newton's (Tangent) Method</h2>
      <p>Instead of a chord through two points, Newton's method uses the <strong>tangent line</strong> at a single point. The tangent at (xₙ, f(xₙ)) intersects the x-axis at xₙ₊₁. This gives <strong>quadratic convergence</strong> — the number of correct digits roughly doubles each step.</p>
      <div class="diagram-box">
        <svg viewBox="0 0 420 222" style="max-height:200px">
          <line x1="35" y1="158" x2="408" y2="158" stroke="#94a3b8" stroke-width="1.5"/>
          <polygon points="408,154 416,158 408,162" fill="#94a3b8"/>
          <line x1="48" y1="218" x2="48" y2="12" stroke="#94a3b8" stroke-width="1.5"/>
          <polygon points="44,12 48,4 52,12" fill="#94a3b8"/>
          <text x="412" y="162" font-size="11" fill="#64748b">x</text>
          <text x="52" y="10" font-size="11" fill="#64748b">y</text>
          <path d="M 68,198 C 88,193 155,174 230,158 C 278,146 328,94 378,56"
                fill="none" stroke="#0369a1" stroke-width="2.5" stroke-linecap="round"/>
          <text x="374" y="50" font-size="11" fill="#0369a1" font-weight="bold">f(x)</text>
          <line x1="230" y1="62" x2="230" y2="218" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/>
          <text x="222" y="218" font-size="12" fill="#64748b" font-weight="bold">ξ</text>
          <circle cx="378" cy="56" r="4.5" fill="#ea580c"/>
          <text x="383" y="54" font-size="10" fill="#ea580c" font-weight="bold">b=x₀</text>
          <line x1="210" y1="208" x2="395" y2="38" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="6,3" opacity="0.85"/>
          <text x="175" y="206" font-size="10" fill="#ea580c" opacity="0.8">tangent 1</text>
          <circle cx="264" cy="158" r="4" fill="#ea580c"/>
          <text x="258" y="175" font-size="11" fill="#ea580c" font-weight="bold">x₁</text>
          <line x1="264" y1="158" x2="264" y2="141" stroke="#ea580c" stroke-width="1" stroke-dasharray="2,2"/>
          <circle cx="264" cy="141" r="3.5" fill="#ea580c" opacity="0.6"/>
          <line x1="192" y1="182" x2="320" y2="110" stroke="#059669" stroke-width="1.5" stroke-dasharray="6,3" opacity="0.85"/>
          <text x="186" y="195" font-size="10" fill="#059669" opacity="0.8">tangent 2</text>
          <circle cx="239" cy="158" r="4" fill="#059669"/>
          <text x="233" y="175" font-size="11" fill="#059669" font-weight="bold">x₂</text>
        </svg>
      </div>
      <h2>Iteration Formula</h2>
      <div class="formula-box">xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ) &nbsp;&nbsp; n = 0, 1, 2, …</div>
      <h2>Choosing the Starting Point</h2>
      <p>To guarantee convergence, start at the endpoint where <strong>f(x) · f″(x) &gt; 0</strong>:</p>
      <ul>
        <li>If f′·f″ &gt; 0 on [a,b] → start at x₀ = b (right endpoint)</li>
        <li>If f′·f″ &lt; 0 on [a,b] → start at x₀ = a (left endpoint)</li>
      </ul>
      <h2>Quadratic Error Bound</h2>
      <div class="formula-box">
        |xₙ − ξ| ≤ M/(2m) · (xₙ − xₙ₋₁)²<br><br>
        where m = min|f′(x)|, M = max|f″(x)| on [a,b]<br><br>
        Stop when |xₙ − xₙ₋₁| ≤ √(2mε/M)
      </div>
      <h2>Example from L5</h2>
      <p>f(x) = x − sin x − 0.25 = 0, interval (1, 1.3), ε = 0.0001, start at x₀ = 1.3</p>
      <p>Iterations: 1.30000 → 1.18199 → 1.17132 → <strong>1.17123</strong> (3 steps — quadratic speed!)</p>
      <h2>Chords vs Newton — Comparison</h2>
      <div class="formula-box" style="font-family:inherit;font-size:0.9rem">
        <strong>Method of Chords</strong>: linear convergence, no derivatives needed, always converges if f changes sign<br><br>
        <strong>Newton's Method</strong>: quadratic convergence, requires f′, needs good starting point<br><br>
        <strong>Combined Method</strong>: both applied simultaneously — chord gives lower bound, Newton gives upper bound → squeeze to ξ
      </div>
    </div>`
};

// ═══════════════════════════════════════════════════════
//  STATE
// ═══════════════════════════════════════════════════════
let currentMethod = 'gaussian';
let currentMode   = 'practice';
let currentSize   = 3;

// ═══════════════════════════════════════════════════════
//  NAVIGATION
// ═══════════════════════════════════════════════════════
function selectMethod(method) {
  currentMethod = method;
  const info = METHODS[method];

  document.getElementById('method-title').textContent = info.title;
  document.getElementById('method-desc').textContent  = info.desc;

  const badge = document.getElementById('method-badge');
  badge.textContent  = info.badge;
  badge.className    = 'method-badge ' + info.badgeClass;

  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.method === method);
  });

  renderContent();
}

// ═══════════════════════════════════════════════════════
//  MODE TABS
// ═══════════════════════════════════════════════════════
function selectMode(mode) {
  currentMode = mode;
  document.querySelectorAll('.mode-tab').forEach(el => {
    el.classList.toggle('active', el.dataset.mode === mode);
  });
  renderContent();
}

// ═══════════════════════════════════════════════════════
//  RENDER DISPATCHER
// ═══════════════════════════════════════════════════════
function renderContent() {
  const area = document.getElementById('content-area');
  area.innerHTML = '';

  if (currentMode === 'lecture') {
    area.innerHTML = LECTURE[currentMethod];
    return;
  }

  if (currentMode === 'practice') {
    renderPractice(area);
    return;
  }

  if (currentMode === 'mixed') {
    const wrap = document.createElement('div');
    wrap.className = 'mixed-layout';
    const left = document.createElement('div');
    left.innerHTML = LECTURE[currentMethod];
    const right = document.createElement('div');
    renderPractice(right);
    wrap.appendChild(left);
    wrap.appendChild(right);
    area.appendChild(wrap);
  }
}

// ═══════════════════════════════════════════════════════
//  PRACTICE MODE ROUTER
// ═══════════════════════════════════════════════════════
function renderPractice(container) {
  switch (currentMethod) {
    case 'gaussian':    renderGaussianUI(container);    break;
    case 'inverse':     renderInverseUI(container);     break;
    case 'eigenvalues': renderEigenvaluesUI(container); break;
    case 'recurrence':  renderRecurrenceUI(container);  break;
    case 'diffeq':      renderDiffEqUI(container);      break;
    case 'chords':        renderChordsUI(container);        break;
    case 'newton':        renderNewtonUI(container);        break;
  }
}

// ═══════════════════════════════════════════════════════
//  LINEAR ALGEBRA ALGORITHMS  (pure JS — no server needed)
// ═══════════════════════════════════════════════════════
function gaussianSteps(input) {
  const steps = [];
  const n = input.length;
  const clone = m => m.map(r => [...r]);

  let m = clone(input);
  steps.push({type:'initial', label:'Initial augmented matrix', matrix: clone(m)});

  for (let col = 0; col < n; col++) {
    let pivotRow = col;
    for (let row = col + 1; row < n; row++)
      if (Math.abs(m[row][col]) > Math.abs(m[pivotRow][col])) pivotRow = row;

    if (pivotRow !== col) {
      [m[col], m[pivotRow]] = [m[pivotRow], m[col]];
      steps.push({type:'swap', label:`Swap R${col+1} ↔ R${pivotRow+1}  (choose largest pivot in column ${col+1})`,
        matrix: clone(m), highlightRow: col, highlightRow2: pivotRow});
    }

    if (Math.abs(m[col][col]) < 1e-10) {
      steps.push({type:'error', label:'No unique solution — matrix is singular or system is inconsistent.'});
      return steps;
    }

    for (let row = col + 1; row < n; row++) {
      const factor = m[row][col] / m[col][col];
      if (Math.abs(factor) < 1e-14) continue;
      for (let k = col; k <= n; k++) m[row][k] -= factor * m[col][k];
      const sign = factor >= 0 ? '−' : '+';
      steps.push({type:'eliminate', label:`R${row+1} = R${row+1} ${sign} ${+Math.abs(factor).toFixed(4)} × R${col+1}`,
        matrix: clone(m), highlightRow: row});
    }
  }

  const solution = new Array(n).fill(0);
  for (let row = n - 1; row >= 0; row--) {
    let sum = m[row][n];
    for (let k = row + 1; k < n; k++) sum -= m[row][k] * solution[k];
    solution[row] = sum / m[row][row];
    steps.push({type:'backsub', label:`x${sub(row+1)} = ${+solution[row].toFixed(4)}`, highlightRow: row});
  }

  const solutionObj = {};
  for (let i = 0; i < n; i++) solutionObj[`x${sub(i+1)}`] = +solution[i].toFixed(6);
  steps.push({type:'solution', label:'Solution found', solution: solutionObj});
  return steps;
}

function matrixInverseSteps(input) {
  const steps = [];
  const n = input.length;
  const clone = m => m.map(r => [...r]);

  let m = input.map((row, i) => {
    const ext = [...row, ...Array(n).fill(0)];
    ext[n + i] = 1;
    return ext;
  });

  steps.push({type:'initial', label:'Augmented matrix [ A | I ] — we will transform this to [ I | A⁻¹ ]', matrix: clone(m)});

  for (let col = 0; col < n; col++) {
    let pivotRow = col;
    for (let row = col + 1; row < n; row++)
      if (Math.abs(m[row][col]) > Math.abs(m[pivotRow][col])) pivotRow = row;

    if (pivotRow !== col) {
      [m[col], m[pivotRow]] = [m[pivotRow], m[col]];
      steps.push({type:'swap', label:`Swap R${col+1} ↔ R${pivotRow+1}`, matrix: clone(m), highlightRow: col, highlightRow2: pivotRow});
    }

    if (Math.abs(m[col][col]) < 1e-10) {
      steps.push({type:'error', label:'Matrix is singular — the inverse does not exist.'});
      return steps;
    }

    const scale = m[col][col];
    for (let k = 0; k < 2 * n; k++) m[col][k] /= scale;
    steps.push({type:'eliminate', label:`R${col+1} = R${col+1} ÷ ${+scale.toFixed(4)}   (make pivot = 1)`, matrix: clone(m), highlightRow: col});

    for (let row = 0; row < n; row++) {
      if (row === col || Math.abs(m[row][col]) < 1e-14) continue;
      const factor = m[row][col];
      for (let k = 0; k < 2 * n; k++) m[row][k] -= factor * m[col][k];
      const sign = factor >= 0 ? '−' : '+';
      steps.push({type:'eliminate', label:`R${row+1} = R${row+1} ${sign} ${+Math.abs(factor).toFixed(4)} × R${col+1}`, matrix: clone(m), highlightRow: row});
    }
  }

  const inverse = Array.from({length: n}, (_, i) => m[i].slice(n).map(v => +v.toFixed(6)));
  steps.push({type:'solution', label:'Inverse matrix found (right half of the augmented matrix)', matrix: inverse});
  return steps;
}

function eigenvalueSteps(input) {
  const steps = [];
  const [a, b] = input[0], [c, d] = input[1];
  const fmt = v => +v.toFixed(4);

  steps.push({type:'initial', label:'Given 2×2 matrix A', matrix: input});

  const trace = a + d, det = a * d - b * c;
  steps.push({type:'eliminate', label:`Characteristic equation: λ² − tr(A)·λ + det(A) = 0\ntr(A) = ${a} + ${d} = ${trace},   det(A) = (${a})(${d}) − (${b})(${c}) = ${det}\n→  λ² − (${trace})λ + (${det}) = 0`});

  const disc = trace * trace - 4 * det;
  steps.push({type:'eliminate', label:`Discriminant = tr(A)² − 4·det(A) = ${trace*trace} − ${4*det} = ${disc}`});

  if (disc < 0) {
    const re = trace / 2, im = Math.sqrt(-disc) / 2;
    steps.push({type:'solution', label:`Complex eigenvalues: λ₁ = ${fmt(re)} + ${fmt(im)}i,  λ₂ = ${fmt(re)} − ${fmt(im)}i`,
      solution: {'λ₁ (real)': +re.toFixed(6), 'λ₁ (imag)': +im.toFixed(6)}});
  } else {
    const l1 = (trace + Math.sqrt(disc)) / 2, l2 = (trace - Math.sqrt(disc)) / 2;
    steps.push({type:'solution', label:'Real eigenvalues found', solution: {'λ₁': +l1.toFixed(6), 'λ₂': +l2.toFixed(6)}});
  }
  return steps;
}

// ═══════════════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════════════
const EXAMPLES_GAUSS = {
  2: [[2, 1, 5], [4, -1, 3]],
  3: [[2, 1, -1, 8], [-3, -1, 2, -11], [-2, 1, 2, -3]],
  4: [[2,1,-1,2,5],[4,2,3,1,10],[-2,1,2,-3,-5],[3,-2,1,4,8]],
  5: [[2,1,-1,2,1,8],[4,2,3,1,2,10],[-2,1,2,-3,1,-5],[3,-2,1,4,-1,8],[1,3,-2,1,2,6]]
};
const EXAMPLES_INV = {
  2: [[1,2],[3,4]],
  3: [[2,1,0],[1,3,1],[0,1,2]],
  4: [[4,3,2,1],[3,4,3,2],[2,3,4,3],[1,2,3,4]]
};

function sub(n) {
  return String(n).split('').map(d => '₀₁₂₃₄₅₆₇₈₉'[+d]).join('');
}

function buildMatrixGrid(gridEl, rows, cols, hasSep) {
  gridEl.style.gridTemplateColumns = hasSep
    ? `repeat(${cols}, 70px) 18px 70px`
    : `repeat(${cols}, 70px)`;
  gridEl.innerHTML = '';

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const inp = document.createElement('input');
      inp.type = 'number'; inp.step = 'any';
      inp.placeholder = hasSep ? `a${sub(r+1)}${sub(c+1)}` : `a${sub(r+1)}${sub(c+1)}`;
      inp.dataset.row = r; inp.dataset.col = c;
      gridEl.appendChild(inp);
    }
    if (hasSep) {
      const sep = document.createElement('div'); sep.className = 'sep';
      gridEl.appendChild(sep);
      const b = document.createElement('input');
      b.type = 'number'; b.step = 'any';
      b.placeholder = `b${sub(r+1)}`;
      b.style.borderColor = 'rgba(3,105,161,0.35)';
      b.dataset.row = r; b.dataset.col = cols;
      gridEl.appendChild(b);
    }
  }
}

function readGrid(gridEl, rows, totalCols) {
  const inputs = gridEl.querySelectorAll('input');
  const matrix = Array.from({length: rows}, () => Array(totalCols).fill(0));
  let valid = true;
  inputs.forEach(inp => {
    const r = +inp.dataset.row, c = +inp.dataset.col;
    const v = parseFloat(inp.value);
    if (isNaN(v)) { valid = false; inp.style.borderColor = 'var(--col-error)'; }
    else { inp.style.borderColor = ''; matrix[r][c] = v; }
  });
  return valid ? matrix : null;
}

function fillGrid(gridEl, data) {
  const inputs = gridEl.querySelectorAll('input');
  let idx = 0;
  data.forEach(row => row.forEach(v => { if (inputs[idx]) inputs[idx++].value = v; }));
}

function matrixTable(rows, hl1 = -1, hl2 = -1, hasSep = true) {
  const n = rows.length;
  let h = '<table class="mat-table"><tbody>';
  rows.forEach((row, r) => {
    const cls = (r === hl1 || r === hl2) ? ' class="highlight"' : '';
    h += `<tr${cls}>`;
    row.forEach((val, c) => {
      if (hasSep && c === n) h += `<td class="sep-col">│</td>`;
      const v = Number.isInteger(val) ? val : +val.toFixed(4);
      h += `<td>${v}</td>`;
    });
    h += '</tr>';
  });
  return h + '</tbody></table>';
}

function renderSteps(steps, outputEl, hasSep = true) {
  outputEl.innerHTML = '';
  steps.forEach((step, i) => {
    setTimeout(() => {
      const card = document.createElement('div');
      card.className = `step-card type-${step.type}`;

      const icons = { initial:'📋', swap:'🔄', eliminate:'➤', backsub:'🔢', solution:'✅', error:'⚠️' };
      let inner = `<div class="step-label">${icons[step.type] || ''} ${step.label}</div>`;

      if (step.matrix)
        inner += matrixTable(step.matrix, step.highlightRow ?? -1, step.highlightRow2 ?? -1, hasSep);

      if (step.type === 'solution' && step.solution) {
        inner += '<div class="solution-box">';
        for (const [k, v] of Object.entries(step.solution))
          inner += `<div class="sol-var">${k} = ${Number.isInteger(v) ? v : +v.toFixed(4)}</div>`;
        inner += '</div>';
      }
      card.innerHTML = inner;
      outputEl.appendChild(card);
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, i * 260);
  });
}

function sizeBar(sizes, activeSize, onChange) {
  const bar = document.createElement('div');
  bar.className = 'size-buttons';
  sizes.forEach(s => {
    const btn = document.createElement('button');
    btn.className = 'size-btn' + (s === activeSize ? ' active' : '');
    btn.textContent = `${s} × ${s}`;
    btn.addEventListener('click', () => {
      bar.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      onChange(s);
    });
    bar.appendChild(btn);
  });
  return bar;
}

// ═══════════════════════════════════════════════════════
//  GAUSSIAN ELIMINATION UI
// ═══════════════════════════════════════════════════════
function renderGaussianUI(container) {
  let size = currentSize;
  const card = document.createElement('div'); card.className = 'card';

  const lbl1 = document.createElement('div'); lbl1.className = 'section-label';
  lbl1.textContent = 'Matrix Size';
  const szBar = sizeBar([2,3,4,5], size, s => {
    size = s; currentSize = s;
    buildMatrixGrid(grid, s, s, true);
  });

  const lbl2 = document.createElement('div'); lbl2.className = 'section-label';
  lbl2.style.marginTop = '24px'; lbl2.textContent = 'Augmented Matrix [ A | b ]';

  const wrap = document.createElement('div'); wrap.className = 'matrix-wrap';
  const lb = document.createElement('div'); lb.className = 'matrix-bracket left'; lb.textContent = '[';
  const grid = document.createElement('div'); grid.className = 'matrix-grid';
  const rb = document.createElement('div'); rb.className = 'matrix-bracket right'; rb.textContent = ']';
  wrap.append(lb, grid, rb);
  buildMatrixGrid(grid, size, size, true);

  const actions = document.createElement('div'); actions.className = 'action-row';
  const btnEx = document.createElement('button'); btnEx.className = 'btn-example'; btnEx.textContent = 'Try Example';
  const btnSolve = document.createElement('button'); btnSolve.className = 'btn-solve'; btnSolve.textContent = 'Solve →';
  actions.append(btnEx, btnSolve);

  card.append(lbl1, szBar, lbl2, wrap, actions);

  const output = document.createElement('div'); output.className = 'output-area';
  container.append(card, output);

  btnEx.addEventListener('click', () => fillGrid(grid, EXAMPLES_GAUSS[size]));
  btnSolve.addEventListener('click', () => {
    const m = readGrid(grid, size, size + 1);
    if (!m) return;
    output.innerHTML = '';
    renderSteps(gaussianSteps(m), output, true);
  });
}

// ═══════════════════════════════════════════════════════
//  MATRIX INVERSE UI
// ═══════════════════════════════════════════════════════
function renderInverseUI(container) {
  let size = 3;
  const card = document.createElement('div'); card.className = 'card';

  const lbl1 = document.createElement('div'); lbl1.className = 'section-label';
  lbl1.textContent = 'Matrix Size';
  const szBar = sizeBar([2,3,4], size, s => {
    size = s; buildMatrixGrid(grid, s, s, false);
  });

  const lbl2 = document.createElement('div'); lbl2.className = 'section-label';
  lbl2.style.marginTop = '24px'; lbl2.textContent = 'Square Matrix A';

  const wrap = document.createElement('div'); wrap.className = 'matrix-wrap';
  const lb = document.createElement('div'); lb.className = 'matrix-bracket left'; lb.textContent = '[';
  const grid = document.createElement('div'); grid.className = 'matrix-grid';
  const rb = document.createElement('div'); rb.className = 'matrix-bracket right'; rb.textContent = ']';
  wrap.append(lb, grid, rb);
  buildMatrixGrid(grid, size, size, false);

  const actions = document.createElement('div'); actions.className = 'action-row';
  const btnEx = document.createElement('button'); btnEx.className = 'btn-example'; btnEx.textContent = 'Try Example';
  const btnSolve = document.createElement('button'); btnSolve.className = 'btn-solve'; btnSolve.textContent = 'Find Inverse →';
  actions.append(btnEx, btnSolve);
  card.append(lbl1, szBar, lbl2, wrap, actions);

  const output = document.createElement('div'); output.className = 'output-area';
  container.append(card, output);

  btnEx.addEventListener('click', () => fillGrid(grid, EXAMPLES_INV[size]));
  btnSolve.addEventListener('click', () => {
    const m = readGrid(grid, size, size);
    if (!m) return;
    output.innerHTML = '';
    renderSteps(matrixInverseSteps(m), output, false);
  });
}

// ═══════════════════════════════════════════════════════
//  EIGENVALUES UI
// ═══════════════════════════════════════════════════════
function renderEigenvaluesUI(container) {
  const card = document.createElement('div'); card.className = 'card';

  const lbl = document.createElement('div'); lbl.className = 'section-label';
  lbl.textContent = '2×2 Matrix A';

  const wrap = document.createElement('div'); wrap.className = 'matrix-wrap';
  const lb = document.createElement('div'); lb.className = 'matrix-bracket left'; lb.textContent = '[';
  const grid = document.createElement('div'); grid.className = 'matrix-grid';
  const rb = document.createElement('div'); rb.className = 'matrix-bracket right'; rb.textContent = ']';
  wrap.append(lb, grid, rb);
  buildMatrixGrid(grid, 2, 2, false);

  const actions = document.createElement('div'); actions.className = 'action-row';
  const btnEx = document.createElement('button'); btnEx.className = 'btn-example'; btnEx.textContent = 'Try Example';
  const btnSolve = document.createElement('button'); btnSolve.className = 'btn-solve'; btnSolve.textContent = 'Find Eigenvalues →';
  actions.append(btnEx, btnSolve);
  card.append(lbl, wrap, actions);

  const output = document.createElement('div'); output.className = 'output-area';
  container.append(card, output);

  btnEx.addEventListener('click', () => fillGrid(grid, [[4,1],[2,3]]));
  btnSolve.addEventListener('click', () => {
    const m = readGrid(grid, 2, 2);
    if (!m) return;
    output.innerHTML = '';
    renderSteps(eigenvalueSteps(m), output, false);
  });
}

// ═══════════════════════════════════════════════════════
//  RECURRENCE RELATIONS UI  (pure frontend)
// ═══════════════════════════════════════════════════════
function renderRecurrenceUI(container) {
  const INP = 'width:80px;height:40px;text-align:center;background:#f8fafc;border:1.5px solid var(--border);border-radius:8px;font-size:.9rem;font-weight:600;outline:none;';
  const card = document.createElement('div'); card.className = 'card nm-mode';

  const lbl = document.createElement('div'); lbl.className = 'section-label';
  lbl.textContent = 'Recurrence:  xₙ = α · xₙ₋₁ + β · xₙ₋₂';

  const row1 = document.createElement('div'); row1.className = 'poly-row'; row1.style.marginTop = '12px';
  const alphaInp = Object.assign(document.createElement('input'), {type:'number', step:'any', placeholder:'α'});
  const betaInp  = Object.assign(document.createElement('input'), {type:'number', step:'any', placeholder:'β'});
  const x0Inp    = Object.assign(document.createElement('input'), {type:'number', step:'any', placeholder:'x₀'});
  const x1Inp    = Object.assign(document.createElement('input'), {type:'number', step:'any', placeholder:'x₁'});
  const nInp     = Object.assign(document.createElement('input'), {type:'number', step:'1', placeholder:'n', value:'10'});
  [alphaInp, betaInp, x0Inp, x1Inp, nInp].forEach(el => el.style.cssText = INP);
  const lbl2 = t => Object.assign(document.createElement('label'), {textContent: t, style:'color:var(--muted);font-weight:600;font-size:.85rem;padding:0 4px;'});
  row1.append(lbl2('α ='), alphaInp, lbl2('β ='), betaInp, lbl2('x₀ ='), x0Inp, lbl2('x₁ ='), x1Inp, lbl2('up to n ='), nInp);

  const actions = document.createElement('div'); actions.className = 'action-row';
  const btnEx = document.createElement('button'); btnEx.className = 'btn-example'; btnEx.textContent = 'Fibonacci';
  const btnEx2 = document.createElement('button'); btnEx2.className = 'btn-example'; btnEx2.textContent = 'Custom Example';
  const btnSolve = document.createElement('button'); btnSolve.className = 'btn-solve';
  btnSolve.textContent = 'Solve →';
  btnSolve.style.background = 'linear-gradient(135deg,#0369a1,#0891b2)';
  actions.append(btnEx, btnEx2, btnSolve);
  card.append(lbl, row1, actions);

  const output = document.createElement('div'); output.className = 'output-area';
  container.append(card, output);

  btnEx.addEventListener('click', () => {
    alphaInp.value = 1; betaInp.value = 1; x0Inp.value = 0; x1Inp.value = 1; nInp.value = 10;
  });
  btnEx2.addEventListener('click', () => {
    alphaInp.value = 3; betaInp.value = -2; x0Inp.value = 1; x1Inp.value = 2; nInp.value = 8;
  });

  btnSolve.addEventListener('click', () => {
    const alpha = parseFloat(alphaInp.value), beta = parseFloat(betaInp.value);
    const x0 = parseFloat(x0Inp.value), x1 = parseFloat(x1Inp.value);
    const n = parseInt(nInp.value);
    if ([alpha, beta, x0, x1, n].some(isNaN) || n < 2) {
      alert('Fill all fields. n must be ≥ 2.'); return;
    }
    output.innerHTML = '';
    renderSteps(recurrenceSteps(alpha, beta, x0, x1, n), output, false);
  });
}

function recurrenceSteps(alpha, beta, x0, x1, n) {
  const steps = [];
  const fmt = v => Number.isInteger(v) ? v : +v.toFixed(6);

  steps.push({type:'initial', label:`Recurrence: xₙ = ${alpha}·xₙ₋₁ + ${beta}·xₙ₋₂,  x₀ = ${x0},  x₁ = ${x1}`});

  // Characteristic equation: r² - alpha·r - beta = 0
  const D = alpha * alpha + 4 * beta;
  const eqStr = `r² − ${alpha}·r − ${beta} = 0,  Δ = ${alpha}² + 4·(${beta}) = ${fmt(D)}`;
  steps.push({type:'eliminate', label:`Characteristic equation: ${eqStr}`});

  let solForm = '';
  if (D > 1e-10) {
    const r1 = (alpha + Math.sqrt(D)) / 2, r2 = (alpha - Math.sqrt(D)) / 2;
    solForm = `Two distinct real roots: r₁ = ${fmt(r1)},  r₂ = ${fmt(r2)}\nGeneral solution: xₙ = C₁·(${fmt(r1)})ⁿ + C₂·(${fmt(r2)})ⁿ`;
    const det = Math.pow(r1, 0) * Math.pow(r2, 1) - Math.pow(r1, 1) * Math.pow(r2, 0);
    const C1 = (x0 * r2 - x1) / (r2 - r1), C2 = (x1 - x0 * r1) / (r2 - r1);
    solForm += `\nC₁ = ${fmt(C1)},  C₂ = ${fmt(C2)}`;
  } else if (Math.abs(D) <= 1e-10) {
    const r = alpha / 2;
    solForm = `Repeated root: r = ${fmt(r)}\nGeneral solution: xₙ = (C₁ + C₂·n)·(${fmt(r)})ⁿ`;
    const C1 = x0, C2 = r !== 0 ? (x1 / r - x0) : (x1 - x0);
    solForm += `\nC₁ = ${fmt(C1)},  C₂ = ${fmt(C2)}`;
  } else {
    const rho = Math.sqrt(-beta), theta = Math.acos(alpha / (2 * rho));
    solForm = `Complex roots: ρ = ${fmt(rho)},  θ = ${fmt(theta)} rad\nGeneral solution: xₙ = ρⁿ·(C₁·cos(nθ) + C₂·sin(nθ))`;
  }
  steps.push({type:'backsub', label:solForm});

  // Compute the sequence iteratively
  const seq = [x0, x1];
  for (let i = 2; i <= n; i++) seq.push(alpha * seq[i-1] + beta * seq[i-2]);

  const seqLabel = seq.map((v, i) => `x${sub(i)} = ${fmt(v)}`).join('   ');
  steps.push({type:'solution', label:`Sequence (n = 0 to ${n})`, solution: Object.fromEntries(seq.map((v, i) => [`x${sub(i)}`, +v.toFixed(6)]))});

  return steps;
}

// ═══════════════════════════════════════════════════════
//  DIFFERENTIAL EQUATIONS UI  (pure frontend, 2×2)
// ═══════════════════════════════════════════════════════
function renderDiffEqUI(container) {
  const card = document.createElement('div'); card.className = 'card nm-mode';

  const lbl = document.createElement('div'); lbl.className = 'section-label';
  lbl.textContent = '2×2 Matrix A  (for system dX/dt = A·X)';

  const wrap = document.createElement('div'); wrap.className = 'matrix-wrap';
  const lb = document.createElement('div'); lb.className = 'matrix-bracket left'; lb.textContent = '[';
  const grid = document.createElement('div'); grid.className = 'matrix-grid';
  const rb = document.createElement('div'); rb.className = 'matrix-bracket right'; rb.textContent = ']';
  wrap.append(lb, grid, rb);
  buildMatrixGrid(grid, 2, 2, false);

  const actions = document.createElement('div'); actions.className = 'action-row';
  const btnEx = document.createElement('button'); btnEx.className = 'btn-example'; btnEx.textContent = 'Try Example';
  const btnSolve = document.createElement('button'); btnSolve.className = 'btn-solve';
  btnSolve.textContent = 'Solve System →';
  btnSolve.style.background = 'linear-gradient(135deg,#0369a1,#0891b2)';
  actions.append(btnEx, btnSolve);
  card.append(lbl, wrap, actions);

  const output = document.createElement('div'); output.className = 'output-area';
  container.append(card, output);

  btnEx.addEventListener('click', () => fillGrid(grid, [[3, 1], [1, 3]]));

  btnSolve.addEventListener('click', () => {
    const m = readGrid(grid, 2, 2);
    if (!m) return;
    output.innerHTML = '';
    renderSteps(diffEqSteps(m), output, false);
  });
}

function diffEqSteps(A) {
  const steps = [];
  const fmt = v => Number.isInteger(v) ? v : +v.toFixed(4);
  const [a, b] = A[0], [c, d] = A[1];

  steps.push({type:'initial', label:`System dX/dt = A·X  with A = [[${a}, ${b}], [${c}, ${d}]]`, matrix: A});

  const tr = a + d, det = a * d - b * c;
  steps.push({type:'eliminate', label:`Trace = a + d = ${fmt(a)} + ${fmt(d)} = ${fmt(tr)}\nDeterminant = ad − bc = ${fmt(a)}·${fmt(d)} − ${fmt(b)}·${fmt(c)} = ${fmt(det)}\nCharacteristic equation: λ² − ${fmt(tr)}λ + ${fmt(det)} = 0`});

  const D = tr * tr - 4 * det;
  steps.push({type:'eliminate', label:`Discriminant Δ = tr² − 4·det = ${fmt(tr*tr)} − ${fmt(4*det)} = ${fmt(D)}`});

  if (D > 1e-10) {
    const l1 = (tr + Math.sqrt(D)) / 2, l2 = (tr - Math.sqrt(D)) / 2;
    steps.push({type:'backsub', label:`Two distinct real eigenvalues:\n  λ₁ = (${fmt(tr)} + √${fmt(D)}) / 2 = ${fmt(l1)}\n  λ₂ = (${fmt(tr)} − √${fmt(D)}) / 2 = ${fmt(l2)}`});

    function eigvec(lam) {
      // (A - λI)v = 0 → use first row: (a-λ)v₁ + b·v₂ = 0
      if (Math.abs(b) > 1e-12) return [fmt(-b), fmt(a - lam)];
      if (Math.abs(c) > 1e-12) return [fmt(d - lam), fmt(-c)];
      return [1, 0];
    }

    const v1 = eigvec(l1), v2 = eigvec(l2);
    steps.push({type:'backsub', label:`Eigenvector for λ₁ = ${fmt(l1)}: v₁ = [${v1[0]}, ${v1[1]}]\nEigenvector for λ₂ = ${fmt(l2)}: v₂ = [${v2[0]}, ${v2[1]}]`});
    steps.push({type:'solution', label:`General solution:\n  X(t) = C₁·[${v1[0]}, ${v1[1]}]·e^(${fmt(l1)}t) + C₂·[${v2[0]}, ${v2[1]}]·e^(${fmt(l2)}t)`,
      solution: {'λ₁': l1, 'λ₂': l2}});
  } else if (Math.abs(D) <= 1e-10) {
    const lam = tr / 2;
    steps.push({type:'backsub', label:`Repeated eigenvalue: λ = tr/2 = ${fmt(lam)}`});
    const v1 = Math.abs(b) > 1e-12 ? [fmt(-b), fmt(a - lam)] : [1, 0];
    steps.push({type:'solution', label:`General solution (repeated eigenvalue):\n  X(t) = C₁·[${v1[0]}, ${v1[1]}]·e^(${fmt(lam)}t) + C₂·(w + t·v)·e^(${fmt(lam)}t)\n  where (A − λI)w = v  (find w by row reduction)`,
      solution: {'λ (repeated)': lam}});
  } else {
    const realPart = tr / 2, imagPart = Math.sqrt(-D) / 2;
    steps.push({type:'backsub', label:`Complex eigenvalues:\n  λ₁ = ${fmt(realPart)} + ${fmt(imagPart)}i\n  λ₂ = ${fmt(realPart)} − ${fmt(imagPart)}i`});
    steps.push({type:'solution', label:`General solution (Euler's formula):\n  X(t) = e^(${fmt(realPart)}t)·[C₁·(Re v)cos(${fmt(imagPart)}t) − (Im v)sin(${fmt(imagPart)}t)]\n         + e^(${fmt(realPart)}t)·[C₂·(Re v)sin(${fmt(imagPart)}t) + (Im v)cos(${fmt(imagPart)}t)]`,
      solution: {'Re(λ)': realPart, 'Im(λ)': imagPart}});
  }

  const stability = (D > 1e-10)
    ? (tr < 0 ? 'Stable node (both λ < 0)' : tr > 0 ? 'Unstable node (both λ > 0)' : 'Saddle point (λ₁ > 0, λ₂ < 0)')
    : (Math.abs(D) <= 1e-10)
      ? (tr < 0 ? 'Stable degenerate node' : 'Unstable degenerate node')
      : (Math.abs(tr) < 1e-12 ? 'Center (pure oscillation)' : tr < 0 ? 'Stable spiral' : 'Unstable spiral');
  steps.push({type:'backsub', label:`Stability: ${stability}`});

  return steps;
}

// ═══════════════════════════════════════════════════════
//  POLYNOMIAL HELPERS  (shared by Chords + Newton UIs)
// ═══════════════════════════════════════════════════════
function evalPoly(c, x) {
  return c.reduce((acc, coef, i) => acc + coef * Math.pow(x, i), 0);
}
function evalDerivPoly(c, x) {
  return c.reduce((acc, coef, i) => i === 0 ? acc : acc + i * coef * Math.pow(x, i - 1), 0);
}
function evalSecondDerivPoly(c, x) {
  return c.reduce((acc, coef, i) => i < 2 ? acc : acc + i * (i - 1) * coef * Math.pow(x, i - 2), 0);
}

// ═══════════════════════════════════════════════════════
//  METHOD OF CHORDS UI  (pure frontend, polynomial ≤ deg 4)
// ═══════════════════════════════════════════════════════
function renderChordsUI(container) {
  const card = document.createElement('div'); card.className = 'card nm-mode';

  const lbl = document.createElement('div'); lbl.className = 'section-label';
  lbl.textContent = 'Polynomial  f(x) = a₀ + a₁x + a₂x² + a₃x³ + a₄x⁴';

  const coeffRow = document.createElement('div'); coeffRow.className = 'poly-row';
  const coeffLabels = ['a₀', 'a₁', 'a₂', 'a₃', 'a₄'];
  const coeffInputs = coeffLabels.map(lbl2 => {
    const wrap = document.createElement('div'); wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:4px;';
    const inp = Object.assign(document.createElement('input'), {type:'number', step:'any', value:'0'});
    inp.style.cssText = 'width:64px;height:40px;text-align:center;background:#f8fafc;border:1.5px solid var(--border);border-radius:8px;font-size:.9rem;font-weight:600;outline:none;';
    const lab = document.createElement('label'); lab.textContent = lbl2; lab.style.cssText = 'font-size:.75rem;color:var(--muted);font-weight:600;';
    wrap.append(inp, lab); coeffRow.appendChild(wrap);
    return inp;
  });

  const intervalRow = document.createElement('div'); intervalRow.className = 'poly-row'; intervalRow.style.marginTop = '10px';
  const inpA = Object.assign(document.createElement('input'), {type:'number', step:'any', placeholder:'a', value:'1'});
  const inpB = Object.assign(document.createElement('input'), {type:'number', step:'any', placeholder:'b', value:'2'});
  const inpEps = Object.assign(document.createElement('input'), {type:'number', step:'any', placeholder:'ε', value:'0.002'});
  [inpA, inpB, inpEps].forEach(el => {
    el.style.cssText = 'width:80px;height:40px;text-align:center;background:#f8fafc;border:1.5px solid var(--border);border-radius:8px;font-size:.9rem;font-weight:600;outline:none;';
  });
  intervalRow.append(
    Object.assign(document.createElement('label'), {textContent:'Interval a ='}), inpA,
    Object.assign(document.createElement('label'), {textContent:'b ='}), inpB,
    Object.assign(document.createElement('label'), {textContent:'Tolerance ε ='}), inpEps
  );

  const actions = document.createElement('div'); actions.className = 'action-row';
  const btnEx = document.createElement('button'); btnEx.className = 'btn-example'; btnEx.textContent = 'Try Example';
  const btnSolve = document.createElement('button'); btnSolve.className = 'btn-solve';
  btnSolve.textContent = 'Solve →';
  btnSolve.style.background = 'linear-gradient(135deg,#0369a1,#0891b2)';
  actions.append(btnEx, btnSolve);
  card.append(lbl, coeffRow, intervalRow, actions);

  const output = document.createElement('div'); output.className = 'output-area';
  container.append(card, output);

  function fillExample() {
    // f(x) = x³ − 0.2x² − 0.2x − 1.2  →  coeffs: [-1.2, -0.2, -0.2, 1, 0]
    const vals = [-1.2, -0.2, -0.2, 1, 0];
    coeffInputs.forEach((inp, i) => { inp.value = vals[i]; });
    inpA.value = 1; inpB.value = 2; inpEps.value = 0.002;
  }

  btnEx.addEventListener('click', fillExample);

  btnSolve.addEventListener('click', () => {
    const c = coeffInputs.map(inp => parseFloat(inp.value) || 0);
    const a = parseFloat(inpA.value), b = parseFloat(inpB.value), eps = parseFloat(inpEps.value);
    if (isNaN(a) || isNaN(b) || isNaN(eps) || a >= b) { alert('Enter valid interval [a, b] with a < b.'); return; }

    const fa = evalPoly(c, a), fb = evalPoly(c, b);
    if (fa * fb >= 0) { alert('f(a) and f(b) must have opposite signs (Bolzano condition).'); return; }

    output.innerHTML = '';
    const steps = chordsSteps(c, a, b, eps);
    renderSteps(steps, output, false);
  });
}

function chordsSteps(c, a, b, eps) {
  const steps = [];
  const fmt = v => +v.toFixed(6);

  const fa = evalPoly(c, a), fb = evalPoly(c, b);
  steps.push({type:'initial', label:`Method of Chords on [${a}, ${b}]\nf(a) = f(${a}) = ${fmt(fa)}\nf(b) = f(${b}) = ${fmt(fb)}`});

  const mid = (a + b) / 2;
  const fpMid = evalDerivPoly(c, mid), fppMid = evalSecondDerivPoly(c, mid);
  const fixedIsB = fpMid * fppMid > 0;
  steps.push({type:'eliminate', label:`Case detection at midpoint x=${fmt(mid)}:\nf′(mid) = ${fmt(fpMid)},  f″(mid) = ${fmt(fppMid)}\nf′·f″ ${fixedIsB ? '> 0' : '< 0'} → fixed endpoint is ${fixedIsB ? 'b (right)' : 'a (left)'}`});

  let xFixed = fixedIsB ? b : a;
  let fFixed  = fixedIsB ? fb : fa;
  let xVar   = fixedIsB ? a : b;
  let fVar   = fixedIsB ? fa : fb;

  let xPrev = xVar;
  let xNew, fNew, step;

  const tableRows = [];
  let converged = false;

  for (let n = 1; n <= 50; n++) {
    fVar = evalPoly(c, xVar);
    fFixed = evalPoly(c, xFixed);
    xNew = xVar - fVar * (xFixed - xVar) / (fFixed - fVar);
    fNew = evalPoly(c, xNew);
    step = Math.abs(xNew - xVar);
    tableRows.push({n, x: xNew, fx: fNew, step});
    xVar = xNew;
    if (step < eps) { converged = true; break; }
  }

  if (tableRows.length > 0) {
    const header = `${'n'.padStart(3)}  ${'xₙ'.padStart(12)}  ${'f(xₙ)'.padStart(14)}  ${'|step|'.padStart(12)}`;
    const rows = tableRows.map(r =>
      `${String(r.n).padStart(3)}  ${fmt(r.x).toFixed(6).padStart(12)}  ${fmt(r.fx).toFixed(6).padStart(14)}  ${fmt(r.step).toFixed(6).padStart(12)}`
    ).join('\n');
    steps.push({type:'eliminate', label:`Iterations:\n${header}\n${rows}`});
  }

  const last = tableRows[tableRows.length - 1];
  if (converged) {
    steps.push({type:'solution', label:`Converged after ${last.n} iterations`, solution: {'ξ ≈': +last.x.toFixed(8), 'f(ξ)': +last.fx.toFixed(8)}});
  } else {
    steps.push({type:'backsub', label:`Did not converge in 50 iterations. Last: x = ${fmt(last.x)}, |step| = ${fmt(last.step)}`});
  }

  return steps;
}

// ═══════════════════════════════════════════════════════
//  NEWTON'S METHOD UI  (pure frontend, polynomial ≤ deg 4)
// ═══════════════════════════════════════════════════════
function renderNewtonUI(container) {
  const card = document.createElement('div'); card.className = 'card nm-mode';

  const lbl = document.createElement('div'); lbl.className = 'section-label';
  lbl.textContent = 'Polynomial  f(x) = a₀ + a₁x + a₂x² + a₃x³ + a₄x⁴';

  const coeffRow = document.createElement('div'); coeffRow.className = 'poly-row';
  const coeffLabels = ['a₀', 'a₁', 'a₂', 'a₃', 'a₄'];
  const coeffInputs = coeffLabels.map(lbl2 => {
    const wrap = document.createElement('div'); wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:4px;';
    const inp = Object.assign(document.createElement('input'), {type:'number', step:'any', value:'0'});
    inp.style.cssText = 'width:64px;height:40px;text-align:center;background:#f8fafc;border:1.5px solid var(--border);border-radius:8px;font-size:.9rem;font-weight:600;outline:none;';
    const lab = document.createElement('label'); lab.textContent = lbl2; lab.style.cssText = 'font-size:.75rem;color:var(--muted);font-weight:600;';
    wrap.append(inp, lab); coeffRow.appendChild(wrap);
    return inp;
  });

  const paramsRow = document.createElement('div'); paramsRow.className = 'poly-row'; paramsRow.style.marginTop = '10px';
  const inpX0  = Object.assign(document.createElement('input'), {type:'number', step:'any', placeholder:'x₀', value:'1.5'});
  const inpEps = Object.assign(document.createElement('input'), {type:'number', step:'any', placeholder:'ε', value:'0.0001'});
  [inpX0, inpEps].forEach(el => {
    el.style.cssText = 'width:100px;height:40px;text-align:center;background:#f8fafc;border:1.5px solid var(--border);border-radius:8px;font-size:.9rem;font-weight:600;outline:none;';
  });
  paramsRow.append(
    Object.assign(document.createElement('label'), {textContent:'Starting point x₀ ='}), inpX0,
    Object.assign(document.createElement('label'), {textContent:'Tolerance ε ='}), inpEps
  );

  const actions = document.createElement('div'); actions.className = 'action-row';
  const btnEx = document.createElement('button'); btnEx.className = 'btn-example'; btnEx.textContent = 'Try Example';
  const btnSolve = document.createElement('button'); btnSolve.className = 'btn-solve';
  btnSolve.textContent = 'Solve →';
  btnSolve.style.background = 'linear-gradient(135deg,#0369a1,#0891b2)';
  actions.append(btnEx, btnSolve);
  card.append(lbl, coeffRow, paramsRow, actions);

  const output = document.createElement('div'); output.className = 'output-area';
  container.append(card, output);

  function fillExample() {
    const vals = [-1.2, -0.2, -0.2, 1, 0];
    coeffInputs.forEach((inp, i) => { inp.value = vals[i]; });
    inpX0.value = 1.5; inpEps.value = 0.0001;
  }

  btnEx.addEventListener('click', fillExample);

  btnSolve.addEventListener('click', () => {
    const c = coeffInputs.map(inp => parseFloat(inp.value) || 0);
    const x0 = parseFloat(inpX0.value), eps = parseFloat(inpEps.value);
    if (isNaN(x0) || isNaN(eps)) { alert('Enter valid starting point and tolerance.'); return; }
    output.innerHTML = '';
    renderSteps(newtonSteps(c, x0, eps), output, false);
  });
}

function newtonSteps(c, x0, eps) {
  const steps = [];
  const fmt = v => +v.toFixed(6);

  steps.push({type:'initial', label:`Newton's Method starting at x₀ = ${x0}\nFormula: xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ)`});

  let x = x0;
  const tableRows = [];
  let converged = false;

  for (let n = 0; n < 50; n++) {
    const fx = evalPoly(c, x);
    const fpx = evalDerivPoly(c, x);
    if (Math.abs(fpx) < 1e-14) { steps.push({type:'backsub', label:`f′(x) ≈ 0 at x = ${fmt(x)} — division by zero, stopping.`}); break; }
    const xNew = x - fx / fpx;
    const step = Math.abs(xNew - x);
    tableRows.push({n, x, fx, fpx, step, xNew});
    x = xNew;
    if (step < eps) { converged = true; break; }
  }

  if (tableRows.length > 0) {
    const header = `${'n'.padStart(3)}  ${'xₙ'.padStart(12)}  ${'f(xₙ)'.padStart(14)}  ${'f′(xₙ)'.padStart(14)}  ${'|step|'.padStart(12)}`;
    const rows = tableRows.map(r =>
      `${String(r.n).padStart(3)}  ${fmt(r.x).toFixed(6).padStart(12)}  ${fmt(r.fx).toFixed(6).padStart(14)}  ${fmt(r.fpx).toFixed(6).padStart(14)}  ${fmt(r.step).toFixed(6).padStart(12)}`
    ).join('\n');
    steps.push({type:'eliminate', label:`Iterations:\n${header}\n${rows}`});
  }

  if (converged) {
    const last = tableRows[tableRows.length - 1];
    steps.push({type:'solution', label:`Converged after ${last.n + 1} iterations`, solution: {'ξ ≈': +last.xNew.toFixed(8), 'f(ξ)': +evalPoly(c, last.xNew).toFixed(8)}});
  } else if (tableRows.length === 50) {
    const last = tableRows[49];
    steps.push({type:'backsub', label:`Did not converge in 50 iterations. Last: x = ${fmt(last.xNew)}, |step| = ${fmt(last.step)}`});
  }

  return steps;
}

function sup(n) {
  return String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
}

// ═══════════════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════════════
document.querySelectorAll('.nav-item').forEach(el => {
  el.addEventListener('click', e => { e.preventDefault(); selectMethod(el.dataset.method); });
});
document.querySelectorAll('.mode-tab').forEach(el => {
  el.addEventListener('click', () => selectMode(el.dataset.mode));
});

renderContent();
