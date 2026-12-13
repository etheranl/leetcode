# [71. 简化路径 (Simplify Path)](https://leetcode.cn/problems/simplify-path/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/simplify-path/description/) · [LeetCode 英文题面](https://leetcode.com/problems/simplify-path/description/) | 源码：[JavaScript](./71%20Simplify%20Path.js) · [Go](./71%20Simplify%20Path.go) · [Rust](./71%20Simplify%20Path.rs)

## 题目描述

<p>给你一个字符串 <code>path</code> ，表示指向某一文件或目录的&nbsp;Unix 风格 <strong>绝对路径 </strong>（以 <code>'/'</code> 开头），请你将其转化为 <strong>更加简洁的规范路径</strong>。</p>

<p class="MachineTrans-lang-zh-CN">在 Unix 风格的文件系统中规则如下：</p>

<ul>
	<li class="MachineTrans-lang-zh-CN">一个点&nbsp;<code>'.'</code>&nbsp;表示当前目录本身。</li>
	<li class="MachineTrans-lang-zh-CN">此外，两个点 <code>'..'</code>&nbsp;表示将目录切换到上一级（指向父目录）。</li>
	<li class="MachineTrans-lang-zh-CN">任意多个连续的斜杠（即，<code>'//'</code>&nbsp;或 <code>'///'</code>）都被视为单个斜杠 <code>'/'</code>。</li>
	<li class="MachineTrans-lang-zh-CN">任何其他格式的点（例如，<code>'...'</code>&nbsp;或 <code>'....'</code>）均被视为有效的文件/目录名称。</li>
</ul>

<p>返回的 <strong>简化路径</strong> 必须遵循下述格式：</p>

<ul>
	<li>始终以斜杠 <code>'/'</code> 开头。</li>
	<li>两个目录名之间必须只有一个斜杠 <code>'/'</code> 。</li>
	<li>最后一个目录名（如果存在）<strong>不能 </strong>以 <code>'/'</code> 结尾。</li>
	<li>此外，路径仅包含从根目录到目标文件或目录的路径上的目录（即，不含 <code>'.'</code> 或 <code>'..'</code>）。</li>
</ul>

<p>返回简化后得到的 <strong>规范路径</strong> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">path = "/home/"</span></p>

<p><span class="example-io"><b>输出：</b>"/home"</span></p>

<p><strong>解释：</strong></p>

<p>应删除尾随斜杠。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>path = "/home//foo/"</span></p>

<p><span class="example-io"><b>输出：</b>"/home/foo"</span></p>

<p><strong>解释：</strong></p>

<p>多个连续的斜杠被单个斜杠替换。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">path = "/home/user/Documents/../Pictures"</span></p>

<p><span class="example-io"><b>输出：</b>"/home/user/Pictures"</span></p>

<p><strong>解释：</strong></p>

<p>两个点&nbsp;<code>".."</code>&nbsp;表示上一级目录（父目录）。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>path = "/../"</span></p>

<p><span class="example-io"><b>输出：</b>"/"</span></p>

<p><strong>解释：</strong></p>

<p>不可能从根目录上升一级目录。</p>
</div>

<p><strong class="example">示例 5：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>path = "/.../a/../b/c/../d/./"</span></p>

<p><span class="example-io"><b>输出：</b>"/.../b/d"</span></p>

<p><strong>解释：</strong></p>

<p><code>"..."</code>&nbsp;在这个问题中是一个合法的目录名。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= path.length &lt;= 3000</code></li>
	<li><code>path</code> 由英文字母，数字，<code>'.'</code>，<code>'/'</code> 或 <code>'_'</code> 组成。</li>
	<li><code>path</code> 是一个有效的 Unix 风格绝对路径。</li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> Unix 风格路径由目录名与斜杠组成，规范过程需要消除多余斜杠、当前目录 `'.'` 以及返回上级 `'..'`。反复字符串替换在 $n \le 3000$ 时时间上可以接受，但连续斜杠与连续 `'..'` 叠加时规则交叉，顺序不易一次写对。
