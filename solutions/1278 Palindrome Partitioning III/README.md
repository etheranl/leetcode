# [1278. 分割回文串 III (Palindrome Partitioning III)](https://leetcode.cn/problems/palindrome-partitioning-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/palindrome-partitioning-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/palindrome-partitioning-iii/description/) | 源码：[JavaScript](./1278%20Palindrome%20Partitioning%20III.js) · [Go](./1278%20Palindrome%20Partitioning%20III.go) · [Rust](./1278%20Palindrome%20Partitioning%20III.rs)

## 题目描述

<p>给你一个由小写字母组成的字符串&nbsp;<code>s</code>，和一个整数&nbsp;<code>k</code>。</p>

<p>请你按下面的要求分割字符串：</p>

<ul>
	<li>首先，你可以将&nbsp;<code>s</code>&nbsp;中的部分字符修改为其他的小写英文字母。</li>
	<li>接着，你需要把&nbsp;<code>s</code>&nbsp;分割成&nbsp;<code>k</code>&nbsp;个非空且不相交的子串，并且每个子串都是回文串。</li>
</ul>

<p>请返回以这种方式分割字符串所需修改的最少字符数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = &quot;abc&quot;, k = 2
<strong>输出：</strong>1
<strong>解释：</strong>你可以把字符串分割成 &quot;ab&quot; 和 &quot;c&quot;，并修改 &quot;ab&quot; 中的 1 个字符，将它变成回文串。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = &quot;aabbc&quot;, k = 3
<strong>输出：</strong>0
<strong>解释：</strong>你可以把字符串分割成 &quot;aa&quot;、&quot;bb&quot; 和 &quot;c&quot;，它们都是回文串。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = &quot;leetcode&quot;, k = 8
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code>&nbsp;中只含有小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 把串分成 $k$ 段并使各段成为回文的修改次数最少。 $n \le 100$，适合 DP。一段改成回文的费用可预处理：两端不同则加一，再加内段费用。
>
> $f[i][j]$ 为前 $i$ 个字符分成 $j$ 段的最少修改，枚举上一段结尾 $h$，加上 $g[h][i-1]$。预处理 $O(n^2)$，转移 $O(n^2 k)$。

我们定义 $f[i][j]$ 表示将字符串 $s$ 的前 $i$ 个字符分割成 $j$ 个回文串所需要的最少修改次数，我们假定 $i$ 下标从 $1$ 开始，答案为 $f[n][k]$。

对于 $f[i][j]$，我们可以枚举第 $j-1$ 个回文串的最后一个字符的位置 $h$，那么 $f[i][j]$ 就等于 $f[h][j-1] + g[h][i-1]$ 的较小值，其中 $g[h][i-1]$ 表示将字符串 $s[h..i-1]$ 变成回文串所需要的最少修改次数（这一部分我们可以通过预处理得到，时间复杂度 $O(n^2)$）。

时间复杂度 $O(n^2k)$，空间复杂度 $O(n(n + k))$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> We split the string into $k$ palindromes with the fewest changes. $n \le 100$ suits DP. The cost to make a segment a palindrome is precomputed: one if the ends differ, plus the inner cost.
>
> $f[i][j]$ is the fewest changes to split the first $i$ characters into $j$ parts; we try the previous part's end $h$ and add $g[h][i-1]$. Precompute in $O(n^2)$; transitions in $O(n^2 k)$.

We define $f[i][j]$ to represent the minimum number of changes needed to partition the first $i$ characters of the string $s$ into $j$ palindromic substrings. We assume the index $i$ starts from 1, and the answer is $f[n][k]$.

For $f[i][j]$, we can enumerate the position $h$ of the last character of the $(j-1)$-th palindromic substring. Then $f[i][j]$ is equal to the minimum value of $f[h][j-1] + g[h][i-1]$, where $g[h][i-1]$ represents the minimum number of changes needed to turn the substring $s[h..i-1]$ into a palindrome (this part can be preprocessed with a time complexity of $O(n^2)$).

