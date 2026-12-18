const {
    mockOctokit,
    mockContext,
    mockPrPayload,
    mockIssuePayload: _mockIssuePayload,
    setTestEnv,
    resetTestEnv,
    expectCommentPosted: _expectCommentPosted,
} = require('../../../tests/test-helpers');
const { runLabelingAgent } = require('../labeling.agent.js');

describe('Labeling Agent', () => {
    beforeAll(() => setTestEnv({ GITHUB_TOKEN: 'test' }));
    afterAll(() => resetTestEnv(['GITHUB_TOKEN']));

    it('applies default status and priority labels to issues and PRs', async () => {
        const octokit = mockOctokit();
        const context = mockContext(mockPrPayload({ labels: [] }));
        context.core = { info: jest.fn() };

        await runLabelingAgent({ context, github: octokit, dryRun: false });

        expect(octokit.rest.issues.addLabels).toHaveBeenCalled();
    });

    it('removes duplicate status labels', async () => {
        const octokit = mockOctokit();
        const context = mockContext(
            mockPrPayload({
                pull_request: {
                    labels: [
                        { name: 'status:needs-review' },
                        { name: 'status:in-progress' },
                    ],
                },
            })
        );
        context.core = { info: jest.fn() };

        await runLabelingAgent({ context, github: octokit, dryRun: false });

        expect(octokit.rest.issues.removeLabel).toHaveBeenCalled();
    });

    // Add more tests for type assignment, changelog nudge, file/branch heuristics, etc.
});
