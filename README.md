# Photoelectric Effect Virtual Laboratory

[Launch the lab](https://nabinpandey16.github.io/photoelectric-effect-virtual-lab/)

I wanted students to explore modern physics beyond memorising Einstein’s equation, especially where access to undergraduate lab apparatus is limited. This browser-based lab lets students predict what happens, change the experimental controls, make measurements, and analyse their own **synthetic** observations.

## Experiments

- Stop electrons with a retarding collector voltage; compare a manually chosen endpoint with one inferred from a measured current–voltage sweep.
- Investigate the difference between photon frequency and incident optical power. Change the photocathode or test threshold behaviour.
- Record stopping voltages for several wavelengths. Fit their relation with frequency, inspect residuals, estimate Planck’s constant and the apparent work function.
- Explore dark current, random readout noise, contact potential, instrument averaging, and repeated measurements. Toggle blind challenge and guided conceptual feedback.

The lab includes a schematic animated vacuum photocell, voltmeter and ammeter, accessible controls, a power-investigation graph, native MathML equations with original LaTeX source, and a notebook that exports CSV data (including raw sweeps) and a Markdown lab report containing student conclusions.

## Try a complete practical

1. Open the default sodium cathode at 254 nm and 60% power. The simulated voltage is collector minus cathode.
2. Run a voltage sweep, select **Fit stopping point**, then **Record fitted stopping voltage**. The curve is sampled at 401 voltage settings, with an independently measured dark baseline.
3. Repeat at 180, 313, 365 and other above-threshold wavelengths. Very short-wavelength light enables a wider retarding region. Near the threshold, a fit may legitimately fail due to inadequate signal or points.
4. Select the matching cathode and contact offset in the analysis section. Click **Fit recorded data**. Inspect slope, regression standard errors and residuals.
5. At a fixed wavelength and positive voltage, vary power and **Log current reading**. The power plot filters to the active material, wavelength, voltage, offset and dark current. Test stopping voltage at two powers.
6. Switch on blind challenge before making an independent inference, then turn it off to inspect model diagnostics. Export before leaving the page; data are not persisted on reload.

## Model

Photon energy and escape condition:

$E_\gamma=hf=hc/\lambda$

$$K_{\max}=hf-\phi,\qquad hf>\phi$$

The magnitude of ideal stopping voltage is

$$V_{s,0}=K_{\max}/e=\frac{h}{e}f-\frac{\phi}{e}.$$

With fixed contact offset $V_c$, effective voltage is indicated voltage plus $V_c$. Thus, the apparent stopping magnitude is $V_{s,0}+V_c$. The fit estimates $h=e\,m$ from slope $m$ (V/Hz), and apparent work function $-b$ in eV.

Saturation uses photon rate $P/(hf)$ with illustrative cathode efficiencies. In the retarding region the model assumes a triangular axial-energy distribution, giving

$$I-I_d=0.7I_{\mathrm{sat}}(1+(V+V_c)/V_{s,0})^2,$$

with zero net current below the stopping point. For accelerating effective voltages the collection approaches saturation exponentially. Real photocells are more complex; this is an explicitly **phenomenological** teaching model.

The measured current adds constant dark current, independent seeded Gaussian noise and 0.01 nA digitization; sample averages and a separate 20-reading dark baseline are used. The stopping estimator fits the square-root current tail with predeclared signal and range criteria; its SE is illustrative. Regression of stopping voltage vs frequency is unweighted OLS (frequency treated as exact). Residuals and SEs do not account for shared dark baseline, heteroskedasticity, errors in frequency, correlated repeats, or systematic calibration errors. No observations are discarded automatically after recording; students can remove a record explicitly.

Work functions and efficiencies are representative **illustrative model parameters**, not calibration measurements. Exact SI constants are sourced from NIST. The lab does not model space charge, multiphoton emission, surface contamination, finite linewidths, leakage drift, or detailed geometry. Animation is schematic, not a validated trajectory model. Since the actual SI value of h is exact and built into the simulator, this is an educational recovery experiment, not an independent measurement of nature.

## Run and reproduce

No external libraries, fonts, network APIs or build process are needed to use the lab. Open `index.html` in a recent browser (native MathML support), or serve the folder locally:

```sh
python -m http.server 8000
```

Numerical validation (Node.js):

```sh
node test-model.js
node --check app.js
```

Optional browser smoke-test with Playwright and installed Chromium (not required for students): install Playwright through your normal Node dev workflow, install its Chromium binary, and run `node test-browser.js`; alternatively set the CHROMIUM environment variable to a local executable. See [VALIDATION.md](VALIDATION.md) for what actually ran.

Source: `model.js` (physics, synthetic readings and inference), `app.js` (UI, canvas, notebook, math), `index.html`, `style.css`, `equations.tex` (standalone equation source), `test-model.js`, and `test-browser.js`.

## References

- [OpenStax, University Physics Volume 3, §6.2 — Photoelectric Effect](https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect). Governing equations and experimental observations.
- [University of Massachusetts Amherst, Photoelectric Effect laboratory manual](https://people.umass.edu/physlabs/labresources/p286/manuals/photoelec_10.pdf). Retarding curves, linearization, work-function/contact-potential caveat and intensity.
- [Hamilton College, Physics 290 Photoelectric Effect lab](https://academics.hamilton.edu/physics/smajor/Courses/290Guides/Lab3_Photoelectric.pdf). Regression, uncertainties and intensity experiments.
- [NIST SP 959, CODATA 2022 constants](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf). Exact h, e and c.
- [PhysPort, How do I use PhET simulations in my physics class?](https://www.physport.org/recommendations/Entry.cfm?ID=93341). Research-informed inquiry design and guidance. No third-party simulation code or artwork copied.

## Acknowledgement

Part of Nabin Pandey's Digital Physics Laboratory collection. I designed this educational project with AI-assisted development from OpenAI ChatGPT, drawing on the Nabin Physics Tutor and Nabin Scientific Analysis workflows. The software is an original implementation for learning; the cited resources inform methods and concepts, not interface replication. Independent classroom evaluation and physical apparatus calibration are future work.
