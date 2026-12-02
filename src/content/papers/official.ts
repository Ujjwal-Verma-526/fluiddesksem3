import type { Paper } from '../types'

const md = String.raw

/**
 * ME205 End Term Examination, November 2024 — transcribed word for word from
 * source/endsem-nov-2024.pdf, including the paper's own spelling and grammar.
 * Model answers are written to the length the marks deserve.
 */
export const OFFICIAL_PAPERS: Paper[] = [
  {
    id: 'official-2024',
    kind: 'official',
    title: 'End Term Examination, November 2024',
    session: 'November 2024',
    blurb: 'The real paper: statics, viscous flow, Euler/Buckingham, boundary layer, jets and turbines.',
    sourceFile: 'source/endsem-nov-2024.pdf',
    questions: [
      /* ---------------------------------------------------------------- Q1 */
      {
        number: 1,
        parts: [
          {
            id: 'o24-1a',
            label: 'a',
            marks: 3,
            co: 'CO-1',
            prompt: md`Prove that in an immersed plane surface, the centre of pressure is always below its centre of gravity`,
            topicIds: ['u1-hydrostatic-forces'],
            answer: md`Take a plane surface of area $A$ immersed vertically, centroid G at depth $\bar h$. A horizontal strip of width $b$ and thickness $dh$ at depth $h$ carries $dF = \rho g h\,b\,dh$.

**Total pressure:** $F = \int\rho g h\,dA = \rho g A\bar h$.

**Centre of pressure:** moments about the free-surface line O–O:
$$F\,h^* = \int\rho g h^2\,dA = \rho g\,I_O = \rho g\,(I_G + A\bar h^2)$$
$$h^* = \frac{I_G + A\bar h^2}{A\bar h} = \bar h + \frac{I_G}{A\bar h}$$

**Proof:** $I_G$ (second moment of area about the centroidal axis) is always positive, and $A$ and $\bar h$ are positive, so $\dfrac{I_G}{A\bar h} > 0$ and therefore $h^* > \bar h$: the centre of pressure always lies below the centroid. Physically, pressure grows with depth, so the lower half of the surface carries more force. (For an inclined plane $h^* = \bar h + I_G\sin^2\theta/A\bar h$, still $> \bar h$.) The gap shrinks as $\bar h$ increases.`,
            scheme: [
              { marks: 1, for: 'Strip force and total pressure F = ρgAh̄' },
              { marks: 1, for: 'Moment equation and parallel-axis theorem leading to h* = h̄ + I_G/(Ah̄)' },
              { marks: 1, for: 'Argument that I_G/(Ah̄) > 0 ⇒ h* > h̄, with physical reason' },
            ],
          },
          {
            id: 'o24-1b',
            label: 'b',
            marks: 2,
            co: 'CO-1',
            prompt: md`What is manometer. Classify U tube & manometers along with utility. Also describe a differential manometer.`,
            topicIds: ['u1-pressure-manometry'],
            answer: md`**Manometer:** a device that measures pressure at a point by balancing it against a column of the same or another liquid.

**Classification and use**
- *Simple manometers* (pressure at one point): **piezometer** (small positive liquid pressure), **U-tube** (large positive or vacuum pressure, liquids or gases; mercury keeps it short), **single-column/inclined** (small pressure changes; large reservoir so one reading suffices).
- *Differential manometers* (difference between two points): **U-tube differential** (heavy gauge liquid, large Δp) and **inverted U-tube** (light liquid on top, small Δp).

**Differential manometer:** a U-tube with mercury, one limb to A and the other to B. Equating pressures on the datum through the lower mercury surface:
$$p_A + \rho_1 g(h + x) = p_B + \rho_g g h + \rho_2 g y$$
For A and B at the same level with the same liquid: $p_A - p_B = gh(\rho_g - \rho_1)$.`,
            scheme: [
              { marks: 1, for: 'Definition and classification with utility of each type' },
              { marks: 1, for: 'Differential manometer: sketch/description and pressure-difference equation' },
            ],
          },
          {
            id: 'o24-1c',
            label: 'c',
            marks: 3,
            co: 'CO-1',
            prompt: md`Derive analytically and experimentally Meta centric height`,
            topicIds: ['u1-buoyancy-stability'],
            answer: md`**Analytical method.** Tilt the floating body through a small angle θ. A wedge emerges on one side and an equal wedge is immersed on the other. A strip of the water-line plane at distance $x$ from the axis, area $dA$, sweeps volume $x\theta\,dA$, giving extra buoyancy $\rho g x\theta\,dA$. The two wedges form a couple
$$\int\rho g x\theta\,dA\cdot x = \rho g\theta\int x^2\,dA = \rho g\theta I$$
($I$ = second moment of the water-line area about the tilt axis). This couple shifts the buoyant force $\rho gV$ from B to B₁ through $BM\,\theta$:
$$\rho g V\cdot BM\,\theta = \rho g\theta I \;\Rightarrow\; BM = \frac IV, \qquad GM = \frac IV - BG$$

**Experimental method.** A known weight $w_1$ is moved across the deck through a distance $x$. The ship (total weight $W$) heels to a new equilibrium at angle θ, read from a plumb line and scale. The shifting moment balances the righting moment:
$$w_1 x = W\cdot GM\tan\theta \;\Rightarrow\; GM = \frac{w_1 x}{W\tan\theta}$$
Stable if GM > 0 (M above G).`,
            scheme: [
              { marks: 2, for: 'Analytical derivation: wedge couple ρgθI = ρgV·BM·θ ⇒ BM = I/V, GM = I/V − BG' },
              { marks: 1, for: 'Experimental method with GM = w₁x/(W tan θ)' },
            ],
          },
        ],
      },
      /* ---------------------------------------------------------------- Q2 */
      {
        number: 2,
        parts: [
          {
            id: 'o24-2a',
            label: 'a',
            marks: 3,
            co: 'CO-3',
            prompt: md`What are the difference between a laminar flow and a turbulent flow and what are the limiting values of Reynold number for each. Analyze the laminar flow between two parallel fixed plates in respect of shear stress, velocity distribution.`,
            topicIds: ['u3-parallel-plates', 'u4-turbulence'],
            answer: md`**Laminar vs turbulent:** laminar flow moves in smooth parallel layers with viscous forces dominant; turbulent flow is eddying and irregular, with inertia dominant and strong mixing. Laminar: parabolic profile, $h_f \propto V$. Turbulent: flatter profile, $h_f \propto V^{1.75\text{–}2}$.
**Limiting Re (pipe):** laminar < 2000, transition 2000–4000, turbulent > 4000. (Between plates the laminar limit is about 1000.)

**Flow between fixed plates** (gap $t$, $y$ from the lower plate). Force balance on an element gives $\dfrac{\partial p}{\partial x} = \dfrac{\partial\tau}{\partial y}$. With $\tau = \mu\,du/dy$:
$$\frac{\partial^2u}{\partial y^2} = \frac1\mu\frac{\partial p}{\partial x}$$
Integrating twice with $u = 0$ at $y = 0$ and $y = t$:
$$u = -\frac{1}{2\mu}\frac{\partial p}{\partial x}(ty - y^2)$$
a **parabola**, $U_{max} = -\dfrac{1}{8\mu}\dfrac{\partial p}{\partial x}t^2$ at mid-gap, $\bar u = \tfrac23U_{max}$.

**Shear stress:** $\tau = -\dfrac12\dfrac{\partial p}{\partial x}(t - 2y)$, **linear**, zero at the centre line and maximum $\tau_0 = -\dfrac12\dfrac{\partial p}{\partial x}t$ at the plates. Pressure drop: $p_1 - p_2 = 12\mu\bar uL/t^2$.`,
            scheme: [
              { marks: 1, for: 'Differences between laminar and turbulent flow and limiting Reynolds numbers' },
              { marks: 1, for: 'Velocity distribution derived (parabolic, U_max, ū = 2U_max/3)' },
              { marks: 1, for: 'Shear stress distribution (linear, zero at centre, max at plates)' },
            ],
          },
          {
            id: 'o24-2b',
            label: 'b',
            marks: 3,
            co: 'CO-3',
            prompt: md`Derive the expression for the loss of head in the case of Laminar flow in a pipe`,
            topicIds: ['u3-pipe-laminar'],
            answer: md`Steady laminar flow in a horizontal pipe of radius $R$. Forces on a coaxial cylinder of radius $r$, length $\Delta x$:
$$p\,\pi r^2 - \left(p + \frac{\partial p}{\partial x}\Delta x\right)\pi r^2 = \tau\,2\pi r\,\Delta x \;\Rightarrow\; \tau = -\frac{\partial p}{\partial x}\frac r2$$
With $\tau = -\mu\,du/dr$ and $u = 0$ at $r = R$:
$$u = -\frac{1}{4\mu}\frac{\partial p}{\partial x}(R^2 - r^2)$$
Mean velocity $\bar u = \dfrac{1}{\pi R^2}\displaystyle\int_0^R u\,2\pi r\,dr = -\dfrac{1}{8\mu}\dfrac{\partial p}{\partial x}R^2 = -\dfrac{1}{32\mu}\dfrac{\partial p}{\partial x}D^2$.

So $-\dfrac{\partial p}{\partial x} = \dfrac{32\mu\bar u}{D^2}$; integrating over length $L$: $p_1 - p_2 = \dfrac{32\mu\bar uL}{D^2}$, and the loss of head is
$$h_f = \frac{p_1 - p_2}{\rho g} = \frac{32\mu\bar u L}{\rho g D^2}$$
(Hagen–Poiseuille). Equivalent to $f = 64/Re$ in Darcy–Weisbach.`,
            scheme: [
              { marks: 1, for: 'Force balance giving τ = −(∂p/∂x) r/2' },
              { marks: 1, for: 'Velocity profile and mean velocity' },
              { marks: 1, for: 'Hagen–Poiseuille h_f = 32μūL/(ρgD²)' },
            ],
          },
          {
            id: 'o24-2c',
            label: 'c',
            marks: 2,
            co: 'CO-3',
            prompt: md`What is a viscometer. What are its different types. Explain the working of any one`,
            topicIds: ['u3-viscometers'],
            answer: md`**Viscometer:** an instrument that measures the viscosity of a fluid, using a laminar flow whose solution is known.

**Types:** capillary tube; falling sphere; rotating cylinder; orifice type (Redwood, Saybolt, Engler).

**Falling-sphere viscometer:** a small steel ball of diameter $d$ is dropped into the liquid in a tall tube. It soon reaches its terminal velocity $U$, found by timing its fall between two marks. Then weight = buoyancy + Stokes drag:
$$\frac\pi6d^3\rho_sg = \frac\pi6d^3\rho g + 3\pi\mu Ud \;\Rightarrow\; \mu = \frac{gd^2(\rho_s - \rho)}{18U}$$
(valid for Re < 0.2).`,
            scheme: [
              { marks: 1, for: 'Definition and list of types' },
              { marks: 1, for: 'Working of one type with its governing equation' },
            ],
          },
        ],
      },
      /* ---------------------------------------------------------------- Q3 */
      {
        number: 3,
        parts: [
          {
            id: 'o24-3a',
            label: 'a',
            marks: 3,
            co: 'CO-2',
            prompt: md`Derived the three dimensional Euler equations. How their related to Bernoulli equations.`,
            topicIds: ['u2-euler-bernoulli'],
            answer: md`Consider an element $dx\,dy\,dz$ of an inviscid fluid with body force per unit mass $(X, Y, Z)$. Net pressure force in x: $-\dfrac{\partial p}{\partial x}dx\,dy\,dz$. Newton’s law:
$$\frac{\partial u}{\partial t} + u\frac{\partial u}{\partial x} + v\frac{\partial u}{\partial y} + w\frac{\partial u}{\partial z} = X - \frac1\rho\frac{\partial p}{\partial x}$$
$$\frac{Dv}{Dt} = Y - \frac1\rho\frac{\partial p}{\partial y}, \qquad \frac{Dw}{Dt} = Z - \frac1\rho\frac{\partial p}{\partial z}$$
(vector form $\rho\,D\vec V/Dt = \rho\vec g - \nabla p$).

**Relation to Bernoulli:** for steady flow with gravity only ($X = Y = 0$, $Z = -g$), multiply the three equations by $dx, dy, dz$ taken along a stream line and add:
$$\frac{dp}{\rho} + g\,dz + V\,dV = 0$$
Integrating for constant ρ:
$$\frac{p}{\rho g} + \frac{V^2}{2g} + z = \text{constant}$$
which is Bernoulli’s equation. It holds along a stream line, and everywhere if the flow is also irrotational. So Bernoulli is the integral of Euler’s equations for steady, incompressible, inviscid flow.`,
            scheme: [
              { marks: 2, for: 'Derivation of the three Euler equations from Newton’s law on an element' },
              { marks: 1, for: 'Integration along a stream line to Bernoulli, with conditions' },
            ],
          },
          {
            id: 'o24-3b',
            label: 'b',
            marks: 3,
            co: 'CO-2',
            prompt: md`What are the advantage of using Bukingham pi theorm. What are the limitation of Rayleigh number. Derive the expression of head loss due to friction in the pipe`,
            topicIds: ['u2-dimensional', 'u4-pipe-losses'],
            answer: md`**Advantages of Buckingham’s π theorem:** works for any number of variables; tells in advance that there are $(n - m)$ dimensionless groups; each π term is found systematically and comes out as a recognised group (Re, Fr, Eu…); reduces the number of experimental variables and gives model laws.

**Limitations of Rayleigh’s method** (the paper says “number”; the method is meant): only three equations (M, L, T), so with more than about four variables the exponents cannot all be found and must be grouped by inspection; no rule for that grouping; it cannot give the constant or which variables matter.

**Head loss due to friction (Darcy–Weisbach).** Uniform horizontal pipe, length $L$, diameter $D$: $h_f = (p_1 - p_2)/\rho g$. The pressure force balances friction on the wetted area, with resistance per unit area $f'\rho V^2/2$:
$$(p_1 - p_2)\frac{\pi D^2}{4} = f'\frac{\rho V^2}{2}\,\pi DL \;\Rightarrow\; h_f = \frac{4f'LV^2}{2gD} = \frac{fLV^2}{2gD}$$`,
            scheme: [
              { marks: 1, for: 'Advantages of Buckingham’s π theorem' },
              { marks: 0.5, for: 'Limitations of Rayleigh’s method' },
              { marks: 1.5, for: 'Darcy–Weisbach derivation' },
            ],
          },
          {
            id: 'o24-3c',
            label: 'c',
            marks: 2,
            co: 'CO-4',
            prompt: md`what are the methods for separating boundary layer in laminar and turbulent flow`,
            topicIds: ['u5-separation'],
            answer: md`(Read as: methods of preventing/controlling boundary layer separation.) Separation happens when an adverse pressure gradient brings the near-wall fluid to rest, $(\partial u/\partial y)_{y=0} = 0$. Methods re-energise or remove that fluid:
1. **Suction** of the slow fluid through slots or a porous wall.
2. **Blowing/injection** of high-speed fluid tangentially into the boundary layer.
3. **Rotating boundary** (moving wall) so the wall fluid is carried along.
4. **Slotted wing / leading-edge slat**: high-pressure air flows through a slot to energise the upper surface layer.
5. **Streamlining** the body to keep the adverse gradient mild.
6. For a **laminar** layer: **tripping it to turbulence** (roughness strips, dimples, vortex generators), since a turbulent layer separates later. For a **turbulent** layer, suction, blowing and vortex generators.`,
            scheme: [
              { marks: 0.5, for: 'Cause of separation (adverse gradient, ∂u/∂y = 0 at the wall)' },
              { marks: 1.5, for: 'At least four control methods, with laminar vs turbulent distinction' },
            ],
          },
        ],
      },
      /* ---------------------------------------------------------------- Q4 */
      {
        number: 4,
        parts: [
          {
            id: 'o24-4a',
            label: 'a',
            marks: 3,
            co: 'CO-3',
            prompt: md`A collar bearing has external and internal diameters of 100mm and 50mm respectively. The film of oil between the collar surface and bearing is 0.5 mm thick and has coefficient of viscosity as 1.5 poise. Find the power required to overcome the viscous resistance, when shaft rotates at 600rpm.`,
            topicIds: ['u3-viscous-power'],
            answer: md`$R_1 = 0.05$ m, $R_2 = 0.025$ m, $t = 0.5 \times 10^{-3}$ m, $\mu = 1.5$ poise $= 0.15$ N·s/m², $\omega = 2\pi(600)/60 = 62.83$ rad/s.

At radius $r$: $\tau = \mu\dfrac{\omega r}{t}$. Torque on a ring of width $dr$: $dT = \tau(2\pi r\,dr)r = \dfrac{2\pi\mu\omega}{t}r^3dr$.
$$T = \frac{\pi\mu\omega}{2t}\left(R_1^4 - R_2^4\right) = \frac{\pi \times 0.15 \times 62.83}{2 \times 0.0005}\left(6.25 \times 10^{-6} - 0.39 \times 10^{-6}\right) = 0.1735 \text{ N·m}$$
$$P = T\omega = 0.1735 \times 62.83 = 10.9 \text{ W}$$`,
            scheme: [
              { marks: 1, for: 'Shear stress τ = μωr/t and elemental ring torque' },
              { marks: 1, for: 'Integration to T = πμω(R₁⁴ − R₂⁴)/(2t) = 0.173 N·m' },
              { marks: 1, for: 'Power P = Tω ≈ 10.9 W, with correct units' },
            ],
          },
          {
            id: 'o24-4b',
            label: 'b',
            marks: 2,
            co: 'CO-5',
            prompt: md`Prove that the force of impact of water jet on semi-circular vane is twice of the force on a flat plate.`,
            topicIds: ['u6-jets'],
            answer: md`Jet of area $a$ and velocity $V$; mass flow $\rho aV$. Force on the plate = rate of loss of momentum of the jet in its own direction.

**Flat plate normal to the jet:** after impact the water flows along the plate, so its velocity in the jet direction becomes 0:
$$F_1 = \rho aV(V - 0) = \rho aV^2$$
**Semicircular vane:** the jet is turned through 180° and (no friction) leaves with velocity $V$ in the opposite direction:
$$F_2 = \rho aV[V - (-V)] = 2\rho aV^2$$
Hence $F_2 = 2F_1$. The vane not only destroys the jet’s momentum but also gives it an equal momentum in reverse.`,
            scheme: [
              { marks: 1, for: 'Force on flat plate ρaV² from momentum' },
              { marks: 1, for: 'Force on semicircular vane 2ρaV² and the ratio' },
            ],
          },
          {
            id: 'o24-4c',
            label: 'c',
            marks: 3,
            co: 'CO-5',
            prompt: md`A jet of water impinges upon a series of moving plates tangentially, with a velocity of 50m/sec, resulting in the movement of the plates at a speed of 12m/sec. Find (i) the work done per kg of water/sec (ii) efficiency of plates.(iii) what should be speed of the vanes so that the efficiency may be maximum. Determine its value also.`,
            topicIds: ['u6-jets'],
            answer: md`Taking the plates as flat and the jet along their direction of motion (series of plates, so all the water $\rho aV$ is used). $V = 50$ m/s, $u = 12$ m/s.

**(i)** Force per kg/s of water $= (V - u) = 38$ N. Work done per kg $= (V - u)u = 38 \times 12 = 456$ N·m/kg.

**(ii)** KE supplied per kg $= V^2/2 = 1250$ J/kg, so
$$\eta = \frac{(V - u)u}{V^2/2} = \frac{2u(V - u)}{V^2} = \frac{456}{1250} = 36.5\%$$

**(iii)** $\dfrac{d\eta}{du} = 0 \Rightarrow V - 2u = 0 \Rightarrow u = V/2 = 25$ m/s, and
$$\eta_{max} = \frac{2 \times 25 \times 25}{50^2} = 50\%$$
(If the plates were taken as semicircular vanes: 912 J/kg, 73.0%, and 100% at 25 m/s. State the assumption.)`,
            scheme: [
              { marks: 1, for: 'Work done per kg = (V − u)u = 456 J/kg' },
              { marks: 1, for: 'Efficiency = 2u(V − u)/V² = 36.5%' },
              { marks: 1, for: 'u = V/2 = 25 m/s and η_max = 50%' },
            ],
          },
        ],
      },
      /* ---------------------------------------------------------------- Q5 */
      {
        number: 5,
        parts: [
          {
            id: 'o24-5a',
            label: 'a',
            marks: 4,
            co: 'CO-2',
            prompt: md`In the two dimensional incompressible flow in the x-y plane, stream function is 3xy. show that flow is irrotational and also find out its the corresponding velocity potential`,
            topicIds: ['u1-potential-functions'],
            answer: md`Bansal’s convention: $u = -\dfrac{\partial\psi}{\partial y}$, $v = \dfrac{\partial\psi}{\partial x}$; $u = -\dfrac{\partial\phi}{\partial x}$, $v = -\dfrac{\partial\phi}{\partial y}$.

**Velocities:** $u = -\dfrac{\partial(3xy)}{\partial y} = -3x$, $\;v = \dfrac{\partial(3xy)}{\partial x} = 3y$.

**Irrotational:** $\omega_z = \dfrac12\left(\dfrac{\partial v}{\partial x} - \dfrac{\partial u}{\partial y}\right) = \dfrac12(0 - 0) = 0$. (Equivalently $\nabla^2\psi = 0 + 0 = 0$.) Hence the flow is irrotational. (Continuity: $\partial u/\partial x + \partial v/\partial y = -3 + 3 = 0$ ✓.)

**Velocity potential:** $\dfrac{\partial\phi}{\partial x} = -u = 3x \Rightarrow \phi = \dfrac32x^2 + f(y)$.
$\dfrac{\partial\phi}{\partial y} = f'(y) = -v = -3y \Rightarrow f(y) = -\dfrac32y^2 + C$.
$$\phi = \frac32\left(x^2 - y^2\right) + C$$
(With the other convention, $u = \partial\psi/\partial y = 3x$, $v = -3y$, and $\phi$ comes out the same.) This is the flow into a right-angled corner.`,
            scheme: [
              { marks: 1, for: 'Velocity components from ψ (convention stated)' },
              { marks: 1, for: 'Rotation ω_z = 0 ⇒ irrotational' },
              { marks: 2, for: 'Integration for φ = 1.5(x² − y²) + C, consistent in both directions' },
            ],
          },
          {
            id: 'o24-5b',
            label: 'b',
            marks: 4,
            co: 'CO-6',
            prompt: md`What are the considerations/factors on the basis on which hydraulic/fluid machines are classified. Also derive the expression for Euler energy transfer equation and prove that Total energy transfer is the sum of all (three) kinetic energy terms.`,
            topicIds: ['u6-turbines', 'u6-euler'],
            answer: md`**Classification of hydraulic machines:** (i) direction of energy transfer: turbines (fluid → shaft) vs pumps (shaft → fluid); (ii) energy at inlet: impulse (Pelton) vs reaction (Francis, Kaplan); (iii) direction of flow through the runner: tangential, radial (inward/outward), axial, mixed; (iv) head: high, medium, low; (v) specific speed: low, medium, high. Pumps similarly: rotodynamic vs positive displacement.

**Euler equation:** torque = rate of change of angular momentum, $T = \rho Q(V_{w1}r_1 - V_{w2}r_2)$; power $= T\omega = \rho Q(V_{w1}u_1 - V_{w2}u_2)$, so energy per unit weight
$$E = \frac{V_{w1}u_1 - V_{w2}u_2}{g}$$
**Three KE terms:** from each velocity triangle, $V_r^2 = V^2 + u^2 - 2uV_w$, i.e. $uV_w = \tfrac12(V^2 + u^2 - V_r^2)$. Substituting:
$$E = \frac{V_1^2 - V_2^2}{2g} + \frac{u_1^2 - u_2^2}{2g} + \frac{V_{r2}^2 - V_{r1}^2}{2g}$$
change of absolute KE (dynamic part) + change of centrifugal energy + change of relative KE (both static, i.e. pressure, parts).`,
            scheme: [
              { marks: 1, for: 'Bases of classification with examples' },
              { marks: 1.5, for: 'Euler equation from angular momentum' },
              { marks: 1.5, for: 'Three-term form from velocity triangles, with meaning of each term' },
            ],
          },
        ],
        orPart: {
          id: 'o24-5or',
          label: 'or',
          marks: 4,
          co: 'CO-6',
          prompt: md`Explain the utility of following terms with physical significance (i)Unit speed (ii) Unit discharge (iii) Unit power (iv) specific speed (v) degree of reaction, (vi) Hydraulic efficiency(vii) speed Ratio (viii) Flow ratio`,
          topicIds: ['u6-turbines', 'u6-euler'],
          answer: md`(i) **Unit speed** $N_u = N/\sqrt H$: speed under a 1 m head; predicts speed when the head changes.
(ii) **Unit discharge** $Q_u = Q/\sqrt H$: discharge under a 1 m head; predicts flow at a new head.
(iii) **Unit power** $P_u = P/H^{3/2}$: power under a 1 m head; predicts output at a new head.
(iv) **Specific speed** $N_s = N\sqrt P/H^{5/4}$: speed of a geometrically similar turbine producing 1 kW under 1 m head; used to select the type (Pelton low, Francis medium, Kaplan high) and to compare turbines.
(v) **Degree of reaction** $R$: fraction of the runner energy transfer that occurs as pressure change, $R = 1 - (V_1^2 - V_2^2)/(2gE)$; 0 for impulse turbines, about 0.5 or more for reaction turbines.
(vi) **Hydraulic efficiency** $\eta_h = (V_{w1}u_1 \pm V_{w2}u_2)/gH$: runner power ÷ water power at inlet; measures hydraulic losses.
(vii) **Speed ratio** $K_u = u_1/\sqrt{2gH}$: peripheral speed relative to spouting velocity (Pelton 0.43–0.48, Francis 0.6–0.9).
(viii) **Flow ratio** $K_f = V_{f1}/\sqrt{2gH}$: flow velocity relative to spouting velocity (Francis 0.15–0.3); fixes the runner width.`,
          scheme: [
            { marks: 2, for: 'Unit speed, discharge, power and specific speed with formulas and use (½ each)' },
            { marks: 2, for: 'Degree of reaction, hydraulic efficiency, speed ratio, flow ratio (½ each)' },
          ],
        },
      },
    ],
  },
  /* ======================================================================= */
  /* November 2025: six questions of 8 marks, "Attempt any five". Own layout,  */
  /* so it carries a `format` instead of following scheme.ts.                  */
  /* ======================================================================= */
  {
    id: 'official-2025',
    kind: 'official',
    title: 'End Term Examination, November 2025',
    session: 'November 2025',
    blurb: 'The latest real paper: six questions, answer any five. Euler equation, pipe flow, manometers, Buckingham, jets, viscometers and metacentre.',
    sourceFile: 'source/endsem-nov-2025-page-1.jpeg and page-2.jpeg',
    format: {
      attempt: 5,
      maxMarks: 40,
      note: ['Attempt any five Questions.'],
      course: 'ME205 Fluid Mechanics & Machines',
    },
    questions: [
      /* ---------------------------------------------------------------- Q1 */
      {
        number: 1,
        parts: [
          {
            id: 'o25-1a',
            label: 'a',
            marks: 6,
            co: 'CO-5',
            prompt: md`Derive the expression for Euler Energy equation for fluid machines. How you can classify fluid machines.`,
            topicIds: ['u6-euler'],
            answer: md`**Euler energy equation.** Assume steady flow, uniform velocities at inlet (1) and outlet (2), and no losses. Let the fluid enter the rotor at radius $r_1$ with absolute velocity $V_1$ (whirl component $V_{w1}$) and leave at $r_2$ with $V_{w2}$, discharge $Q$.

Angular momentum per second at inlet $= \rho Q V_{w1} r_1$; at outlet $= \rho Q V_{w2} r_2$. Torque on the rotor (rate of change of angular momentum):
$$T = \rho Q\,(V_{w1}r_1 - V_{w2}r_2)$$
Power $= T\omega$ with $u = \omega r$:
$$P = \rho Q\,(V_{w1}u_1 - V_{w2}u_2)$$
Energy given to the rotor per unit weight of fluid (Euler head):
$$E = \frac{P}{\rho g Q} = \frac{V_{w1}u_1 - V_{w2}u_2}{g}$$
(for a pump the sign reverses: $E = (V_{w2}u_2 - V_{w1}u_1)/g$).

From a velocity triangle $V_r^2 = V^2 + u^2 - 2uV_w$, so $uV_w = \tfrac12(V^2 + u^2 - V_r^2)$ and
$$E = \frac{V_1^2 - V_2^2}{2g} + \frac{u_1^2 - u_2^2}{2g} + \frac{V_{r2}^2 - V_{r1}^2}{2g}$$
The three terms are the change of kinetic energy, the centrifugal effect and the change of relative kinetic energy, i.e. the energy exchanged as velocity and pressure.

**Classification of fluid machines**
- *By energy transfer:* **turbines** (fluid gives energy to the shaft) and **pumps/compressors** (shaft gives energy to the fluid).
- *By principle:* **positive displacement** (reciprocating, gear, vane) and **rotodynamic** (Euler equation applies).
- *By flow direction through the rotor:* **radial**, **axial** and **mixed** flow.
- *By action (turbines):* **impulse** (Pelton: only kinetic energy changes, atmospheric pressure at the runner) and **reaction** (Francis, Kaplan: both pressure and velocity change).
- *By fluid:* **hydraulic** (incompressible) and **thermal** (compressible).`,
            scheme: [
              { marks: 3, for: 'Derivation: angular momentum, torque, power and Euler head E = (Vw1u1 − Vw2u2)/g with assumptions' },
              { marks: 1, for: 'Energy form from the velocity triangles (or pump sign convention)' },
              { marks: 2, for: 'Classification of fluid machines (turbine/pump, positive displacement/rotodynamic, radial/axial/mixed, impulse/reaction)' },
            ],
          },
          {
            id: 'o25-1b',
            label: 'b',
            marks: 2,
            co: 'CO-1',
            prompt: md`In the two dimensional incompressible flow in x-y plane, the potential function is 2xy. Also find out the corresponding velocity stream function.`,
            topicIds: ['u1-potential-functions'],
            answer: md`With $\phi = 2xy$ (this desk follows Bansal: $u = -\partial\phi/\partial x$, $v = -\partial\phi/\partial y$):
$$u = -2y, \qquad v = -2x$$
Continuity check: $\partial u/\partial x + \partial v/\partial y = 0 + 0 = 0$, so the flow is possible.

Stream function ($u = -\partial\psi/\partial y$, $v = \partial\psi/\partial x$):
$$-\frac{\partial\psi}{\partial y} = -2y \Rightarrow \psi = y^2 + f(x), \qquad \frac{\partial\psi}{\partial x} = -2x \Rightarrow f(x) = -x^2$$
$$\boxed{\psi = y^2 - x^2 + C}$$
With the other sign convention ($u = +\partial\phi/\partial x$, $u = +\partial\psi/\partial y$, $v = -\partial\psi/\partial x$) the velocities flip sign but $\psi$ comes out the same, $y^2 - x^2$. It is the flow around a stagnation point (corner flow): the streamlines are rectangular hyperbolas.`,
            scheme: [
              { marks: 1, for: 'Velocity components u and v from φ, continuity check' },
              { marks: 1, for: 'Integrating to get ψ = y² − x² (+ C)' },
            ],
          },
        ],
      },
      /* ---------------------------------------------------------------- Q2 */
      {
        number: 2,
        parts: [
          {
            id: 'o25-2a',
            label: 'a',
            marks: 4,
            co: 'CO-3',
            prompt: md`A rough plastic pipe of 500 mm diameter and 300 m length carrying water with velocity of 3 m/s has an absolute roughness of 0.25mm and kinematic viscosity of 0.9 centistrokes (i) is the flow laminar (ii) what is the head loss in friction. Assume for laminar flow f=64/Re and for turbulent flow $\dfrac{1}{\sqrt f} = 2.0\log_{10}\left(\dfrac{R}{K}\right) + 1.74$`,
            topicIds: ['u4-pipe-losses', 'u4-smooth-rough'],
            answer: md`$D = 0.5$ m, $L = 300$ m, $V = 3$ m/s, $k = 0.25$ mm, $\nu = 0.9$ cSt $= 0.9\times10^{-6}$ m²/s (1 cSt = 10⁻⁶ m²/s).

**(i) Laminar or not?**
$$Re = \frac{VD}{\nu} = \frac{3\times0.5}{0.9\times10^{-6}} = 1.67\times10^{6} \gg 4000$$
The flow is **turbulent**, so $f = 64/Re$ does not apply.

**(ii) Head loss.** Pipe radius $R = D/2 = 250$ mm, so $R/k = 250/0.25 = 1000$:
$$\frac{1}{\sqrt f} = 2.0\log_{10}(1000) + 1.74 = 6 + 1.74 = 7.74 \Rightarrow f = \frac{1}{7.74^2} = 0.0167$$
Darcy–Weisbach:
$$h_f = \frac{fLV^2}{2gD} = \frac{0.0167\times300\times3^2}{2\times9.81\times0.5} = \boxed{4.59\ \text{m of water}}$$
(Because $Re$ is huge the flow is fully rough, so $f$ depends on $R/k$ only, which is why the given formula has no $Re$.)`,
            scheme: [
              { marks: 1, for: 'Re = VD/ν = 1.67×10⁶ and conclusion: turbulent' },
              { marks: 1, for: 'R/k = 1000 and 1/√f = 7.74' },
              { marks: 1, for: 'f = 0.0167' },
              { marks: 1, for: 'h_f = fLV²/2gD = 4.59 m' },
            ],
          },
          {
            id: 'o25-2b',
            label: 'b',
            marks: 4,
            co: 'CO-1',
            prompt: md`What is manometer. Classify U tube & manometers along with utility. Also describe with diagram a differential manometer.`,
            topicIds: ['u1-pressure-manometry'],
            answer: md`**Manometer:** a device that measures pressure at a point (or the difference between two points) by balancing it against a column of liquid.

**Classification and utility**
- **Simple manometers** (pressure at one point):
  - *Piezometer*: a vertical tube; only small positive liquid pressures, no gases or vacuum.
  - *U-tube manometer*: gauge liquid (usually mercury) in a U; handles large pressures, gases and vacuum; $p = \rho_g g h_2 - \rho_1 g h_1$.
  - *Single-column (micro) / inclined manometer*: one limb is a wide reservoir, so one reading gives the pressure; used for small pressures with higher sensitivity.
- **Differential manometers** (pressure *difference*): *U-tube differential* (heavy gauge liquid, large differences) and *inverted U-tube* (light gauge liquid such as oil or air, small differences in water lines).

**Differential manometer (U-tube).** Both limbs connect to points A and B; the lower bend holds mercury (density $\rho_g$), and the pipe liquids have densities $\rho_1$ (A side) and $\rho_2$ (B side). Equate the pressure on the datum through the lower mercury surface, where $h$ is the mercury difference:
$$p_A + \rho_1 g\,(h + x) = p_B + \rho_g g h + \rho_2 g\,x$$
For A and B at the same level in the same liquid ($\rho_1=\rho_2=\rho$): $p_A - p_B = g h\,(\rho_g - \rho)$.

*Sketch:* a U with the left limb joined to A (liquid $\rho_1$ above the mercury) and the right limb joined to B (liquid $\rho_2$ above the mercury); the mercury stands higher in one limb by $h$, and that $h$ is what you read.`,
            scheme: [
              { marks: 1, for: 'Definition of a manometer' },
              { marks: 1, for: 'Classification: simple (piezometer, U-tube, single-column) and differential' },
              { marks: 1, for: 'Utility/range of each type' },
              { marks: 1, for: 'Differential manometer: sketch and pressure-difference equation' },
            ],
          },
        ],
      },
      /* ---------------------------------------------------------------- Q3 */
      {
        number: 3,
        parts: [
          {
            id: 'o25-3a',
            label: 'a',
            marks: 4,
            co: 'CO-1',
            prompt: md`Explain the concept of center of pressure. Derive the expression for total hydrostatic pressure acting on a vertically immersed surface in a liquid and also that for the center of this pressure`,
            topicIds: ['u1-hydrostatic-forces'],
            answer: md`**Centre of pressure:** the point on an immersed surface through which the resultant of the hydrostatic pressure force acts. Pressure grows with depth, so it is not at the centroid but below it.

**Total pressure.** Take a vertical plane surface of area $A$, centroid G at depth $\bar h$. A strip of area $dA$ at depth $h$ carries $dF = \rho g h\,dA$:
$$F = \int\rho g h\,dA = \rho g\int h\,dA = \rho g A\bar h$$

**Centre of pressure.** Moments of the strip forces about the free-surface line O–O equal the moment of $F$ acting at depth $h^*$:
$$F h^* = \int\rho g h^2\,dA = \rho g I_O = \rho g\,(I_G + A\bar h^2)$$
$$\boxed{h^* = \bar h + \frac{I_G}{A\bar h}}$$
$I_G$ is the second moment of area about the horizontal axis through the centroid. Since $I_G/(A\bar h) > 0$, the centre of pressure always lies below the centroid. (For a plane inclined at θ, $h^* = \bar h + I_G\sin^2\theta/(A\bar h)$.)`,
            scheme: [
              { marks: 1, for: 'Concept of centre of pressure' },
              { marks: 1, for: 'Total pressure F = ρgAh̄ by integrating over strips' },
              { marks: 2, for: 'Moment about the free surface, parallel-axis theorem, h* = h̄ + I_G/(Ah̄)' },
            ],
          },
          {
            id: 'o25-3b',
            label: 'b',
            marks: 4,
            co: 'CO-2',
            prompt: md`What are the advantage of using Bukingham π theorm . Derive the expression of velocity through a circular orifice is a function of head causing flow, diameter of orifice, Mass density and acceleration due to gravity, and viscosity of fluid`,
            topicIds: ['u2-dimensional'],
            answer: md`**Advantages of the Buckingham π theorem**
- A systematic method that needs no prior knowledge of the form of the physical law (unlike Rayleigh's method, which gets clumsy beyond four variables).
- It reduces $n$ variables to $n - m$ dimensionless groups, so far fewer experiments are needed.
- The groups ($Re$, $Fr$, …) are the quantities that govern model-to-prototype similarity.

**Derivation.** $V = f(H, D, \rho, g, \mu)$: $n = 6$ variables. Dimensions: $V = LT^{-1}$, $H = D = L$, $\rho = ML^{-3}$, $g = LT^{-2}$, $\mu = ML^{-1}T^{-1}$, so $m = 3$ (M, L, T) and there are $6 - 3 = 3$ π terms.

Repeating variables: $H$, $g$, $\rho$ (they contain M, L and T between them).

- $\pi_1 = V H^a g^b\rho^c$: M gives $c = 0$; T gives $-1 - 2b = 0 \Rightarrow b = -\tfrac12$; L gives $1 + a + b = 0 \Rightarrow a = -\tfrac12$. So $\pi_1 = V/\sqrt{gH}$.
- $\pi_2 = D/H$ (already dimensionless).
- $\pi_3 = \mu H^a g^b\rho^c$: M gives $c = -1$; T gives $b = -\tfrac12$; L gives $-1 + a - \tfrac12 + 3 = 0 \Rightarrow a = -\tfrac32$. So $\pi_3 = \dfrac{\mu}{\rho H\sqrt{gH}}$.

Then $\pi_1 = \phi(\pi_2, \pi_3)$:
$$\boxed{V = \sqrt{gH}\;\phi\!\left[\frac DH,\ \frac{\mu}{\rho H\sqrt{gH}}\right] = \sqrt{2gH}\;\phi_1\!\left[\frac DH,\ \frac{\mu}{\rho H\sqrt{gH}}\right]}$$
The factor $\sqrt{2gH}$ is the theoretical (Torricelli) velocity, so $\phi_1$ plays the role of the coefficient of velocity $C_v$, depending on $D/H$ and a Reynolds-type number.`,
            scheme: [
              { marks: 1, for: 'Advantages of the π theorem' },
              { marks: 1, for: 'n, m and number of π terms; choice of repeating variables' },
              { marks: 1, for: 'π₁, π₂, π₃ found by equating powers of M, L, T' },
              { marks: 1, for: 'Final relation V = √(2gH) φ[D/H, μ/(ρH√gH)]' },
            ],
          },
        ],
      },
      /* ---------------------------------------------------------------- Q4 */
      {
        number: 4,
        parts: [
          {
            id: 'o25-4a',
            label: 'a',
            marks: 6,
            co: 'CO-3',
            prompt: md`An oil having viscosity 0.08 (N-sec/m²), specific weight 8829(N/m³), density 900(kg/m³), and flow rate of 5.4*10⁻³ through horizontal circular pipe of 0.12 m diameter and length 150 m. Find (i) pressure difference in 150 m length (in kN/m²) (ii) Wall shear stress (N/m²) (iii) Average and maximum velocity`,
            topicIds: ['u3-pipe-laminar'],
            answer: md`The exponent on the flow rate is faint in the scan; it reads $5.4\times10^{-3}$, taken as m³/s. That gives a laminar flow, which the Re check below confirms. The specific weight is not needed: $\rho g = 900\times9.81 = 8829$ N/m³ ✓.

**Mean velocity:**
$$A = \frac\pi4(0.12)^2 = 0.01131\ \text{m}^2, \qquad \bar V = \frac QA = \frac{5.4\times10^{-3}}{0.01131} = 0.4775\ \text{m/s}$$
**Check the regime:** $Re = \dfrac{\rho\bar VD}{\mu} = \dfrac{900\times0.4775\times0.12}{0.08} = 645 < 2000$, so the flow is laminar and Hagen–Poiseuille applies.

**(i) Pressure drop:**
$$p_1 - p_2 = \frac{32\mu\bar VL}{D^2} = \frac{32\times0.08\times0.4775\times150}{0.12^2} = 12\,732\ \text{N/m}^2 = \boxed{12.73\ \text{kN/m}^2}$$
**(ii) Wall shear stress:**
$$\tau_0 = \frac{(p_1-p_2)}{L}\cdot\frac D4 = \frac{12\,732\times0.12}{4\times150} = \boxed{2.55\ \text{N/m}^2}$$
**(iii) Velocities:** average $\bar V = \boxed{0.4775\ \text{m/s}}$; in laminar pipe flow the maximum is at the axis and equals twice the mean:
$$U_{max} = 2\bar V = \boxed{0.955\ \text{m/s}}$$`,
            scheme: [
              { marks: 1, for: 'Area and mean velocity V = Q/A, Re check for laminar flow' },
              { marks: 1, for: 'Hagen–Poiseuille formula chosen: Δp = 32μVL/D²' },
              { marks: 1, for: 'Δp = 12.73 kN/m²' },
              { marks: 1, for: 'Wall shear stress formula τ₀ = ΔpD/4L' },
              { marks: 1, for: 'τ₀ = 2.55 N/m²' },
              { marks: 1, for: 'Average 0.4775 m/s and maximum 2V = 0.955 m/s' },
            ],
          },
          {
            id: 'o25-4b',
            label: 'b',
            marks: 2,
            co: 'CO-4',
            prompt: md`Explain the methods for separating boundary layer in laminar and turbulent flow`,
            topicIds: ['u5-separation'],
            answer: md`The wording is as printed. It most likely means the methods of *preventing or controlling* boundary-layer separation, so the answer covers both the cause and the methods.

**Why it separates.** Along a surface with an adverse pressure gradient ($dp/dx > 0$) the layer slows down until $(du/dy)_{y=0} = 0$ and then reverses, so the flow leaves the wall. A **laminar** layer has little momentum near the wall and separates easily. A **turbulent** layer is more energetic because of mixing, so it stays attached longer; this is why a golf ball has dimples.

**Methods of control (applicable to both):**
1. **Streamlining** the body so the pressure rises gently.
2. **Suction** of the slow layer through slots or a porous wall.
3. **Blowing** high-energy fluid tangentially into the layer (as with aerofoil slots and flaps).
4. **Moving wall:** a rotating cylinder at the surface adds momentum.
5. **Turbulence promoters** (trip wire, dimples, vortex generators) that turn a laminar layer into a turbulent one, which resists separation.`,
            scheme: [
              { marks: 1, for: 'Cause of separation (adverse pressure gradient) and laminar vs turbulent behaviour' },
              { marks: 1, for: 'Methods of control: streamlining, suction, blowing, moving wall, turbulence promoters' },
            ],
          },
        ],
      },
      /* ---------------------------------------------------------------- Q5 */
      {
        number: 5,
        parts: [
          {
            id: 'o25-5a',
            label: 'a',
            marks: 4,
            co: 'CO-3',
            prompt: md`A nozzle of 45 mm diameter delivered a steam of water at 25 m/sec perpendicular to a plate that moves away from the jet at 8 m/sec. Find the force on plate , work done and efficiency of jet`,
            topicIds: ['u6-jets'],
            answer: md`$d = 0.045$ m, $V = 25$ m/s, plate velocity $u = 8$ m/s away from the jet, $\rho = 1000$ kg/m³.

Jet area: $a = \dfrac\pi4(0.045)^2 = 1.590\times10^{-3}$ m².

For a moving flat plate the jet strikes the plate at relative velocity $V - u$, and the mass reaching the plate per second is $\rho a(V - u)$ (the plate recedes, so less water arrives than leaves the nozzle):

**Force on the plate:**
$$F = \rho a (V-u)^2 = 1000\times1.590\times10^{-3}\times(25-8)^2 = \boxed{459.6\ \text{N}}$$
**Work done per second (power):**
$$W = F\,u = 459.6\times8 = \boxed{3677\ \text{W} \approx 3.68\ \text{kW}}$$
**Efficiency:** power of the jet supplied $= \tfrac12\rho aV^3 = \tfrac12\times1000\times1.590\times10^{-3}\times25^3 = 12\,425$ W
$$\eta = \frac{3677}{12\,425} = \frac{2u(V-u)^2}{V^3} = \boxed{29.6\%}$$`,
            scheme: [
              { marks: 1, for: 'Jet area and relative velocity V − u; force formula ρa(V−u)² for a moving flat plate' },
              { marks: 1, for: 'F = 459.6 N' },
              { marks: 1, for: 'Work done per second F·u = 3.68 kW' },
              { marks: 1, for: 'Efficiency = work done ÷ jet kinetic energy per second = 29.6%' },
            ],
          },
          {
            id: 'o25-5b',
            label: 'b',
            marks: 4,
            co: 'CO-2',
            prompt: md`What are the methods of viscosity measurement. Explain rotating cylinder method or falling sphere method for determining the coefficient of viscosity of a liquid.`,
            topicIds: ['u3-viscometers'],
            answer: md`**Methods of measuring viscosity:** (1) capillary tube (Ostwald), (2) falling sphere (Stokes), (3) rotating cylinder (Couette/MacMichael), (4) efflux/orifice viscometers: Redwood, Saybolt and Engler (empirical, reading in seconds), (5) cone-and-plate.

**Rotating cylinder method.** A cylinder of diameter $D$ and immersed height $h$ is held on a torsion wire inside a cup, the annular gap $t$ being small and filled with the liquid. The cup turns at $N$ rpm, so the liquid next to it moves at $u = \pi DN/60$ and the gap shear is linear:
$$\tau = \mu\frac ut = \mu\frac{\pi DN}{60\,t}$$
The viscous torque on the cylinder (balanced by the twist of the wire, which is measured) is $T = \tau(\pi Dh)\dfrac D2$, so
$$\boxed{\mu = \frac{120\,T\,t}{\pi^2D^3Nh}}$$
End effects at the bottom are neglected or corrected by calibration.

**Falling sphere method (Stokes).** A small sphere of diameter $d$ and density $\rho_s$ is dropped in the liquid (density $\rho_l$). At terminal velocity $V$ the weight balances buoyancy plus Stokes drag $3\pi\mu dV$:
$$\frac\pi6d^3\rho_sg = \frac\pi6d^3\rho_lg + 3\pi\mu dV \;\Rightarrow\; \boxed{\mu = \frac{d^2(\rho_s - \rho_l)g}{18\,V}}$$
valid for $Re = \rho_lVd/\mu < 0.2$ (use a small sphere in a wide container; $V$ from the time to fall a marked distance).`,
            scheme: [
              { marks: 1, for: 'Methods of measuring viscosity listed' },
              { marks: 3, for: 'One method explained with setup, balance of forces/torque and the working formula (both given here; the paper asks for one)' },
            ],
          },
        ],
      },
      /* ---------------------------------------------------------------- Q6 */
      {
        number: 6,
        parts: [
          {
            id: 'o25-6a',
            label: 'a',
            marks: 2,
            co: 'CO-3',
            prompt: md`For turbulent flows in pipes, determine the value of y at which the local velocity is equal to the mean velocity of flow`,
            topicIds: ['u4-turbulence', 'u4-smooth-rough'],
            answer: md`Use the velocity-defect law, with $y$ measured from the wall and $R$ the pipe radius:
$$\frac{U_{max} - u}{u_*} = 5.75\log_{10}\frac Ry$$
The mean velocity satisfies $\dfrac{U_{max} - \bar V}{u_*} = 3.75$. Setting the local velocity $u = \bar V$:
$$5.75\log_{10}\frac Ry = 3.75 \Rightarrow \log_{10}\frac Ry = 0.652 \Rightarrow \frac Ry = 4.49$$
$$\boxed{y = 0.223\,R}$$
So the local velocity equals the mean velocity at about 0.223 R from the wall, i.e. 0.777 R from the axis (a pitot tube placed there reads the mean velocity).`,
            scheme: [
              { marks: 1, for: 'Velocity-defect law and the mean-velocity relation (U_max − V̄)/u* = 3.75' },
              { marks: 1, for: 'Equating to get y = 0.223 R' },
            ],
          },
          {
            id: 'o25-6b',
            label: 'b',
            marks: 6,
            co: 'CO-1',
            prompt: md`Explain metacenter and metacentric height. Explain how metacentric height is determined analytical and experimentally`,
            topicIds: ['u1-buoyancy-stability'],
            answer: md`**Metacentre (M):** when a floating body is tilted through a small angle, the centre of buoyancy moves from B to B₁. The vertical line through B₁ meets the original vertical axis through B and G at **M**, the metacentre: the point about which the body oscillates.

**Metacentric height GM:** the distance from the centre of gravity G to M. The body is **stable** if M is above G ($GM > 0$), **neutral** if $GM = 0$, **unstable** if M is below G ($GM < 0$). The righting couple is $W\cdot GM\sin\theta$.

**Analytical method.** Tilt the body through a small θ. A wedge emerges on one side and an equal wedge is immersed on the other. A strip of the water-line plane at distance $x$ from the axis, area $dA$, sweeps volume $x\theta\,dA$, so the extra buoyancy is $\rho g x\theta\,dA$. The couple formed by the two wedges is
$$\int\rho g\,x\theta\,dA\cdot x = \rho g\theta\int x^2dA = \rho g\theta I$$
where $I$ is the second moment of area of the water-line plane about the axis of tilt. This shifts the buoyant force $\rho gV$ from B to B₁ by $BM\,\theta$:
$$\rho gV\,BM\,\theta = \rho g\theta I \;\Rightarrow\; BM = \frac IV, \qquad \boxed{GM = \frac IV - BG}$$
with $V$ the volume of liquid displaced.

**Experimental method.** A known weight $w$ placed on the deck is moved across through a distance $x$. The vessel (total weight $W$, including $w$) heels to a new equilibrium angle θ, read from a plumb line over a scale. The shift of weight causes a moment $w\,x$, balanced by the righting moment $W\cdot GM\tan\theta$:
$$\boxed{GM = \frac{w\,x}{W\tan\theta}}$$`,
            scheme: [
              { marks: 1, for: 'Metacentre defined with a sketch of B, B₁, G, M' },
              { marks: 1, for: 'Metacentric height and the stability conditions' },
              { marks: 2, for: 'Analytical: wedge couple, BM = I/V, GM = I/V − BG' },
              { marks: 2, for: 'Experimental: moving a weight, heel angle θ, GM = wx/(W tanθ)' },
            ],
          },
        ],
      },
    ],
  },
]
