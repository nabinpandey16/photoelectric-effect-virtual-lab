# Validation report

## Executed automated model tests

Node.js v24.24.0. Run `node test-model.js`. Tests cover exact parameter values, frequency conversion, all six cathodes over the wavelength and voltage ranges, nonnegative/monotonic collection, saturation limits, intensity scaling, no-emission cases, seeded randomness, Gaussian variance, scan endpoints, regression inversion and invalid/mixed fit groups.

```text
64737 assertions passed.
Default stopping theory 2.131268 V; measured fit 2.121263 V; tail points 56
Complete seeded scan fit 7 wavelength records; h=6.59769009e-34 J s; R²=0.9998572; apparent work function=2.72986 eV.
Seeded Gaussian variance 0.98886
```

JavaScript syntax checked. These are numerical checks of a synthetic model, not physical apparatus calibration. The seeded noisy fit is one example, not a guaranteed outcome or independent measurement of Planck's constant. OLS SE is limited by its assumptions and does not include full systematic uncertainty.

## Browser checks

The optional local Playwright test could not launch because the workspace's Chromium executable was missing; it has not been marked as passing. The live deployment was checked independently (below). The standalone equation TeX is supplied but is not separately compiled.

## Verified GitHub Pages smoke test (25 December 2026)

GitHub Pages reported successful deployment from main/root ([run](https://github.com/nabinpandey16/photoelectric-effect-virtual-lab/actions/runs/51801760913)). The public page opened in desktop Chrome. The initial sodium setup yielded a stopping estimate of 2.120 V, with 56 tail points and an illustrative 0.010 V fit SE. A subsequent blinded series recorded 254, 180, 313 and 365 nm estimates of 2.120, 4.164, 1.212 and 0.649 V respectively. The OLS output was h = (6.671 ± 0.035) × 10⁻³⁴ J s, apparent work function = (2.778 ± 0.026) eV, R² = 0.9999 (display rounding), n = 4. The reference was hidden in blind mode. A 700 nm scan was correctly rejected for insufficient retarding signal. At 365 nm and +2 V, the logged current was 0.062 nA at 0% power and 14.600 nA at 100% power. Manual stopping entry of 0.650 V was saved. Nine MathML expressions were present, visually inspected (including fractions and radicals), and the Copy LaTeX button returned the equation source. CSV and Markdown report download events succeeded; downloaded file contents were not independently inspected. No application-origin console errors were observed. Desktop visual layout was inspected; mobile responsiveness is implemented in CSS but not device-tested. 
