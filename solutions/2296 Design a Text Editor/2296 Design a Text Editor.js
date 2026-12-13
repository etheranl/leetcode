/**
 * @desc see:https://leetcode.com/problems/design-a-text-editor/description/
 */

class TextEditor {
    left;
    right;
    constructor(){
        this.left = [];
        this.right = [];
    }
    addText(text) {
        this.left.push(...text);
    }
    deleteText(k) {
        k = Math.min(k, this.left.length);
        for(let i = 0; i < k; i++){
            this.left.pop();
        }
        return k;
    }
    cursorLeft(k) {
        k = Math.min(k, this.left.length);
        for(let i = 0; i < k; i++){
            this.right.push(this.left.pop());
        }
        return this.left.slice(-10).join('');
    }
    cursorRight(k) {
        k = Math.min(k, this.right.length);
        for(let i = 0; i < k; i++){
            this.left.push(this.right.pop());
        }
        return this.left.slice(-10).join('');
    }
}