The time complexity is $O(n^2k)$, and the space complexity is $O(n(n + k))$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与段数 k"]) --> A["预处理 g[i][j]: 子串改回文最少次数"]
    A --> B["定义 f[i][j]: 前 i 字符分 j 段代价"]
    B --> C["枚举前 i 字符与段数 j=1..k"]
    C --> D["枚举切分点 h, 转移 f[i][j]=min(f[h][j-1]+g[h][i-1])"]
    D --> Z(["返回 f[n][k]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1278 Palindrome Partitioning III.js](./1278%20Palindrome%20Partitioning%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/palindrome-partitioning-iii/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function palindromePartition(s, k) {
    const n = s.length;
    const g = Array.from({
        length: n
    }, ()=>Array(n).fill(0));
    for(let i = n - 1; i >= 0; i--){
        for(let j = i + 1; j < n; j++){
            g[i][j] = s[i] !== s[j] ? 1 : 0;
            if (i + 1 < j) {
                g[i][j] += g[i + 1][j - 1];
            }
        }
    }
    const f = Array.from({
        length: n + 1
    }, ()=>Array(k + 1).fill(0));
    for(let i = 1; i <= n; i++){
        for(let j = 1; j <= Math.min(i, k); j++){
            if (j === 1) {
                f[i][j] = g[0][i - 1];
            } else {
                f[i][j] = 1 << 30;
                for(let h = j - 1; h < i; h++){
                    f[i][j] = Math.min(f[i][j], f[h][j - 1] + g[h][i - 1]);
                }
            }
        }
    }
    return f[n][k];
}
```

### Go

> 源码：[1278 Palindrome Partitioning III.go](./1278%20Palindrome%20Partitioning%20III.go)

```go
// @desc see:https://leetcode.com/problems/palindrome-partitioning-iii/description/

func palindromePartition(s string, k int) int {
	n := len(s)
	g := make([][]int, n)
	for i := range g {
		g[i] = make([]int, n)
	}
	for i := n - 1; i >= 0; i-- {
		for j := 1; j < n; j++ {
			if s[i] != s[j] {
				g[i][j] = 1
			}
			if i+1 < j {
				g[i][j] += g[i+1][j-1]
			}
		}
	}
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, k+1)
	}
	for i := 1; i <= n; i++ {
		for j := 1; j <= min(i, k); j++ {
			if j == 1 {
				f[i][j] = g[0][i-1]
			} else {
				f[i][j] = 100000
				for h := j - 1; h < i; h++ {
					f[i][j] = min(f[i][j], f[h][j-1]+g[h][i-1])
				}
			}
		}
	}
	return f[n][k]
}
```

### Rust

> 源码：[1278 Palindrome Partitioning III.rs](./1278%20Palindrome%20Partitioning%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/palindrome-partitioning-iii/description/

impl Solution {
    pub fn palindrome_partition(s: String, k: i32) -> i32 {
        let n = s.len();
        let s: Vec<char> = s.chars().collect();
        let mut g = vec![vec![0; n]; n];

        for i in (0..n).rev() {
            for j in i + 1..n {
                g[i][j] = if s[i] != s[j] { 1 } else { 0 };
                if i + 1 < j {
                    g[i][j] += g[i + 1][j - 1];
                }
            }
        }

        let mut f = vec![vec![0; (k + 1) as usize]; n + 1];
        let inf = i32::MAX;

        for i in 1..=n {
            for j in 1..=i.min(k as usize) {
                if j == 1 {
                    f[i][j] = g[0][i - 1];
                } else {
                    f[i][j] = inf;
                    for h in (j - 1)..i {
                        f[i][j] = f[i][j].min(f[h][j - 1] + g[h][i - 1]);
                    }
                }
            }
        }

        f[n][k as usize]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1278](https://leetcode.cn/problems/palindrome-partitioning-iii/description/) · [LeetCode #1278](https://leetcode.com/problems/palindrome-partitioning-iii/description/)。
