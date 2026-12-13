# [522. 最长特殊序列 II (Longest Uncommon Subsequence II)](https://leetcode.cn/problems/longest-uncommon-subsequence-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-uncommon-subsequence-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-uncommon-subsequence-ii/description/) | 源码：[JavaScript](./522%20Longest%20Uncommon%20Subsequence%20II.js) · [Go](./522%20Longest%20Uncommon%20Subsequence%20II.go) · [Rust](./522%20Longest%20Uncommon%20Subsequence%20II.rs)

## 题目描述

<p>给定字符串列表&nbsp;<code>strs</code> ，返回其中 <strong>最长的特殊序列</strong>&nbsp;的长度。如果最长特殊序列不存在，返回 <code>-1</code> 。</p>

<p><strong>特殊序列</strong> 定义如下：该序列为某字符串 <strong>独有的子序列（即不能是其他字符串的子序列）</strong>。</p>

<p>&nbsp;<code>s</code>&nbsp;的&nbsp;<strong>子序列</strong>可以通过删去字符串&nbsp;<code>s</code>&nbsp;中的某些字符实现。</p>

<ul>
	<li>例如，<code>"abc"</code>&nbsp;是 <code>"aebdc"</code>&nbsp;的子序列，因为您可以删除<code>"a<u>e</u>b<u>d</u>c"</code>中的下划线字符来得到 <code>"abc"</code>&nbsp;。<code>"aebdc"</code>的子序列还包括<code>"aebdc"</code>、 <code>"aeb"</code>&nbsp;和 <font color="#c7254e" face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size: 12.6px; background-color: rgb(249, 242, 244);">""</span></font>&nbsp;(空字符串)。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> strs = ["aba","cdc","eae"]
<strong>输出:</strong> 3
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> strs = ["aaa","aaa","aa"]
<strong>输出:</strong> -1
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= strs.length &lt;= 50</code></li>
	<li><code>1 &lt;= strs[i].length &lt;= 10</code></li>
	<li><code>strs[i]</code>&nbsp;只包含小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：判断子序列

> **思考**
>
> 多串情形下，较长串仍可能是另一串的子序列，不能再只比长度。 $n \le 50$ 且串长短，枚举每个串判断它是否为其余串的子序列是可行的。
>
> 双指针检查 $s$ 是否为 $t$ 的子序列。若某个 $s$ 不是任何其他串的子序列，它就是独有的，用其长度更新答案。全部都是别人的子序列则返回 $-1$。

我们定义一个函数 $\textit{check}(s, t)$，用于判断字符串 $s$ 是否是字符串 $t$ 的子序列。我们可以使用双指针的方法，初始化两个指针 $i$ 和 $j$ 分别指向字符串 $s$ 和字符串 $t$ 的开头，然后不断移动指针 $j$，如果 $s[i]$ 和 $t[j]$ 相等，则移动指针 $i$，最后判断 $i$ 是否等于 $s$ 的长度即可。若 $i$ 等于 $s$ 的长度，则说明 $s$ 是 $t$ 的子序列。

判断字符串 $s$ 是否独有，只需要取字符串 $s$ 本身，与字符串列表的其他字符串比较即可。如果存在 $s$ 是其他字符串的子序列，则 $s$ 不是独有的。否则，字符串 $s$ 是独有的。我们取所有独有字符串中长度最长的字符串即可。

时间复杂度 $O(n^2m)$，空间复杂度 $O(1)$。其中 $n$ 是字符串列表的长度，而 $m$ 是字符串的平均长度。

## Solution Explanation (English)

### Solution 1: Subsequence Judgment

> **Thinking**
>
> With many strings, a longer string may still be a subsequence of another, so length alone is not enough. $n \le 50$ and short strings make it feasible to test each string against the others.
>
> A two-pointer scan checks whether $s$ is a subsequence of $t$. If $s$ is not a subsequence of any other string, it is uncommon and its length updates the answer. If none survive, return $-1$.

We define a function $\textit{check}(s, t)$ to determine whether string $s$ is a subsequence of string $t$. We can use a two-pointer approach, initializing two pointers $i$ and $j$ to point to the beginning of strings $s$ and $t$ respectively, then continuously move pointer $j$. If $s[i]$ equals $t[j]$, then move pointer $i$. Finally, check if $i$ equals the length of $s$. If $i$ equals the length of $s$, it means $s$ is a subsequence of $t$.

