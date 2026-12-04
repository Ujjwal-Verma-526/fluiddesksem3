import type { Paper } from '../types'

const md = String.raw

/**
 * ME205 Fluid Mechanics, End Term Examination, Nov/Dec 2026 — transcribed from the three-page
 * photo scan (source/endsem-dec-2026-page-1..3.jpeg, kept out of git: it carries a roll number).
 *
 * Layout: five questions, every question has a 4-mark theory part (a) and a 4-mark numerical
 * part (b), all compulsory, 5 × 8 = 40. This is the first paper that prints a Bloom level next
 * to the CO tag, so `level` is set on every part.
 *
 * Reading notes (the photo is cropped at the right edge in places):
 *  - Q2(b), Q3(a) and Q4(a): the level digit is partly cut off; L4, L2 and L3 are the best readings.
 *  - Q3(b): the kinematic viscosity of air is cut off after "1.4". 1.46 × 10⁻⁵ m²/s is used,
 *    the standard value for air at 15 °C, which also matches the printed density 1.23 kg/m³.
 *  - Q2(b): "turning angle of 60°" is read as the angle the jet is deflected through.
 * Every numerical was re-solved in Python and the assumptions are stated in the answer.
 */
export const OFFICIAL_2026: Paper = {
  id: 'official-2026',
  kind: 'official',
  title: 'End Term Examination, Nov/Dec 2026',
  session: 'Nov/Dec 2026',
  blurb:
    'The newest paper: every question is a 4-mark theory part plus a 4-mark numerical, with Bloom levels printed. Bernoulli and the siphon, Euler turbomachine equation and the moving vane, Buckingham π and model testing, mixing length and the capillary viscometer, the disk viscometer and the journal bearing.',
  sourceFile: 'source/endsem-dec-2026-page-1.jpeg to page-3.jpeg',
  format: {
    attempt: 5,
    maxMarks: 40,
    semester: 'III SEMESTER',
    programme: 'B.Tech.',
    exam: 'END TERM EXAMINATION',
    course: 'ME205 FLUID MECHANICS',
    note: [
      '1. All questions are compulsory. Each question has two parts, (a) theory and (b) numerical, and each part carries 4 marks.',
      '2. Make neat, well-labelled sketches and state all simplifying assumptions clearly.',
      '3. Standard physical constants (unless specified): density of water ρ = 1000 kg/m³, g = 9.81 m/s², p_atm = 101.3 kPa (absolute).',
    ],
  },
  questions: [
    /* ---------------------------------------------------------------- Q1 */
    {
      number: 1,
      parts: [
        {
          id: 'o26-1a',
          label: 'a',
          marks: 4,
          co: 'CO-3',
          level: 'L2',
          prompt: md`Derive Bernoulli's equation from Euler's equation of motion along a streamline. State its assumptions and discuss its limitations.`,
          topicIds: ['u2-euler-bernoulli'],
          answer: md`**Euler's equation along a streamline.** Take a small cylindrical element of length $ds$ and cross-section $dA$ along a streamline, inclined at $\theta$ to the horizontal, so $\cos\theta = dz/ds$. Newton's second law along $s$ for an inviscid fluid:

$$\text{pressure force} - \text{weight component} = \text{mass}\times\text{acceleration}$$
$$p\,dA - \left(p + \frac{\partial p}{\partial s}ds\right)dA - \rho g\,dA\,ds\cos\theta = \rho\,dA\,ds\; a_s$$

With $a_s = v\,\dfrac{\partial v}{\partial s} + \dfrac{\partial v}{\partial t}$ and steady flow ($\partial v/\partial t = 0$), dividing by $\rho\,dA\,ds$:
$$\frac{1}{\rho}\frac{dp}{ds} + g\frac{dz}{ds} + v\frac{dv}{ds} = 0 \quad\Longrightarrow\quad \frac{dp}{\rho} + g\,dz + v\,dv = 0$$

**Integrating** along the streamline for constant density:
$$\frac{p}{\rho g} + \frac{v^2}{2g} + z = \text{constant}$$
Pressure head + velocity head + elevation head is the same at every point of the streamline (total head $H$).

**Assumptions:** (1) flow is steady; (2) incompressible, $\rho$ constant; (3) inviscid, no friction; (4) the equation applies along a single streamline (it holds between any two points of an *irrotational* flow); (5) only gravity as body force; (6) no heat or shaft work crossing the stream.

**Limitations:** it fails for viscous flow where friction losses $h_L$ are significant (add $h_L$ or use the energy equation); for unsteady flow (an extra $\partial v/\partial t$ term); for compressible flow (high Mach number, $\rho$ varies); between different streamlines in a rotational flow; and where a pump or turbine adds or removes energy, unless a head term is added. It also breaks down in separated and turbulent regions, and where the pressure falls to the vapour pressure (cavitation).`,
          scheme: [
            { marks: 1, for: 'Force balance on a streamline element, giving Euler\'s equation dp/ρ + g dz + v dv = 0' },
            { marks: 1, for: 'Integration giving p/ρg + v²/2g + z = constant, with head interpretation' },
            { marks: 1, for: 'Assumptions: steady, incompressible, inviscid, along a streamline' },
            { marks: 1, for: 'Limitations: friction, unsteady, compressible, rotational, machines or cavitation' },
          ],
        },
        {
          id: 'o26-1b',
          label: 'b',
          marks: 4,
          co: 'CO-3',
          level: 'L4',
          prompt: md`A water siphon consists of a pipe whose highest point (bend A) is 1.0 m above the water surface in a large open reservoir. The outlet discharges into the atmosphere as a free jet 7.0 m below the reservoir water surface. Assuming steady, incompressible and frictionless flow, determine:

1. the velocity of water leaving the outlet as a free jet;
2. the minimum absolute pressure at the highest point (bend A) of the siphon.`,
          topicIds: ['u2-euler-bernoulli'],
          answer: md`**Given:** $z_A = +1.0$ m above the surface, outlet $z_2 = -7.0$ m, $p_\text{atm} = 101.3$ kPa, $\rho = 1000$ kg/m³.

**1. Exit velocity.** Bernoulli from the reservoir surface (1: $v\approx 0$, $p = p_\text{atm}$, $z = 0$) to the free jet (2: $p = p_\text{atm}$, $z = -7$ m):
$$0 + \frac{p_\text{atm}}{\rho g} + 0 = \frac{v_2^2}{2g} + \frac{p_\text{atm}}{\rho g} - 7 \;\Rightarrow\; v_2 = \sqrt{2g\times 7} = \sqrt{2(9.81)(7)} = \mathbf{11.72\ m/s}$$

**2. Pressure at A.** The pipe has a constant diameter, so by continuity $v_A = v_2 = 11.72$ m/s, and $v_A^2/2g = 7.0$ m. Bernoulli from the surface to A:
$$\frac{p_\text{atm}}{\rho g} = \frac{p_A}{\rho g} + \frac{v_A^2}{2g} + 1.0$$
$$p_A = p_\text{atm} - \rho g\,(7.0 + 1.0) = 101\,300 - 1000(9.81)(8.0) = 101\,300 - 78\,480 = 22\,820\ \text{Pa}$$
$$\boxed{p_A \approx 22.8\ \text{kPa absolute}} \quad (\approx -78.5\ \text{kPa gauge})$$

**Check:** the vapour pressure of water at about 20 °C is only 2.3 kPa, so $p_A = 22.8$ kPa is safely above it and the siphon runs without cavitating. The pressure at A is the *lowest* in the pipe. It is the highest point and the velocity is the same everywhere, so raising A further would lower $p_A$ and the siphon would eventually fail.

> [!NOTE]
> Using the 7.0 m drop gives $p_A = p_\text{atm} - \rho g\,(h_{drop} + h_A)$. The velocity head equals the 7 m drop exactly, which is why the 8 m total appears.`,
          scheme: [
            { marks: 1, for: 'Bernoulli between the reservoir surface and the exit, with v₁ ≈ 0 and both pressures atmospheric' },
            { marks: 1, for: 'v₂ = √(2g·7) = 11.72 m/s' },
            { marks: 1, for: 'v_A = v₂ by continuity; Bernoulli from the surface to A' },
            { marks: 1, for: 'p_A = 22.8 kPa absolute, with a check against the vapour pressure' },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- Q2 */
    {
      number: 2,
      parts: [
        {
          id: 'o26-2a',
          label: 'a',
          marks: 4,
          co: 'CO-6',
          level: 'L3',
          prompt: md`Derive Euler's turbomachine equation by applying the angular momentum principle to a control volume enclosing the rotor. With the help of inlet and outlet velocity triangles, explain the energy transfer mechanism in hydraulic turbines and pumps.`,
          topicIds: ['u6-euler', 'u6-turbines', 'u6-pumps'],
          answer: md`**Control volume.** Enclose the rotor. Steady flow, discharge $Q$, fluid enters at radius $r_1$ with absolute velocity $V_1$ and leaves at $r_2$ with $V_2$. Resolve each into a whirl (tangential) component $V_w$ and a flow (radial or axial) component $V_f$, and let $u = \omega r$ be the blade speed. Take uniform velocities and no losses.

**Angular momentum principle:** torque = rate of change of angular momentum of the fluid through the control volume.
$$T = \rho Q\,(V_{w1}r_1 - V_{w2}r_2) \quad\text{(torque exerted on the rotor, turbine sign)}$$
Power transferred to the rotor, $P = T\omega$, with $u = \omega r$:
$$P = \rho Q\,(V_{w1}u_1 - V_{w2}u_2)$$
Energy per unit weight of fluid (the Euler head):
$$\boxed{H_E = \frac{P}{\rho g Q} = \frac{V_{w1}u_1 - V_{w2}u_2}{g}}$$

**With the velocity triangles.** At each section the cosine rule gives $V_r^2 = V^2 + u^2 - 2uV_w$, so $uV_w = \tfrac12\left(V^2 + u^2 - V_r^2\right)$ and
$$H_E = \frac{V_1^2 - V_2^2}{2g} + \frac{u_1^2 - u_2^2}{2g} + \frac{V_{r2}^2 - V_{r1}^2}{2g}$$
The three terms are the change in **kinetic energy** of the absolute flow, the **centrifugal effect** of the changing radius, and the **change in relative velocity** (pressure change inside the rotor).

**Energy transfer.**
- *Turbine:* $V_{w1}u_1 > V_{w2}u_2$. The water gives up whirl momentum to the runner, so $H_E > 0$ goes to the shaft. The turbine inlet triangle is drawn with a large $V_{w1}$ (guide vanes), and the outlet ideally has $V_{w2} = 0$ (radial discharge) for maximum work.
- *Pump:* the sign reverses, $H_E = (V_{w2}u_2 - V_{w1}u_1)/g$. The impeller adds whirl momentum to the fluid, which the volute or diffuser converts to pressure head.
- Only the *change* in angular momentum matters, and it is always the blades, not the casing, that transfer energy.`,
          scheme: [
            { marks: 1, for: 'Control volume, notation and the angular momentum principle (T = ρQ(Vw₁r₁ − Vw₂r₂))' },
            { marks: 1, for: 'Power P = Tω and the Euler head (Vw₁u₁ − Vw₂u₂)/g' },
            { marks: 1, for: 'Velocity triangles at inlet and outlet; the three-term form from the cosine rule' },
            { marks: 1, for: 'Energy transfer in a turbine (fluid to rotor) and a pump (rotor to fluid)' },
          ],
        },
        {
          id: 'o26-2b',
          label: 'b',
          marks: 4,
          co: 'CO-6',
          level: 'L4',
          prompt: md`A vane with a turning angle of 60° moves at a constant speed U = 10 m/s. It receives a jet of water that leaves a stationary nozzle with speed V = 30 m/s. The nozzle exit area is 0.003 m². Determine the force components acting on the vane. Assume the jet is at atmospheric pressure throughout, and neglect friction and gravity. Sketch the moving control volume you use.`,
          topicIds: ['u6-jets'],
          answer: md`**Sketch (moving control volume).** Attach the control volume to the vane and let it move to the right with $U = 10$ m/s. In this frame the vane is at rest and the jet arrives with the **relative velocity** $V_r = V - U$; the vane turns that flow through $\theta = 60°$.

**Given:** $V = 30$ m/s, $U = 10$ m/s, $a = 0.003$ m², $\theta = 60°$, $\rho = 1000$ kg/m³.

**Relative velocity:** $V_r = 30 - 10 = 20$ m/s.

**Mass flow striking the vane.** The vane is a *single* moving vane, so it only receives the water that reaches it, which is the jet's relative flow:
$$\dot m = \rho a (V - U) = 1000(0.003)(20) = 60\ \text{kg/s}$$

With no friction and the jet at atmospheric pressure throughout, the relative speed is unchanged, so the exit relative velocity is still $20$ m/s, directed at $60°$ to the original jet direction.

**Momentum equation in the relative frame:**
$$F_x = \dot m\,V_r(1 - \cos\theta) = 60(20)(1 - \cos 60°) = 1200(0.5) = \mathbf{600\ N}$$
(in the direction of the jet)
$$F_y = \dot m\,V_r\sin\theta = 60(20)\sin 60° = 1200(0.866) = \mathbf{1039\ N}$$
(normal to the jet, in the direction the vane turns the flow away from)

$$R = \sqrt{F_x^2 + F_y^2} = 1200\ \text{N}$$

The work done by the jet on the vane is $F_x U = 600 \times 10 = 6000$ W, against a jet power of $\tfrac12\rho a V^3 = 40.5$ kW, an efficiency of about 14.8 %.

> [!NOTE]
> "Turning angle" is read here as the angle through which the jet is *deflected*. If the intended angle were the vane's outlet angle to the direction of motion (a deflection of $120°$), the $x$-force would be $\dot m V_r(1 + \cos 60°) = 1800$ N and $F_y$ would stay 1039 N. State the interpretation you use.`,
          scheme: [
            { marks: 1, for: 'Sketch of the moving control volume; relative velocity V − U = 20 m/s' },
            { marks: 1, for: 'Mass flow rate ṁ = ρa(V − U) = 60 kg/s for a single moving vane' },
            { marks: 1, for: 'F_x = ṁ(V − U)(1 − cosθ) = 600 N' },
            { marks: 1, for: 'F_y = ṁ(V − U) sinθ = 1039 N, with the resultant and direction' },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- Q3 */
    {
      number: 3,
      parts: [
        {
          id: 'o26-3a',
          label: 'a',
          marks: 4,
          co: 'CO-4',
          level: 'L2',
          prompt: md`State and explain Buckingham's π theorem. Distinguish between geometric, kinematic and dynamic similarity, and discuss the significance of the Reynolds, Froude and Weber numbers.`,
          topicIds: ['u2-dimensional'],
          answer: md`**Buckingham's π theorem.** If a physical phenomenon involves $n$ variables and these contain $m$ fundamental dimensions (M, L, T), the relationship among them can be written as a relationship among $(n - m)$ independent dimensionless groups, the $\pi$ terms:
$$f(x_1, x_2, \dots, x_n) = 0 \;\Longrightarrow\; F(\pi_1, \pi_2, \dots, \pi_{n-m}) = 0$$

**Method:** list the variables; find $m$; choose $m$ **repeating variables** that together contain all the dimensions but cannot form a dimensionless group (for example $\rho, V, D$: one geometric, one kinematic, one dynamic); form each $\pi$ term as a non-repeating variable times the repeating variables raised to unknown powers; solve the exponents so each term is dimensionless.

**Three similarities (model to prototype):**
- *Geometric:* all length ratios are equal, $L_m/L_p = $ constant, and the angles are the same, so the model is a scaled copy.
- *Kinematic:* geometric similarity plus the same ratio of velocities (and accelerations) at corresponding points, so the streamline patterns match.
- *Dynamic:* kinematic similarity plus the same ratio of forces at corresponding points, which requires the force dimensionless numbers to match.

**Dimensionless numbers (ratios of the inertia force to another force):**
- **Reynolds** $Re = \rho V L/\mu$ = inertia/viscous. Governs flows dominated by friction: pipes, boundary layers, submerged bodies.
- **Froude** $Fr = V/\sqrt{gL}$ = inertia/gravity. Governs free-surface flows: ships, spillways, open channels, waves.
- **Weber** $We = \rho V^2 L/\sigma$ = inertia/surface tension. Governs capillary effects: droplets, thin films, bubbles.

Complete similarity needs all the relevant numbers to match at once. That is usually impossible, so the *dominant* force sets which number to match.`,
          scheme: [
            { marks: 1, for: 'Statement of the theorem: n variables, m dimensions, (n − m) π terms' },
            { marks: 1, for: 'How it is applied: repeating variables and solving for the exponents' },
            { marks: 1, for: 'Geometric, kinematic and dynamic similarity distinguished' },
            { marks: 1, for: 'Re, Fr and We as force ratios, with where each governs' },
          ],
        },
        {
          id: 'o26-3b',
          label: 'b',
          marks: 4,
          co: 'CO-4',
          level: 'L3',
          prompt: md`The drag on a sonar transducer is to be predicted from wind-tunnel test data. The prototype, a sphere of 0.3 m diameter, is to be towed at 5 knots in seawater at 4.5 °C. The model is 152 mm in diameter.

1. Determine the required test speed in air.
2. If the drag on the model at these test conditions is 2.7 N, estimate the drag on the prototype.

Take seawater: ρ = 1025 kg/m³, ν = 1.57 × 10⁻⁶ m²/s. Air: ρ = 1.23 kg/m³, ν = 1.4? × 10⁻⁵ m²/s. 1 knot = 0.5144 m/s.`,
          topicIds: ['u2-dimensional'],
          answer: md`**Which similarity?** The sphere is fully submerged, so drag is governed by viscous and inertia forces: match the **Reynolds number**.

**Data.** $V_p = 5 \times 0.5144 = 2.572$ m/s, $D_p = 0.3$ m, $D_m = 0.152$ m, $\nu_p = 1.57\times10^{-6}$ m²/s, $\nu_m = 1.46\times10^{-5}$ m²/s (the printed air value is cut off after "1.4"; $1.46\times10^{-5}$ is the standard figure for air at 15 °C and fits $\rho = 1.23$ kg/m³).

**1. Test speed.**
$$\frac{V_m D_m}{\nu_m} = \frac{V_p D_p}{\nu_p} \;\Rightarrow\; V_m = V_p\,\frac{D_p}{D_m}\,\frac{\nu_m}{\nu_p} = 2.572\left(\frac{0.3}{0.152}\right)\left(\frac{1.46\times10^{-5}}{1.57\times10^{-6}}\right)$$
$$\boxed{V_m \approx 47.2\ \text{m/s}}$$
Check: $Re = 2.572(0.3)/1.57\times10^{-6} = 4.9\times10^{5}$ for both, so the flow is above the sphere drag crisis ($\approx 3\times10^5$) in both cases. The Mach number in the tunnel is $47.2/340 = 0.14 < 0.3$, so air compressibility is negligible.

**2. Prototype drag.** With $Re$ equal, the drag coefficient is equal, $F/(\rho V^2 D^2)$ is the same:
$$F_p = F_m\,\frac{\rho_p}{\rho_m}\left(\frac{V_p}{V_m}\right)^2\left(\frac{D_p}{D_m}\right)^2 = 2.7\left(\frac{1025}{1.23}\right)\left(\frac{2.572}{47.2}\right)^2(1.974)^2$$
$$F_p = 2.7(833.3)(2.969\times10^{-3})(3.896) = \boxed{\approx 26\ \text{N}}$$
The model drag coefficient is $C_D = 2.7/(\tfrac12\cdot1.23\cdot47.2^2\cdot\tfrac{\pi}{4}0.152^2)\approx 0.11$, a sensible value for a sphere beyond the drag crisis.

> [!NOTE]
> If your reading of the air viscosity differs, redo it. $V_m$ scales directly with $\nu_m$ and $F_p$ scales inversely with $V_m^2$ (for $\nu_m = 1.5\times10^{-5}$: $V_m = 48.5$ m/s, $F_p = 24.6$ N). The method is what carries the marks.`,
          scheme: [
            { marks: 1, for: 'Reynolds-number similarity chosen and justified for a submerged body' },
            { marks: 1, for: 'V_p = 2.572 m/s and V_m = V_p (D_p/D_m)(ν_m/ν_p) = 47.2 m/s' },
            { marks: 1, for: 'Drag-force similarity F/(ρV²D²) equal for model and prototype' },
            { marks: 1, for: 'F_p ≈ 26 N with the ratios substituted correctly' },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- Q4 */
    {
      number: 4,
      parts: [
        {
          id: 'o26-4a',
          label: 'a',
          marks: 4,
          co: 'CO-5',
          level: 'L3',
          prompt: md`Differentiate between laminar and turbulent flow. Explain Prandtl's mixing length hypothesis and its application in turbulent flow.`,
          topicIds: ['u4-turbulence'],
          answer: md`**Laminar versus turbulent flow**

| | Laminar | Turbulent |
|---|---|---|
| Fluid motion | smooth layers (laminae), no mixing across layers | random eddies, strong cross-stream mixing |
| Reynolds number (pipe) | $Re < 2000$ | $Re > 4000$ |
| Velocity | steady at a point | fluctuating, $u = \bar u + u'$ |
| Shear stress | viscous only, $\tau = \mu\,du/dy$ | viscous plus Reynolds (turbulent) stress |
| Velocity profile | parabolic, $u_{max} = 2\bar u$ | flatter, $u_{max}\approx 1.2\bar u$ |
| Head loss | $h_f\propto V$, $f = 64/Re$ | $h_f\propto V^{1.75\text{ to }2}$ |

**Prandtl's mixing length hypothesis.** In turbulent shear flow a fluid lump moves across the streamlines a distance $l$ (the **mixing length**) before it mixes with its new surroundings and loses its identity, like the mean free path in gas kinetics. Arriving from layer $y$ to $y + l$ it carries the velocity of its origin, so the fluctuation is
$$|u'| \approx l\,\frac{d\bar u}{dy}, \qquad |v'| \approx |u'|$$
The turbulent (Reynolds) shear stress $\tau_t = -\rho\,\overline{u'v'}$ then becomes
$$\boxed{\tau_t = \rho\,l^2\left(\frac{d\bar u}{dy}\right)^2}$$
which is the same as an eddy viscosity $\varepsilon = \rho l^2\,|d\bar u/dy|$.

**Application.** Near a wall the mixing length grows with distance from it, $l = \kappa y$ with the von Kármán constant $\kappa\approx 0.4$. In the region where the shear stress is nearly the wall value $\tau_0$, $u_* = \sqrt{\tau_0/\rho}$:
$$\tau_0 = \rho\kappa^2y^2\left(\frac{d\bar u}{dy}\right)^2 \;\Rightarrow\; \frac{d\bar u}{dy} = \frac{u_*}{\kappa y} \;\Rightarrow\; \frac{\bar u}{u_*} = \frac1\kappa\ln y + C$$
This is the **logarithmic velocity profile** used for turbulent flow in pipes and boundary layers, and it leads to the friction-factor laws for smooth and rough pipes.`,
          scheme: [
            { marks: 1, for: 'Laminar versus turbulent: at least four clear distinguishing points including Re limits' },
            { marks: 1, for: 'Mixing length concept and the fluctuation u′ ≈ l du/dy' },
            { marks: 1, for: 'Reynolds stress τ_t = ρl²(du/dy)²' },
            { marks: 1, for: 'Application: l = κy, giving the logarithmic velocity profile' },
          ],
        },
        {
          id: 'o26-4b',
          label: 'b',
          marks: 4,
          co: 'CO-5',
          level: 'L3',
          prompt: md`A capillary viscometer is tested with a certain liquid and gives the following data:

| Flow rate | Tube diameter | Tube length | Pressure drop |
|---|---|---|---|
| 880 mm³/s | 0.50 mm | 1 m | 1.0 MPa |

Assuming fully developed, steady, laminar flow in a horizontal tube, determine the viscosity of the liquid. Then check the Reynolds number, taking the liquid density as 999 kg/m³, and comment on whether the laminar flow assumption holds.`,
          topicIds: ['u3-pipe-laminar', 'u3-viscometers'],
          answer: md`**Convert to SI.** $Q = 880\ \text{mm}^3/\text{s} = 8.8\times10^{-7}$ m³/s, $d = 5\times10^{-4}$ m, $L = 1$ m, $\Delta p = 10^6$ Pa.

**Hagen–Poiseuille** for fully developed laminar flow in a horizontal tube:
$$Q = \frac{\pi\,\Delta p\,d^4}{128\,\mu L} \;\Rightarrow\; \mu = \frac{\pi\,\Delta p\,d^4}{128\,Q\,L}$$
$$\mu = \frac{\pi(10^6)(5\times10^{-4})^4}{128(8.8\times10^{-7})(1)} = \frac{\pi(10^6)(6.25\times10^{-14})}{1.1264\times10^{-4}} = \boxed{1.74\times10^{-3}\ \text{Pa·s}}$$

**Reynolds number.** Mean velocity:
$$V = \frac{Q}{\pi d^2/4} = \frac{8.8\times10^{-7}}{1.9635\times10^{-7}} = 4.48\ \text{m/s}$$
$$Re = \frac{\rho V d}{\mu} = \frac{999(4.48)(5\times10^{-4})}{1.743\times10^{-3}} \approx \boxed{1284}$$

**Comment.** $Re\approx 1280 < 2000$, so the flow is laminar and the Hagen–Poiseuille result is valid. A further check: the entrance length for laminar flow is $L_e\approx 0.06\,Re\,d = 0.06(1284)(0.5\ \text{mm})\approx 39$ mm, far less than the 1 m tube, so "fully developed" holds over almost the whole length. The viscosity ($\approx 1.7$ mPa·s) is about twice that of water at 20 °C, and the very high velocity is due to the high pressure drop across a very narrow tube.

> [!WARN]
> The most common slip is the diameter. $d = 0.50$ mm enters as $d^4$, so a factor of 2 error in $d$ changes $\mu$ by 16.`,
          scheme: [
            { marks: 1, for: 'Unit conversion (mm³/s to m³/s, mm to m) and Hagen–Poiseuille rearranged for μ' },
            { marks: 1, for: 'μ = 1.74 × 10⁻³ Pa·s' },
            { marks: 1, for: 'Mean velocity V = Q/A = 4.48 m/s and Re = ρVd/μ ≈ 1284' },
            { marks: 1, for: 'Re < 2000, so the laminar assumption holds (entrance length check is a bonus)' },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- Q5 */
    {
      number: 5,
      parts: [
        {
          id: 'o26-5a',
          label: 'a',
          marks: 4,
          co: 'CO-5',
          level: 'L3',
          prompt: md`A method is proposed to find the viscosity of a liquid using two parallel circular disks. The upper disk rotates with a constant angular velocity ω while the lower disk stays stationary. The disks are separated by a small gap of height h filled with the liquid. The viscosity is found by measuring the torque needed to rotate the upper disk steadily. Derive an expression for this torque in terms of the viscosity μ, disk radius R, angular velocity ω and gap height h. State your assumptions.`,
          topicIds: ['u3-viscometers', 'u3-viscous-power'],
          answer: md`**Sketch.** Two coaxial disks of radius $R$, gap $h$, liquid between them. The lower disk is fixed; the upper one rotates at $\omega$.

**Assumptions:** (1) the liquid is Newtonian, incompressible, with constant $\mu$ (isothermal); (2) steady flow, laminar, no slip at both disks; (3) the gap is small ($h\ll R$), so the velocity varies **linearly** across the gap; (4) the flow is purely tangential, with no radial or axial components; (5) edge effects at $r = R$ and any torque on the rim or shaft are neglected; (6) the gap $h$ is uniform.

**Shear stress at radius $r$.** The upper disk surface moves at $u = \omega r$, the lower at 0, so
$$\frac{du}{dy} = \frac{\omega r}{h} \quad\Rightarrow\quad \tau = \mu\frac{\omega r}{h}$$

**Elemental torque.** On a ring of radius $r$ and width $dr$, area $dA = 2\pi r\,dr$:
$$dF = \tau\,dA = \mu\frac{\omega r}{h}\,2\pi r\,dr \qquad dT = r\,dF = \frac{2\pi\mu\omega}{h}\,r^3\,dr$$

**Integrate** from the centre to the rim:
$$T = \frac{2\pi\mu\omega}{h}\int_0^R r^3\,dr = \frac{2\pi\mu\omega}{h}\cdot\frac{R^4}{4}$$
$$\boxed{T = \frac{\pi\mu\omega R^4}{2h}} \qquad\Longrightarrow\qquad \mu = \frac{2hT}{\pi\omega R^4}$$

So measuring $T$ at a known $\omega$ gives the viscosity. The torque rises with $R^4$, which makes the instrument sensitive to the disk size, and falls as the gap widens.`,
          scheme: [
            { marks: 1, for: 'Assumptions: Newtonian, small gap with linear profile, no slip, steady, edge effects neglected, with a sketch' },
            { marks: 1, for: 'Shear stress at radius r: τ = μωr/h' },
            { marks: 1, for: 'Elemental torque on a ring: dT = r·τ·2πr dr' },
            { marks: 1, for: 'Integration to T = πμωR⁴/2h and the rearrangement for μ' },
          ],
        },
        {
          id: 'o26-5b',
          label: 'b',
          marks: 4,
          co: 'CO-5',
          level: 'L4',
          prompt: md`A crankshaft journal bearing in an automobile engine is lubricated by SAE 30 oil at 99 °C (take μ = 0.01 N·s/m²). The bearing diameter is 76 mm, the diametral clearance is 0.0635 mm, and the shaft rotates at 3600 rpm. The bearing is 31.8 mm long. The bearing is under no load, so the clearance is symmetric. Modelling the oil film between infinite parallel plates, determine:

1. the torque required to turn the journal;
2. the power dissipated.`,
          topicIds: ['u3-viscous-power', 'u3-parallel-plates'],
          answer: md`**Model.** With no load the journal is concentric, so the oil film has a uniform thickness equal to the **radial** clearance. Unrolled, it is a Couette flow between a plate moving at the surface speed of the shaft and a fixed plate.

**Data.** $D = 0.076$ m, $R = 0.038$ m, $L = 0.0318$ m, $\mu = 0.01$ Pa·s, $N = 3600$ rpm.
- Radial clearance $h = \dfrac{0.0635}{2} = 0.03175$ mm $= 3.175\times10^{-5}$ m (the clearance given is *diametral*).
- $\omega = \dfrac{2\pi N}{60} = \dfrac{2\pi(3600)}{60} = 377.0$ rad/s.
- Surface speed $U = \omega R = 377.0(0.038) = 14.33$ m/s.

**Shear stress** (linear Couette profile):
$$\tau = \mu\frac{U}{h} = 0.01\left(\frac{14.33}{3.175\times10^{-5}}\right) = 4512\ \text{Pa}$$

**1. Torque.** The film area is $A = \pi D L = \pi(0.076)(0.0318) = 7.593\times10^{-3}$ m².
$$F = \tau A = 4512(7.593\times10^{-3}) = 34.26\ \text{N}$$
$$T = F\,R = 34.26(0.038) = \boxed{1.30\ \text{N·m}}$$

**2. Power dissipated.**
$$P = T\omega = 1.302(377.0) = \boxed{\approx 491\ \text{W}}$$
Equivalently $P = F\,U = 34.26(14.33) = 491$ W.

This power is lost to viscous friction and appears as heat in the oil, which is why the oil must be cooled and why it can be a few hundred watts even with no load. The result is Petroff's equation, $T = 2\pi\mu\omega R^3L/h$.

> [!WARN]
> The clearance in the problem is **diametral** (0.0635 mm). Using it as the film thickness doubles $h$ and halves your answers.`,
          scheme: [
            { marks: 1, for: 'Radial film thickness h = 0.03175 mm (half the diametral clearance), ω = 377 rad/s and U = 14.33 m/s' },
            { marks: 1, for: 'Shear stress τ = μU/h = 4512 Pa and the force F = τπDL = 34.3 N' },
            { marks: 1, for: 'Torque T = FR = 1.30 N·m' },
            { marks: 1, for: 'Power P = Tω ≈ 491 W with units' },
          ],
        },
      ],
    },
  ],
}
