# [555. 分割连接字符串 (Split Concatenated Strings) 🔒](https://leetcode.cn/problems/split-concatenated-strings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/split-concatenated-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-concatenated-strings/description/) | 源码：[JavaScript](./555%20Split%20Concatenated%20Strings.js) · [Go](./555%20Split%20Concatenated%20Strings.go) · [Rust](./555%20Split%20Concatenated%20Strings.rs)

## 题目描述

<p>给定一个字符串列表&nbsp;<code>strs</code>，你可以将这些字符串连接成一个循环字符串，对于每个字符串，你可以选择是否翻转它。在所有可能的循环字符串中，你需要分割循环字符串（这将使循环字符串变成一个常规的字符串），然后找到字典序最大的字符串。</p>

<p>具体来说，要找到字典序最大的字符串，你需要经历两个阶段：</p>

<ol>
	<li>将所有字符串连接成一个循环字符串，你可以选择是否翻转某些字符串，并按照给定的顺序连接它们。</li>
	<li>在循环字符串的某个位置分割它，这将使循环字符串从分割点变成一个常规的字符串。</li>
</ol>

<p>你的工作是在所有可能的常规字符串中找到字典序最大的一个。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> strs = ["abc","xyz"]
<strong>输出:</strong> "zyxcba"
<strong>解释:</strong> 你可以得到循环字符串 "-abcxyz-", "-abczyx-", "-cbaxyz-", "-cbazyx-"，其中 '-' 代表循环状态。 
答案字符串来自第四个循环字符串， 你可以从中间字符 'a' 分割开然后得到 "zyxcba"。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> strs = ["abc"]
<strong>输出:</strong> "cba"
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= strs.length &lt;= 1000</code></li>
	<li><code>1 &lt;= strs[i].length &lt;= 1000</code></li>
	<li><code>1 &lt;= sum(strs[i].length) &lt;= 1000</code></li>
	<li><code>strs[i]</code>&nbsp;只包含小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 字符串可先各自翻转，再选定一个切开的位置作为起点拼成环。暴力枚举所有翻转组合与切点过多。
>
> 先把每个串改成它与其反转的字典序较大者，环上其余部分便已尽可能大。再枚举切在哪一个串、以及该串的切点，比较「原向切开」与「整段再反转切开」两种，取全局最大。

我们先遍历字符串数组 $\textit{strs}$，对于每个字符串 $s$，如果 $s$ 的反转字符串 $t$ 比 $s$ 大，那么我们就将 $s$ 替换为 $t$。

然后我们再枚举字符串数组 $\textit{strs}$ 的每个位置 $i$ 作为分割点，将字符串数组 $\textit{strs}$ 拆成两部分，分别为 $\textit{strs}[i + 1:]$ 和 $\textit{strs}[:i]$，然后将这两部分拼接起来，得到一个新的字符串 $t$。接下来，我们枚举当前字符串 $\textit{strs}[i]$ 的每个位置 $j$，其后缀部分为 $a=\textit{strs}[i][j:]$，前缀部分为 $b=\textit{strs}[i][:j]$，那么我们可以将 $a$, $t$ 和 $b$ 拼接起来，得到一个新的字符串 $\textit{cur}$，如果 $\textit{cur}$ 比当前答案大，那么我们就更新答案。这是将 $\textit{strs}[i]$ 翻转后的情况，我们还需要考虑 $\textit{strs}[i]$ 不翻转的情况，即将 $a$, $t$ 和 $b$ 的顺序反过来拼接，得到一个新的字符串 $\textit{cur}$，如果 $\textit{cur}$ 比当前答案大，那么我们就更新答案。

最后，我们返回答案即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为字符串数组 $\textit{strs}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Each string may be reversed, then we cut the concatenation at some index. Trying every reverse subset and every cut is too many.
>
> Replace each string by the lexicographically larger of itself and its reverse so the rest of the loop is already maximized. Then try every string as the cut location and both orientations of that string, keeping the global maximum.

We first traverse the string array $\textit{strs}$. For each string $s$, if the reversed string $t$ is greater than $s$, we replace $s$ with $t$.

