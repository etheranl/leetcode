# [2296. 设计一个文本编辑器 (Design a Text Editor)](https://leetcode.cn/problems/design-a-text-editor/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`设计`、`链表`、`字符串`、`双向链表`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/design-a-text-editor/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-a-text-editor/description/) | 源码：[JavaScript](./2296%20Design%20a%20Text%20Editor.js) · [Go](./2296%20Design%20a%20Text%20Editor.go) · [Rust](./2296%20Design%20a%20Text%20Editor.rs)

## 题目描述

<p>请你设计一个带光标的文本编辑器，它可以实现以下功能：</p>

<ul>
	<li><strong>添加：</strong>在光标所在处添加文本。</li>
	<li><strong>删除：</strong>在光标所在处删除文本（模拟键盘的删除键）。</li>
	<li><strong>移动：</strong>将光标往左或者往右移动。</li>
</ul>

<p>当删除文本时，只有光标左边的字符会被删除。光标会留在文本内，也就是说任意时候&nbsp;<code>0 &lt;= cursor.position &lt;= currentText.length</code>&nbsp;都成立。</p>

<p>请你实现&nbsp;<code>TextEditor</code>&nbsp;类：</p>

<ul>
	<li><code>TextEditor()</code>&nbsp;用空文本初始化对象。</li>
	<li><code>void addText(string text)</code>&nbsp;将&nbsp;<code>text</code>&nbsp;添加到光标所在位置。添加完后光标在&nbsp;<code>text</code>&nbsp;的右边。</li>
	<li><code>int deleteText(int k)</code>&nbsp;删除光标左边&nbsp;<code>k</code>&nbsp;个字符。返回实际删除的字符数目。</li>
	<li><code>string cursorLeft(int k)</code> 将光标向左移动&nbsp;<code>k</code>&nbsp;次。返回移动后光标左边&nbsp;<code>min(10, len)</code>&nbsp;个字符，其中&nbsp;<code>len</code>&nbsp;是光标左边的字符数目。</li>
	<li><code>string cursorRight(int k)</code>&nbsp;将光标向右移动&nbsp;<code>k</code>&nbsp;次。返回移动后光标左边&nbsp;<code>min(10, len)</code>&nbsp;个字符，其中&nbsp;<code>len</code>&nbsp;是光标左边的字符数目。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["TextEditor", "addText", "deleteText", "addText", "cursorRight", "cursorLeft", "deleteText", "cursorLeft", "cursorRight"]
[[], ["leetcode"], [4], ["practice"], [3], [8], [10], [2], [6]]
<strong>输出：</strong>
[null, null, 4, null, "etpractice", "leet", 4, "", "practi"]

<strong>解释：</strong>
TextEditor textEditor = new TextEditor(); // 当前 text 为 "|" 。（'|' 字符表示光标）
textEditor.addText("leetcode"); // 当前文本为 "leetcode|" 。
textEditor.deleteText(4); // 返回 4
                          // 当前文本为 "leet|" 。
                          // 删除了 4 个字符。
textEditor.addText("practice"); // 当前文本为 "leetpractice|" 。
textEditor.cursorRight(3); // 返回 "etpractice"
                           // 当前文本为 "leetpractice|". 
                           // 光标无法移动到文本以外，所以无法移动。
                           // "etpractice" 是光标左边的 10 个字符。
textEditor.cursorLeft(8); // 返回 "leet"
                          // 当前文本为 "leet|practice" 。
                          // "leet" 是光标左边的 min(10, 4) = 4 个字符。
textEditor.deleteText(10); // 返回 4
                           // 当前文本为 "|practice" 。
                           // 只有 4 个字符被删除了。
textEditor.cursorLeft(2); // 返回 ""
                          // 当前文本为 "|practice" 。
                          // 光标无法移动到文本以外，所以无法移动。
                          // "" 是光标左边的 min(10, 0) = 0 个字符。
