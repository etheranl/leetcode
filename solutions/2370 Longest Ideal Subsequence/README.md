# [2370. 最长理想子序列 (Longest Ideal Subsequence)](https://leetcode.cn/problems/longest-ideal-subsequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-ideal-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-ideal-subsequence/description/) | 源码：[JavaScript](./2370%20Longest%20Ideal%20Subsequence.js) · [Go](./2370%20Longest%20Ideal%20Subsequence.go) · [Rust](./2370%20Longest%20Ideal%20Subsequence.rs)

## 题目描述

<p>给你一个由小写字母组成的字符串 <code>s</code> ，和一个整数 <code>k</code> 。如果满足下述条件，则可以将字符串 <code>t</code> 视作是 <strong>理想字符串</strong> ：</p>

<ul>
	<li><code>t</code> 是字符串 <code>s</code> 的一个子序列。</li>
	<li><code>t</code> 中每两个 <strong>相邻</strong> 字母在字母表中位次的绝对差值小于或等于 <code>k</code> 。</li>
</ul>

<p>返回 <strong>最长</strong> 理想字符串的长度。</p>

<p>字符串的子序列同样是一个字符串，并且子序列还满足：可以经由其他字符串删除某些字符（也可以不删除）但不改变剩余字符的顺序得到。</p>

<p><strong>注意：</strong>字母表顺序不会循环。例如，<code>'a'</code> 和 <code>'z'</code> 在字母表中位次的绝对差值是 <code>25</code> ，而不是 <code>1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "acfgbd", k = 2
<strong>输出：</strong>4
<strong>解释：</strong>最长理想字符串是 "acbd" 。该字符串长度为 4 ，所以返回 4 。
注意 "acfgbd" 不是理想字符串，因为 'c' 和 'f' 的字母表位次差值为 3 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abcd", k = 3
<strong>输出：</strong>4
<strong>解释：</strong>最长理想字符串是 "abcd" ，该字符串长度为 4 ，所以返回 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= 25</code></li>
	<li><code>s</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 子序列相邻字母距离不超过 $k$。 $n \le 10^5$，枚举子序列不可行。以某位置结尾的最长长度，只依赖此前字母在 $[s[i]-k,s[i]+k]$ 内的最优。
>
> 令 $dp[i]$ 为以 $i$ 结尾的答案，哈希表记下每个字母最近一次出现。对字母表中合法前驱取 $dp$ 最大值加一。字母仅 $26$ 个。

设 $dp[i]$ 表示以字符 $s[i]$ 结尾的最长理想子序列的长度，利用哈希表 $d$ 记录每个字符最新出现的位置。初始时 $dp[0]=1$, $d[s[0]]=0$。

在 $[1,..n-1]$ 范围内的每个字符 $s[i]$，获取它所有前一个合法字符的位置 $j$，那么 $dp[i]=\max(dp[i], dp[j]+1)$。

答案为 $dp$ 中的最大值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Adjacent letters in the subsequence may differ by at most $k$. $n \le 10^5$ forbids listing subsequences. The best end at $i$ depends on earlier letters inside $[s[i]-k,s[i]+k]$.
>
> $dp[i]$ is the best end at $i$; a map stores the latest index of each letter. Take the max $dp$ among valid predecessors and add one. The alphabet has size $26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与阈值 k"]) --> A["初始化 26 字母状态数组 dp = [0]"]
    A --> B["遍历字符 c, 转为字母索引 x"]
    B --> C["枚举距离 x 不超过 k 的字母索引 i"]
    C --> D["取 max(dp[i] + 1) 作为新长度 t"]
    D --> E["更新 dp[x] = max(dp[x], t)"]
    E -->|"仍有字符"| B
    E -->|"遍历结束"| Z(["返回 dp 数组中的最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2370 Longest Ideal Subsequence.js](./2370%20Longest%20Ideal%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-ideal-subsequence/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function longestIdealString(s, k) {
    const dp = new Array(26).fill(0);
    for (const c of s){
        const x = c.charCodeAt(0) - 'a'.charCodeAt(0);
        let t = 0;
        for(let i = 0; i < 26; i++){
            if (Math.abs(x - i) <= k) {
                t = Math.max(t, dp[i] + 1);
            }
        }
        dp[x] = Math.max(dp[x], t);
    }
    return dp.reduce((r, c)=>Math.max(r, c), 0);
}
```

### Go

> 源码：[2370 Longest Ideal Subsequence.go](./2370%20Longest%20Ideal%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/longest-ideal-subsequence/description/

func longestIdealString(s string, k int) int {
	n := len(s)
	ans := 1
	dp := make([]int, n)
	for i := range dp {
		dp[i] = 1
	}
	d := map[byte]int{s[0]: 0}
	for i := 1; i < n; i++ {
		a := s[i]
		for b := byte('a'); b <= byte('z'); b++ {
			if int(a)-int(b) > k || int(b)-int(a) > k {
				continue
			}
			if v, ok := d[b]; ok {
				dp[i] = max(dp[i], dp[v]+1)
			}
		}
		d[a] = i
		ans = max(ans, dp[i])
	}
	return ans
}
```

### Rust

> 源码：[2370 Longest Ideal Subsequence.rs](./2370%20Longest%20Ideal%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-ideal-subsequence/description/

impl Solution {
    fn fold_max(s: &[u32]) -> u32 {
        s.iter().fold(0, |max, &x| max.max(x))
    }

    pub fn longest_ideal_string(s: String, k: i32) -> i32 {
        let k = k.cast_unsigned() as usize;
        let mut cache = [0_u32; 26];

        for c in s.into_bytes() {
            let c = usize::from(c - b'a');

            cache[c] = Self::fold_max(&cache[c.saturating_sub(k)..=(c + k).min(25)]) + 1;
        }

        Self::fold_max(&cache) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2370](https://leetcode.cn/problems/longest-ideal-subsequence/description/) · [LeetCode #2370](https://leetcode.com/problems/longest-ideal-subsequence/description/)。
