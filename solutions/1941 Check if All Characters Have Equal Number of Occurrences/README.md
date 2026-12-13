# [1941. 检查是否所有字符出现次数相同 (Check if All Characters Have Equal Number of Occurrences)](https://leetcode.cn/problems/check-if-all-characters-have-equal-number-of-occurrences/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-all-characters-have-equal-number-of-occurrences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-all-characters-have-equal-number-of-occurrences/description/) | 源码：[JavaScript](./1941%20Check%20if%20All%20Characters%20Have%20Equal%20Number%20of%20Occurrences.js) · [Go](./1941%20Check%20if%20All%20Characters%20Have%20Equal%20Number%20of%20Occurrences.go) · [Rust](./1941%20Check%20if%20All%20Characters%20Have%20Equal%20Number%20of%20Occurrences.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，如果 <code>s</code> 是一个 <strong>好</strong> 字符串，请你返回 <code>true</code> ，否则请返回 <code>false</code> 。</p>

<p>如果 <code>s</code> 中出现过的 <strong>所有</strong> 字符的出现次数 <strong>相同</strong> ，那么我们称字符串 <code>s</code> 是 <strong>好</strong> 字符串。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>s = "abacbc"
<b>输出：</b>true
<b>解释：</b>s 中出现过的字符为 'a'，'b' 和 'c' 。s 中所有字符均出现 2 次。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "aaabb"
<b>输出：</b>false
<b>解释：</b>s 中出现过的字符为 'a' 和 'b' 。
'a' 出现了 3 次，'b' 出现了 2 次，两者出现次数不同。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s</code> 只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 只需比较各字母频次是否一致。计数后看频次集合是否恰有一个值。
>
> 一次遍历即可，字符集为小写字母。

我们用一个哈希表或者一个长度为 $26$ 的数组 $\textit{cnt}$ 记录字符串 $s$ 中每个字符出现的次数。

接下来遍历 $\textit{cnt}$ 中的每个值，判断所有非零值是否相等即可。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度；而 $\Sigma$ 是字符集大小，本题中字符集为小写英文字母，因此 $|\Sigma|=26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> We only need all letter frequencies equal. After counting, the set of frequencies should be a singleton.
>
> One pass over lowercase letters suffices.

We use a hash table or an array of length $26$ called $\textit{cnt}$ to record the number of occurrences of each character in the string $s$.

Next, we traverse each value in $\textit{cnt}$ and check if all non-zero values are equal.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $\Sigma$ is the size of the character set. In this problem, the character set consists of lowercase English letters, so $|\Sigma|=26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["统计 26 个小写字母出现频次至 cnt"]
    A --> B["找到第一个非零频次作为基准值 v"]
    B --> C{"所有非零频次是否均等于 v?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1941 Check if All Characters Have Equal Number of Occurrences.js](./1941%20Check%20if%20All%20Characters%20Have%20Equal%20Number%20of%20Occurrences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-all-characters-have-equal-number-of-occurrences/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function areOccurrencesEqual(s) {
    const cnt = Array(26).fill(0);
    for (const c of s){
        ++cnt[c.charCodeAt(0) - 'a'.charCodeAt(0)];
    }
    const v = cnt.find((v)=>v);
    return cnt.every((x)=>!x || v === x);
}
```

### Go

> 源码：[1941 Check if All Characters Have Equal Number of Occurrences.go](./1941%20Check%20if%20All%20Characters%20Have%20Equal%20Number%20of%20Occurrences.go)

```go
// @desc see:https://leetcode.com/problems/check-if-all-characters-have-equal-number-of-occurrences/description/

func areOccurrencesEqual(s string) bool {
	cnt := [26]int{}
	for _, c := range s {
		cnt[c-'a']++
	}
	v := 0
	for _, x := range cnt {
		if x == 0 {
			continue
		}
		if v > 0 && v != x {
			return false
		}
		v = x
	}
	return true
}
```

### Rust

> 源码：[1941 Check if All Characters Have Equal Number of Occurrences.rs](./1941%20Check%20if%20All%20Characters%20Have%20Equal%20Number%20of%20Occurrences.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-all-characters-have-equal-number-of-occurrences/description/

impl Solution {
    pub fn are_occurrences_equal(s: String) -> bool {
        let mut counts = [0_u16; 26];

        for c in s.bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        let mut iter = counts.iter().copied().filter(|&count| count != 0);
        let first = iter.next().unwrap();

        iter.all(|c| c == first)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1941](https://leetcode.cn/problems/check-if-all-characters-have-equal-number-of-occurrences/description/) · [LeetCode #1941](https://leetcode.com/problems/check-if-all-characters-have-equal-number-of-occurrences/description/)。
