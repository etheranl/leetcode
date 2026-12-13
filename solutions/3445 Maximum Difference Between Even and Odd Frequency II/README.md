# [3445. 奇偶频次间的最大差值 II (Maximum Difference Between Even and Odd Frequency II)](https://leetcode.cn/problems/maximum-difference-between-even-and-odd-frequency-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`枚举`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-difference-between-even-and-odd-frequency-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-ii/description/) | 源码：[JavaScript](./3445%20Maximum%20Difference%20Between%20Even%20and%20Odd%20Frequency%20II.js) · [Go](./3445%20Maximum%20Difference%20Between%20Even%20and%20Odd%20Frequency%20II.go) · [Rust](./3445%20Maximum%20Difference%20Between%20Even%20and%20Odd%20Frequency%20II.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。<meta charset="UTF-8" />请你找出 <code>s</code>&nbsp;的子字符串 <code>subs</code> 中两个字符的出现频次之间的&nbsp;<strong>最大</strong>&nbsp;差值，<code>freq[a] - freq[b]</code>&nbsp;，其中：</p>

<ul>
	<li><code>subs</code>&nbsp;的长度&nbsp;<strong>至少</strong> 为&nbsp;<code>k</code> 。</li>
	<li>字符&nbsp;<code>a</code>&nbsp;在&nbsp;<code>subs</code>&nbsp;中出现奇数次。</li>
	<li>字符&nbsp;<code>b</code>&nbsp;在&nbsp;<code>subs</code>&nbsp;中出现非 0 偶数次。</li>
</ul>

<p>返回 <strong>最大</strong> 差值。</p>

<p><b>注意</b>&nbsp;，<code>subs</code>&nbsp;可以包含超过 2 个 <strong>互不相同</strong> 的字符。</p>
<strong>子字符串</strong>&nbsp;是字符串中的一个连续字符序列。

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "12233", k = 4</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>

<p><b>解释：</b></p>

<p>对于子字符串&nbsp;<code>"12233"</code> ，<code>'1'</code>&nbsp;的出现次数是 1 ，<code>'3'</code>&nbsp;的出现次数是&nbsp;2 。差值是&nbsp;<code>1 - 2 = -1</code> 。</p>
</div>

<p><b>示例 2：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "1122211", k = 3</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<p>对于子字符串&nbsp;<code>"11222"</code>&nbsp;，<code>'2'</code>&nbsp;的出现次数是 3 ，<code>'1'</code>&nbsp;的出现次数是 2 。差值是&nbsp;<code>3 - 2 = 1</code>&nbsp;。</p>
</div>

<p><b>示例 3：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "110", k = 3</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>3 &lt;= s.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>s</code>&nbsp;仅由数字&nbsp;<code>'0'</code>&nbsp;到&nbsp;<code>'4'</code>&nbsp;组成。</li>
	<li>输入保证至少存在一个子字符串是由<meta charset="UTF-8" />一个出现奇数次的字符和一个出现偶数次的字符组成。</li>
	<li><code>1 &lt;= k &lt;= s.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举字符对 + 滑动窗口 + 前缀状态压缩

> **思考**
>
> 与 I 不同，这里要在长度至少为 $k$ 的子串上最大化「奇数频次 $a$ 减偶数频次 $b$」。字符只有五种，但子串有 $O(n^2)$ 个。
>
> 差 $f_a-f_b$ 是前缀计数之差。奇偶约束把前缀状态压成两位，滑动左端即可查询最小的 $\textit{preA}-\textit{preB}$。
>
> 枚举有序对 $(a,b)$，右端前进并在长度与 $b$ 的次数足够时收左端，用 $t[2][2]$ 存各奇偶的最小前缀差，再与当前 $\textit{curA}-\textit{curB}$ 组合。

我们希望从字符串 $s$ 中找出一个子字符串 $\textit{subs}$，满足以下条件：

- 子字符串 $\textit{subs}$ 的长度至少为 $k$。
- 子字符串 $\textit{subs}$ 中字符 $a$ 的出现次数为奇数。
- 子字符串 $\textit{subs}$ 中字符 $b$ 的出现次数为偶数。
- 最大化频次差值 $f_a - f_b$，其中 $f_a$ 和 $f_b$ 分别是字符 $a$ 和 $b$ 在 $\textit{subs}$ 中的出现次数。

字符串 $s$ 中的字符来自 '0' 到 '4'，共有 5 种字符。我们可以枚举所有不同字符对 $(a, b)$，总共最多 $5 \times 4 = 20$ 种组合。我们约定：

- 字符 $a$ 是目标奇数频次的字符。
- 字符 $b$ 是目标偶数频次的字符。

