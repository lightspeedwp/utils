/**
 * Tests for reviewer.agent.js
 * Relocated from tests/utility/reviewer.agent.test.js
 * TODO: Add tests for error branches (missing token, failing CI, no changed files).
 */
const {
    mockContext,
    setTestEnv,
    resetTestEnv,
    mockPrPayload,
    mockChangedFiles,
    expectCommentPosted,
    expectDryRun,
} = require('../../../tests/test-helpers');

jest.mock('@actions/github', () => {
    const octokit = {
        rest: {
            repos: {
                getCombinedStatusForRef: jest
                    .fn()
                    .mockResolvedValue({ data: { state: 'success' } }),
            },
            pulls: {
                listFiles: jest.fn().mockResolvedValue({ data: [] }),
            },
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
const { run } = require('../reviewer.agent.js');

describe('Reviewer Agent', () => {
    beforeAll(() => setTestEnv({ GITHUB_TOKEN: 'test' }));
    afterAll(() => resetTestEnv(['GITHUB_TOKEN', 'DRY_RUN']));

    test('posts reviewer summary comment', async () => {
        github.__octokit.rest.pulls.listFiles.mockResolvedValue({
            data: mockChangedFiles(['src/file.js', 'CHANGELOG.md']),
        });
        const context = mockContext(mockPrPayload());

        await run(context);

        expectCommentPosted(
            github.__octokit.rest.issues.createComment,
            'Reviewer Summary'
        );
    });

    test('dry-run logic', async () => {
        const context = mockContext(mockPrPayload());
        github.__octokit.rest.issues.createComment.mockClear();

        await expectDryRun(run, context);

        expect(
            github.__octokit.rest.issues.createComment
        ).not.toHaveBeenCalled();
    });
});

const reviewerAgent = require('../reviewer.agent.js');

describe('reviewer.agent.js', () => {
    it('should export a run function', () => {
        expect(typeof reviewerAgent.run).toBe('function');
    });

    // Add more tests for reviewerAgent.run as implementation details and mocks are available
});
