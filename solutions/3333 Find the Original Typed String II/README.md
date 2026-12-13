# [3333. 找到初始输入字符串 II (Find the Original Typed String II)](https://leetcode.cn/problems/find-the-original-typed-string-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-original-typed-string-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-original-typed-string-ii/description/) | 源码：[JavaScript](./3333%20Find%20the%20Original%20Typed%20String%20II.js) · [Go](./3333%20Find%20the%20Original%20Typed%20String%20II.go) · [Rust](./3333%20Find%20the%20Original%20Typed%20String%20II.rs)

## 题目描述

<p>Alice 正在她的电脑上输入一个字符串。但是她打字技术比较笨拙，她&nbsp;<strong>可能</strong>&nbsp;在一个按键上按太久，导致一个字符被输入&nbsp;<strong>多次</strong>&nbsp;。</p>

<p>给你一个字符串&nbsp;<code>word</code>&nbsp;，它表示&nbsp;<strong>最终</strong>&nbsp;显示在 Alice 显示屏上的结果。同时给你一个&nbsp;<strong>正</strong>&nbsp;整数&nbsp;<code>k</code>&nbsp;，表示一开始 Alice 输入字符串的长度&nbsp;<strong>至少</strong>&nbsp;为&nbsp;<code>k</code>&nbsp;。</p>

<p>请你返回 Alice 一开始可能想要输入字符串的总方案数。</p>

<p>由于答案可能很大，请你将它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>word = "aabbccdd", k = 7</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><strong>解释：</strong></p>

<p>可能的字符串包括：<code>"aabbccdd"</code>&nbsp;，<code>"aabbccd"</code>&nbsp;，<code>"aabbcdd"</code>&nbsp;，<code>"aabccdd"</code>&nbsp;和&nbsp;<code>"abbccdd"</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>word = "aabbccdd", k = 8</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p>唯一可能的字符串是&nbsp;<code>"aabbccdd"</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>word = "aaabbb", k = 3</span></p>

<p><span class="example-io"><b>输出：</b>8</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>word</code>&nbsp;只包含小写英文字母。</li>
	<li><code>1 &lt;= k &lt;= 2000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 前缀和

> **思考**
>
> 每组连续相同字符至少保留 $1$ 个，总长至少为 $k$。 $n \le 5 \times 10^5$ 且 $k \le 2000$，不能枚举每组取值，宜把「长度 $\ge k$」拆成「无限制方案 $a$」减去「长度 $< k$ 的方案 $b$」。
>
> 每组先强制选 $1$ 个， $a$ 为各组长度之积；剩余可选个数写入 $\textit{nums}$，并把 $k$ 减去组数。若此时 $k < 1$，则 $a$ 即为答案。
>
> $f[i][j]$ 表示前 $i$ 组额外再选 $j$ 个的方案。转移是一段连续和，用前缀和优化到 $O(k)$。 $b$ 为最后一行不足 $k$ 的和， $a-b$ 即所求。

长度至少为 $k$，可以拆分成两个子问题：

- 长度不限制，那么每一组连续相同字符的长度都可以选择 $1$ 到该组长度的任意一个字符，假设方案数为 $a$。
- 长度小于 $k$，假设方案数为 $b$。

那么最终的方案数为 $a - b$。

我们可以将字符串 $\textit{word}$ 中连续相同的字符分组，由于每组至少选择一个字符，因此，如果一组剩余可选字符大于 $0$，我们将其加入到一个数组 $\textit{nums}$ 中。初始选完每一组之后，我们更新剩余的可选字符数 $k$。

如果 $k < 1$，说明选择每一组的一个字符后，已经满足长度至少为 $k$ 的要求，此时答案为 $a$。

