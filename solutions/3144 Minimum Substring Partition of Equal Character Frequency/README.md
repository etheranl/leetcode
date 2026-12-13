# [3144. 分割字符频率相等的最少子字符串 (Minimum Substring Partition of Equal Character Frequency)](https://leetcode.cn/problems/minimum-substring-partition-of-equal-character-frequency/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`动态规划`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-substring-partition-of-equal-character-frequency/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-substring-partition-of-equal-character-frequency/description/) | 源码：[JavaScript](./3144%20Minimum%20Substring%20Partition%20of%20Equal%20Character%20Frequency.js) · [Go](./3144%20Minimum%20Substring%20Partition%20of%20Equal%20Character%20Frequency.go) · [Rust](./3144%20Minimum%20Substring%20Partition%20of%20Equal%20Character%20Frequency.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，你需要将它分割成一个或者更多的&nbsp;<strong>平衡</strong>&nbsp;子字符串。比方说，<code>s == "ababcc"</code>&nbsp;那么&nbsp;<code>("abab", "c", "c")</code>&nbsp;，<code>("ab", "abc", "c")</code>&nbsp;和&nbsp;<code>("ababcc")</code>&nbsp;都是合法分割，但是&nbsp;<code>("a", <strong>"bab"</strong>, "cc")</code>&nbsp;，<code>(<strong>"aba"</strong>, "bc", "c")</code>&nbsp;和&nbsp;<code>("ab", <strong>"abcc"</strong>)</code>&nbsp;不是，不平衡的子字符串用粗体表示。</p>

<p>请你返回 <code>s</code>&nbsp;<strong>最少</strong> 能分割成多少个平衡子字符串。</p>

