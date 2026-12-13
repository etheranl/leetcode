# [1092. 最短公共超序列 (Shortest Common Supersequence )](https://leetcode.cn/problems/shortest-common-supersequence/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`最长公共子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-common-supersequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-common-supersequence/description/) | 源码：[JavaScript](./1092%20Shortest%20Common%20Supersequence.js) · [Go](./1092%20Shortest%20Common%20Supersequence.go) · [Rust](./1092%20Shortest%20Common%20Supersequence.rs)

## 题目描述

<p>给你两个字符串&nbsp;<code>str1</code> 和&nbsp;<code>str2</code>，返回同时以&nbsp;<code>str1</code>&nbsp;和&nbsp;<code>str2</code>&nbsp;作为 <strong>子序列</strong> 的最短字符串。如果答案不止一个，则可以返回满足条件的 <strong>任意一个</strong> 答案。</p>

<p>如果从字符串 <code>t</code> 中删除一些字符（也可能不删除），可以得到字符串 <code>s</code> ，那么 <code>s</code> 就是 t 的一个子序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>str1 = "abac", str2 = "cab"
<strong>输出：</strong>"cabac"
<strong>解释：</strong>
str1 = "abac" 是 "cabac" 的一个子串，因为我们可以删去 "cabac" 的第一个 "c"得到 "abac"。 
str2 = "cab" 是 "cabac" 的一个子串，因为我们可以删去 "cabac" 末尾的 "ac" 得到 "cab"。
最终我们给出的答案是满足上述属性的最短字符串。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>str1 = "aaaaaaaa", str2 = "aaaaaaaa"
<strong>输出：</strong>"aaaaaaaa"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= str1.length, str2.length &lt;= 1000</code></li>
	<li><code>str1</code> 和&nbsp;<code>str2</code>&nbsp;都由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 构造

> **思考**
>
> 最短公共超序列长度等于 $|s_1|+|s_2|-\textit{LCS}$。 $m,n\le 1000$，先求 LCS 表，再沿转移回溯把非公共字符按序插入。
>
> $f[i][j]$ 为两前缀的 LCS 长。从 $(m,n)$ 往回走：若来自上方或左方则输出被丢掉的那个字符；否则输出公共字符并对角后退。
>
> 路径是逆序收集的，最后反转。某一侧耗尽时把另一侧剩余字符全部接上。

我们先用动态规划求出两个字符串的最长公共子序列，然后根据最长公共子序列构造出最短公共超序列。

定义 $f[i][j]$ 表示字符串 $\textit{str1}$ 的前 $i$ 个字符和字符串 $\textit{str2}$ 的前 $j$ 个字符的最长公共子序列的长度。状态转移方程如下：

$$
f[i][j] =
\begin{cases}
0 & i = 0 \text{ or } j = 0 \\
f[i - 1][j - 1] + 1 & \textit{str1}[i - 1] = \textit{str2}[j - 1] \\
\max(f[i - 1][j], f[i][j - 1]) & \textit{str1}[i - 1] \neq \textit{str2}[j - 1]
\end{cases}
$$

接下来我们基于 $f[i][j]$ 构造出最短公共超序列。

```bash
str1:       a   b   a   c

str2:   c   a   b

ans:    c   a   b   a   c
```

不妨对照着上面的示例字符串，来看看如何构造出最短公共超序列。

我们用双指针 $i$ 和 $j$ 分别指向字符串 $\textit{str1}$ 和 $\textit{str2}$ 的末尾，然后从后往前遍历，每次比较 $\textit{str1}[i]$ 和 $\textit{str2}[j]$ 的值：

- 如果 $\textit{str1}[i] = \textit{str2}[j]$，则将 $\textit{str1}[i]$ 或 $\textit{str2}[j]$ 中的任意一个字符加入到最答案序列的末尾，然后 $i$ 和 $j$ 同时减 $1$；
- 如果 $\textit{str1}[i] \neq \textit{str2}[j]$，则将 $f[i][j]$ 与 $f[i - 1][j]$ 和 $f[i][j - 1]$ 中的最大值进行比较：
    - 如果 $f[i][j] = f[i - 1][j]$，则将 $\textit{str1}[i]$ 加入到答案序列的末尾，然后 $i$ 减 $1$；
    - 如果 $f[i][j] = f[i][j - 1]$，则将 $\textit{str2}[j]$ 加入到答案序列的末尾，然后 $j$ 减 $1$。

重复上述操作，直到 $i = 0$ 或 $j = 0$，然后将剩余的字符串加入到答案序列的末尾即可。

