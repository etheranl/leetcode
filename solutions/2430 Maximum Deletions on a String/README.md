# [2430. 对字母串可执行的最大删除数 (Maximum Deletions on a String)](https://leetcode.cn/problems/maximum-deletions-on-a-string/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`字符串匹配`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-deletions-on-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-deletions-on-a-string/description/) | 源码：[JavaScript](./2430%20Maximum%20Deletions%20on%20a%20String.js) · [Go](./2430%20Maximum%20Deletions%20on%20a%20String.go) · [Rust](./2430%20Maximum%20Deletions%20on%20a%20String.rs)

## 题目描述

<p>给你一个仅由小写英文字母组成的字符串 <code>s</code> 。在一步操作中，你可以：</p>

<ul>
	<li>删除 <strong>整个字符串</strong> <code>s</code> ，或者</li>
	<li>对于满足&nbsp;<code>1 &lt;= i &lt;= s.length / 2</code> 的任意 <code>i</code> ，如果 <code>s</code> 中的 <strong>前</strong> <code>i</code> 个字母和接下来的 <code>i</code> 个字母 <strong>相等</strong> ，删除 <strong>前</strong> <code>i</code> 个字母。</li>
</ul>

<p>例如，如果 <code>s = "ababc"</code> ，那么在一步操作中，你可以删除 <code>s</code> 的前两个字母得到 <code>"abc"</code> ，因为 <code>s</code> 的前两个字母和接下来的两个字母都等于 <code>"ab"</code> 。</p>

<p>返回删除 <code>s</code> 所需的最大操作数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abcabcdabc"
<strong>输出：</strong>2
<strong>解释：</strong>
- 删除前 3 个字母（"abc"），因为它们和接下来 3 个字母相等。现在，s = "abcdabc"。
- 删除全部字母。
一共用了 2 步操作，所以返回 2 。可以证明 2 是所需的最大操作数。
注意，在第二步操作中无法再次删除 "abc" ，因为 "abc" 的下一次出现并不是位于接下来的 3 个字母。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "aaabaab"
<strong>输出：</strong>4
<strong>解释：</strong>
- 删除第一个字母（"a"），因为它和接下来的字母相等。现在，s = "aabaab"。
- 删除前 3 个字母（"aab"），因为它们和接下来 3 个字母相等。现在，s = "aab"。 
- 删除第一个字母（"a"），因为它和接下来的字母相等。现在，s = "ab"。
- 删除全部字母。
一共用了 4 步操作，所以返回 4 。可以证明 4 是所需的最大操作数。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "aaaaa"
<strong>输出：</strong>5
<strong>解释：</strong>在每一步操作中，都可以仅删除 s 的第一个字母。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 4000</code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> $n \le 4000$，每次操作删去一段与其后紧邻相等的前缀。若搜索所有删法，状态可由剩余后缀的起点 $i$ 描述。从 $i$ 出发枚举长度 $j$，切片比较 $s[i:i+j]$ 与 $s[i+j:i+2j]$，相等则可转移到 $i+j$ 并多一次操作；也可一次删完全部，答案至少为 $1$。
>
> 对 $\textit{dfs}(i)$ 记忆化，比较代价与长度同阶，总时间 $O(n^2)$，对本题足够。

我们设计一个函数 $\textit{dfs}(i)$，表示删除 $s[i..]$ 所有字符所需的最大操作数，那么答案就是 $\textit{dfs}(0)$。

函数 $\textit{dfs}(i)$ 的计算过程如下：

- 如果 $i \geq n$，那么 $\textit{dfs}(i) = 0$，直接返回。
- 否则，我们枚举字符串的长度 $j$，其中 $1 \leq j \leq (n-1)/2$，如果 $s[i..i+j] = s[i+j..i+j+j]$，那么我们可以删除 $s[i..i+j]$，此时 $\textit{dfs}(i)=\max(\textit{dfs}(i), \textit{dfs}(i+j)+1)$。我们需要枚举所有的 $j$，求 $\textit{dfs}(i)$ 的最大值即可。

这里我们需要快速判断 $s[i..i+j]$ 与 $s[i+j..i+j+j]$ 是否相等，我们可以预处理出字符串 $s$ 的所有最长公共前缀，即 $g[i][j]$ 表示 $s[i..]$ 与 $s[j..]$ 的最长公共前缀的长度。这样我们就可以快速判断 $s[i..i+j]$ 与 $s[i+j..i+j+j]$ 是否相等，即 $g[i][i+j] \geq j$。

