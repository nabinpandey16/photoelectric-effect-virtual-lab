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

The optional local Playwright test could not launch because the workspace's Chromium executable was missing; it has not been marked as passing. The live deployment will be checked independently. The standalone equation TeX is supplied but is not separately compiled.
