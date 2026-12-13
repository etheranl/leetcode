# [935. 骑士拨号器 (Knight Dialer)](https://leetcode.cn/problems/knight-dialer/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/knight-dialer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/knight-dialer/description/) | 源码：[JavaScript](./935%20Knight%20Dialer.js) · [Go](./935%20Knight%20Dialer.go) · [Rust](./935%20Knight%20Dialer.rs)

## 题目描述

<p>象棋骑士有一个<strong>独特的移动方式</strong>，它可以垂直移动两个方格，水平移动一个方格，或者水平移动两个方格，垂直移动一个方格(两者都形成一个&nbsp;<strong>L&nbsp;</strong>的形状)。</p>

<p>象棋骑士可能的移动方式如下图所示:</p>

<p><img alt="" src="./images/chess.jpg" style="height: 200px; width: 200px;" /></p>

<p>我们有一个象棋骑士和一个电话垫，如下所示，骑士<strong>只能站在一个数字单元格上</strong>(即蓝色单元格)。</p>

<p><img alt="" src="./images/phone.jpg" style="height: 200px; width: 150px;" /></p>

<p>给定一个整数 n，返回我们可以拨多少个长度为 n 的不同电话号码。</p>

<p>你可以将骑士放置在<strong>任何数字单元格</strong>上，然后你应该执行 n - 1 次移动来获得长度为 n 的号码。所有的跳跃应该是<strong>有效</strong>的骑士跳跃。</p>

<p>因为答案可能很大，<strong>所以输出答案模&nbsp;</strong><code>10<sup>9</sup>&nbsp;+ 7</code>.</p>

<p>&nbsp;</p>

<ul>
</ul>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>10
<strong>解释：</strong>我们需要拨一个长度为1的数字，所以把骑士放在10个单元格中的任何一个数字单元格上都能满足条件。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>20
<strong>解释：</strong>我们可以拨打的所有有效号码为[04, 06, 16, 18, 27, 29, 34, 38, 40, 43, 49, 60, 61, 67, 72, 76, 81, 83, 92, 94]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 3131
<strong>输出：</strong>136006598
<strong>解释：</strong>注意取模
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 5000</code></li>
</ul>

## 解题思路（中文）

### 方法一：递推

> **思考**
>
> 骑士在电话键盘上跳 $n-1$ 步， $n\le 5000$。每格的前驱固定，长度为 $i$ 且落在数字 $d$ 的方案只依赖上一跳的前驱。用长度为 $10$ 的数组递推 $n-1$ 轮，最后求和取模。

根据题目描述，我们需要计算出长度为 $n$ 的不同电话号码的数量。其中，每个数字的上一个数字只有固定的几个，我们可以列出每个数字的上一个数字：

| 当前数字 | 上一个数字 |
| -------- | ---------- |
| 0        | 4, 6       |
| 1        | 6, 8       |
| 2        | 7, 9       |
| 3        | 4, 8       |
| 4        | 0, 3, 9    |
| 5        |            |
| 6        | 0, 1, 7    |
| 7        | 2, 6       |
| 8        | 1, 3       |
| 9        | 2, 4       |

我们可以通过递推的方式，计算出长度为 $n$ 的不同电话号码的数量。设 $f[i]$ 表示长度为 $i$ 的不同电话号码的数量，初始时 $f[1] = 1$。对于长度为 $i$ 的电话号码，我们可以通过长度为 $i - 1$ 的电话号码计算出来，因此我们可以得到递推关系：

$$
\begin{aligned}
g[0] & = f[4] + f[6] \\
g[1] & = f[6] + f[8] \\
g[2] & = f[7] + f[9] \\
g[3] & = f[4] + f[8] \\
g[4] & = f[0] + f[3] + f[9] \\
g[6] & = f[0] + f[1] + f[7] \\
g[7] & = f[2] + f[6] \\
g[8] & = f[1] + f[3] \\
g[9] & = f[2] + f[4]
\end{aligned}
$$

然后，我们将 $f$ 更新为 $g$，继续计算下一个长度的电话号码，直到计算出长度为 $n$ 的电话号码的数量。

最后，我们将 $f$ 中所有元素相加，取模 $10^9 + 7$，即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 为电话号码的长度，而 $\Sigma$ 为数字集合，本题中 $|\Sigma| = 10$。

## Solution Explanation (English)

### Solution 1: Recurrence

> **Thinking**
>
> A knight hops $n-1$ times on a phone pad, $n\le 5000$. Each digit has a fixed set of predecessors, so the count of length-$i$ numbers ending at $d$ depends only on the previous hop. Roll a $10$-wide array for $n-1$ steps and sum modulo $10^9+7$.

According to the problem description, we need to calculate the number of different phone numbers of length $n$. Each digit can only follow certain fixed digits, which we can list as follows:

