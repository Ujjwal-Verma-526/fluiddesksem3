import type { Paper } from '../types'

const md = String.raw

/**
 * ME204 Fluid Mechanics, End Semester Examination, May 2023 — transcribed from
 * source/endsem-may-2023.pdf. Layout: five questions of three parts, answer any two parts from
 * each, every part 4 marks (5 × 2 × 4 = 40). The paper prints no CO tags, so none are set here.
 * Every numerical was re-solved in Python; the assumptions used are stated in the answer.
 */
export const OFFICIAL_2023: Paper = {
  id: 'official-2023',
  kind: 'official',
  title: 'End Semester Examination, May 2023',
  session: 'May 2023',
  blurb:
    'The hardest real paper here: answer any two parts of each question. Navier–Stokes film flow, boundary-layer integrals, similitude, Moody-chart pipe design, Reynolds stresses.',
  sourceFile: 'source/endsem-may-2023.pdf',
  format: {
    attempt: 5,
    partsPerQuestion: 2,
    maxMarks: 40,
    semester: '4th Semester',
    programme: 'B.Tech. (Mech.)',
    exam: 'End Semester Examination',
    course: 'ME204 Fluid Mechanics',
    note: [
      'Answer all questions by selecting any two parts from each question.',
      'All questions carry equal marks.',
      'Assume suitable missing data, if any.',
    ],
  },
  questions: [
    /* ------------------------------------------------------------------ Q1 */
    {
      number: 1,
      parts: [
        {
          id: 'o23-1a',
          label: 'a',
          marks: 4,
          prompt: md`A liquid flows down an inclined plane surface in a steady, fully developed laminar film of thickness $h$. Simplify the continuity and Navier–Stokes equations to model this flow field. Obtain expressions for the liquid velocity profile, the shear stress distribution, the volume flow rate, and the average velocity. Relate the liquid film thickness to the volume flow rate per unit depth of surface normal to the flow. Calculate the volume flow rate in a film of water $h = 1.2$ mm thick, flowing on a surface $b = 1$ m wide, inclined at $\theta = 10^\circ$ to the horizontal.`,
          topicIds: ['u3-parallel-plates', 'u2-navier-stokes'],
          answer: md`**Set-up.** Take $x$ down the slope and $y$ normal to the plate ($y=0$ at the wall, free surface at $y=h$). Steady, fully developed, two-dimensional flow with only a streamwise velocity: $\partial/\partial t = 0$, $\partial u/\partial x = 0$, $w = 0$.

**Continuity:** $\partial u/\partial x + \partial v/\partial y = 0 \Rightarrow \partial v/\partial y = 0$; $v = 0$ at the wall, so $v = 0$ everywhere and $u = u(y)$ only.

**Navier–Stokes** (gravity components $g_x = g\sin\theta$, $g_y = -g\cos\theta$):
$$y:\;\; 0 = -\frac{\partial p}{\partial y} - \rho g\cos\theta \;\Rightarrow\; p = p_{atm} + \rho g\cos\theta\,(h-y)$$
so $\partial p/\partial x = 0$ (the free surface is at atmospheric pressure everywhere). Then
$$x:\;\; 0 = \rho g\sin\theta + \mu\frac{d^2u}{dy^2}$$

**Boundary conditions:** no slip $u(0)=0$; no shear at the free surface $\mu\,du/dy = 0$ at $y=h$.

**Velocity profile** (integrate twice, apply the conditions):
$$u(y) = \frac{\rho g\sin\theta}{\mu}\left(hy - \frac{y^2}{2}\right) = \frac{\rho g\sin\theta\,h^2}{2\mu}\left[2\frac{y}{h} - \left(\frac{y}{h}\right)^2\right]$$
Maximum at the surface, $u_{max} = \rho g h^2\sin\theta/2\mu$.

**Shear stress:** $\tau_{yx} = \mu\,du/dy = \rho g\sin\theta\,(h-y)$: linear, maximum $\rho g h\sin\theta$ at the wall, zero at the free surface.

**Flow rate per unit width:** 
$$\frac{Q}{b} = \int_0^h u\,dy = \frac{\rho g\sin\theta\,h^3}{3\mu}, \qquad \bar V = \frac{Q}{bh} = \frac{\rho g\sin\theta\,h^2}{3\mu} = \tfrac23 u_{max}$$
**Film thickness from flow rate** $q = Q/b$: 
$$h = \left(\frac{3\mu q}{\rho g\sin\theta}\right)^{1/3}$$

**Numbers** (water at 20 °C: $\rho = 998$ kg/m³, $\mu = 1.00\times10^{-3}$ Pa·s; $h = 1.2\times10^{-3}$ m, $\sin10^\circ = 0.1736$):
$$\frac{Q}{b} = \frac{998(9.81)(0.1736)(1.2\times10^{-3})^3}{3(1.00\times10^{-3})} = 9.79\times10^{-4}\ \text{m}^2/\text{s}$$
For $b = 1$ m: $\boxed{Q \approx 9.8\times10^{-4}\ \text{m}^3/\text{s} \;(\approx 0.98\ \text{L/s})}$, with $\bar V = 0.816$ m/s. The film Reynolds number $\rho\bar V h/\mu \approx 980$, so laminar theory is applied at the top of its useful range, as the question intends.`,
          scheme: [
            { marks: 1, for: 'Simplifying continuity and N–S (v = 0, ∂p/∂x = 0) with the boundary conditions' },
            { marks: 1, for: 'Velocity profile and linear shear-stress distribution' },
            { marks: 1, for: 'Q/b, average velocity and h in terms of the flow rate per unit width' },
            { marks: 1, for: 'Numerical value Q ≈ 9.8 × 10⁻⁴ m³/s' },
          ],
        },
        {
          id: 'o23-1b',
          label: 'b',
          marks: 4,
          prompt: md`Develop relations for momentum and displacement boundary layer thickness.`,
          topicIds: ['u5-bl-concept'],
          answer: md`Let a boundary layer of thickness $\delta$ form over a flat plate in a free stream $U$, with velocity $u(y)$ inside it, per unit width.

**Displacement thickness $\delta^*$.** The wall slows the fluid, so less mass passes through the layer than in the undisturbed stream. Mass-flow deficit through a section:
$$\int_0^\delta \rho(U-u)\,dy$$
$\delta^*$ is the distance by which the wall (the external streamlines) would have to be displaced to give the same deficit with a uniform velocity $U$: $\rho U\delta^* = \int_0^\delta\rho(U-u)\,dy$, so
$$\boxed{\delta^* = \int_0^\delta\left(1-\frac{u}{U}\right)dy}$$

**Momentum thickness $\theta$.** The momentum flux through the section is $\int\rho u^2\,dy$, whereas the same mass flow $\int\rho u\,dy$ in the free stream would carry $\int\rho uU\,dy$. The loss of momentum flux is
$$\int_0^\delta\rho u\,(U-u)\,dy$$
$\theta$ is the thickness of a layer of free-stream fluid carrying this momentum, $\rho U^2\theta = \int\rho u(U-u)\,dy$:
$$\boxed{\theta = \int_0^\delta\frac{u}{U}\left(1-\frac{u}{U}\right)dy}$$

**Notes.** Both are measures of the retardation in the layer, and both are smaller than $\delta$. Shape factor $H = \delta^*/\theta$ is about 2.6 (laminar flat plate, Blasius), 1.3–1.4 (turbulent), and rises toward separation. For a flat-plate laminar layer with $u/U = 2\eta-\eta^2$: $\delta^* = \delta/3$, $\theta = 2\delta/15$. (Compressible flow keeps $\rho$ inside the integrals.)`,
          scheme: [
            { marks: 2, for: 'Displacement thickness: mass-flow deficit argument and the integral δ* = ∫(1 − u/U) dy' },
            { marks: 2, for: 'Momentum thickness: momentum-flux deficit argument and θ = ∫(u/U)(1 − u/U) dy' },
          ],
        },
        {
          id: 'o23-1c',
          label: 'c',
          marks: 4,
          prompt: md`A racing car travels at 90 km/h along a straightaway. The team engineer wishes to locate an air inlet on the body of the car to obtain cooling air for the driver’s suit. The plan is to place the inlet at a location where the air speed is 60 km/h along the surface of the car. Calculate the static pressure at the proposed inlet location. Express the pressure rise above ambient as a fraction of the freestream dynamic pressure.`,
          topicIds: ['u2-euler-bernoulli'],
          answer: md`In the car's frame the air approaches at $V_\infty = 90$ km/h $= 25.0$ m/s with ambient pressure $p_\infty$; at the inlet the surface speed is $V = 60$ km/h $= 16.67$ m/s. Treat the air as steady, incompressible and inviscid along a streamline (Mach number about 0.07, so incompressible is fine), $\rho = 1.23$ kg/m³, and neglect height changes.

Bernoulli between the free stream and the inlet:
$$p_\infty + \tfrac12\rho V_\infty^2 = p + \tfrac12\rho V^2$$
$$p - p_\infty = \tfrac12\rho\,(V_\infty^2 - V^2) = \tfrac12(1.23)(25.0^2 - 16.67^2) = \boxed{\approx 214\ \text{Pa (gage)}}$$
With atmospheric pressure of 101.325 kPa the absolute static pressure at the inlet is about 101.54 kPa.

**As a fraction of the free-stream dynamic pressure** $\tfrac12\rho V_\infty^2 = 0.5(1.23)(625) = 384$ Pa:
$$\frac{p-p_\infty}{\tfrac12\rho V_\infty^2} = 1 - \left(\frac{V}{V_\infty}\right)^2 = 1 - \left(\frac{60}{90}\right)^2 = \boxed{0.556}$$
This is the pressure coefficient $C_p = 0.556$: the inlet sits in a region of pressure above ambient, so air is driven into it. The ratio does not depend on density.`,
          scheme: [
            { marks: 1, for: 'Conversion to m/s and Bernoulli between free stream and inlet with assumptions' },
            { marks: 1, for: 'Pressure rise formula ½ρ(V∞² − V²)' },
            { marks: 1, for: 'Value ≈ 214 Pa (gage), ≈ 101.54 kPa absolute' },
            { marks: 1, for: 'Fraction 1 − (V/V∞)² = 0.556 of the dynamic pressure' },
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q2 */
    {
      number: 2,
      parts: [
        {
          id: 'o23-2a',
          label: 'a',
          marks: 4,
          prompt: md`Water flows from a very large tank through a 5-cm diameter tube. The liquid in the manometer is mercury. Estimate the velocity in the pipe and the rate of discharge from the tank. (Assume the flow is frictionless.)

*Figure: a large tank with its free surface 4 m above the tube; a 5-cm tube leaves the tank, with a mercury U-tube manometer fitted to it. The water leg from the tube down to the mercury is 75 cm, and the mercury surface in the open limb is 15 cm higher than in the water limb.*`,
          topicIds: ['u1-pressure-manometry', 'u2-euler-bernoulli'],
          answer: md`**Reading of the figure (stated assumption).** The water leg between the tube and the mercury is 75 cm long, the open mercury limb stands 15 cm above the mercury surface in the water limb, and the 4 m is measured from the free surface to the tube axis.

**1 — Pressure in the tube from the manometer.** Equate the pressure at the mercury surface in the water limb:
$$p + \rho_w g\,(0.75) = p_{atm} + \rho_{Hg}\,g\,(0.15)$$
$$p_{gage} = 13\,600(9.81)(0.15) - 1000(9.81)(0.75) = 20\,011 - 7358 \approx 12.7\ \text{kPa}$$
(using $\rho_{Hg} = 13\,550$ kg/m³ gives the same 12.65 kPa to three figures.)

**2 — Bernoulli from the tank surface (1) to the tube (2).** The tank is very large, so $V_1 \approx 0$; surface at atmospheric pressure; no friction:
$$g(4) = \frac{p_{gage}}{\rho} + \frac{V^2}{2}$$
$$V = \sqrt{2\left(9.81\times4 - \frac{12\,655}{1000}\right)} = \sqrt{2(39.24-12.65)} \approx \boxed{7.3\ \text{m/s}}$$

**3 — Discharge:**
$$Q = VA = 7.29\cdot\frac{\pi}{4}(0.05)^2 \approx \boxed{0.0143\ \text{m}^3/\text{s} \;(\approx 14.3\ \text{L/s})}$$
The manometer is what makes the answer smaller than the free-discharge value $\sqrt{2g\cdot4} = 8.86$ m/s: the 12.7 kPa still standing in the tube tells us part of the 4 m head has not yet become velocity head (the outlet is restricted downstream of the tapping).`,
          scheme: [
            { marks: 1, for: 'Manometer equation for the gage pressure in the tube' },
            { marks: 1, for: 'Value p ≈ 12.7 kPa' },
            { marks: 1, for: 'Bernoulli from tank surface to the tube, V ≈ 7.3 m/s' },
            { marks: 1, for: 'Discharge Q = VA ≈ 0.0143 m³/s' },
          ],
        },
        {
          id: 'o23-2b',
          label: 'b',
          marks: 4,
          prompt: md`Explain EGL, HGL and kinetic energy coefficient or correction factor.`,
          topicIds: ['u3-correction-factors', 'u2-euler-bernoulli'],
          answer: md`**Hydraulic grade line (HGL).** The line joining the heights of liquid in piezometers along a pipe: the sum of the pressure head and the elevation head,
$$\text{HGL} = \frac{p}{\rho g} + z$$

**Energy grade line (EGL).** The line of total head, which adds the velocity head,
$$\text{EGL} = \frac{p}{\rho g} + \frac{V^2}{2g} + z$$
- The EGL lies **$V^2/2g$ above the HGL**; in a pipe of uniform diameter the two are parallel.
- The EGL falls in the flow direction by the head lost to friction and fittings (slope $= h_f/L$); it never rises except across a pump, where it jumps up by the pump head. A turbine produces a sudden drop.
- Where the pipe is open to a large reservoir the EGL and HGL both start at the free surface. At a free jet the HGL is at the jet axis ($p = 0$).
- Wherever the pipe rises above the HGL, the pressure there is below atmospheric (a siphon crest); if it falls to vapour pressure, cavitation begins.

**Kinetic energy correction factor $\alpha$.** The energy equation uses the mean velocity $V = Q/A$, but the true kinetic energy flux depends on the actual profile $u(r)$. Define $\alpha$ so that the true flux equals that of the mean velocity times $\alpha$:
$$\int\tfrac12\rho u^3\,dA = \alpha\,\tfrac12\rho V^3 A \;\Rightarrow\; \alpha = \frac{1}{A}\int\left(\frac{u}{V}\right)^3dA \;\ge 1$$
so the Bernoulli equation for real pipe flow reads $p_1/\rho g + \alpha_1V_1^2/2g + z_1 = p_2/\rho g + \alpha_2V_2^2/2g + z_2 + h_L$.

- **Laminar** pipe flow, $u = u_{max}(1 - r^2/R^2)$, $V = u_{max}/2$: $\alpha = \dfrac{2}{R^2}\int_0^R 8\left(1-\dfrac{r^2}{R^2}\right)^3 r\,dr = 2$.
- **Turbulent** flow has a flatter profile, so $\alpha \approx 1.03$–$1.1$ and it is usually taken as 1.
- Uniform flow gives $\alpha = 1$.`,
          scheme: [
            { marks: 1, for: 'HGL: definition p/ρg + z, piezometric meaning' },
            { marks: 1, for: 'EGL: definition with velocity head, V²/2g above HGL' },
            { marks: 1, for: 'Slopes, jumps at pump/turbine and what the lines show' },
            { marks: 1, for: 'Kinetic energy correction factor α: definition, α = 2 laminar, ≈ 1.05 turbulent' },
          ],
        },
        {
          id: 'o23-2c',
          label: 'c',
          marks: 4,
          prompt: md`Explain turbulence intensity and Prandtl mixing length hypothesis.`,
          topicIds: ['u4-turbulence'],
          answer: md`**Turbulence intensity.** In turbulent flow the instantaneous velocity is a mean plus a fluctuation, $u = \bar u + u'$, $v = \bar v + v'$, $w = \bar w + w'$, with $\overline{u'} = 0$. The intensity of turbulence is the root-mean-square of the fluctuations relative to the mean velocity,
$$I = \frac{\sqrt{\tfrac13\left(\overline{u'^2} + \overline{v'^2} + \overline{w'^2}\right)}}{\bar U}$$
(often just $\sqrt{\overline{u'^2}}/\bar U$). It is a measure of how strong the turbulence is: about 0.1–1 % in a good wind tunnel, a few percent in the core of a pipe flow, and up to 10–20 % near a wall or in a wake. It affects transition, heat transfer and the drag of bluff bodies.

**Prandtl mixing length hypothesis.** Prandtl, by analogy with the mean free path of gas molecules, pictured a fluid lump that moves across the mean flow a distance $l$ (the *mixing length*) before it loses its identity and mixes with its surroundings. It arrives with the velocity of its origin layer, so it differs from the local mean velocity by
$$|u'| \approx l\left|\frac{d\bar u}{dy}\right|$$
The transverse fluctuation is of the same order, $|v'| \approx |u'|$. The turbulent (Reynolds) shear stress $\tau_t = -\rho\overline{u'v'}$ then becomes
$$\tau_t = \rho\,l^2\left(\frac{d\bar u}{dy}\right)^2 = \rho\,\varepsilon\frac{d\bar u}{dy}, \qquad \varepsilon = l^2\left|\frac{d\bar u}{dy}\right|$$
with $\varepsilon$ the eddy viscosity. Near a wall Prandtl took $l = \kappa y$ ($\kappa \approx 0.4$, von Kármán's constant). With $\tau_t \approx \tau_w$ this gives $d\bar u/dy = u_*/\kappa y$ and the logarithmic velocity law $\bar u/u_* = \tfrac1\kappa\ln y + C$, where $u_* = \sqrt{\tau_w/\rho}$.`,
          scheme: [
            { marks: 1, for: 'Decomposition u = ū + u′ and definition of the intensity I' },
            { marks: 1, for: 'Typical values and why intensity matters' },
            { marks: 1, for: 'Mixing length picture: u′ ≈ l dū/dy' },
            { marks: 1, for: 'τ_t = ρ l² (dū/dy)², l = κy and the log law' },
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q3 */
    {
      number: 3,
      parts: [
        {
          id: 'o23-3a',
          label: 'a',
          marks: 4,
          prompt: md`The drag of a sonar transducer is to be predicted, based on wind tunnel test data. The prototype, a 0.3 m diameter sphere, is to be towed at 2.57 m/s in seawater ($\mu/\rho = 1.57\times10^{-6}$ m²/s, $\rho = 1000$ kg/m³). The model is 15 cm in diameter. Determine the required test speed in air ($\mu/\rho = 1.46\times10^{-5}$ m²/s, $\rho = 1.227$ kg/m³). If the drag of the model at these test conditions is 2.7 N, estimate the drag of the prototype.`,
          topicIds: ['u2-dimensional'],
          answer: md`**Dynamic similarity.** Dimensional analysis for the drag on a sphere gives $F/(\rho V^2D^2) = f(Re)$, where $Re = VD/\nu$ (a sphere under water at 2.57 m/s is far below any Mach or free-surface effect). So geometric similarity (a sphere of $D_m/D_p = \tfrac12$) plus equal Reynolds numbers gives equal drag coefficients.

**Test speed.** Prototype Reynolds number:
$$Re_p = \frac{V_pD_p}{\nu_p} = \frac{2.57(0.3)}{1.57\times10^{-6}} = 4.91\times10^5$$
Equate $Re_m = Re_p$:
$$V_m = Re_p\,\frac{\nu_m}{D_m} = \frac{4.91\times10^5(1.46\times10^{-5})}{0.15} = \boxed{47.8\ \text{m/s}}$$
(Mach number about 0.14, so air can still be treated as incompressible.)

**Prototype drag.** With equal $F/(\rho V^2D^2)$:
$$F_p = F_m\,\frac{\rho_p}{\rho_m}\left(\frac{V_p}{V_m}\right)^2\left(\frac{D_p}{D_m}\right)^2 = 2.7\left(\frac{1000}{1.227}\right)\left(\frac{2.57}{47.8}\right)^2(2)^2$$
$$F_p = 2.7(815.0)(2.89\times10^{-3})(4) \approx \boxed{25.4\ \text{N}}$$`,
          scheme: [
            { marks: 1, for: 'Dimensional analysis: drag coefficient depends on Re; similarity conditions' },
            { marks: 1, for: 'Re_p = 4.91 × 10⁵' },
            { marks: 1, for: 'Model speed V_m ≈ 47.8 m/s' },
            { marks: 1, for: 'Scaling of the drag with ρV²D², F_p ≈ 25.4 N' },
          ],
        },
        {
          id: 'o23-3b',
          label: 'b',
          marks: 4,
          prompt: md`A hydraulic system operates at a gage pressure of 20 MPa and 55 °C. The hydraulic fluid is SAE 10W oil. A control valve consists of a piston 27 mm in diameter, fitted to a cylinder with a mean radial clearance of 0.004 mm. Determine the leakage flow rate if the gage pressure on the low-pressure side of the piston is 1.0 MPa. (The piston is 15 mm long.) Viscosity = 0.018 kg/m·s and SG = 0.92.`,
          topicIds: ['u3-parallel-plates'],
          answer: md`**Model.** The clearance $\delta = 0.004$ mm is tiny compared with the diameter $D = 27$ mm, so the annulus can be unrolled into two parallel plates of gap $\delta$ and width $\pi D$. The piston is stationary relative to the cylinder (no Couette part), so the leakage is a pressure-driven laminar flow along the length $L$.

**Velocity profile.** For flow between fixed plates ($y$ measured from one plate):
$$u(y) = \frac{\Delta p}{2\mu L}\,y\,(\delta - y), \qquad \Delta p = p_1 - p_2$$
**Flow rate** over the width $w = \pi D$:
$$Q = w\int_0^\delta u\,dy = \frac{w\,\delta^3\,\Delta p}{12\,\mu L} = \frac{\pi D\,\delta^3\,\Delta p}{12\,\mu L}$$

**Numbers:** $\Delta p = 20 - 1 = 19$ MPa $= 19\times10^6$ Pa, $\delta = 4\times10^{-6}$ m, $L = 0.015$ m, $\mu = 0.018$ kg/m·s:
$$Q = \frac{\pi(0.027)(4\times10^{-6})^3(19\times10^6)}{12(0.018)(0.015)} = \boxed{3.18\times10^{-8}\ \text{m}^3/\text{s}}$$
that is about 0.032 cm³/s, or about 1.9 cm³/min.

**Check.** Mean velocity $Q/(\pi D\delta) = 0.094$ m/s, so $Re = \rho\bar V\,2\delta/\mu = (920)(0.094)(8\times10^{-6})/0.018 \approx 0.04$: creeping, laminar, and the parallel-plate model holds. (The SG of 0.92, $\rho = 920$ kg/m³, is needed only for this check.)`,
          scheme: [
            { marks: 1, for: 'Unrolled-annulus model and its assumptions' },
            { marks: 1, for: 'Velocity profile for pressure-driven flow between fixed plates' },
            { marks: 1, for: 'Q = πDδ³Δp/12μL' },
            { marks: 1, for: 'Δp = 19 MPa and Q ≈ 3.18 × 10⁻⁸ m³/s' },
          ],
        },
        {
          id: 'o23-3c',
          label: 'c',
          marks: 4,
          prompt: md`Derive the relation for minor loss in case of sudden enlargement of pipe.`,
          topicIds: ['u4-pipe-losses'],
          answer: md`Let a pipe of area $A_1$ enlarge suddenly to $A_2$. The jet leaving the smaller pipe separates from the wall and forms eddies in the corner, then spreads to fill $A_2$ at section 2. Section 1 is just before the enlargement and section 2 is where the flow has become uniform again (about $8$ step heights downstream).

**Assumptions.** Steady incompressible flow, uniform velocities $V_1$ and $V_2$, the pressure in the eddy region equals $p_1$ and acts on the annular face $(A_2 - A_1)$, and wall friction between 1 and 2 is neglected.

**Momentum equation** on the control volume between 1 and 2 (continuity $A_1V_1 = A_2V_2 = Q$):
$$p_1A_1 + p_1(A_2 - A_1) - p_2A_2 = \rho Q\,(V_2 - V_1)$$
$$(p_1 - p_2)A_2 = \rho A_2V_2\,(V_2 - V_1) \;\Rightarrow\; \frac{p_1 - p_2}{\rho g} = \frac{V_2(V_2 - V_1)}{g}$$

**Energy (Bernoulli with a loss) equation**, horizontal pipe:
$$\frac{p_1}{\rho g} + \frac{V_1^2}{2g} = \frac{p_2}{\rho g} + \frac{V_2^2}{2g} + h_L$$
$$h_L = \frac{p_1 - p_2}{\rho g} + \frac{V_1^2 - V_2^2}{2g}$$

Substituting the momentum result:
$$h_L = \frac{V_2(V_2 - V_1)}{g} + \frac{V_1^2 - V_2^2}{2g} = \frac{2V_2^2 - 2V_1V_2 + V_1^2 - V_2^2}{2g}$$
$$\boxed{h_L = \frac{(V_1 - V_2)^2}{2g} = \left(1 - \frac{A_1}{A_2}\right)^2\frac{V_1^2}{2g}}$$
This is the Borda–Carnot loss: all of the kinetic energy of the *relative* velocity $V_1 - V_2$ is dissipated in the eddies. For a pipe discharging into a large reservoir $A_2 \to \infty$, $V_2 = 0$ and $h_L = V_1^2/2g$ (loss coefficient $K = 1$): the entire exit velocity head is lost.`,
          scheme: [
            { marks: 1, for: 'Flow picture, control volume and assumptions (eddy pressure p₁ on the annulus)' },
            { marks: 1, for: 'Momentum equation giving (p₁ − p₂)/ρg = V₂(V₂ − V₁)/g' },
            { marks: 1, for: 'Energy equation with h_L' },
            { marks: 1, for: 'Result h_L = (V₁ − V₂)²/2g and the A₂ → ∞ case, K = 1' },
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q4 */
    {
      number: 4,
      parts: [
        {
          id: 'o23-4a',
          label: 'a',
          marks: 4,
          prompt: md`A 100-m length of smooth horizontal pipe is attached to a large reservoir. A pump is attached to the end of the pipe to pump water into the reservoir at a volume flow rate of 0.012 m³/s. What pressure (gage) must the pump produce at the pipe to generate this flow rate? The inside diameter of the smooth pipe is 70 mm.`,
          topicIds: ['u4-smooth-rough', 'u4-pipe-losses'],
          answer: md`Water at 20 °C: $\rho = 998$ kg/m³, $\mu = 1.00\times10^{-3}$ Pa·s.

**Velocity and Reynolds number**
$$V = \frac{Q}{\pi D^2/4} = \frac{0.012}{\pi(0.07)^2/4} = 3.12\ \text{m/s}, \qquad Re = \frac{\rho VD}{\mu} = \frac{998(3.12)(0.07)}{1.00\times10^{-3}} = 2.18\times10^5$$
Turbulent.

**Friction factor** (smooth pipe, so $e/D = 0$; read the smooth curve of the Moody diagram, or solve the Prandtl smooth-pipe equation):
$$\frac{1}{\sqrt f} = 2\log_{10}\left(Re\sqrt f\right) - 0.8 \;\Rightarrow\; f \approx 0.0154$$
(The Blasius formula $f = 0.316\,Re^{-1/4} = 0.0146$ is slightly low at this Reynolds number; the Moody chart gives about 0.015–0.016.)

**Pressure needed.** Energy equation from the pump outlet (1) to the surface of the reservoir (2): $z_1 = z_2$, $p_2 = 0$ gage, $V_2 \approx 0$. The pipe's discharge into the reservoir loses its whole velocity head, $K_{exit} = 1$, which cancels the $V^2/2g$ at section 1, so the pump pressure only has to overcome friction:
$$p_1 = \rho g\,h_f = f\frac{L}{D}\,\frac{\rho V^2}{2} = 0.0154\left(\frac{100}{0.07}\right)\frac{998(3.12)^2}{2}$$
$$\boxed{p_1 \approx 1.07\times10^5\ \text{Pa} \approx 107\ \text{kPa (gage)}}$$`,
          scheme: [
            { marks: 1, for: 'V = 3.12 m/s and Re = 2.2 × 10⁵ (turbulent)' },
            { marks: 1, for: 'Friction factor for a smooth pipe, f ≈ 0.0154 (Moody/Prandtl)' },
            { marks: 1, for: 'Energy equation to the reservoir, with the exit loss cancelling the velocity head' },
            { marks: 1, for: 'p ≈ 107 kPa gage' },
          ],
        },
        {
          id: 'o23-4b',
          label: 'b',
          marks: 4,
          prompt: md`Explain pressure distribution for uniform flow over a cylinder in real and ideal flow, with and without BL separation, for laminar and turbulent BL.`,
          topicIds: ['u5-separation', 'u5-drag-lift'],
          answer: md`Write the pressure coefficient $C_p = (p - p_\infty)/\tfrac12\rho U_\infty^2$ against the angle $\theta$ measured from the front stagnation point.

**Ideal (potential) flow.** The surface velocity is $2U_\infty\sin\theta$, so Bernoulli gives
$$C_p = 1 - 4\sin^2\theta$$
Stagnation at $\theta = 0^\circ$ and $180^\circ$ ($C_p = +1$), minimum $C_p = -3$ at $90^\circ$. The distribution is symmetric about the vertical axis: the pressure recovered on the rear exactly cancels the front, so net pressure drag is **zero** (d'Alembert's paradox).

**Real flow, no separation** (creeping flow, $Re \lesssim 4$, or the attached part of the front face). Viscosity thickens the boundary layer but the pressure on the front face follows the ideal curve closely. With no separation, drag is skin friction only and the rear pressure recovers, close to the ideal case.

**Real flow with separation.** Beyond $90^\circ$ the pressure rises (adverse gradient), the slow fluid near the wall cannot climb it, $\partial u/\partial y|_{wall} = 0$ and the layer separates. The pressure behind the separation point stays low, roughly constant, so the rear no longer cancels the front: there is a **pressure (form) drag**.

- **Laminar boundary layer** ($Re \lesssim 2\times10^5$): separation early, at about $80^\circ$–$85^\circ$. A wide wake with $C_p \approx -1.0$ to $-1.2$ over the whole rear, high drag, $C_D \approx 1.0$–$1.2$.
- **Turbulent boundary layer** ($Re \gtrsim 5\times10^5$ or tripped): the layer is more energetic, resists the adverse gradient and separates late, at about $120^\circ$. Narrow wake, $C_p$ on the rear about $-0.3$ to $-0.4$, so the pressure drag falls sharply ($C_D \approx 0.3$): the *drag crisis*. This is why golf balls are dimpled.

In both cases the minimum of $C_p$ is less deep than the ideal $-3$ (about $-1.2$ laminar, about $-2.2$ turbulent), because the separated wake changes the effective body shape.`,
          scheme: [
            { marks: 1, for: 'Ideal flow: C_p = 1 − 4 sin²θ, symmetric, zero drag (d’Alembert)' },
            { marks: 1, for: 'Real flow without separation: follows the ideal curve on the front, friction drag only' },
            { marks: 1, for: 'Separation: adverse gradient, wake, pressure drag; laminar separates near 80°–85°' },
            { marks: 1, for: 'Turbulent BL: later separation near 120°, narrow wake, lower drag (drag crisis)' },
          ],
        },
        {
          id: 'o23-4c',
          label: 'c',
          marks: 4,
          prompt: md`In winter, Delhi experiences cold winds blowing from the Himalayas, which bring about a dramatic decrease in the local temperatures. At a given time, the temperature at Shimla is 1 °C and at Delhi, 400 km directly downstream, it is 17 °C. The average wind velocity is 50 km/hr and it is observed that the air heats up at the rate of 1.5 °C/hr as it flows past the hotter plains. Find the rate of fall of temperature at Delhi assuming the temperature gradient between the two cities to be constant.`,
          topicIds: ['u1-kinematics'],
          answer: md`The temperature of a particle of air changes with time by the **material (substantial) derivative**, the local change plus the convective change as it moves through the temperature field (Eulerian description):
$$\frac{DT}{Dt} = \frac{\partial T}{\partial t} + u\,\frac{\partial T}{\partial x}$$
with $x$ measured from Shimla towards Delhi (the direction of the wind).

- $DT/Dt = +1.5$ °C/h: the air heats up as it flows over the hot plains (rate of change *following the air*).
- Gradient: $\dfrac{\partial T}{\partial x} = \dfrac{17 - 1}{400} = +0.04$ °C/km.
- Wind speed $u = 50$ km/h, so the convective term is $u\,\partial T/\partial x = 50(0.04) = 2.0$ °C/h.

Solve for the local rate at a fixed place (Delhi):
$$\frac{\partial T}{\partial t} = \frac{DT}{Dt} - u\frac{\partial T}{\partial x} = 1.5 - 2.0 = -0.5\ ^\circ\text{C/h}$$
$$\boxed{\text{Temperature at Delhi falls at }0.5\ ^\circ\text{C per hour}}$$
Physically the wind carries colder air (the gradient term, 2 °C/h) towards Delhi faster than the plains warm each parcel (1.5 °C/h), and the difference is what a thermometer fixed at Delhi records.`,
          scheme: [
            { marks: 1, for: 'Material derivative DT/Dt = ∂T/∂t + u ∂T/∂x and what each term means' },
            { marks: 1, for: 'Gradient ∂T/∂x = 0.04 °C/km and convective term 2.0 °C/h' },
            { marks: 2, for: '∂T/∂t = 1.5 − 2.0 = −0.5 °C/h: Delhi cools at 0.5 °C/h' },
          ],
        },
      ],
    },
    /* ------------------------------------------------------------------ Q5 */
    {
      number: 5,
      parts: [
        {
          id: 'o23-5a',
          label: 'a',
          marks: 4,
          prompt: md`The velocity profile $u$ of a boundary layer flow over a flat plate is given by
$$\frac{u}{U} = \sin\left(\frac{\pi}{2}\frac{y}{\delta}\right)$$
If the boundary layer thickness is given as $\delta = \sqrt{\dfrac{280\,\nu x}{13\,U}}$, develop the expression for the local drag coefficient $C_f$ over the distance $x = L$ from the leading edge of the plate.`,
          topicIds: ['u5-momentum-integral'],
          answer: md`The local skin-friction coefficient is $C_f = \tau_w/\tfrac12\rho U^2$.

**Wall shear stress** from the profile (Newton's law at $y = 0$):
$$\tau_w = \mu\left.\frac{du}{dy}\right|_{y=0} = \mu U\,\frac{\pi}{2\delta}\cos(0) = \frac{\pi\mu U}{2\delta}$$

**Local coefficient:**
$$C_f = \frac{\tau_w}{\tfrac12\rho U^2} = \frac{\pi\mu U/2\delta}{\tfrac12\rho U^2} = \frac{\pi\,\nu}{U\delta}$$

**Substitute the given thickness**, $\delta = \sqrt{280\,\nu x/13U}$:
$$C_f = \frac{\pi\nu}{U}\sqrt{\frac{13U}{280\,\nu x}} = \pi\sqrt{\frac{13}{280}}\sqrt{\frac{\nu}{Ux}} = \frac{0.677}{\sqrt{Re_x}}$$
**At $x = L$:**
$$\boxed{C_{f}(L) = \frac{0.677}{\sqrt{Re_L}}, \qquad Re_L = \frac{UL}{\nu}}$$
The overall (average) drag coefficient for a plate of length $L$ is $\overline{C_f} = \dfrac1L\int_0^LC_f\,dx = \dfrac{2(0.677)}{\sqrt{Re_L}} = \dfrac{1.354}{\sqrt{Re_L}}$ (the integral of $x^{-1/2}$ doubles the end value).

**Note.** Solving the momentum-integral equation for this sine profile ($\theta/\delta = 2/\pi - \tfrac12 = 0.1366$) gives $\delta = 4.80\,x/\sqrt{Re_x}$, hence $C_f = 0.655/\sqrt{Re_x}$. The thickness given in the question (4.64 $x/\sqrt{Re_x}$) is a little smaller, so the 0.677 above follows the question as stated; both agree with Blasius's exact 0.664 to within 2 %.`,
          scheme: [
            { marks: 1, for: 'Wall shear stress τ_w = πμU/2δ from the profile' },
            { marks: 1, for: 'C_f = τ_w/(½ρU²) = πν/(Uδ)' },
            { marks: 1, for: 'Substituting δ to get C_f = 0.677/√Re_x' },
            { marks: 1, for: 'At x = L: C_f = 0.677/√Re_L (and the average value 1.354/√Re_L)' },
          ],
        },
        {
          id: 'o23-5b',
          label: 'b',
          marks: 4,
          prompt: md`Derive and explain Reynolds stresses.`,
          topicIds: ['u4-turbulence'],
          answer: md`**Reynolds decomposition.** In turbulent flow each variable is a time mean plus a fluctuation, $u = \bar u + u'$, $v = \bar v + v'$, $w = \bar w + w'$, $p = \bar p + p'$, with $\overline{u'} = \overline{v'} = \overline{w'} = 0$. The flow is incompressible, so $\nabla\cdot\mathbf{u} = 0$ gives $\nabla\cdot\bar{\mathbf{u}} = 0$ and $\nabla\cdot\mathbf{u}' = 0$.

**Derivation.** Write the x-momentum Navier–Stokes equation in conservative form, using continuity to bring the convective term inside the derivative:
$$\rho\left[\frac{\partial u}{\partial t} + \frac{\partial(uu)}{\partial x} + \frac{\partial(uv)}{\partial y} + \frac{\partial(uw)}{\partial z}\right] = -\frac{\partial p}{\partial x} + \mu\nabla^2u$$
Substitute the decomposition and take the time average. Linear terms keep only their means, and in the products $\overline{uu} = \bar u\bar u + \overline{u'u'}$, $\overline{uv} = \bar u\bar v + \overline{u'v'}$, $\overline{uw} = \bar u\bar w + \overline{u'w'}$. Moving the fluctuation products to the right:
$$\rho\left[\frac{\partial\bar u}{\partial t} + \bar u\frac{\partial\bar u}{\partial x} + \bar v\frac{\partial\bar u}{\partial y} + \bar w\frac{\partial\bar u}{\partial z}\right] = -\frac{\partial\bar p}{\partial x} + \mu\nabla^2\bar u + \frac{\partial}{\partial x}\left(-\rho\overline{u'^2}\right) + \frac{\partial}{\partial y}\left(-\rho\overline{u'v'}\right) + \frac{\partial}{\partial z}\left(-\rho\overline{u'w'}\right)$$
The extra terms have exactly the form of stress gradients. The **Reynolds stress tensor** is
$$\tau^{R}_{ij} = -\rho\,\overline{u_i'u_j'} = -\rho\begin{pmatrix}\overline{u'^2} & \overline{u'v'} & \overline{u'w'}\\ \overline{u'v'} & \overline{v'^2} & \overline{v'w'}\\ \overline{u'w'} & \overline{v'w'} & \overline{w'^2}\end{pmatrix}$$
symmetric, six independent components; the diagonal terms are *normal* stresses and the off-diagonal ones are *shear* stresses.

**Physical explanation.** Fluctuating velocities carry momentum across the flow. In a shear flow, $d\bar u/dy > 0$: a lump moving up ($v' > 0$) comes from slower fluid, so $u' < 0$, and one moving down has $v' < 0$, $u' > 0$. Thus $\overline{u'v'} < 0$ and $\tau^R_{xy} = -\rho\overline{u'v'} > 0$: the turbulent exchange of momentum acts like an extra shear stress. In a turbulent boundary layer or pipe the total shear is
$$\tau = \mu\frac{d\bar u}{dy} - \rho\overline{u'v'}$$
Viscous stress dominates only in the thin sublayer at the wall; Reynolds stress dominates over most of the layer (hundreds of times larger).

**Closure problem.** The six new unknowns are not given by the equations, so they must be modelled: Boussinesq's eddy viscosity $-\rho\overline{u'v'} = \rho\varepsilon\,d\bar u/dy$ or Prandtl's mixing length $\tau_t = \rho l^2(d\bar u/dy)^2$.`,
          scheme: [
            { marks: 1, for: 'Reynolds decomposition and time-averaging rules, continuity' },
            { marks: 1, for: 'Averaged momentum equation showing the extra terms −ρ ∂(u′ᵢu′ⱼ)/∂xⱼ' },
            { marks: 1, for: 'Reynolds stress tensor, normal and shear components' },
            { marks: 1, for: 'Physical meaning (u′v′ < 0, total shear), and the closure problem/models' },
          ],
        },
        {
          id: 'o23-5c',
          label: 'c',
          marks: 4,
          prompt: md`Oil flows through a pipeline at a rate of 2.96 m³/s. The pipe inside diameter is 1.23 m; its roughness is equivalent to galvanized iron. The maximum allowable pressure is 8.27 MPa; the minimum pressure required to keep dissolved gases in solution in the oil is 345 kPa. The oil has SG = 0.93; its viscosity at the pumping temperature of 60 °C is $\mu = 0.0168$ N·s/m². For these conditions, determine the maximum possible spacing between pumping stations. If the pump efficiency is 85 percent, determine the power that must be supplied at each pumping station.`,
          topicIds: ['u4-smooth-rough', 'u4-pipe-losses'],
          answer: md`**Flow data.** $\rho = 0.93(1000) = 930$ kg/m³; galvanized iron $e = 0.15$ mm (table on the paper).
$$V = \frac{Q}{\pi D^2/4} = \frac{2.96}{\pi(1.23)^2/4} = 2.49\ \text{m/s}$$
$$Re = \frac{\rho VD}{\mu} = \frac{930(2.49)(1.23)}{0.0168} = 1.70\times10^5, \qquad \frac{e}{D} = \frac{0.15}{1230} = 1.22\times10^{-4}$$

**Friction factor** from the Moody diagram at this $Re$ and $e/D$ (or Colebrook): $f \approx 0.0170$.

**Spacing.** The pump raises the pressure to the maximum allowed, 8.27 MPa, and the pressure may fall along the pipe until it reaches the minimum, 345 kPa, where the next station must restore it. The pressure drop available per station is
$$\Delta p = 8.27\times10^6 - 0.345\times10^6 = 7.925\times10^6\ \text{Pa}$$
For a horizontal pipe of constant diameter (Darcy–Weisbach), $\Delta p = f\dfrac{L}{D}\dfrac{\rho V^2}{2}$:
$$L = \frac{2D\,\Delta p}{f\rho V^2} = \frac{2(1.23)(7.925\times10^6)}{0.0170(930)(2.49)^2} \approx 1.99\times10^5\ \text{m} \;\Rightarrow\; \boxed{L_{max} \approx 199\ \text{km}}$$

**Power at each station.** The pump adds $\Delta p$ to the whole flow:
$$P_{hyd} = Q\,\Delta p = 2.96(7.925\times10^6) = 23.5\ \text{MW}, \qquad P = \frac{P_{hyd}}{\eta} = \frac{23.5}{0.85} = \boxed{\approx 27.6\ \text{MW}}$$
(The result assumes level ground, so there is no elevation term; the friction head lost per station equals the pump head.)`,
          scheme: [
            { marks: 1, for: 'V = 2.49 m/s, Re = 1.7 × 10⁵, e/D = 1.22 × 10⁻⁴' },
            { marks: 1, for: 'Friction factor from the Moody chart, f ≈ 0.017' },
            { marks: 1, for: 'Pressure drop 7.925 MPa per station and L ≈ 199 km' },
            { marks: 1, for: 'Power QΔp/η ≈ 27.6 MW' },
          ],
        },
      ],
    },
  ],
}
