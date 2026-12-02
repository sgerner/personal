// Benefit model used throughout the statins report.
// Each 1 mmol/L (38.67 mg/dL) of LDL-C lowering multiplies event risk by `rrPerMmol`
// (CTT 2010: 0.78; primary-prevention range 0.70 [Kalra 2026] to 0.85).
// LDL responses: rosuvastatin 5 mg −41% (Cochrane, 25 trials); ezetimibe −18.6% alone
// (Pandor 2009) and −20% of the remaining LDL on top of a statin (17–23% range).

export const MMOL = 38.67;

export const DEFAULTS = {
	rrPerMmol: 0.78,
	rosuvaResponse: 0.41,
	ezeAlone: 0.186,
	ezeAddOn: 0.2
};

export const REGIMENS = [
	{ id: 'eze', label: 'Ezetimibe 10 mg' },
	{ id: 'rosu', label: 'Rosuvastatin 5 mg' },
	{ id: 'both', label: 'Both together' }
];

/** LDL-C (mg/dL) removed by a regimen from a starting LDL. */
export function ldlDrop(regimen, ldl, a = DEFAULTS) {
	const rosu = ldl * a.rosuvaResponse;
	if (regimen === 'eze') return ldl * a.ezeAlone;
	if (regimen === 'rosu') return rosu;
	return rosu + (ldl - rosu) * a.ezeAddOn;
}

/** Fraction of events prevented by a regimen. */
export function relativeReduction(regimen, ldl, a = DEFAULTS) {
	return 1 - Math.pow(a.rrPerMmol, ldlDrop(regimen, ldl, a) / MMOL);
}

/** Events prevented per 1,000 people, given an untreated risk (0–1). */
export function preventedPer1000(regimen, ldl, risk, a = DEFAULTS) {
	return risk * 1000 * relativeReduction(regimen, ldl, a);
}

/** 2026 ACC/AHA primary-prevention band for adults with LDL-C 70–189 mg/dL. */
export function guidelineBand({ risk10, risk30, age, ldl, nonHdl, riskFactors }) {
	if (ldl < 70 && nonHdl < 100 && !riskFactors) {
		return {
			key: 'none',
			label: 'Drug unlikely to help',
			text: 'With untreated LDL-C under 70 and non-HDL under 100 and no other risk factors, the guideline rates starting a drug as unlikely to reduce risk.'
		};
	}
	if (risk10 >= 0.1)
		return {
			key: 'high',
			label: 'High risk',
			text: 'At 10% or higher, the guideline recommends a statin, usually high-intensity. This report focuses on lower-risk people; talk with a clinician.'
		};
	if (risk10 >= 0.05)
		return {
			key: 'intermediate',
			label: 'Intermediate risk',
			text: 'At 5% to under 10%, the guideline recommends at least a moderate-intensity statin, such as rosuvastatin 5–10 mg.'
		};
	if (risk10 >= 0.03)
		return {
			key: 'borderline',
			label: 'Borderline risk',
			text: 'At 3% to under 5%, risk enhancers such as high Lp(a), family history or a calcium score above zero can justify a statin.'
		};
	if (age <= 59 && risk30 >= 0.1)
		return {
			key: 'low-long',
			label: 'Low now, high over 30 years',
			text: 'Your 10-year risk is low but your 30-year risk is 10% or more. After trying lifestyle changes, the guideline calls a moderate-intensity statin reasonable.'
		};
	return {
		key: 'low',
		label: 'Low risk',
		text: 'At under 3% (and under 10% over 30 years), the guideline recommends lifestyle changes rather than medication.'
	};
}

export const fmt = (n, d = 1) =>
	n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