为了避免重复计算，我们可以使用记忆化搜索，用一个数组 $f$ 记录函数 $\textit{dfs}(i)$ 的值。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> With $n\le 4000$, an operation deletes a prefix that equals the next block of the same length. Search states collapse to the start $i$ of the remaining suffix. From $i$, try lengths $j$ and compare slices $s[i:i+j]$ and $s[i+j:i+2j]$; a match moves to $i+j$ with one extra deletion. Deleting everything at once is always legal, so the answer is at least $1$.
>
> Memoize $\textit{dfs}(i)$. Slice comparison is linear in $j$, and the total time $O(n^2)$ fits the limit.

We design a function $\textit{dfs}(i)$, which represents the maximum number of operations needed to delete all characters from $s[i..]$. The answer is $\textit{dfs}(0)$.

The calculation process of the function $\textit{dfs}(i)$ is as follows:

- If $i \geq n$, then $\textit{dfs}(i) = 0$, return directly.
- Otherwise, we enumerate the length of the string $j$, where $1 \leq j \leq (n-1)/2$. If $s[i..i+j] = s[i+j..i+j+j]$, we can delete $s[i..i+j]$, then $\textit{dfs}(i)=\max(\textit{dfs}(i), \textit{dfs}(i+j)+1)$. We need to enumerate all $j$ to find the maximum value of $\textit{dfs}(i)$.

Here we need to quickly determine whether $s[i..i+j]$ is equal to $s[i+j..i+j+j]$. We can preprocess all the longest common prefixes of string $s$, that is, $g[i][j]$ represents the length of the longest common prefix of $s[i..]$ and $s[j..]$. In this way, we can quickly determine whether $s[i..i+j]$ is equal to $s[i+j..i+j+j]$, that is, $g[i][i+j] \geq j$.

To avoid repeated calculations, we can use memoization search and use an array $f$ to record the value of the function $\textit{dfs}(i)$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["定义 dfs(i)：删完后缀 s[i..] 的最大操作数"]
    A --> B{"i == n 或记忆化数组 f[i] 已缓存?"}
    B -->|"是"| C(["返回 0 或缓存值 f[i]"])
    B -->|"否"| D["置 f[i] = 1，枚举前缀长度 j = 1..(n - i)/2"]
    D --> E{"s[i..i+j] 等于紧邻串 s[i+j..i+2j]?"}
    E -->|"是"| F["转移更新 f[i] = max(f[i], 1 + dfs(i + j))"]
    E -->|"否"| G["尝试下一长度 j"]
    F --> Z(["返回入口 dfs(0)"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2430 Maximum Deletions on a String.js](./2430%20Maximum%20Deletions%20on%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-deletions-on-a-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function deleteString(s) {
    const n = s.length;
    const f = new Array(n).fill(0);
    const dfs = (i)=>{
        if (i == n) {
            return 0;
        }
        if (f[i] > 0) {
            return f[i];
        }
        f[i] = 1;
        for(let j = 1; j <= n - i >> 1; ++j){
            if (s.slice(i, i + j) == s.slice(i + j, i + j + j)) {
                f[i] = Math.max(f[i], dfs(i + j) + 1);
            }
        }
        return f[i];
    };
    return dfs(0);
}
```

### Go

> 源码：[2430 Maximum Deletions on a String.go](./2430%20Maximum%20Deletions%20on%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/maximum-deletions-on-a-string/description/

func deleteString(s string) int {
	n := len(s)
	g := make([][]int, n+1)
	for i := range g {
		g[i] = make([]int, n+1)
	}
	for i := n - 1; i >= 0; i-- {
		for j := i + 1; j < n; j++ {
			if s[i] == s[j] {
				g[i][j] = g[i+1][j+1] + 1
			}
		}
	}
	f := make([]int, n)
	var dfs func(int) int
	dfs = func(i int) int {
		if i == n {
			return 0
		}
		if f[i] > 0 {
			return f[i]
		}
		f[i] = 1
		for j := 1; j <= (n-i)/2; j++ {
			if g[i][i+j] >= j {
				f[i] = max(f[i], dfs(i+j)+1)
			}
		}
		return f[i]
	}
	return dfs(0)
}
```

### Rust

> 源码：[2430 Maximum Deletions on a String.rs](./2430%20Maximum%20Deletions%20on%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-deletions-on-a-string/description/

impl Solution {
    pub fn delete_string(s: String) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2430](https://leetcode.cn/problems/maximum-deletions-on-a-string/description/) · [LeetCode #2430](https://leetcode.com/problems/maximum-deletions-on-a-string/description/)。