textEditor.cursorRight(6); // 返回 "practi"
                           // 当前文本为 "practi|ce" 。
                           // "practi" 是光标左边的 min(10, 6) = 6 个字符。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= text.length, k &lt;= 40</code></li>
	<li><code>text</code>&nbsp;只含有小写英文字母。</li>
	<li>调用 <code>addText</code>&nbsp;，<code>deleteText</code>&nbsp;，<code>cursorLeft</code> 和&nbsp;<code>cursorRight</code>&nbsp;的 <strong>总</strong> 次数不超过&nbsp;<code>2 * 10<sup>4</sup></code>&nbsp;次。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能设计并实现一个每次调用时间复杂度为 <code>O(k)</code> 的解决方案吗？</p>

## 解题思路（中文）

### 方法一：左右栈

> **思考**
>
> 文本编辑器要在光标处插入、删除，并左右移动，总操作量 $2\times 10^4$，单次文本长 $40$。若用字符串每次拼接，移动光标会反复复制。光标把文本分成左右两段，栈（或数组）在两端摊还 $O(1)$ 增删。
>
> $\textit{left}$ 存光标左侧， $\textit{right}$ 存右侧（栈顶靠近光标）。插入、删除只动 $\textit{left}$；左右移动则在两栈之间倒 $k$ 个字符。返回左侧末尾至多 $10$ 个字符。

我们可以使用两个栈 $\textit{left}$ 和 $\textit{right}$，其中栈 $\textit{left}$ 存储光标左边的字符，另一个栈 $\textit{right}$ 存储光标右边的字符。

- 当调用 $\textit{addText}$ 方法时，我们将 $\textit{text}$ 中的字符依次入栈 $\textit{left}$。时间复杂度 $O(|\textit{text}|)$。
- 当调用 $\textit{deleteText}$ 方法时，我们将 $\textit{left}$ 中的字符出栈最多 $k$ 次。时间复杂度 $O(k)$。
- 当调用 $\textit{cursorLeft}$ 方法时，我们将 $\textit{left}$ 中的字符出栈最多 $k$ 次，然后将出栈的字符依次入栈 $\textit{right}$，最后返回 $\textit{left}$ 栈最多 $10$ 个字符。时间复杂度 $O(k)$。
- 当调用 $\textit{cursorRight}$ 方法时，我们将 $\textit{right}$ 中的字符出栈最多 $k$ 次，然后将出栈的字符依次入栈 $\textit{left}$，最后返回 $\textit{left}$ 栈最多 $10$ 个字符。时间复杂度 $O(k)$。

## Solution Explanation (English)

### Solution 1: Left and Right Stacks

> **Thinking**
>
> The editor inserts, deletes, and moves a cursor; there are $2\times 10^4$ calls and each text is short. Concatenating a whole string on every move would copy too much. The cursor splits the text into two stacks with amortized $O(1)$ edits at the split.
>
> $\textit{left}$ is left of the cursor, $\textit{right}$ is right of it (tops face the cursor). Insert and delete touch only $\textit{left}$; moves pour up to $k$ characters between the stacks. The last ten characters of $\textit{left}$ are returned.

We can use two stacks, $\textit{left}$ and $\textit{right}$, where the stack $\textit{left}$ stores the characters to the left of the cursor, and the stack $\textit{right}$ stores the characters to the right of the cursor.