否则，我们需要计算 $b$ 的值。我们使用一个二维数组 $f$，其中 $f[i][j]$ 表示前 $i$ 组字符中，选择 $j$ 个字符的方案数。初始时 $f[0][0] = 1$，表示没有字符时，选择 $0$ 个字符的方案数为 $1$。那么 $b = \sum_{j=0}^{k-1} f[m][j]$，其中 $m$ 为 $\textit{nums}$ 的长度。答案为 $a - b$。

考虑 $f[i][j]$ 的转移方程。对于第 $i$ 组字符，假设其剩余长度为 $x$，对于每个 $j$，我们可以枚举选择该组的字符数 $l$，那么 $l \in [0, \min(x, j)]$。此时， $f[i][j]$ 可以由 $f[i-1][j-l]$ 转移而来。我们可以使用前缀和来优化这个转移过程。

时间复杂度 $O(n + k^2)$，空间复杂度 $O(k^2)$。其中 $n$ 为字符串 $\textit{word}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Prefix Sum

> **Thinking**
>
> Each run keeps at least one character and the total length must be at least $k$. With $n \le 5 \times 10^5$ and $k \le 2000$ we write “length at least $k$” as unrestricted ways $a$ minus ways of length less than $k$.
>
> Force one character from every run so $a$ is the product of run lengths; leftover capacities go into $\textit{nums}$ and $k$ decreases by the number of runs. If $k < 1$, every choice already meets the limit.
>
> $f[i][j]$ is the number of ways to spend $j$ extra picks on the first $i$ runs. The transition is a range sum, so prefix sums make it $O(k)$. $b$ is the last row below $k$, and $a-b$ is the answer.

For the constraint that the length is at least $k$, we can split it into two subproblems:

- Without length restriction, for each group of consecutive identical characters, we can choose any number from $1$ to the length of the group. Let the number of ways be $a$.
- For length less than $k$, let the number of ways be $b$.

Thus, the final answer is $a - b$.

We can group consecutive identical characters in the string $\textit{word}$. Since at least one character must be chosen from each group, if a group has more than $0$ remaining selectable characters, we add it to an array $\textit{nums}$. After initially selecting one character from each group, we update the remaining required character count $k$.

If $k < 1$, it means that after selecting one character from each group, the requirement of length at least $k$ is already satisfied, so the answer is $a$.

Otherwise, we need to calculate the value of $b$. We use a 2D array $f$, where $f[i][j]$ represents the number of ways to select $j$ characters from the first $i$ groups. Initially, $f[0][0] = 1$, meaning there is $1$ way to select $0$ characters from $0$ groups. Then $b = \sum_{j=0}^{k-1} f[m][j]$, where $m$ is the length of $\textit{nums}$. The answer is $a - b$.

Consider the transition equation for $f[i][j]$. For the $i$-th group of characters, suppose its remaining length is $x$. For each $j$, we can enumerate the number of characters $l$ chosen from this group, where $l \in [0, \min(x, j)]$. Then, $f[i][j]$ can be transferred from $f[i-1][j-l]$. We can use prefix sums to optimize this transition.

