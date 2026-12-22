const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vscode = require('vscode');

module.exports = async function () {
	await vscode.extensions.getExtension('LiJin.yuescript').activate();
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'yue-completion-'));
	const file = path.join(dir, 'probe.yue');
	try {
		fs.writeFileSync(file, 'uniqueValue = 123\nprint(uni)');
		const doc = await vscode.workspace.openTextDocument(file);
		const editor = await vscode.window.showTextDocument(doc);
		const cursor = new vscode.Position(1, 9);
		const query = () => vscode.commands.executeCommand('vscode.executeCompletionItemProvider', doc.uri, cursor);
		const setLine = text => editor.edit(edit => edit.replace(doc.lineAt(1).range, text));
		// Wait for the language server to index the first document.
		for (let attempt = 0; attempt < 20; attempt++) {
			if ((await query()).items.some(item => item.label === "uniqueValue")) break;
			await new Promise(resolve => setTimeout(resolve, 150));
		}
		for (const suffix of [')', ', 42)', 'queValue)', 'queValue + 1)']) {
			await setLine('print(uni' + suffix);
			editor.selection = new vscode.Selection(cursor, cursor);
			const pending = query();
			await setLine('print(uni' + suffix + ' ');
			await pending;
			await setLine('print(uni' + suffix);
			const list = await query();
			const item = list.items.find(entry => entry.label === 'uniqueValue');
			assert(item, 'expected uniqueValue from LuaLS');
			const range = item.range.replacing || item.range;
			await editor.edit(edit => edit.replace(range, item.insertText || item.label));
			assert.equal(doc.lineAt(1).text, 'print(uniqueValue' + suffix.replace(/^queValue/, ''));
		}
		console.log('Passed completion range checks after rapid edits.');
	} finally {
		await vscode.commands.executeCommand('workbench.action.revertAndCloseActiveEditor');
		fs.rmSync(dir, { recursive: true, force: true });
	}
};