我们使用滑动窗口维护子串的左右边界，通过变量：

- 其中 $l$ 表示左边界的前一个位置，窗口为 $[l+1, r]$；
- $r$ 为右边界，遍历整个字符串；
- 变量 $\textit{curA}$ 和 $\textit{curB}$ 分别表示当前窗口中字符 $a$ 和 $b$ 的出现次数；
- 变量 $\textit{preA}$ 和 $\textit{preB}$ 表示左边界 $l$ 前的字符 $a$ 和 $b$ 的累计出现次数。

我们用一个二维数组 $t[2][2]$ 记录此前窗口左端可能的奇偶状态组合下的最小差值 $\textit{preA} - \textit{preB}$，其中 $t[i][j]$ 表示 $\textit{preA} \bmod 2 = i$ 且 $\textit{preB} \bmod 2 = j$ 时的最小 $\textit{preA} - \textit{preB}$。

每次右移 $r$ 后，如果窗口长度满足 $r - l \ge k$ 且 $\textit{curB} - \textit{preB} \ge 2$，我们尝试右移左边界 $l$ 来收缩窗口，并更新对应的 $t[\textit{preA} \bmod 2][\textit{preB} \bmod 2]$。

此后，我们尝试更新答案：

$$
\textit{ans} = \max(\textit{ans},\ \textit{curA} - \textit{curB} - t[(\textit{curA} \bmod 2) \oplus 1][\textit{curB} \bmod 2])
$$

这样，我们就能在每次右移 $r$ 时计算出当前窗口的最大频次差值。

时间复杂度 $O(n|\Sigma|^2)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度，而 $|\Sigma|$ 为字符集大小（本题为 5）。

## Solution Explanation (English)

### Solution 1: Enumerate Character Pairs + Sliding Window + Prefix State Compression

> **Thinking**
>
> Unlike part I, we maximize an odd frequency $a$ minus an even frequency $b$ over substrings of length at least $k$. Five characters, but $O(n^2)$ substrings.
>
> $f_a-f_b$ is a difference of prefix counts. Parity constraints compress the prefix into two bits, so a sliding left end queries the minimum $\textit{preA}-\textit{preB}$.
>
> For each pair $(a,b)$ we advance $r$, shrink $l$ once the length and the count of $b$ allow, store the best prefix difference per parity in $t[2][2]$, and combine it with $\textit{curA}-\textit{curB}$.

We want to find a substring $\textit{subs}$ of string $s$ that satisfies the following conditions:

- The length of $\textit{subs}$ is at least $k$.
- The number of occurrences of character $a$ in $\textit{subs}$ is odd.
- The number of occurrences of character $b$ in $\textit{subs}$ is even.
- Maximize the frequency difference $f_a - f_b$, where $f_a$ and $f_b$ are the number of occurrences of $a$ and $b$ in $\textit{subs}$, respectively.

The characters in $s$ are from '0' to '4', so there are 5 possible characters. We can enumerate all different character pairs $(a, b)$, for a total of at most $5 \times 4 = 20$ combinations. We define:

- Character $a$ is the target character with odd frequency.
- Character $b$ is the target character with even frequency.

We use a sliding window to maintain the left and right boundaries of the substring, with variables:

- $l$ denotes the position before the left boundary, so the window is $[l+1, r]$;
- $r$ is the right boundary, traversing the entire string;
- $\textit{curA}$ and $\textit{curB}$ denote the number of occurrences of $a$ and $b$ in the current window;
- $\textit{preA}$ and $\textit{preB}$ denote the cumulative occurrences of $a$ and $b$ before the left boundary $l$.

We use a 2D array $t[2][2]$ to record the minimum value of $\textit{preA} - \textit{preB}$ for each possible parity combination of the window's left end, where $t[i][j]$ means $\textit{preA} \bmod 2 = i$ and $\textit{preB} \bmod 2 = j$.

Each time we move $r$ to the right, if the window length satisfies $r - l \ge k$ and $\textit{curB} - \textit{preB} \ge 2$, we try to move the left boundary $l$ to shrink the window, and update the corresponding $t[\textit{preA} \bmod 2][\textit{preB} \bmod 2]$.

Then, we try to update the answer:

$$
\textit{ans} = \max(\textit{ans},\ \textit{curA} - \textit{curB} - t[(\textit{curA} \bmod 2) \oplus 1][\textit{curB} \bmod 2])
$$

In this way, we can compute the maximum frequency difference for the current window each time $r$ moves to the right.