- When calling the $\textit{addText}$ method, we push the characters in $\textit{text}$ onto the $\textit{left}$ stack one by one. The time complexity is $O(|\textit{text}|)$.
- When calling the $\textit{deleteText}$ method, we pop characters from the $\textit{left}$ stack up to $k$ times. The time complexity is $O(k)$.
- When calling the $\textit{cursorLeft}$ method, we pop characters from the $\textit{left}$ stack up to $k$ times, then push the popped characters onto the $\textit{right}$ stack one by one, and finally return up to 10 characters from the $\textit{left}$ stack. The time complexity is $O(k)$.
- When calling the $\textit{cursorRight}$ method, we pop characters from the $\textit{right}$ stack up to $k$ times, then push the popped characters onto the $\textit{left}$ stack one by one, and finally return up to 10 characters from the $\textit{left}$ stack. The time complexity is $O(k)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化左右双栈 left 与 right"]) --> A{"执行哪种编辑器操作?"}
    A -->|"addText / deleteText"| B["直接在 left 栈顶压入或弹出字符"]
    A -->|"cursorLeft"| C["从 left 弹出最多 k 字符压入 right"]
    A -->|"cursorRight"| D["从 right 弹出最多 k 字符压入 left"]
    B --> Z(["操作完成并按需返回 left 末尾至多 10 字符"])
    C --> Z
    D --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2296 Design a Text Editor.js](./2296%20Design%20a%20Text%20Editor.js)

```javascript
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
```

### Go

> 源码：[2296 Design a Text Editor.go](./2296%20Design%20a%20Text%20Editor.go)

```go
// @desc see:https://leetcode.com/problems/design-a-text-editor/description/

type TextEditor struct {
	left, right []byte
}

func Constructor() TextEditor {
	return TextEditor{}
}

func (this *TextEditor) AddText(text string) {
	this.left = append(this.left, text...)
}

func (this *TextEditor) DeleteText(k int) int {
	k = min(k, len(this.left))
	if k < len(this.left) {
		this.left = this.left[:len(this.left)-k]
	} else {
		this.left = []byte{}
	}
	return k
}

func (this *TextEditor) CursorLeft(k int) string {
	k = min(k, len(this.left))
	for ; k > 0; k-- {
		this.right = append(this.right, this.left[len(this.left)-1])
		this.left = this.left[:len(this.left)-1]
	}
	return string(this.left[max(len(this.left)-10, 0):])
}

func (this *TextEditor) CursorRight(k int) string {
	k = min(k, len(this.right))
	for ; k > 0; k-- {
		this.left = append(this.left, this.right[len(this.right)-1])
		this.right = this.right[:len(this.right)-1]
	}
	return string(this.left[max(len(this.left)-10, 0):])
}

/**
 * Your TextEditor object will be instantiated and called as such:
 * obj := Constructor();
 * obj.AddText(text);
 * param_2 := obj.DeleteText(k);
 * param_3 := obj.CursorLeft(k);
 * param_4 := obj.CursorRight(k);
 */
```

### Rust

> 源码：[2296 Design a Text Editor.rs](./2296%20Design%20a%20Text%20Editor.rs)

```rust
// @desc see:https://leetcode.com/problems/design-a-text-editor/description/

struct TextEditor {
    left: String,
    right: String,
}

impl TextEditor {
    fn new() -> Self {
        TextEditor {
            left: String::new(),
            right: String::new(),
        }
    }

    fn add_text(&mut self, text: String) {
        self.left.push_str(&text);
    }

    fn delete_text(&mut self, k: i32) -> i32 {
        let k = k.min(self.left.len() as i32) as usize;
        self.left.truncate(self.left.len() - k);
        k as i32
    }

    fn cursor_left(&mut self, k: i32) -> String {
        let k = k.min(self.left.len() as i32) as usize;
        for _ in 0..k {
            if let Some(c) = self.left.pop() {
                self.right.push(c);
            }
        }
        self.get_last_10_chars()
    }

    fn cursor_right(&mut self, k: i32) -> String {
        let k = k.min(self.right.len() as i32) as usize;
        for _ in 0..k {
            if let Some(c) = self.right.pop() {
                self.left.push(c);
            }
        }
        self.get_last_10_chars()
    }

    fn get_last_10_chars(&self) -> String {
        let len = self.left.len();
        self.left[len.saturating_sub(10)..].to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2296](https://leetcode.cn/problems/design-a-text-editor/description/) · [LeetCode #2296](https://leetcode.com/problems/design-a-text-editor/description/)。
