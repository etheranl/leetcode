# [2716. 最小化字符串长度 (Minimize String Length)](https://leetcode.cn/problems/minimize-string-length/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-string-length/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-string-length/description/) | 源码：[JavaScript](./2716%20Minimize%20String%20Length.js) · [Go](./2716%20Minimize%20String%20Length.go) · [Rust](./2716%20Minimize%20String%20Length.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串 <code>s</code> ，重复执行下述操作 <strong>任意</strong> 次：</p>

<ul>
	<li>在字符串中选出一个下标 <code>i</code> ，并使 <code>c</code> 为字符串下标 <code>i</code> 处的字符。并在 <code>i</code> <strong>左侧</strong>（如果有）和 <strong>右侧</strong>（如果有）各 <strong>删除 </strong>一个距离 <code>i</code> <strong>最近</strong> 的字符 <code>c</code> 。</li>
</ul>

<p>请你通过执行上述操作任意次，使 <code>s</code> 的长度 <strong>最小化</strong> 。</p>

<p>返回一个表示 <strong>最小化</strong> 字符串的长度的整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aaabc"
<strong>输出：</strong>3
<strong>解释：</strong>在这个示例中，s 等于 "aaabc" 。我们可以选择位于下标 1 处的字符 'a' 开始。接着删除下标 1 左侧最近的那个 'a'（位于下标 0）以及下标 1 右侧最近的那个 'a'（位于下标 2）。执行操作后，字符串变为 "abc" 。继续对字符串执行任何操作都不会改变其长度。因此，最小化字符串的长度是 3 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "cbbd"
<strong>输出：</strong>3
<strong>解释：</strong>我们可以选择位于下标 1 处的字符 'b' 开始。下标 1 左侧不存在字符 'b' ，但右侧存在一个字符 'b'（位于下标 2），所以会删除位于下标 2 的字符 'b' 。执行操作后，字符串变为 "cbd" 。继续对字符串执行任何操作都不会改变其长度。因此，最小化字符串的长度是 3 。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "dddaaa"
<strong>输出：</strong>2
<strong>解释：</strong>我们可以选择位于下标 1 处的字符 'd' 开始。接着删除下标 1 左侧最近的那个 'd'（位于下标 0）以及下标 1 右侧最近的那个 'd'（位于下标 2）。执行操作后，字符串变为 "daaa" 。继续对新字符串执行操作，可以选择位于下标 2 的字符 'a' 。接着删除下标 2 左侧最近的那个 'a'（位于下标 1）以及下标 2 右侧最近的那个 'a'（位于下标 3）。执行操作后，字符串变为 "da" 。继续对字符串执行任何操作都不会改变其长度。因此，最小化字符串的长度是 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 操作是删掉某字符两侧与之相同的出现，最终长度等于无法再删时剩下的字符数。模拟删除需要反复扫描，而一次操作并不会消灭某种字符的全部出现。
>
> 每种字符无论出现多少次，最终恰好留下一个。因此答案就是不同字符的个数，对 $s$ 建集合取大小即可。

题目实际上可以转化为求字符串中不同字符的个数，因此，我们只需要统计字符串中不同字符的个数即可。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $\Sigma$ 是字符集，这里是小写英文字母，因此 $|\Sigma|=26$。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> An operation deletes occurrences of a character on both sides of a chosen copy. Simulating the deletions would rescan the string, yet a character never disappears entirely.
>
> Each distinct character survives exactly once, so the answer is the number of unique characters — the size of a set built from $s$.

The problem can actually be transformed into finding the number of distinct characters in the string. Therefore, we only need to count the number of distinct characters in the string.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $\Sigma$ is the character set. In this case, it's lowercase English letters, so $|\Sigma|=26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["相同字符消去后必恰好保留一个"]
    A --> B["将字符串拆为字符并放入 Set 集合去重"]
    B --> C["读取集合大小 Set.size"]
    C --> Z(["返回最小化后的字符种类数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2716 Minimize String Length.js](./2716%20Minimize%20String%20Length.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-string-length/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minimizedStringLength(s) {
    return new Set(s.split('')).size;
}
```

### Go

> 源码：[2716 Minimize String Length.go](./2716%20Minimize%20String%20Length.go)

```go
// @desc see:https://leetcode.com/problems/minimize-string-length/description/

func minimizedStringLength(s string) int {
	ss := map[rune]struct{}{}
	for _, c := range s {
		ss[c] = struct{}{}
	}
	return len(ss)
}
```

### Rust

> 源码：[2716 Minimize String Length.rs](./2716%20Minimize%20String%20Length.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-string-length/description/

use std::collections::HashSet;

impl Solution {
    pub fn minimized_string_length(s: String) -> i32 {
        let ss: HashSet<char> = s.chars().collect();
        ss.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2716](https://leetcode.cn/problems/minimize-string-length/description/) · [LeetCode #2716](https://leetcode.com/problems/minimize-string-length/description/)。
