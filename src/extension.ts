// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
	// The command has been defined in the package.json file
	// Now provide the implementation of the command with registerCommand
	// The commandId parameter must match the command field in package.json
    // 1. if in that time command is 'insertCodeBlock'
    let disposable = vscode.commands.registerCommand('insertCodeBlock', async () => {
       
        // 2. Show menu for chose block
        const selectedItem = await vscode.window.showQuickPick(
            ['for loop', 'while loop', 'if statement'],
            { placeHolder: 'Select a code block to insert' }
        );

        // if put ESC or exit menu - go out
        if (!selectedItem) {
            return;
        }

        // 3. is text redactor active
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage('No active text editor found!');
            return;
        }

        // 4. Code structure for every chose
        const snippets: { [key: string]: string } = {
            'for loop': 'for (let i = 0; i < 10; i++) {\n    // Your code here\n}',
            'while loop': 'while (condition) {\n    // Your code here\n}',
            'if statement': 'if (condition) {\n    // Your code here\n}'
        };

        // Our chosen block
        const snippet = snippets[selectedItem];

        // 5. Cursore position now
        const position = editor.selection.active;

        // 6. Insert chosen block to cursore position
        const success = await editor.edit(editBuilder => {
            editBuilder.insert(position, snippet);
        });

        // 7. Notice user about result
        if (success) {
            vscode.window.showInformationMessage(`Inserted: ${selectedItem}`);
        } else {
            vscode.window.showErrorMessage('Failed to insert code block');
        }
    });


    context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
export function deactivate() {}
