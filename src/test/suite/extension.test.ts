import * as assert from 'assert';
import * as vscode from 'vscode';

// Integration test: runs inside a real VS Code instance via @vscode/test-electron
// (npm test). Pure logic lives in src/test/unit/ and runs with plain mocha
// (npm run test-unit).
suite('Extension smoke test', () => {
	test('activates and registers its commands', async () => {
		const extension = vscode.extensions.getExtension('alensiljak.abcjs-vscode');
		assert.ok(extension, 'extension should be installed');
		await extension.activate();
		assert.strictEqual(extension.isActive, true);

		const commands = await vscode.commands.getCommands(true);
		for (const command of [
			'abcjs-vscode.showPreview',
			'abcjs-vscode.exportHtml',
			'abcjs-vscode.exportSvg',
			'abcjs-vscode.printPreview',
		]) {
			assert.ok(commands.includes(command), `command '${command}' should be registered`);
		}
	});
});