最后我们将答案序列反转，即可得到最终的答案。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是字符串 $\textit{str1}$ 和 $\textit{str2}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The SCS length is $|s_1|+|s_2|-\textit{LCS}$. $m,n\le 1000$: build the LCS table, then walk the transitions backward, inserting the characters that are not shared.
>
> $f[i][j]$ is the LCS of the two prefixes. From $(m,n)$, a move from above or the left emits the discarded character; an equal pair emits the common character and steps diagonally.
>
> The walk collects the reverse of the SCS; leftover characters on one side are appended when the other index hits zero.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 str1 与 str2"]) --> A["DP 求两串最长公共子序列长度表 f[m + 1][n + 1]"]
    A --> B["从 (i = m, j = n) 逆向回溯，初始化 ans"]
    B --> C{"i == 0 或 j == 0?"}
    C -->|"是"| D["将另一未耗尽串剩余前缀追加到 ans"]
    C -->|"否"| E{"转移来自上方 f[i - 1][j] 或左方 f[i][j - 1]?"}
    E -->|"是"| F["输出非公共字符并向对应方向退一步"]
    E -->|"否"| G["输出公共字符 str1[i - 1]，i 与 j 同减 1"]
    F --> B
    G --> B
    D --> Z(["反转 ans 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1092 Shortest Common Supersequence.js](./1092%20Shortest%20Common%20Supersequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-common-supersequence/description/
 */

/**
 * @param {string} str1
 * @param {string} str2
 * @return {string}
 */
function shortestCommonSupersequence(str1, str2) {
    const m = str1.length;
    const n = str2.length;
    const f = new Array(m + 1).fill(0).map(()=>new Array(n + 1).fill(0));
    for(let i = 1; i <= m; ++i){
        for(let j = 1; j <= n; ++j){
            if (str1[i - 1] == str2[j - 1]) {
                f[i][j] = f[i - 1][j - 1] + 1;
            } else {
                f[i][j] = Math.max(f[i - 1][j], f[i][j - 1]);
            }
        }
    }
    let ans = [];
    let i = m;
    let j = n;
    while(i > 0 || j > 0){
        if (i === 0) {
            ans.push(str2[--j]);
        } else if (j === 0) {
            ans.push(str1[--i]);
        } else {
            if (f[i][j] === f[i - 1][j]) {
                ans.push(str1[--i]);
            } else if (f[i][j] === f[i][j - 1]) {
                ans.push(str2[--j]);
            } else {
                ans.push(str1[--i]);
                --j;
            }
        }
    }
    return ans.reverse().join('');
}
```

### Go

> 源码：[1092 Shortest Common Supersequence.go](./1092%20Shortest%20Common%20Supersequence.go)

```go
// @desc see:https://leetcode.com/problems/shortest-common-supersequence/description/

func shortestCommonSupersequence(str1 string, str2 string) string {
	m, n := len(str1), len(str2)
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			if str1[i-1] == str2[j-1] {
				f[i][j] = f[i-1][j-1] + 1
			} else {
				f[i][j] = max(f[i-1][j], f[i][j-1])
			}
		}
	}
	ans := []byte{}
	i, j := m, n
	for i > 0 || j > 0 {
		if i == 0 {
			j--
			ans = append(ans, str2[j])
		} else if j == 0 {
			i--
			ans = append(ans, str1[i])
		} else {
			if f[i][j] == f[i-1][j] {
				i--
				ans = append(ans, str1[i])
			} else if f[i][j] == f[i][j-1] {
				j--
				ans = append(ans, str2[j])
			} else {
				i, j = i-1, j-1
				ans = append(ans, str1[i])
			}
		}
	}
	for i, j = 0, len(ans)-1; i < j; i, j = i+1, j-1 {
		ans[i], ans[j] = ans[j], ans[i]
	}
	return string(ans)
}
```

### Rust

> 源码：[1092 Shortest Common Supersequence.rs](./1092%20Shortest%20Common%20Supersequence.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-common-supersequence/description/

impl Solution {
    pub fn shortest_common_supersequence(str1: String, str2: String) -> String {
        let rows = str1.len();
        let columns = str2.len();
        let mut cache = vec![0_u16; columns * (rows + 1)];
        let mut iter = cache.chunks_exact_mut(columns);
        let bottom_row = iter.next_back().unwrap();

        for (value, target) in (1..).zip(bottom_row.iter_mut().rev()) {
            *target = value;
        }

        let mut bottom_row = &*bottom_row;

        for (i, (targets, lhs)) in (0..).zip(iter.zip(str1.bytes()).rev()) {
            let mut bottom_right = i;
            let mut right = i + 1;

            for ((target, &bottom), rhs) in targets.iter_mut().zip(bottom_row).zip(str2.bytes()).rev() {
                *target = if lhs == rhs { bottom_right } else { right.min(bottom) } + 1;
                bottom_right = bottom;
                right = *target;
            }

            bottom_row = targets;
        }

        let str1 = str1.into_bytes();
        let str2 = str2.into_bytes();
        let length = cache[0];
        let mut result = String::with_capacity(usize::from(length));
        let mut i = 0;
        let mut j = 0;

        loop {
            let choice = match (str1.get(i), str2.get(j)) {
                (None, None) => break,
                (None, Some(&rhs)) => {
                    j += 1;

                    rhs
                }
                (Some(&lhs), None) => {
                    i += 1;

                    lhs
                }
                (Some(&lhs), Some(&rhs)) => {
                    if lhs == rhs {
                        i += 1;
                        j += 1;

                        lhs
                    } else if cache[columns * i + j + 1] < cache[columns * (i + 1) + j] {
                        j += 1;

                        rhs
                    } else {
                        i += 1;

                        lhs
                    }
                }
            };

            result.push(char::from(choice));
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1092](https://leetcode.cn/problems/shortest-common-supersequence/description/) · [LeetCode #1092](https://leetcode.com/problems/shortest-common-supersequence/description/)。
