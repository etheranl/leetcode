# [1416. 恢复数组 (Restore The Array)](https://leetcode.cn/problems/restore-the-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/restore-the-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/restore-the-array/description/) | 源码：[JavaScript](./1416%20Restore%20The%20Array.js) · [Go](./1416%20Restore%20The%20Array.go) · [Rust](./1416%20Restore%20The%20Array.rs)

## 题目描述

<p>某个程序本来应该输出一个整数数组。但是这个程序忘记输出空格了以致输出了一个数字字符串，我们所知道的信息只有：数组中所有整数都在 <code>[1, k]</code>&nbsp;之间，且数组中的数字都没有前导 0 。</p>

<p>给你字符串&nbsp;<code>s</code>&nbsp;和整数&nbsp;<code>k</code>&nbsp;。可能会有多种不同的数组恢复结果。</p>

<p>按照上述程序，请你返回所有可能输出字符串&nbsp;<code>s</code>&nbsp;的数组方案数。</p>

<p>由于数组方案数可能会很大，请你返回它对&nbsp;<code>10^9 + 7</code>&nbsp;<strong>取余</strong>&nbsp;后的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = &quot;1000&quot;, k = 10000
<strong>输出：</strong>1
<strong>解释：</strong>唯一一种可能的数组方案是 [1000]
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = &quot;1000&quot;, k = 10
<strong>输出：</strong>0
<strong>解释：</strong>不存在任何数组方案满足所有整数都 &gt;= 1 且 &lt;= 10 同时输出结果为 s 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = &quot;1317&quot;, k = 2000
<strong>输出：</strong>8
<strong>解释：</strong>可行的数组方案为 [1317]，[131,7]，[13,17]，[1,317]，[13,1,7]，[1,31,7]，[1,3,17]，[1,3,1,7]
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>s = &quot;2020&quot;, k = 30
<strong>输出：</strong>1
<strong>解释：</strong>唯一可能的数组方案是 [20,20] 。 [2020] 不是可行的数组方案，原因是 2020 &gt; 30 。 [2,020] 也不是可行的数组方案，因为 020 含有前导 0 。
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>s = &quot;1234567890&quot;, k = 90
<strong>输出：</strong>34
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10^5</code>.</li>
	<li><code>s</code>&nbsp;只包含数字且不包含前导 0 。</li>
	<li><code>1 &lt;= k &lt;= 10^9</code>.</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 将数字串切成若干属于 $[1,k]$ 且无前导零的整数， $n\le 10^5$，枚举所有切法不可行。 $k\le 10^9$，从某一位置向后延伸的合法数字长度不超过 $10$。
>
> 定义 $f(i)$ 为后缀 $s[i:]$ 的恢复方案数：若 $s[i]='0'$ 则无法开始；否则枚举结束位置 $j$，在数值 $\le k$ 时累加 $f(j+1)$。对 $f(i)$ 记忆化或改写成从右向左的线性 DP。

从右往左计算 $f(i)$， $f(n)=1$。 $s[i]='0'$ 时 $f(i)=0$；否则从下标 $i$ 起向右拼数，数值一旦大于 $k$ 就停止，并把每个合法切点后的 $f(j+1)$ 累加进 $f(i)$。答案是 $f(0)$，对 $10^9+7$ 取模。

时间复杂度 $O(nd)$，空间复杂度 $O(n)$。其中 $n$ 是 $s$ 的长度， $d$ 是 $k$ 的十进制位数，不超过 $10$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must split $s$ into integers in $[1,k]$ with no leading zeros. $n\le 10^5$ rules out enumerating cuts. $k\le 10^9$, so a number starting at $i$ spans at most $10$ digits.
>
> Let $f(i)$ be the number of ways to restore $s[i:]$. A leading zero dies; otherwise try end indices $j$ while the value is $\le k$ and add $f(j+1)$. Memoize or compute right to left.

Compute $f(i)$ from the right, with $f(n)=1$. If $s[i]$ is `0`, then $f(i)=0$. Otherwise extend a number from index $i$ and stop once it exceeds $k$, adding $f(j+1)$ for every valid cut. The answer is $f(0)$ modulo $10^9+7$.