<p><b>注意：</b>一个 <strong>平衡</strong>&nbsp;字符串指的是字符串中所有字符出现的次数都相同。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "fabccddg"</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<p>我们可以将 <code>s</code>&nbsp;分割成 3 个子字符串：<code>("fab, "ccdd", "g")</code>&nbsp;或者&nbsp;<code>("fabc", "cd", "dg")</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "abababaccddb"</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>我们可以将&nbsp;<code>s</code>&nbsp;分割成 2 个子字符串：<code>("abab", "abaccddb")</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索 + 哈希表

> **思考**
>
> 要把 $s$ 切成尽量少的平衡子串，即每段内各字符出现次数相等。枚举全部切法是指数级的， $n\le 1000$ 允许平方转移。
>
> 从位置 $i$ 出发，向右扩展 $j$ 时可用频次表判断当前段是否平衡：若出现次数的种类数为 $1$，则该段可切。最优子结构只依赖起点。
>
> 因此记忆化 $\textit{dfs}(i)$：维护 $\textit{cnt}$ 与 $\textit{freq}$，每当 $\textit{freq}$ 仅含一种次数就用 $1+\textit{dfs}(j+1)$ 更新。空后缀返回 $0$。

我们设计一个函数 $\textit{dfs}(i)$，表示从字符串 $s[i]$ 开始分割的最少子字符串数量。那么答案就是 $\textit{dfs}(0)$。

函数 $\textit{dfs}(i)$ 的计算过程如下：

如果 $i \geq n$，表示已经处理完了所有字符，返回 $0$。

否则，我们维护一个哈希表 $\textit{cnt}$，表示当前子字符串中每个字符出现的次数。另外，我们还维护一个哈希表 $\textit{freq}$，表示每个字符出现的次数的频率。

然后我们枚举 $j$ 从 $i$ 到 $n-1$，表示当前子字符串的结束位置。对于每个 $j$，我们更新 $\textit{cnt}$ 和 $\textit{freq}$，然后判断 $\textit{freq}$ 的大小是否为 $1$，如果是的话，我们可以从 $j+1$ 开始分割，此时答案为 $1 + \textit{dfs}(j+1)$，我们取所有 $j$ 中答案的最小值作为函数的返回值。

为了避免重复计算，我们使用记忆化搜索。

时间复杂度 $O(n^2)$，空间复杂度 $O(n|\Sigma|)$。其中 $n$ 为字符串 $s$ 的长度，而 $|\Sigma|$ 表示字符集的大小，本题中 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Memoized Search + Hash Table

> **Thinking**
>
> $s$ must be split into as few balanced pieces as possible, each with equal character frequencies. Full partitions are exponential; $n\le 1000$ allows quadratic DP.
>
> From index $i$, extending $j$ can test balance with frequency maps: a piece is legal when only one frequency remains. The optimum depends only on the start index.
>
> Memoize $\textit{dfs}(i)$: maintain $\textit{cnt}$ and $\textit{freq}$, and when $\textit{freq}$ has size $1$ take $1+\textit{dfs}(j+1)$. The empty suffix returns $0$.

We design a function $\textit{dfs}(i)$, which represents the minimum number of substrings starting from $s[i]$. The answer is $\textit{dfs}(0)$.

The calculation process of the function $\textit{dfs}(i)$ is as follows:

If $i \geq n$, it means all characters have been processed, so return $0$.

Otherwise, we maintain a hash table $\textit{cnt}$ to represent the frequency of each character in the current substring. Additionally, we maintain a hash table $\textit{freq}$ to represent the frequency of each character's occurrence count.

Then we enumerate $j$ from $i$ to $n-1$, representing the end position of the current substring. For each $j$, we update $\textit{cnt}$ and $\textit{freq}$, then check if the size of $\textit{freq}$ is $1$. If it is, we can split from $j+1$, and the answer is $1 + \textit{dfs}(j+1)$. We take the minimum answer among all $j$ as the return value of the function.

To avoid repeated calculations, we use memoized search.

The time complexity is $O(n^2)$, and the space complexity is $O(n|\Sigma|)$, where $n$ is the length of the string $s$, and $|\Sigma|$ represents the size of the character set, which is $26$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["定义记忆化搜索 dfs(i) 求后缀最少分割"]
    A --> B["从 j = i 向右扩展并用 cnt 与 freq 维护频次种类"]
    B --> C{"当前段频次种类数 freq.size 等于 1?"}
    C -->|"是"| D["当前段平衡, 用 1 + dfs(j+1) 更新最优解"]
    C -->|"否"| E["继续向右扩展 j"]
    D --> E
    E --> Z(["返回记忆化结果 dfs(0)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3144 Minimum Substring Partition of Equal Character Frequency.js](./3144%20Minimum%20Substring%20Partition%20of%20Equal%20Character%20Frequency.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-substring-partition-of-equal-character-frequency/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minimumSubstringsInPartition(s) {
    const n = s.length;
    const f = Array(n).fill(-1);
    const dfs = (i)=>{
        if (i >= n) {
            return 0;
        }
        if (f[i] !== -1) {
            return f[i];
        }
        const cnt = new Map();
        const freq = new Map();
        f[i] = n - i;
        for(let j = i; j < n; ++j){
            const k = s.charCodeAt(j) - 97;
            if (freq.has(cnt.get(k))) {
                freq.set(cnt.get(k), freq.get(cnt.get(k)) - 1);
                if (freq.get(cnt.get(k)) === 0) {
                    freq.delete(cnt.get(k));
                }
            }
            cnt.set(k, (cnt.get(k) || 0) + 1);
            freq.set(cnt.get(k), (freq.get(cnt.get(k)) || 0) + 1);
            if (freq.size === 1) {
                f[i] = Math.min(f[i], 1 + dfs(j + 1));
            }
        }
        return f[i];
    };
    return dfs(0);
}
```

### Go

> 源码：[3144 Minimum Substring Partition of Equal Character Frequency.go](./3144%20Minimum%20Substring%20Partition%20of%20Equal%20Character%20Frequency.go)

```go
// @desc see:https://leetcode.com/problems/minimum-substring-partition-of-equal-character-frequency/description/

func minimumSubstringsInPartition(s string) int {
	n := len(s)
	f := make([]int, n)
	for i := range f {
		f[i] = -1
	}
	var dfs func(int) int
	dfs = func(i int) int {
		if i >= n {
			return 0
		}
		if f[i] != -1 {
			return f[i]
		}
		cnt := [26]int{}
		freq := map[int]int{}
		f[i] = n - i
		for j := i; j < n; j++ {
			k := int(s[j] - 'a')
			if cnt[k] > 0 {
				freq[cnt[k]]--
				if freq[cnt[k]] == 0 {
					delete(freq, cnt[k])
				}
			}
			cnt[k]++
			freq[cnt[k]]++
			if len(freq) == 1 {
				f[i] = min(f[i], 1+dfs(j+1))
			}
		}
		return f[i]
	}
	return dfs(0)
}
```

### Rust

> 源码：[3144 Minimum Substring Partition of Equal Character Frequency.rs](./3144%20Minimum%20Substring%20Partition%20of%20Equal%20Character%20Frequency.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-substring-partition-of-equal-character-frequency/description/

impl Solution {
    pub fn minimum_substrings_in_partition(s: String) -> i32 {
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut dp = vec![i32::MAX; n + 1];
        dp[n] = 0;

        for i in (0..n).rev() {
            let mut cnt = [0usize; 26];
            let mut distinct = 0usize;
            let mut max_freq = 0usize;
            for j in i..n {
                let c = (bytes[j] - b'a') as usize;
                if cnt[c] == 0 {
                    distinct += 1;
                }
                cnt[c] += 1;
                max_freq = max_freq.max(cnt[c]);
                if distinct * max_freq == j - i + 1 {
                    dp[i] = dp[i].min(1 + dp[j + 1]);
                }
            }
        }
        dp[0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3144](https://leetcode.cn/problems/minimum-substring-partition-of-equal-character-frequency/description/) · [LeetCode #3144](https://leetcode.com/problems/minimum-substring-partition-of-equal-character-frequency/description/)。