>
> 路径的本质是目录的进退：有效名字应能被 `'..'` 撤销，空段与 `'.'` 不改变当前位置。这是后进先出的结构，因此用栈保存从根到当前的目录序列。按 `'/'` 切分后逐段处理，根之上不能再退，最后将栈中目录拼成规范路径。

我们先将路径按照 `'/'` 分割成若干个子串，然后遍历每个子串，根据子串的内容进行如下操作：

- 若子串为空，或者为 `'.'`，则不做任何操作，因为 `'.'` 表示当前目录；
- 若子串为 `'..'`，则需要将栈顶元素弹出，因为 `'..'` 表示上一级目录；
- 若子串为其他字符串，则将该子串入栈，因为该子串表示当前目录的子目录。

最后，我们将栈中的所有元素按照从栈底到栈顶的顺序拼接成字符串，即为简化后的规范路径。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为路径的长度。

## Solution Explanation (English)

### Solution 1: Stack

> **Thinking**
>
> The first idea is repeated string replace of `'//'`, `'/./'`, and `'/../'`. $n \le 3000$ might pass, but stacked slashes and `'..'` interact, so the replace order is hard to get right.
>
> What we need is undo: a valid name must be erasable by `'..'`, while empty segments and `'.'` do not move us. That is last-in, first-out, so a stack holds the directories from the root to here. Split on `'/'`, process each piece, then join into the canonical path. We must not pop above the root, so the stack is checked before popping.

We first split the path into a number of substrings split by `'/'`. Then, we traverse each substring and perform the following operations based on the content of the substring:

- If the substring is empty or `'.'`, no operation is performed because `'.'` represents the current directory.
- If the substring is `'..'`, the top element of the stack is popped, because `'..'` represents the parent directory.
- If the substring is other strings, the substring is pushed into the stack, because the substring represents the subdirectory of the current directory.

Finally, we concatenate all the elements in the stack from the bottom to the top of the stack to form a string, which is the simplified canonical path.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the path.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入路径 path"]) --> A["按 '/' 切分为段并初始化栈"]
    A --> B{"遍历下一段 part"}
    B -->|"等于 '..'"| C["栈非空则弹出栈顶"]
    B -->|"非空且非 '.'"| D["将目录名 part 压入栈"]
    C --> B
    D --> B
    B -->|"遍历结束"| Z(["返回 '/' + 栈内目录拼接"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[71 Simplify Path.js](./71%20Simplify%20Path.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/simplify-path/description/
 */

/**
 * @param {string} path
 * @return {string}
 */
var simplifyPath = function (path) {
  const stack = [];
  for (const part of path.split('/')) {
    if (part === '..') stack.pop();
    else if (part && part !== '.') stack.push(part);
  }
  return '/' + stack.join('/');
};
```

### Go

> 源码：[71 Simplify Path.go](./71%20Simplify%20Path.go)

```go
// @desc see:https://leetcode.com/problems/simplify-path/description/

func simplifyPath(path string) string {
	var stk []string
	for _, s := range strings.Split(path, "/") {
		if s == "" || s == "." {
			continue
		}
		if s == ".." {
			if len(stk) > 0 {
				stk = stk[0 : len(stk)-1]
			}
		} else {
			stk = append(stk, s)
		}
	}
	return "/" + strings.Join(stk, "/")
}
```

### Rust

> 源码：[71 Simplify Path.rs](./71%20Simplify%20Path.rs)

```rust
// @desc see:https://leetcode.com/problems/simplify-path/description/

impl Solution {
    pub fn simplify_path(path: String) -> String {
        let mut stk = Vec::new();
        for s in path.split('/') {
            match s {
                "" | "." => continue,
                ".." => {
                    stk.pop();
                }
                _ => stk.push(s),
            }
        }
        "/".to_string() + &stk.join("/")
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #71](https://leetcode.cn/problems/simplify-path/description/) · [LeetCode #71](https://leetcode.com/problems/simplify-path/description/)。