To determine if string $s$ is unique, we only need to take string $s$ itself and compare it with other strings in the list. If there exists a string for which $s$ is a subsequence, then $s$ is not unique. Otherwise, string $s$ is unique. We take the longest string among all unique strings.

The time complexity is $O(n^2m)$, and the space complexity is $O(1)$, where $n$ is the length of the list of strings, and $m$ is the average length of the strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 strs"]) --> A["外层枚举候选串 strs[i], 若长度 ≤ best 则跳过"]
    A --> B["内层遍历其他串 strs[j] (j ≠ i)"]
    B --> C{"双指针判定 strs[i] 是否为 strs[j] 的子序列?"}
    C -->|"是"| A
    C -->|"否"| D["若对所有其他串均非子序列则更新 best = len(strs[i])"]
    D --> Z(["返回最长特殊序列长度 best"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[522 Longest Uncommon Subsequence II.js](./522%20Longest%20Uncommon%20Subsequence%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-uncommon-subsequence-ii/description/
 */

/**
 * @param {string[]} strs
 * @return {number}
 */
var findLUSlength = function (strs) {
  const isSubsequence = (a, b) => {
    let i = 0;
    for (let j = 0; j < b.length && i < a.length; j++) if (a[i] === b[j]) i++;
    return i === a.length;
  };
  let best = -1;
  for (let i = 0; i < strs.length; i++) {
    if (strs[i].length <= best) continue;
    if (strs.every((other, j) => j === i || !isSubsequence(strs[i], other))) best = strs[i].length;
  }
  return best;
};
```

### Go

> 源码：[522 Longest Uncommon Subsequence II.go](./522%20Longest%20Uncommon%20Subsequence%20II.go)

```go
// @desc see:https://leetcode.com/problems/longest-uncommon-subsequence-ii/description/

func findLUSlength(strs []string) int {
	ans := -1
	check := func(s, t string) bool {
		m, n := len(s), len(t)
		i := 0
		for j := 0; i < m && j < n; j++ {
			if s[i] == t[j] {
				i++
			}
		}
		return i == m
	}
	for i, s := range strs {
		x := len(s)
		for j, t := range strs {
			if i != j && check(s, t) {
				x = -1
				break
			}
		}
		ans = max(ans, x)
	}
	return ans
}
```

### Rust

> 源码：[522 Longest Uncommon Subsequence II.rs](./522%20Longest%20Uncommon%20Subsequence%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-uncommon-subsequence-ii/description/

use std::cmp::Reverse;
use std::rc::Rc;

#[derive(Clone, Default)]
struct Node {
    children: [Option<Rc<Self>>; 26],
}

impl Solution {
    fn build_trie(s: &[u8]) -> Node {
        let mut root = Node::default();

        for c in s.iter().rev() {
            root.children[usize::from(c - b'a')] = Some(Rc::new(root.clone()));
        }

        root
    }

    fn is_subsequence(mut root: &Node, s: &[u8]) -> bool {
        for c in s {
            if let Some(child) = root.children[usize::from(c - b'a')].as_deref() {
                root = child;
            } else {
                return false;
            }
        }

        true
    }

    pub fn find_lu_slength(strs: Vec<String>) -> i32 {
        let mut strs = strs;

        strs.sort_unstable_by(|lhs, rhs| (Reverse(lhs.len()), lhs.as_str()).cmp(&(Reverse(rhs.len()), rhs.as_str())));

        let mut tries = Vec::with_capacity(strs.len() - 1);
        let mut iter = strs.iter().map(String::as_bytes);
        let mut prev = iter.next().unwrap();
        let mut start = 0;
        let mut i = 1;

        for s in iter {
            if s != prev {
                if i - start == 1 && tries.iter().all(|trie| !Self::is_subsequence(trie, prev)) {
                    return prev.len() as _;
                }

                tries.push(Self::build_trie(prev));

                start = i;
                prev = s;
            }

            i += 1;
        }

        if i - start == 1 && tries.iter().all(|trie| !Self::is_subsequence(trie, prev)) {
            prev.len() as _
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #522](https://leetcode.cn/problems/longest-uncommon-subsequence-ii/description/) · [LeetCode #522](https://leetcode.com/problems/longest-uncommon-subsequence-ii/description/)。
