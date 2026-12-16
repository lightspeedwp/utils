/**
 * Global Jest test helpers for agents and utilities.
 * - Mocks Octokit, context, PR/Issue payloads, etc.
 * - Shared assertions and setup/teardown functions.
 */

// Monotonic counter so each generated payload is distinct within a run.
let payloadCounter = 0;

function mockOctokit(overrides = {}) {
    const { shouldThrow = false, errorStatus = 500 } = overrides;

    const failIfRequested = () => {
        if (shouldThrow) {
            const error = new Error(
                `Mock GitHub API error (status ${errorStatus})`
            );
            error.status = errorStatus;
            throw error;
        }
    };

    const respond = (data = {}) =>
        jest.fn(async () => {
            failIfRequested();
            return { data };
        });

    let commentId = 0;

    return {
        rest: {
            issues: {
                addLabels: respond(),
                createComment: jest.fn(async (params = {}) => {
                    failIfRequested();
                    commentId += 1;
                    return {
                        data: {
                            id: commentId,
                            body: params.body,
                            user: { login: 'test-user' },
                        },
                    };
                }),
                listLabelsOnIssue: respond([]),
                removeLabel: respond(),
                update: respond(),
                ...((overrides.rest || {}).issues || {}),
            },
            pulls: {
                listFiles: respond([]),
                createReview: respond(),
                requestReviewers: respond(),
                ...((overrides.rest || {}).pulls || {}),
            },
            repos: {
                getContent: respond(),
                getCombinedStatusForRef: respond(),
                createOrUpdateFileContents: respond(),
                ...((overrides.rest || {}).repos || {}),
            },
            ...overrides.rest,
        },
    };
}

function mockContext(overrides = {}) {
    const defaultContext = {
        repo: { owner: 'lightspeedwp', repo: 'repo' },
        payload: {},
        eventName: 'pull_request',
        sha: 'abc123',
    };

    const { payload, ...rest } = overrides;
    // Callers often pass an event payload directly (e.g. mockPrPayload()):
    // treat it as the context payload instead of a context override.
    const isEventPayload =
        overrides.pull_request !== undefined || overrides.issue !== undefined;

    return {
        ...defaultContext,
        ...rest,
        payload: isEventPayload
            ? overrides
            : { ...defaultContext.payload, ...(payload || {}) },
    };
}

function setTestEnv(envVars) {
    Object.entries(envVars).forEach(([key, value]) => {
        process.env[key] = value;
    });
}

function resetTestEnv(keys) {
    keys.forEach((key) => {
        delete process.env[key];
    });
}

function mockPrPayload(overrides = {}) {
    payloadCounter += 1;
    const defaultPayload = {
        action: 'opened',
        pull_request: {
            number: payloadCounter,
            title: 'Test PR',
            head: { sha: 'abc123', ref: 'feature/test' },
            labels: [],
            body: 'This is a test PR.',
            user: { login: 'test-user' },
        },
        repository: {
            name: 'repo',
            owner: { login: 'lightspeedwp' },
        },
    };

    // Properly merge pull_request if provided
    if (overrides.pull_request) {
        return Object.assign(defaultPayload, overrides, {
            pull_request: Object.assign(
                {},
                defaultPayload.pull_request,
                overrides.pull_request
            ),
        });
    }

    return Object.assign(defaultPayload, overrides);
}

function mockIssuePayload(overrides = {}) {
    payloadCounter += 1;
    const defaultPayload = {
        action: 'opened',
        issue: {
            number: payloadCounter,
            title: 'Test Issue',
            labels: [],
            body: 'This is a test issue.',
            user: { login: 'test-user' },
        },
        repository: {
            name: 'repo',
            owner: { login: 'lightspeedwp' },
        },
    };

    // Properly merge issue if provided
    if (overrides.issue) {
        return Object.assign(defaultPayload, overrides, {
            issue: Object.assign({}, defaultPayload.issue, overrides.issue),
        });
    }

    return Object.assign(defaultPayload, overrides);
}

function mockChangedFiles(filenames = []) {
    return filenames.map((filename) => ({
        filename,
        status: 'modified',
        additions: 10,
        deletions: 2,
        changes: 12,
    }));
}

function expectCommentPosted(createCommentMock, expectedContent) {
    expect(createCommentMock).toHaveBeenCalledWith(
        expect.objectContaining({
            body: expect.stringContaining(expectedContent),
        })
    );
}

/**
 * Runs fn with DRY_RUN=true and restores the previous value afterwards.
 * Resolves if the agent handles dry-run without throwing.
 */
async function expectDryRun(fn, context) {
    const previous = process.env.DRY_RUN;
    process.env.DRY_RUN = 'true';
    try {
        await fn(context);
    } finally {
        if (previous === undefined) {
            delete process.env.DRY_RUN;
        } else {
            process.env.DRY_RUN = previous;
        }
    }
}

module.exports = {
    mockOctokit,
    mockContext,
    setTestEnv,
    resetTestEnv,
    mockPrPayload,
    mockIssuePayload,
    mockChangedFiles,
    expectCommentPosted,
    expectDryRun,
};
