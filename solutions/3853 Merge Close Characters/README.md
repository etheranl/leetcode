# [3853. 合并靠近字符 (Merge Close Characters)](https://leetcode.cn/problems/merge-close-characters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/merge-close-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/merge-close-characters/description/) | 源码：[JavaScript](./3853%20Merge%20Close%20Characters.js) · [Go](./3853%20Merge%20Close%20Characters.go) · [Rust](./3853%20Merge%20Close%20Characters.rs)

## 题目描述

<p>给你一个由小写英文字母组成的字符串 <code>s</code> 和一个整数 <code>k</code>。</p>

<p>在 <strong>当前</strong> 字符串 <code>s</code> 中，如果两个 <strong>相同</strong> 字符之间的下标距离 <strong>至多</strong> 为 <code>k</code>，则认为它们是 <strong>靠近</strong> 的。</p>

<p>当两个字符 <strong>靠近</strong> 时，右侧的字符会合并到左侧。合并操作 <strong>逐个</strong> 发生，每次合并后，字符串都会更新，直到无法再进行合并为止。</p>

<p>返回执行所有可能合并后的最终字符串。</p>

<p><strong>注意</strong>：如果可以进行多次合并，请始终选择 <strong>左侧下标最小</strong> 的那一对进行合并。如果多对字符共享最小的左侧下标，请选择 <strong>右侧下标最小</strong> 的那一对。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abca", k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">"abc"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标&nbsp;<code>i = 0</code> 和 <code>i = 3</code> 处的字符 <code>'a'</code> 是靠近的，因为 <code>3 - 0 = 3 &lt;= k</code>。</li>
	<li>将它们合并到左侧的 <code>'a'</code>，得到 <code>s = "abc"</code>。</li>
	<li>没有其他相同的字符是靠近的，因此不再发生合并。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aabca", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">"abca"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标&nbsp;<code>i = 0</code> 和 <code>i = 1</code> 处的字符 <code>'a'</code> 是靠近的，因为 <code>1 - 0 = 1 &lt;= k</code>。</li>
	<li>将它们合并到左侧的 <code>'a'</code>，得到 <code>s = "abca"</code>。</li>
	<li>现在剩余的字符 <code>'a'</code> 分别位于下标&nbsp;<code>i = 0</code> 和 <code>i = 3</code>，它们不再靠近，因为 <code>k &lt; 3</code>，所以不再发生合并。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "yybyzybz", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">"ybzybz"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标&nbsp;<code>i = 0</code> 和 <code>i = 1</code> 处的字符 <code>'y'</code> 是靠近的，因为 <code>1 - 0 = 1 &lt;= k</code>。</li>
	<li>将它们合并到左侧的 <code>'y'</code>，得到 <code>s = "ybyzybz"</code>。</li>
	<li>现在下标&nbsp;<code>i = 0</code> 和 <code>i = 2</code> 处的字符 <code>'y'</code> 是靠近的，因为 <code>2 - 0 = 2 &lt;= k</code>。</li>
	<li>将它们合并到左侧的 <code>'y'</code>，得到 <code>s = "ybzybz"</code>。</li>
	<li>没有其他相同的字符是靠近的，因此不再发生合并。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= s.length</code></li>
	<li><code>s</code> 由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 相同字符若在当前串中下标距离 $\le k$ 则右侧并入左侧，且总是合并最左一对。 $n \le 100$，但按题意模拟每次改写字符串易乱。
>
> 合并等价于：新字符若与答案中上一次该字符的位置距离不超过 $k$，则被吸收而不追加。
>
> 用哈希表记录每个字符在答案中的最近下标，遍历原串：能合并则跳过，否则追加并更新位置。
>
> 因总是优先最左，从左构造答案与反复选最左对一致。

我们使用一个哈希表 $\textit{last}$ 来记录每个字符上一次出现的位置。我们遍历字符串中的每个字符，如果当前字符之前出现过，并且当前下标与上一次出现的下标之差不超过 $k$，则跳过该字符；否则，将该字符添加到答案中，并更新其在哈希表中的位置。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串的长度，而 $|\Sigma|$ 是字符集的大小，本题中字符集为小写英文字母，因此 $|\Sigma|$ 是常数。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Equal characters within distance $k$ in the current string merge right into left, always choosing the leftmost pair. $n \le 100$, yet rewriting the string each time is messy.
>
> Merging means: a new character is absorbed if it lies within $k$ of that character's last index in the answer.
>
> A map stores each letter's latest answer index. Scan the input: skip if mergeable, otherwise append and update.
>
> Always preferring the leftmost pair matches this left-to-right construction.

We use a hash table $\textit{last}$ to record the last occurrence position of each character. We iterate over each character in the string. If the current character has appeared before and the difference between the current index and its last occurrence index is at most $k$, we skip the character; otherwise, we add the character to the answer and update its position in the hash table.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string, and $|\Sigma|$ is the size of the character set. In this problem, the character set consists of lowercase English letters, so $|\Sigma|$ is a constant.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与整数 k"]) --> A["初始化字符最近下标表 last 与结果列表 ans"]
    A --> B["从左到右遍历字符 c，cur 为 ans 当前长度"]
    B --> C{"last 含 c 且 cur - last[c] ≤ k?"}
    C -->|"是"| D["跳过当前字符，等价并入左侧最近同字符"]
    C -->|"否"| E["将 c 追加到 ans 并更新 last[c] = cur"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["拼接 ans 为字符串返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3853 Merge Close Characters.js](./3853%20Merge%20Close%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/merge-close-characters/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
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

> 源码：[3853 Merge Close Characters.go](./3853%20Merge%20Close%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/merge-close-characters/description/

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

> 源码：[3853 Merge Close Characters.rs](./3853%20Merge%20Close%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/merge-close-characters/description/

impl Solution {
    pub fn merge_characters(s: String, k: i32) -> String {
        let k = k as usize;
        let mut last = [None::<usize>; 256];
        let mut ans = Vec::with_capacity(s.len());
        for &c in s.as_bytes() {
            let cur = ans.len();
            if let Some(prev) = last[c as usize] {
                if cur - prev <= k {
                    continue;
                }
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
- 题目来源：[力扣中文 #3853](https://leetcode.cn/problems/merge-close-characters/description/) · [LeetCode #3853](https://leetcode.com/problems/merge-close-characters/description/)。