The time complexity is $O(n|\Sigma|^2)$, and the space complexity is $O(1)$, where $n$ is the length of $s$ and $|\Sigma|$ is the alphabet size (5 in this problem).

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 s 与长度下界 k"]) --> A["枚举有序字符对 (a, b) 且 a ≠ b"]
    A --> B["右指针推进并统计前缀计数 curA、curB"]
    B --> C{"子串长 ≥ k 且 curB - preB ≥ 2?"}
    C -->|"是"| D["左端右移并将 preA-preB 最小入桶 t[2][2]"]
    C -->|"否"| E["用 curA-curB 减去目标奇偶桶更新 ans"]
    D --> C
    E --> B
    B -->|"枚举结束"| Z(["返回最大差值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3445 Maximum Difference Between Even and Odd Frequency II.js](./3445%20Maximum%20Difference%20Between%20Even%20and%20Odd%20Frequency%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-ii/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function maxDifference(S, k) {
    const s = S.split('').map(Number);
    let ans = -Infinity;
    for(let a = 0; a < 5; a++){
        for(let b = 0; b < 5; b++){
            if (a === b) {
                continue;
            }
            let [curA, curB, preA, preB] = [
                0,
                0,
                0,
                0
            ];
            const t = [
                [
                    Infinity,
                    Infinity
                ],
                [
                    Infinity,
                    Infinity
                ]
            ];
            let l = -1;
            for(let r = 0; r < s.length; r++){
                const x = s[r];
                curA += x === a ? 1 : 0;
                curB += x === b ? 1 : 0;
                while(r - l >= k && curB - preB >= 2){
                    t[preA & 1][preB & 1] = Math.min(t[preA & 1][preB & 1], preA - preB);
                    l++;
                    preA += s[l] === a ? 1 : 0;
                    preB += s[l] === b ? 1 : 0;
                }
                ans = Math.max(ans, curA - curB - t[curA & 1 ^ 1][curB & 1]);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3445 Maximum Difference Between Even and Odd Frequency II.go](./3445%20Maximum%20Difference%20Between%20Even%20and%20Odd%20Frequency%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-ii/description/

func maxDifference(s string, k int) int {
	n := len(s)
	inf := math.MaxInt32 / 2
	ans := -inf

	for a := 0; a < 5; a++ {
		for b := 0; b < 5; b++ {
			if a == b {
				continue
			}
			curA, curB := 0, 0
			preA, preB := 0, 0
			t := [2][2]int{{inf, inf}, {inf, inf}}
			l := -1

			for r := 0; r < n; r++ {
				if s[r] == byte('0'+a) {
					curA++
				}
				if s[r] == byte('0'+b) {
					curB++
				}

				for r-l >= k && curB-preB >= 2 {
					t[preA&1][preB&1] = min(t[preA&1][preB&1], preA-preB)
					l++
					if s[l] == byte('0'+a) {
						preA++
					}
					if s[l] == byte('0'+b) {
						preB++
					}
				}

				ans = max(ans, curA-curB-t[curA&1^1][curB&1])
			}
		}
	}

	return ans
}
```

### Rust

> 源码：[3445 Maximum Difference Between Even and Odd Frequency II.rs](./3445%20Maximum%20Difference%20Between%20Even%20and%20Odd%20Frequency%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-ii/description/

use std::cmp::{max, min};
use std::i32::{MAX, MIN};

impl Solution {
    pub fn max_difference(S: String, k: i32) -> i32 {
        let s: Vec<usize> = S
            .chars()
            .map(|c| c.to_digit(10).unwrap() as usize)
            .collect();
        let k = k as usize;
        let mut ans = MIN;

        for a in 0..5 {
            for b in 0..5 {
                if a == b {
                    continue;
                }

                let mut curA = 0;
                let mut curB = 0;
                let mut preA = 0;
                let mut preB = 0;
                let mut t = [[MAX; 2]; 2];
                let mut l: isize = -1;

                for (r, &x) in s.iter().enumerate() {
                    curA += (x == a) as i32;
                    curB += (x == b) as i32;

                    while (r as isize - l) as usize >= k && curB - preB >= 2 {
                        let i = (preA & 1) as usize;
                        let j = (preB & 1) as usize;
                        t[i][j] = min(t[i][j], preA - preB);
                        l += 1;
                        if l >= 0 {
                            preA += (s[l as usize] == a) as i32;
                            preB += (s[l as usize] == b) as i32;
                        }
                    }

                    let i = (curA & 1 ^ 1) as usize;
                    let j = (curB & 1) as usize;
                    if t[i][j] != MAX {
                        ans = max(ans, curA - curB - t[i][j]);
                    }
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3445](https://leetcode.cn/problems/maximum-difference-between-even-and-odd-frequency-ii/description/) · [LeetCode #3445](https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-ii/description/)。
