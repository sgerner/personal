export const POSTS = [
	{
		slug: 'statins-ezetimibe',
		title: 'Lowering already-good cholesterol: is a low-dose statin worth it?',
		dek: 'An evidence review of rosuvastatin 5 mg and ezetimibe for healthy adults with LDL of 70–99 mg/dL, with a calculator for your own risk.',
		date: '2026-12-01',
		readingMinutes: 18,
		tags: ['Health', 'Evidence review', 'Interactive'],
		pdf: '/reports/statins-ezetimibe-report.pdf'
	}
];

export const formatDate = (iso) =>
	new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric'
	});
