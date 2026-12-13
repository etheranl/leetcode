# [4019. 合并靠近字符 II (Merge Close Characters II) 🔒](https://leetcode.cn/problems/merge-close-characters-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/merge-close-characters-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/merge-close-characters-ii/description/) | 源码：[JavaScript](./4019%20Merge%20Close%20Characters%20II.js) · [Go](./4019%20Merge%20Close%20Characters%20II.go) · [Rust](./4019%20Merge%20Close%20Characters%20II.rs)

## 题目描述

<p>给定一个由小写英文字母组成的字符串 <code>s</code> 和一个整数 <code>k</code>。</p>

<p>如果两个相同的字符 <code>s[i]</code> 和 <code>s[j]</code> 满足 <code>0 &lt;= i &lt; j &lt; s.length</code> 且 <code>j - i &lt;= k</code>，则认为它们是 <strong>靠近</strong>&nbsp;的。所有下标均指 <strong>当前</strong> 字符串中的下标。</p>

<p>重复执行以下操作，直到不存在靠近字符对：</p>

<ul>
	<li>在所有靠近字符对 <code>(i, j)</code> 中，选择 <code>i</code> 最小的那一对。如果存在多个具有相同 <code>i</code> 的靠近字符对，则选择 <code>j</code> 最小的那一对。</li>
	<li>将右侧字符合并到左侧字符中，即从 <code>s</code> 中删除 <code>s[j]</code>。字符 <code>s[i]</code> 保持不变，其余字符重新编号。</li>
</ul>

<p>返回执行所有可能的合并操作后得到的字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abca", k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">"abc"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标为 0 和 3 的字符 <code>'a'</code> 是靠近的，因为 <code>3 - 0 = 3 &lt;= k</code>。</li>
	<li>删除右侧的 <code>'a'</code>，得到 <code>s = "abc"</code>。</li>
	<li>不存在靠近字符对，因此不再进行合并。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aabca", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">"abca"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标为 0 和 1 的字符 <code>'a'</code> 是靠近的，因为 <code>1 - 0 = 1 &lt;= k</code>。</li>
	<li>删除右侧的 <code>'a'</code>，得到 <code>s = "abca"</code>。</li>
	<li>剩余的两个 <code>'a'</code> 位于下标 0 和 3。由于 <code>3 - 0 = 3 &gt; k</code>，不存在靠近字符对。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "yybyzybz", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">"ybzybz"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标为 0 和 1 的字符 <code>'y'</code> 是靠近的，因为 <code>1 - 0 = 1 &lt;= k</code>。这对字符的左侧下标是所有靠近字符对中最小的。</li>
	<li>删除右侧的 <code>'y'</code>，得到 <code>s = "ybyzybz"</code>。</li>
	<li>此时下标为 0 和 2 的字符 <code>'y'</code> 是靠近的，因为 <code>2 - 0 = 2 &lt;= k</code>。</li>
	<li>删除右侧的 <code>'y'</code>，得到 <code>s = "ybzybz"</code>。</li>
	<li>不存在靠近字符对，因此不再进行合并。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= s.length</code></li>
	<li><code>s</code> 由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 合并总是删除右侧字符，最终保留的是从左到右的一条子序列，且相同字符在答案中的相邻距离必须大于 $k$。若按题意反复扫描并执行合并，最坏每次只删一个字符。
>
> 从左扫描时，若当前字符与答案中上一次出现的位置之差不超过 $k$，则它一定会被某次合并删掉；否则应当保留。
>
> 哈希表记下每个字符在答案中的最近下标，按该规则一次扫描即得到最终串。

我们使用一个哈希表 $\textit{last}$ 记录每个字符在答案字符串中上一次出现的位置。从左到右遍历 $s$ 的每个字符：设当前答案长度为 $\textit{cur}$，若该字符已出现过，且 $\textit{cur}$ 与其上一次出现位置之差不超过 $k$，则跳过该字符；否则将该字符加入答案，并更新哈希表中的位置。

按题意每次合并总是删除右侧字符，因此答案中每个字符的位置即为当前字符串中的下标。上述贪心过程与反复执行合并操作得到的结果等价。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串的长度，而 $|\Sigma|$ 是字符集的大小。本题中字符集为小写英文字母，因此 $|\Sigma|$ 是常数。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> A merge always deletes the right-hand character, so the result is a left-to-right subsequence in which two equal letters are more than $k$ positions apart. Repeatedly scanning and merging may delete only one character per pass.
>
> While scanning left to right, if the current letter lies at most $k$ positions from its last kept occurrence, some later merge would delete it; otherwise it should be kept.
>
> A hash table stores the last index of each letter in the answer, and one pass under that rule produces the final string.

We use a hash table $\textit{last}$ to record the last occurrence position of each character in the answer string. We iterate over each character in $s$ from left to right. Let $\textit{cur}$ be the current length of the answer. If the character has appeared before and the difference between $\textit{cur}$ and its last occurrence is at most $k$, we skip it; otherwise, we append the character to the answer and update its position in the hash table.

Each merge always removes the right character, so the positions in the answer are exactly the indices in the current string. This greedy process is equivalent to repeatedly performing the required merge operations.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string, and $|\Sigma|$ is the size of the character set. In this problem, the character set consists of lowercase English letters, so $|\Sigma|$ is a constant.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与距离上限 k"]) --> A["初始化哈希表 last 与答案数组 ans"]
    A --> B["遍历字符 c, 记当前长度 cur = ans.length"]
    B --> C{"last 含 c 且 cur - last[c] ≤ k?"}
    C -->|"是"| D["跳过该字符视作已被合并删除"]
    C -->|"否"| E["将 c 放入 ans 并更新 last[c] = cur"]
    D --> F{"遍历完字符串 s?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["拼接 ans 返回最终字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4019 Merge Close Characters II.js](./4019%20Merge%20Close%20Characters%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/merge-close-characters-ii/description/
 */

function mergeCharacters(s, k) {
    const last = new Map();
    const ans = [];
    for (const c of s){
        const cur = ans.length;
        if (last.has(c) && cur - last.get(c) <= k) {
            continue;
        }
        ans.push(c);
        last.set(c, cur);
    }
    return ans.join('');
}
```

### Go

> 源码：[4019 Merge Close Characters II.go](./4019%20Merge%20Close%20Characters%20II.go)

```go
// @desc see:https://leetcode.com/problems/merge-close-characters-ii/description/

func mergeCharacters(s string, k int) string {
	last := make(map[byte]int)
	var ans []byte
	for i := 0; i < len(s); i++ {
		c := s[i]
		cur := len(ans)
		if lastIdx, ok := last[c]; ok && cur-lastIdx <= k {
			continue
		}
		ans = append(ans, c)
		last[c] = cur
	}
	return string(ans)
}
```

### Rust

> 源码：[4019 Merge Close Characters II.rs](./4019%20Merge%20Close%20Characters%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/merge-close-characters-ii/description/

impl Solution {
    pub fn merge_characters(s: String, k: i32) -> String {
        let k = k as usize;
        let mut last = [None::<usize>; 256];
        let mut ans = Vec::with_capacity(s.len());

        for &c in s.as_bytes() {
            let cur = ans.len();
            if last[c as usize].is_some_and(|prev| cur - prev <= k) {
                continue;
            }
            ans.push(c);
            last[c as usize] = Some(cur);
        }

        String::from_utf8(ans).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4019](https://leetcode.cn/problems/merge-close-characters-ii/description/) · [LeetCode #4019](https://leetcode.com/problems/merge-close-characters-ii/description/)。
