# [1528. 重新排列字符串 (Shuffle String)](https://leetcode.cn/problems/shuffle-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/shuffle-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shuffle-string/description/) | 源码：[JavaScript](./1528%20Shuffle%20String.js) · [Go](./1528%20Shuffle%20String.go) · [Rust](./1528%20Shuffle%20String.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个 <strong>长度相同</strong> 的整数数组 <code>indices</code> 。</p>

<p>请你重新排列字符串 <code>s</code> ，其中第 <code>i</code> 个字符需要移动到 <code>indices[i]</code> 指示的位置。</p>

<p>返回重新排列后的字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/q1.jpg" /></p>

<pre>
<strong>输入：</strong>s = "codeleet", <code>indices</code> = [4,5,6,7,0,2,1,3]
<strong>输出：</strong>"leetcode"
<strong>解释：</strong>如图所示，"codeleet" 重新排列后变为 "leetcode" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abc", <code>indices</code> = [0,1,2]
<strong>输出：</strong>"abc"
<strong>解释：</strong>重新排列后，每个字符都还留在原来的位置上。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>s.length == indices.length == n</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>s</code> 仅包含小写英文字母</li>
	<li><code>0 &lt;= indices[i] &lt;&nbsp;n</code></li>
	<li><code>indices</code> 的所有的值都是 <strong>唯一</strong> 的</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 字符 $s[i]$ 应放到下标 $\textit{indices}[i]$。就地交换需要处理置换环，实现更绕，而 $n$ 不大，允许另开数组。
>
> 预分配与 $s$ 等长的结果数组，按 $\textit{indices}$ 一次写入每个字符，再拼接。每个位置恰被赋值一次，顺序无关。

我们创建一个与字符串长度相同的字符数组或字符串 $\textit{ans}$，然后遍历字符串 $s$，将每个字符 $s[i]$ 放置到 $\textit{ans}$ 的 $\textit{indices}[i]$ 位置上。最后将字符数组或字符串 $\textit{ans}$ 拼接成最终结果并返回。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Character $s[i]$ belongs at index $\textit{indices}[i]$. In-place swaps must follow permutation cycles, which is fussier than necessary; $n$ is small enough for an extra array.
>
> Allocate a result of the same length, write each character once at $\textit{indices}[i]$, then join. Every slot is assigned exactly once, independent of visit order.

We create a character array or string $\textit{ans}$ of the same length as the input string, then iterate through the string $s$ and place each character $s[i]$ at position $\textit{indices}[i]$ in $\textit{ans}$. Finally, we join the character array or string $\textit{ans}$ to form the final result and return it.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 indices"]) --> A["创建与 s 等长的结果数组 ans"]
    A --> B["遍历下标 i = 0..n - 1"]
    B --> C["按目标下标写入 ans[indices[i]] = s[i]"]
    C --> B
    B --> Z(["拼接 ans 为字符串返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1528 Shuffle String.js](./1528%20Shuffle%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shuffle-string/description/
 */

/**
 * @param {string} s
 * @param {number[]} indices
 * @return {string}
 */
var restoreString = function (s, indices) {
    const ans = [];
    for (let i = 0; i < s.length; i++) {
        ans[indices[i]] = s[i];
    }
    return ans.join('');
};
```

### Go

> 源码：[1528 Shuffle String.go](./1528%20Shuffle%20String.go)

```go
// @desc see:https://leetcode.com/problems/shuffle-string/description/

func restoreString(s string, indices []int) string {
	ans := make([]rune, len(s))
	for i, c := range s {
		ans[indices[i]] = c
	}
	return string(ans)
}
```

### Rust

> 源码：[1528 Shuffle String.rs](./1528%20Shuffle%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/shuffle-string/description/

impl Solution {
    pub fn restore_string(s: String, indices: Vec<i32>) -> String {
        let n = s.len();
        let mut ans = vec![' '; n];
        let chars: Vec<char> = s.chars().collect();
        for i in 0..n {
            ans[indices[i] as usize] = chars[i];
        }
        ans.iter().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1528](https://leetcode.cn/problems/shuffle-string/description/) · [LeetCode #1528](https://leetcode.com/problems/shuffle-string/description/)。