| Current Digit | Previous Digits |
| ------------- | --------------- |
| 0             | 4, 6            |
| 1             | 6, 8            |
| 2             | 7, 9            |
| 3             | 4, 8            |
| 4             | 0, 3, 9         |
| 5             |                 |
| 6             | 0, 1, 7         |
| 7             | 2, 6            |
| 8             | 1, 3            |
| 9             | 2, 4            |

We can use a recurrence approach to calculate the number of different phone numbers of length $n$. Let $f[i]$ represent the number of different phone numbers of length $i$. Initially, $f[1] = 1$. For phone numbers of length $i$, we can calculate them based on phone numbers of length $i - 1$. Therefore, we can derive the recurrence relations:

$$
\begin{aligned}
g[0] & = f[4] + f[6] \\
g[1] & = f[6] + f[8] \\
g[2] & = f[7] + f[9] \\
g[3] & = f[4] + f[8] \\
g[4] & = f[0] + f[3] + f[9] \\
g[6] & = f[0] + f[1] + f[7] \\
g[7] & = f[2] + f[6] \\
g[8] & = f[1] + f[3] \\
g[9] & = f[2] + f[4]
\end{aligned}
$$

Then, we update $f$ to $g$ and continue calculating the phone numbers of the next length until we calculate the number of phone numbers of length $n$.

Finally, we sum all the elements in $f$ and take the result modulo $10^9 + 7$ to get the answer.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the phone number, and $\Sigma$ is the set of digits, and in this problem $|\Sigma| = 10$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入号码长度 n"]) --> A["初始化长度为 10 的数组 f 全为 1"]
    A --> B{"剩余步数 --n 大于 0?"}
    B -->|"否"| Z(["求和 f[0..9] 取模并返回"])
    B -->|"是"| C["按骑士前驱表计算各数字新方案数 g[0..9]"]
    C --> D["每格方案数取模并令 f = g"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[935 Knight Dialer.js](./935%20Knight%20Dialer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/knight-dialer/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function knightDialer(n) {
    const mod = 1e9 + 7;
    const f = Array(10).fill(1);
    while(--n){
        const g = Array(10).fill(0);
        g[0] = (f[4] + f[6]) % mod;
        g[1] = (f[6] + f[8]) % mod;
        g[2] = (f[7] + f[9]) % mod;
        g[3] = (f[4] + f[8]) % mod;
        g[4] = (f[0] + f[3] + f[9]) % mod;
        g[6] = (f[0] + f[1] + f[7]) % mod;
        g[7] = (f[2] + f[6]) % mod;
        g[8] = (f[1] + f[3]) % mod;
        g[9] = (f[2] + f[4]) % mod;
        f.splice(0, 10, ...g);
    }
    return f.reduce((a, b)=>(a + b) % mod);
}
```

### Go

> 源码：[935 Knight Dialer.go](./935%20Knight%20Dialer.go)

```go
// @desc see:https://leetcode.com/problems/knight-dialer/description/

func knightDialer(n int) (ans int) {
	f := make([]int, 10)
	for i := range f {
		f[i] = 1
	}
	const mod int = 1e9 + 7
	for i := 1; i < n; i++ {
		g := make([]int, 10)
		g[0] = (f[4] + f[6]) % mod
		g[1] = (f[6] + f[8]) % mod
		g[2] = (f[7] + f[9]) % mod
		g[3] = (f[4] + f[8]) % mod
		g[4] = (f[0] + f[3] + f[9]) % mod
		g[6] = (f[0] + f[1] + f[7]) % mod
		g[7] = (f[2] + f[6]) % mod
		g[8] = (f[1] + f[3]) % mod
		g[9] = (f[2] + f[4]) % mod
		f = g
	}
	for _, x := range f {
		ans = (ans + x) % mod
	}
	return
}
```

### Rust

> 源码：[935 Knight Dialer.rs](./935%20Knight%20Dialer.rs)

```rust
// @desc see:https://leetcode.com/problems/knight-dialer/description/

impl Solution {
    fn add(lhs: u32, rhs: u32) -> u32 {
        let candidate = lhs + rhs;

        candidate.checked_sub(1_000_000_007).unwrap_or(candidate)
    }

    pub fn knight_dialer(n: i32) -> i32 {
        let n = n.cast_unsigned();

        // 0 1 0
        // 2   2
        // 0 1 0
        //   3

        if n == 1 {
            10
        } else {
            let mut cache = (1, 1, 1, 1);

            for _ in 1..n {
                cache = (
                    Self::add(cache.1, cache.2),
                    Self::add(cache.0, cache.0),
                    Self::add(Self::add(cache.0, cache.0), cache.3),
                    Self::add(cache.2, cache.2),
                );
            }

            [
                cache.0, cache.0, cache.0, cache.0, cache.1, cache.1, cache.2, cache.2, cache.3,
            ]
            .iter()
            .copied()
            .fold(0, Self::add) as _
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #935](https://leetcode.cn/problems/knight-dialer/description/) · [LeetCode #935](https://leetcode.com/problems/knight-dialer/description/)。