The time complexity is $O(nd)$, and the space complexity is $O(n)$, where $n$ is the length of $s$ and $d$ is the number of decimal digits of $k$, at most $10$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 s 与上限 k"]) --> A["初始化 DP 数组，置边界 f[n] = 1"]
    A --> B["下标 i 从 n - 1 到 0 逆序递推"]
    B --> C{"s[i] 等于 '0'?"}
    C -->|"是"| D["无前导零约束，设 f[i] = 0"]
    C -->|"否"| E["从 i 向后枚举结束位 j，累加数值 ≤ k 时的 f[j+1]"]
    D --> F{"i 是否已到达 0?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 f[0] mod (10^9 + 7)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1416 Restore The Array.js](./1416%20Restore%20The%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/restore-the-array/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function numberOfArrays(s, k) {
    const mod = 1e9 + 7;
    const n = s.length;
    const d = String(k).length;
    const f = Array(d + 1).fill(0);
    f[n % (d + 1)] = 1;
    for(let i = n - 1; i >= 0; --i){
        let ways = 0;
        if (s[i] !== '0') {
            let value = 0;
            for(let j = i; j < n && j < i + d; ++j){
                value = value * 10 + s.charCodeAt(j) - 48;
                if (value > k) {
                    break;
                }
                ways = (ways + f[(j + 1) % (d + 1)]) % mod;
            }
        }
        f[i % (d + 1)] = ways;
    }
    return f[0];
}
```

### Go

> 源码：[1416 Restore The Array.go](./1416%20Restore%20The%20Array.go)

```go
// @desc see:https://leetcode.com/problems/restore-the-array/description/

func numberOfArrays(s string, k int) int {
	const mod = int(1e9 + 7)
	n := len(s)
	f := make([]int, n+1)
	f[n] = 1
	for i := n - 1; i >= 0; i-- {
		if s[i] == '0' {
			continue
		}
		x := 0
		for j := i; j < n; j++ {
			x = x*10 + int(s[j]-'0')
			if x > k {
				break
			}
			f[i] = (f[i] + f[j+1]) % mod
		}
	}
	return f[0]
}
```

### Rust

> 源码：[1416 Restore The Array.rs](./1416%20Restore%20The%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/restore-the-array/description/

#[derive(Default)]
struct Queue {
    buffer: [u32; 16],
    start: u8,
}

impl Queue {
    const MASK: u8 = 16 - 1;

    fn push_front(&mut self, value: u32) {
        self.start = self.start.wrapping_sub(1) & Self::MASK;
        self.buffer[usize::from(self.start)] = value;
    }

    fn iter(&self) -> impl Iterator<Item = u32> + '_ {
        (self.start..).map(move |i| self.buffer[usize::from(i & Self::MASK)])
    }

    fn first(&self) -> u32 {
        self.buffer[usize::from(self.start)]
    }
}

impl Solution {
    pub fn number_of_arrays(s: String, k: i32) -> i32 {
        let s = s.as_bytes();
        let k = k.cast_unsigned();
        let mut cache = Queue::default();

        cache.push_front(1);

        for (i, c) in s.iter().copied().enumerate().rev() {
            let mut count = 0;

            if c != b'0' {
                let mut value = u32::from(c - b'0');

                if value <= k {
                    let mut iter = s[i..].iter().copied().zip(cache.iter());

                    count = iter.next().unwrap().1;

                    for (c, prev) in iter {
                        if let Some(next_value) = value
                            .checked_mul(10)
                            .and_then(|x| x.checked_add(u32::from(c - b'0')))
                            .filter(|&x| x <= k)
                        {
                            value = next_value;
                            count += prev;
                            count = count.checked_sub(1_000_000_007).unwrap_or(count);
                        } else {
                            break;
                        }
                    }
                }
            }

            cache.push_front(count);
        }

        cache.first() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1416](https://leetcode.cn/problems/restore-the-array/description/) · [LeetCode #1416](https://leetcode.com/problems/restore-the-array/description/)。
