/**
 * Tests for the sync-version utility.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { main } = require('../sync-version.cjs');

describe('sync-version (canonical includes)', () => {
    let tempDir;

    beforeEach(() => {
        tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sync-version-'));
        fs.writeFileSync(path.join(tempDir, 'VERSION'), '1.2.3\n');
        fs.writeFileSync(
            path.join(tempDir, 'package.json'),
            JSON.stringify({ name: 'fixture', version: '0.0.1' }, null, 2) +
                '\n'
        );
    });

    afterEach(() => {
        fs.rmSync(tempDir, { recursive: true, force: true });
    });

    it('updates package.json version from the VERSION file', () => {
        const version = main(tempDir);

        expect(version).toBe('1.2.3');
        const pkg = JSON.parse(
            fs.readFileSync(path.join(tempDir, 'package.json'), 'utf8')
        );
        expect(pkg.version).toBe('1.2.3');
    });

    it('throws when the VERSION file is missing', () => {
        fs.unlinkSync(path.join(tempDir, 'VERSION'));

        expect(() => main(tempDir)).toThrow(/VERSION file not found/);
    });
});
