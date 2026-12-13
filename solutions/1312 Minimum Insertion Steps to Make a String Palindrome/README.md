# [1312. 让字符串成为回文串的最少插入次数 (Minimum Insertion Steps to Make a String Palindrome)](https://leetcode.cn/problems/minimum-insertion-steps-to-make-a-string-palindrome/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-insertion-steps-to-make-a-string-palindrome/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/description/) | 源码：[JavaScript](./1312%20Minimum%20Insertion%20Steps%20to%20Make%20a%20String%20Palindrome.js) · [Go](./1312%20Minimum%20Insertion%20Steps%20to%20Make%20a%20String%20Palindrome.go) · [Rust](./1312%20Minimum%20Insertion%20Steps%20to%20Make%20a%20String%20Palindrome.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，每一次操作你都可以在字符串的任意位置插入任意字符。</p>

<p>请你返回让&nbsp;<code>s</code>&nbsp;成为回文串的&nbsp;<strong>最少操作次数</strong>&nbsp;。</p>

<p>「回文串」是正读和反读都相同的字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "zzazz"
<strong>输出：</strong>0
<strong>解释：</strong>字符串 "zzazz" 已经是回文串了，所以不需要做任何插入操作。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "mbadm"
<strong>输出：</strong>2
<strong>解释：</strong>字符串可变为 "mbdadbm" 或者 "mdbabdm" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "leetcode"
<strong>输出：</strong>5
<strong>解释：</strong>插入 5 个字符后字符串变为 "leetcodocteel" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 500</code></li>
	<li><code>s</code>&nbsp;中所有字符都是小写字母。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 把 $s$ 变成回文的最少插入次数。枚举所有插入方案， $n \le 500$，状态空间过大。子问题由左右端点决定：若 $s[i]=s[j]$，只需处理开区间；否则在左侧或右侧插入一个与对端相同的字符，取两者较小者再加一。
>
> 区间互相重叠，同一 $(i,j)$ 会被反复问到。记忆化 $\textit{dfs}(i,j)$ 后每个区间只算一次，复杂度 $O(n^2)$。

我们设计一个函数 $\textit{dfs}(i, j)$，表示将字符串 $s[i..j]$ 变成回文串所需要的最少操作次数。那么答案就是 $\textit{dfs}(0, n - 1)$。

函数 $\textit{dfs}(i, j)$ 的计算过程如下：

如果 $i \geq j$，此时无需插入任何字符，我们直接返回 $0$。

否则，我们判断 $s[i]$ 与 $s[j]$ 是否相等，如果 $s[i]=s[j]$，那么我们只需要将 $s[i+1..j-1]$ 变成回文串，那么我们返回 $\textit{dfs}(i + 1, j - 1)$。否则，我们可以在 $s[i]$ 的左侧或者 $s[j]$ 的右侧插入一个与另一侧相同的字符，那么 $\textit{dfs}(i, j) = \min(\textit{dfs}(i + 1, j), \textit{dfs}(i, j - 1)) + 1$。

为了避免重复计算，我们可以使用记忆化搜索，即使用哈希表或者数组来存储已经计算过的函数值。

最后，我们返回 $\textit{dfs}(0, n - 1)$ 即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We want the fewest insertions that make $s$ a palindrome. Enumerating insertion plans is hopeless for $n \le 500$. A subproblem is an interval: matching ends reduce to the open interval; otherwise we insert a copy of one end beside the other and take the cheaper side plus one.
>
> Intervals overlap, so the same $(i,j)$ is asked many times. Memoizing $\textit{dfs}(i,j)$ evaluates each interval once, in $O(n^2)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["定义 dp[i][j]: s[i..j] 变回文最少插入"]
    A --> B["按长度 len 从 2 到 n 枚举区间 [i, j]"]
    B --> C{"s[i] = s[j]?"}
    C -->|"是"| D["dp[i][j] = dp[i+1][j-1]"]
    C -->|"否"| E["dp[i][j] = min(dp[i+1][j], dp[i][j-1]) + 1"]
    D --> F{"枚举完所有区间?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 dp[0][n-1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1312 Minimum Insertion Steps to Make a String Palindrome.js](./1312%20Minimum%20Insertion%20Steps%20to%20Make%20a%20String%20Palindrome.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var minInsertions = function(s) {
  const n = s.length;
  const dp = new Array(n).fill().map(() => new Array(n).fill(0));

  for (let len = 2; len <= n; len++) {
    for (let start = 0; start + len <= n; start++) {
      const end = start + len - 1;
      dp[start][end] = s[start] === s[end]
        ? dp[start + 1][end - 1]
        : Math.min(dp[start + 1][end], dp[start][end - 1]) + 1;
    }
  }

  return dp[0][n - 1];
};
```

### Go

> 源码：[1312 Minimum Insertion Steps to Make a String Palindrome.go](./1312%20Minimum%20Insertion%20Steps%20to%20Make%20a%20String%20Palindrome.go)

```go
// @desc see:https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/description/

func minInsertions(s string) int {
	n := len(s)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, n)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i >= j {
			return 0
		}
		if f[i][j] != -1 {
			return f[i][j]
		}
		ans := 1 << 30
		if s[i] == s[j] {
			ans = dfs(i+1, j-1)
		} else {
			ans = min(dfs(i+1, j), dfs(i, j-1)) + 1
		}
		f[i][j] = ans
		return ans
	}
	return dfs(0, n-1)
}
```

### Rust

> 源码：[1312 Minimum Insertion Steps to Make a String Palindrome.rs](./1312%20Minimum%20Insertion%20Steps%20to%20Make%20a%20String%20Palindrome.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/description/

impl Solution {
    pub fn min_insertions(s: String) -> i32 {
        let s = s.into_bytes();
        let n = s.len();
        let mut buffer = vec![0_u32; n * 3];
        let (mut cache_1, rest) = buffer.split_at_mut(n);
        let (mut cache_2, mut temp) = rest.split_at_mut(n);

        for length in 2..=n {
            for (start, (target, is_same)) in temp
                .iter_mut()
                .zip(s.iter().zip(&s[length - 1..]).map(|(lhs, rhs)| lhs == rhs))
                .enumerate()
            {
                *target = if is_same {
                    cache_1[start + 1]
                } else {
                    cache_2[start].min(cache_2[start + 1]) + 1
                };
            }

            let swap = cache_1;

            cache_1 = cache_2;
            cache_2 = temp;
            temp = swap;
        }

        cache_2[0] as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1312](https://leetcode.cn/problems/minimum-insertion-steps-to-make-a-string-palindrome/description/) · [LeetCode #1312](https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/description/)。
