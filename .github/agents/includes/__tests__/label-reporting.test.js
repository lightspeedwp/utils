const {
    buildLabelingReport,
    buildStandardizationReport,
} = require('../label-reporting');

describe('buildLabelingReport', () => {
    it('generates a markdown summary for label actions', () => {
        const report = buildLabelingReport({
            added: ['status:needs-review', 'type:feature'],
            removed: ['priority:low'],
            migrated: [{ from: 'bug', to: 'type:bug' }],
        });

        expect(report).toMatch(/Label Actions Report/);
        expect(report).toMatch(/status:needs-review/);
        expect(report).toMatch(/priority:low/);
        expect(report).toMatch(/bug → type:bug/);
    });

    it('reports when nothing changed', () => {
        const report = buildLabelingReport({});

        expect(report).toMatch(/_No changes._/);
    });
});

describe('buildStandardizationReport', () => {
    it('lists non-standard and migrated labels', () => {
        const report = buildStandardizationReport({
            nonStandardLabels: ['old-bug'],
            migratedLabels: [{ from: 'old-bug', to: 'type:bug' }],
        });

        expect(report).toMatch(/Label Standardization Report/);
        expect(report).toMatch(/old-bug/);
        expect(report).toMatch(/old-bug.*→.*type:bug/);
    });

    it('handles an empty result', () => {
        const report = buildStandardizationReport({});

        expect(report).toMatch(/No non-standard labels found/);
    });
});
