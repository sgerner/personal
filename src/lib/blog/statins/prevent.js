// AHA PREVENT base equations, ASCVD outcome (Khan et al., Circulation 2024;
// doi:10.1161/CIRCULATIONAHA.123.067626). Coefficients transcribed from the
// open-source `preventr` R package (github.com/martingmayer/preventr) and checked
// against the published worked example (50-year-old woman: 10-yr 9.2%, 30-yr 35.4%).
// Term order matches the paper's supplement; 30-year models add an age-squared term.
export const COEF = {
	female_10yr: [
		0.719883, 0.117697, -0.151185, -0.083536, 0.359285, 0.834858, 0.483108, 0.0, 0.0, 0.486462,
		0.039778, 0.226531, -0.059237, -0.039576, 0.084442, -0.056784, 0.032569, -0.103598, -0.241754,
		-0.079114, 0.0, -0.167149, -3.819975
	],
	male_10yr: [
		0.709985, 0.165866, -0.114429, -0.283721, 0.323998, 0.71896, 0.395697, 0.0, 0.0, 0.369007,
		0.020362, 0.203652, -0.086558, -0.032292, 0.114563, -0.03, 0.023275, -0.092702, -0.201852,
		-0.097053, 0.0, -0.121708, -3.500655
	],
	female_30yr: [
		0.46692, -0.089312, 0.12569, -0.154225, -0.001809, 0.322949, 0.629671, 0.268292, 0.0, 0.0,
		0.100106, 0.049966, 0.187529, 0.015248, -0.027612, 0.073615, -0.052196, 0.031692, -0.10461,
		-0.272779, -0.153091, 0.0, -0.129915, -1.974074
	],
	male_30yr: [
		0.39941, -0.093748, 0.174464, -0.120203, -0.066512, 0.275304, 0.479026, 0.178263, 0.0, 0.0,
		-0.021879, 0.060255, 0.142118, 0.0136, -0.021826, 0.101315, -0.031262, 0.020673, -0.092093,
		-0.215995, -0.154881, 0.0, -0.071255, -1.736444
	]
};

const MGDL_TO_MMOL = 0.02586;

/**
 * Estimated ASCVD risk (0–1) from the PREVENT base model.
 * @param {{age:number, sex:'female'|'male', sbp:number, totalChol:number, hdl:number,
 *   diabetes?:boolean, smoker?:boolean, bpMeds?:boolean, statin?:boolean, egfr?:number, bmi?:number}} p
 * @param {10|30} years
 */
export function preventAscvd(p, years = 10) {
	const a = (p.age - 55) / 10;
	const nonHdl = (p.totalChol - p.hdl) * MGDL_TO_MMOL - 3.5;
	const hdl = (p.hdl * MGDL_TO_MMOL - 1.3) / 0.3;
	const sbpLo = (Math.min(p.sbp, 110) - 110) / 20;
	const sbpHi = (Math.max(p.sbp, 110) - 130) / 20;
	const bmi = p.bmi ?? 25;
	const egfr = p.egfr ?? 90;
	const bmiLo = (Math.min(bmi, 30) - 25) / 5;
	const bmiHi = (Math.max(bmi, 30) - 30) / 5;
	const egfrLo = (Math.min(egfr, 60) - 60) / -15;
	const egfrHi = (Math.max(egfr, 60) - 90) / -15;
	const dm = p.diabetes ? 1 : 0;
	const smk = p.smoker ? 1 : 0;
	const bp = p.bpMeds ? 1 : 0;
	const st = p.statin ? 1 : 0;
	const terms = [
		a,
		...(years === 30 ? [a * a] : []),
		nonHdl,
		hdl,
		sbpLo,
		sbpHi,
		dm,
		smk,
		bmiLo,
		bmiHi,
		egfrLo,
		egfrHi,
		bp,
		st,
		bp * sbpHi,
		st * nonHdl,
		a * nonHdl,
		a * hdl,
		a * sbpHi,
		a * dm,
		a * smk,
		a * bmiHi,
		a * egfrLo,
		1
	];
	const coef = COEF[`${p.sex}_${years}yr`];
	const logOdds = terms.reduce((s, t, i) => s + t * coef[i], 0);
	return Math.exp(logOdds) / (1 + Math.exp(logOdds));
}