The time complexity is $O(n + k^2)$, and the space complexity is $O(k^2)$, where $n$ is the length of the string $\textit{word}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长按串 word 与最小长度 k"]) --> A["合并相邻相同字符，计算各段总方案乘积 ans，k 减去段数"]
    A --> B["将每段可额外多选的上限 (len - 1) 存入数组 nums"]
    B --> C{"k ≤ 0 已必定满足长度?"}
    C -->|"是"| Z1(["直接返回总方案数 ans"])
    C -->|"否"| D["前缀和优化 DP 求额外选少于 k 个的非法方案数"]
    D --> E["用总方案 ans 减去非法方案 f[k - 1] 并取模"]
    E --> Z2(["返回合法原串方案数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3333 Find the Original Typed String II.js](./3333%20Find%20the%20Original%20Typed%20String%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-original-typed-string-ii/description/
 */

/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
function possibleStringCount(word, k) {
    const mod = 1_000_000_007;
    const nums = [];
    let ans = 1;
    let cur = 0;
    const n = word.length;
    for(let i = 0; i < n; i++){
        cur++;
        if (i === n - 1 || word[i] !== word[i + 1]) {
            if (cur > 1) {
                if (k > 0) {
                    nums.push(cur - 1);
                }
                ans = ans * cur % mod;
            }
            cur = 0;
            k--;
        }
    }
    if (k < 1) {
        return ans;
    }
    const m = nums.length;
    const f = Array.from({
        length: m + 1
    }, ()=>Array(k).fill(0));
    f[0][0] = 1;
    for(let i = 1; i <= m; i++){
        const x = nums[i - 1];
        const s = Array(k + 1).fill(0);
        for(let j = 0; j < k; j++){
            s[j + 1] = (s[j] + f[i - 1][j]) % mod;
        }
        for(let j = 0; j < k; j++){
            const l = Math.max(0, j - x);
            f[i][j] = (s[j + 1] - s[l] + mod) % mod;
        }
    }
    let sum = 0;
    for(let j = 0; j < k; j++){
        sum = (sum + f[m][j]) % mod;
    }
    return (ans - sum + mod) % mod;
}
```

### Go

> 源码：[3333 Find the Original Typed String II.go](./3333%20Find%20the%20Original%20Typed%20String%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-the-original-typed-string-ii/description/

func possibleStringCount(word string, k int) int {
	const mod = 1_000_000_007
	nums := []int{}
	ans := 1
	cur := 0
	n := len(word)

	for i := 0; i < n; i++ {
		cur++
		if i == n-1 || word[i] != word[i+1] {
			if cur > 1 {
				if k > 0 {
					nums = append(nums, cur-1)
				}
				ans = ans * cur % mod
			}
			cur = 0
			k--
		}
	}

	if k < 1 {
		return ans
	}

	m := len(nums)
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, k)
	}
	f[0][0] = 1

	for i := 1; i <= m; i++ {
		x := nums[i-1]
		s := make([]int, k+1)
		for j := 0; j < k; j++ {
			s[j+1] = (s[j] + f[i-1][j]) % mod
		}
		for j := 0; j < k; j++ {
			l := j - x
			if l < 0 {
				l = 0
			}
			f[i][j] = (s[j+1] - s[l] + mod) % mod
		}
	}

	sum := 0
	for j := 0; j < k; j++ {
		sum = (sum + f[m][j]) % mod
	}

	return (ans - sum + mod) % mod
}
```

### Rust

> 源码：[3333 Find the Original Typed String II.rs](./3333%20Find%20the%20Original%20Typed%20String%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-original-typed-string-ii/description/

impl Solution {
    pub fn possible_string_count(word: String, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let word = word.as_bytes();
        let n = word.len();
        let mut k = k as isize;
        let mut nums = Vec::new();
        let mut ans = 1i64;
        let mut cur = 0usize;

        for i in 0..n {
            cur += 1;
            if i == n - 1 || word[i] != word[i + 1] {
                if cur > 1 {
                    if k > 0 {
                        nums.push(cur - 1);
                    }
                    ans = ans * (cur as i64) % MOD;
                }
                cur = 0;
                k -= 1;
            }
        }

        if k < 1 {
            return ans as i32;
        }

        let k = k as usize;
        let mut f = vec![0i64; k];
        f[0] = 1;
        let mut s = vec![0i64; k + 1];

        for x in nums {
            for j in 0..k {
                s[j + 1] = (s[j] + f[j]) % MOD;
            }
            for j in 0..k {
                let l = j.saturating_sub(x);
                f[j] = (s[j + 1] - s[l] + MOD) % MOD;
            }
        }

        let sum: i64 = f.iter().fold(0i64, |acc, &v| (acc + v) % MOD);
        ((ans - sum + MOD) % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3333](https://leetcode.cn/problems/find-the-original-typed-string-ii/description/) · [LeetCode #3333](https://leetcode.com/problems/find-the-original-typed-string-ii/description/)。
