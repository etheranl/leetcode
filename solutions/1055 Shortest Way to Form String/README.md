# [1055. 形成字符串的最短路径 (Shortest Way to Form String) 🔒](https://leetcode.cn/problems/shortest-way-to-form-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`双指针`、`字符串`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-way-to-form-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-way-to-form-string/description/) | 源码：[JavaScript](./1055%20Shortest%20Way%20to%20Form%20String.js) · [Go](./1055%20Shortest%20Way%20to%20Form%20String.go) · [Rust](./1055%20Shortest%20Way%20to%20Form%20String.rs)

## 题目描述

<p>对于任何字符串，我们可以通过删除其中一些字符（也可能不删除）来构造该字符串的 <strong>子序列</strong> 。(例如，<code>“ace”</code>&nbsp;是 <code>“abcde”</code> 的子序列，而 <code>“aec”</code> 不是)。</p>

<p>给定源字符串&nbsp;<code>source</code> 和目标字符串&nbsp;<code>target</code>，返回 <em>源字符串&nbsp;<code>source</code>&nbsp;中能通过串联形成目标字符串&nbsp;</em><code>target</code>&nbsp;<em>的 <strong>子序列</strong> 的最小数量&nbsp;</em>。如果无法通过串联源字符串中的子序列来构造目标字符串，则返回&nbsp;<code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>source = "abc", target = "abcbc"
<strong>输出：</strong>2
<strong>解释：</strong>目标字符串 "abcbc" 可以由 "abc" 和 "bc" 形成，它们都是源字符串 "abc" 的子序列。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>source = "abc", target = "acdbc"
<strong>输出：</strong>-1
<strong>解释：</strong>由于目标字符串中包含字符 "d"，所以无法由源字符串的子序列构建目标字符串。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>source = "xyz", target = "xzyxz"
<strong>输出：</strong>3
<strong>解释：</strong>目标字符串可以按如下方式构建： "xz" + "y" + "xz"。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= source.length, target.length &lt;= 1000</code></li>
	<li><code>source</code> 和&nbsp;<code>target</code>&nbsp;仅包含英文小写字母。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 把 $\textit{target}$ 拆成最少段，每段都是 $\textit{source}$ 的子序列。 $m,n\le 1000$，可对每一段在 $\textit{source}$ 上走一遍双指针。
>
> 从 $\textit{target}$ 的当前位置 $j$ 出发，在 $\textit{source}$ 上尽量多匹配；若一轮结束后 $j$ 没有前进，则 $\textit{source}$ 缺少某个字符，无解。否则段数加一，继续。
>
> 直到 $j$ 走到 $n$。

我们可以使用双指针的方法，用指针 $j$ 指向目标字符串 $\textit{target}$，然后遍历源字符串 $\textit{source}$，用指针 $i$ 指向源字符串 $\textit{source}$，如果 $\textit{source}[i] = \textit{target}[j]$，则 $i$ 和 $j$ 同时向后移动一位，否则只移动 $i$ 指针。当指针 $i$ 和 $j$ 都到达字符串末尾时，如果没有找到相等的字符，则返回 $-1$，否则子序列数量加一，然后将指针 $i$ 置为 $0$，继续遍历。

遍历结束后，返回子序列数量即可。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别为字符串 $\textit{source}$ 和 $\textit{target}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Split $\textit{target}$ into the fewest pieces, each a subsequence of $\textit{source}$. $m,n\le 1000$ allows a two-pointer walk of $\textit{source}$ per piece.
>
> From the current index $j$ of $\textit{target}$, match as far as possible in $\textit{source}$. If $j$ does not move, some character is missing. Otherwise count one piece and continue.
>
> Stop when $j$ reaches $n$.

We can use the two pointers method, where pointer $j$ points to the target string $\textit{target}$. Then we traverse the source string $\textit{source}$ with pointer $i$ pointing to the source string $\textit{source}$. If $\textit{source}[i] = \textit{target}[j]$, then both $i$ and $j$ move one step forward, otherwise only pointer $i$ moves. When both pointers $i$ and $j$ reach the end of the string, if no equal character is found, return $-1$, otherwise the subsequence count increases by one, and then set pointer $i$ to $0$ and continue to traverse.

After the traversal ends, return the subsequence count.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of the strings $\textit{source}$ and $\textit{target}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 source 与 target"]) --> A["初始化子序列数 ans = 0，指针 j = 0"]
    A --> B{"j 小于 target 长度?"}
    B -->|"否"| Z(["返回 ans"])
    B -->|"是"| C["记 prev = j，用双指针在 source 上贪心匹配"]
    C --> D{"j ≠ prev?"}
    D -->|"否"| E(["存在缺失字符，返回 -1"])
    D -->|"是"| F["ans 加 1"]
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1055 Shortest Way to Form String.js](./1055%20Shortest%20Way%20to%20Form%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-way-to-form-string/description/
 */

/**
 * @param {string} source
 * @param {string} target
 * @return {number}
 */
var shortestWay = function(source, target) {
  const sourceSet = new Set(source);

  for (const char of target) {
    if (!sourceSet.has(char)) {
      return -1;
    }
  }

  let subsequences = 0;
  let targetIndex = 0;

  while (targetIndex < target.length) {
    let sourceIndex = 0;
    const startTargetIndex = targetIndex;

    while (sourceIndex < source.length && targetIndex < target.length) {
      if (source[sourceIndex] === target[targetIndex]) {
        targetIndex++;
      }
      sourceIndex++;
    }

    if (targetIndex === startTargetIndex) {
      return -1;
    }

    subsequences++;
  }

  return subsequences;
};
```

### Go

> 源码：[1055 Shortest Way to Form String.go](./1055%20Shortest%20Way%20to%20Form%20String.go)

```go
// @desc see:https://leetcode.com/problems/shortest-way-to-form-string/description/

func shortestWay(source string, target string) int {
	m, n := len(source), len(target)
	ans, j := 0, 0
	for j < n {
		ok := false
		for i := 0; i < m && j < n; i++ {
			if source[i] == target[j] {
				ok = true
				j++
			}
		}
		if !ok {
			return -1
		}
		ans++
	}
	return ans
}
```

### Rust

> 源码：[1055 Shortest Way to Form String.rs](./1055%20Shortest%20Way%20to%20Form%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-way-to-form-string/description/

use std::collections::HashMap;

impl Solution {
    pub fn shortest_way(source: String, target: String) -> i32 {
        let mut pos: HashMap<char, Vec<usize>> = HashMap::new();
        let mut res = 1;
        for (i, c) in source.char_indices() {
            pos.entry(c).or_default().push(i);
        }
        let mut start = 0;
        for c in target.chars() {
            if let Some(indexes) = pos.get(&c) {
                loop {
                    let index = Self::next(start, indexes);
                    if index == 0 {
                        start = 0;
                        res += 1;
                    } else {
                        start = index;
                        break;
                    }
                }
            } else {
                return -1;
            }
        }
        res
    }

    fn next(start: usize, indexes: &[usize]) -> usize {
        match indexes.binary_search(&start) {
            Ok(i) => indexes[i] + 1,
            Err(i) => {
                if i == indexes.len() {
                    0
                } else {
                    indexes[i] + 1
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1055](https://leetcode.cn/problems/shortest-way-to-form-string/description/) · [LeetCode #1055](https://leetcode.com/problems/shortest-way-to-form-string/description/)。
