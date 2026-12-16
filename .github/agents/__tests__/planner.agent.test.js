const {
    mockOctokit,
    mockContext,
    setTestEnv,
    resetTestEnv,
    mockPrPayload,
} = require('../../../tests/test-helpers');

jest.mock('@actions/github', () => {
    const octokit = {
        rest: {
            issues: {
                createComment: jest.fn(),
            },
        },
    };
    return {
        context: {
            repo: { owner: 'lightspeedwp', repo: 'repo' },
            payload: {},
        },
        getOctokit: jest.fn(() => octokit),
        __octokit: octokit,
    };
});

const github = require('@actions/github');
const { run } = require('../planner.agent.js');

describe('Planner Agent', () => {
    beforeAll(() => setTestEnv({ GITHUB_TOKEN: 'test' }));
    afterAll(() => resetTestEnv(['GITHUB_TOKEN', 'DRY_RUN']));

    it('posts a checklist comment on PR', async () => {
        const context = mockContext(mockPrPayload());

        await run(context);

        expect(github.__octokit.rest.issues.createComment).toHaveBeenCalled();
        const [call] = github.__octokit.rest.issues.createComment.mock.calls;
        expect(call[0].body).toContain('Planner: Task Ledger');
    });

    it('does not post a comment in dry-run mode', async () => {
        const context = mockContext(mockPrPayload());
        github.__octokit.rest.issues.createComment.mockClear();
        process.env.DRY_RUN = 'true';

        await run(context);

        expect(
            github.__octokit.rest.issues.createComment
        ).not.toHaveBeenCalled();
        delete process.env.DRY_RUN;
    });
});