Then we enumerate each position $i$ in the string array $\textit{strs}$ as a split point, dividing the string array $\textit{strs}$ into two parts: $\textit{strs}[i + 1:]$ and $\textit{strs}[:i]$. We then concatenate these two parts to get a new string $t$. Next, we enumerate each position $j$ in the current string $\textit{strs}[i]$. The suffix part is $a = \textit{strs}[i][j:]$, and the prefix part is $b = \textit{strs}[i][:j]$. We can concatenate $a$, $t$, and $b$ to get a new string $\textit{cur}$. If $\textit{cur}$ is greater than the current answer, we update the answer. This considers the case where $\textit{strs}[i]$ is reversed. We also need to consider the case where $\textit{strs}[i]$ is not reversed, i.e., concatenate $a$, $t$, and $b$ in reverse order to get a new string $\textit{cur}$. If $\textit{cur}$ is greater than the current answer, we update the answer.

Finally, we return the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the string array $\textit{strs}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 strs"]) --> A["贪心将每个串替换为自身与反转串中字典序较大者"]
    A --> B["枚举切分所在字符串下标 i, 将其余串按环形拼接为 mid"]
    B --> C["分别对当前串原向与反转串枚举每个内部切点 j"]
    C --> D["拼接 右半 + mid + 左半 并更新全局最大字典序串"]
    D --> Z(["返回结果字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[555 Split Concatenated Strings.js](./555%20Split%20Concatenated%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-concatenated-strings/description/
 */

/**
 * @param {string[]} strs
 * @return {string}
 */
var splitLoopedString = function(strs) {
  const normalized = strs.map(str => {
    const reversed = str.split('').reverse().join('');
    return str > reversed ? str : reversed;
  });

  let result = '';
  for (let i = 0; i < normalized.length; i++) {
    const current = normalized[i];
    const prefix = normalized.slice(i + 1).join('') + normalized.slice(0, i).join('');
    const original = current;
    const reversed = current.split('').reverse().join('');

    for (const str of [original, reversed]) {
      for (let j = 0; j <= str.length; j++) {
        const candidate = str.slice(j) + prefix + str.slice(0, j);
        if (candidate > result) {
          result = candidate;
        }
      }
    }
  }

  return result;
};
```

### Go

> 源码：[555 Split Concatenated Strings.go](./555%20Split%20Concatenated%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/split-concatenated-strings/description/

func splitLoopedString(strs []string) (ans string) {
	for i, s := range strs {
		t := reverse(s)
		if s < t {
			strs[i] = t
		}
	}
	for i, s := range strs {
		sb := &strings.Builder{}
		for _, w := range strs[i+1:] {
			sb.WriteString(w)
		}
		for _, w := range strs[:i] {
			sb.WriteString(w)
		}
		t := sb.String()
		for j := 0; j < len(s); j++ {
			a, b := s[j:], s[0:j]
			cur := a + t + b
			if ans < cur {
				ans = cur
			}
			cur = reverse(b) + t + reverse(a)
			if ans < cur {
				ans = cur
			}
		}
	}
	return ans
}

func reverse(s string) string {
	t := []byte(s)
	for i, j := 0, len(t)-1; i < j; i, j = i+1, j-1 {
		t[i], t[j] = t[j], t[i]
	}
	return string(t)
}
```

### Rust

> 源码：[555 Split Concatenated Strings.rs](./555%20Split%20Concatenated%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/split-concatenated-strings/description/

use std::cmp::Ordering::Less;

impl Solution {
    pub fn split_looped_string(mut strs: Vec<String>) -> String {
        let n = strs.len();
        strs = strs
            .into_iter()
            .map(|s| {
                let a = s.to_string();
                let b = s.chars().rev().collect();
                if let Less = a.cmp(&b) {
                    b
                } else {
                    a
                }
            })
            .collect();
        let mut max = strs.join("");
        for i in 0..n {
            let left = strs[..i].join("");
            let right = strs[i + 1..].join("");
            let m = strs[i].len();
            let a = strs[i].to_string();
            let b = a.chars().rev().collect();
            for s in &[a, b] {
                for j in 0..m {
                    let mut t = "".to_string();
                    t.push_str(&s[j..]);
                    t.push_str(&right);
                    t.push_str(&left);
                    t.push_str(&s[..j]);
                    max = if let Less = max.cmp(&t) { t } else { max };
                }
            }
        }
        max
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #555](https://leetcode.cn/problems/split-concatenated-strings/description/) · [LeetCode #555](https://leetcode.com/problems/split-concatenated-strings/description/)。
