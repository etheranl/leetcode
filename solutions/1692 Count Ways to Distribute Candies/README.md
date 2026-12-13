# [1692. 计算分配糖果的不同方式 (Count Ways to Distribute Candies) 🔒](https://leetcode.cn/problems/count-ways-to-distribute-candies/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-ways-to-distribute-candies/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-ways-to-distribute-candies/description/) | 源码：[JavaScript](./1692%20Count%20Ways%20to%20Distribute%20Candies.js) · [Go](./1692%20Count%20Ways%20to%20Distribute%20Candies.go) · [Rust](./1692%20Count%20Ways%20to%20Distribute%20Candies.rs)

## 题目描述

<p>现有 <code>n</code> 颗 <strong>不同</strong> 糖果（分别标记为 <code>1</code> 到 <code>n</code> ）和 <code>k</code> 个相同的手袋。请把糖果分配到各个手袋中并保证每个手袋里至少有一颗糖果。</p>

<p>不考虑手袋和糖果的摆放顺序，会有多种不同的分配方式。如果某种分配方式中其中一个手袋里的糖果与另一种分配方式中所有手袋里的糖果都不相同，则认为这两种分配方式不同。</p>

<p>例如，<code>(1), (2,3)</code>&nbsp;与<code>(2), (1,3)</code>的分配方式是不同的，因为第一种分配方式中手袋(2,3)里的糖果2和3，在第二种分配方式中被分配到了手袋<code>(2)</code>和<code>(1,3)</code>&nbsp;中。</p>

<p>已知整数&nbsp;<code>n</code>&nbsp;和&nbsp;<code>k</code>, 请返回分配糖果的不同方式。返回的答案如果数值太大，请取<code>10<sup>9</sup> + 7</code>的模，并返回。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<p><img alt="" src="./images/candies-1.png" style="height: 248px; width: 600px;" /></p>

<pre>
<strong>输入：</strong>n = 3, k = 2
<strong>输出：</strong>3
<strong>解释：</strong>把糖果 3 分配到 2 个手袋中的一个，共有 3 种方式:
(1), (2,3)
(1,2), (3)
(1,3), (2)
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 4, k = 2
<strong>输出：</strong>7
<strong>解释：</strong>把糖果 4 分配到 2 个手袋中的一个，共有 7 种方式:
(1), (2,3,4)
(1,2), (3,4)
(1,3), (2,4)
(1,4), (2,3)
(1,2,3), (4)
(1,2,4), (3)
(1,3,4), (2)
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 20, k = 5
<strong>输出：</strong>206085257
<strong>解释：</strong>把 20 颗糖果分配到 5 个手袋种，共有 1881780996 种方式。1881780996 取 10<sup>9</sup> + 7的模，等于 206085257。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 把 $n$ 颗糖果放入 $k$ 个非空无标号手袋，手袋之间只按所装数量区分，即第二类 Stirling 相关计数。 $n,k \le 1000$，二维 DP 即可。
>
> $f[i][j]$：前 $i$ 颗放入 $j$ 个手袋。新糖或开新袋 $f[i-1][j-1]$，或放入已有 $j$ 袋之一 $f[i-1][j]\times j$。

我们定义 $f[i][j]$ 表示将 $i$ 个糖果分配给 $j$ 个手袋的不同分配方式的数量。初始时 $f[0][0]=1$，答案为 $f[n][k]$。

我们考虑第 $i$ 个糖果如何分配，如果第 $i$ 个糖果分配给一个新的手袋，那么 $f[i][j]=f[i-1][j-1]$；如果第 $i$ 个糖果分配给一个已有的手袋，那么 $f[i][j]=f[i-1][j]\times j$。因此，状态转移方程为：

$$
f[i][j]=f[i-1][j-1]+f[i-1][j]\times j
$$

最终的答案为 $f[n][k]$。

时间复杂度 $O(nk)$，空间复杂度 $O(nk)$。其中 $n$ 和 $k$ 分别为糖果的数量和手袋的数量。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Distribute $n$ candies into $k$ nonempty unlabeled bags — a Stirling-second-kind count. $n,k \le 1000$ fits a 2-D DP.
>
> $f[i][j]$ is ways to place $i$ candies in $j$ bags: open a new bag $f[i-1][j-1]$, or drop into one of the $j$ existing bags $f[i-1][j]\times j$.

We define $f[i][j]$ as the number of different ways to distribute $i$ candies to $j$ bags. Initially, $f[0][0]=1$, and the answer is $f[n][k]$.

We consider how to distribute the $i$-th candy. If the $i$-th candy is distributed to a new bag, then $f[i][j]=f[i-1][j-1]$. If the $i$-th candy is distributed to an existing bag, then $f[i][j]=f[i-1][j]\times j$. Therefore, the state transition equation is:

$$
f[i][j]=f[i-1][j-1]+f[i-1][j]\times j
$$

The final answer is $f[n][k]$.

The time complexity is $O(nk)$, and the space complexity is $O(nk)$, where $n$ and $k$ are the number of candies and bags, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入糖果数 n 与袋数 k"]) --> A["创建二维数组 f，初始化 f[0][0] = 1"]
    A --> B["外层遍历糖果 i = 1..n，内层遍历袋数 j = 1..k"]
    B --> C["开新袋方案数：f[i - 1][j - 1]"]
    C --> D["放入已有 j 袋之一方案数：f[i - 1][j] * j"]
    D --> E["状态转移 f[i][j] = (两项之和) mod 10^9+7"]
    E --> B
    B --> Z(["返回 f[n][k]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1692 Count Ways to Distribute Candies.js](./1692%20Count%20Ways%20to%20Distribute%20Candies.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-ways-to-distribute-candies/description/
 */

function waysToDistribute(n, k) {
    const mod = 10 ** 9 + 7;
    const f = Array.from({
        length: n + 1
    }, ()=>Array.from({
            length: k + 1
        }, ()=>0));
    f[0][0] = 1;
    for(let i = 1; i <= n; ++i){
        for(let j = 1; j <= k; ++j){
            f[i][j] = (f[i - 1][j] * j + f[i - 1][j - 1]) % mod;
        }
    }
    return f[n][k];
}
```

### Go

> 源码：[1692 Count Ways to Distribute Candies.go](./1692%20Count%20Ways%20to%20Distribute%20Candies.go)

```go
// @desc see:https://leetcode.com/problems/count-ways-to-distribute-candies/description/

func waysToDistribute(n int, k int) int {
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, k+1)
	}
	f[0][0] = 1
	const mod = 1e9 + 7
	for i := 1; i <= n; i++ {
		for j := 1; j <= k; j++ {
			f[i][j] = (f[i-1][j]*j + f[i-1][j-1]) % mod
		}
	}
	return f[n][k]
}
```

### Rust

> 源码：[1692 Count Ways to Distribute Candies.rs](./1692%20Count%20Ways%20to%20Distribute%20Candies.rs)

```rust
// @desc see:https://leetcode.com/problems/count-ways-to-distribute-candies/description/

use std::cmp::Ordering::*;

const MOD: i64 = 1_000_000_007;

impl Solution {
    pub fn ways_to_distribute(n: i32, k: i32) -> i32 {
        let n = n as usize;
        let k = k as usize;
        let mut memo: Vec<Vec<Option<i64>>> = vec![vec![None; k + 1]; n + 1];
        Self::dp(n, k, &mut memo) as i32
    }

    fn dp(n: usize, k: usize, memo: &mut Vec<Vec<Option<i64>>>) -> i64 {
        match n.cmp(&k) {
            Equal => 1,
            Less => 0,
            Greater => {
                if k == 0 {
                    0
                } else {
                    if let Some(res) = memo[n][k] {
                        res
                    } else {
                        let res = (k as i64 * Self::dp(n - 1, k, memo)
                            + Self::dp(n - 1, k - 1, memo))
                            % MOD;
                        memo[n][k] = Some(res);
                        res
                    }
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1692](https://leetcode.cn/problems/count-ways-to-distribute-candies/description/) · [LeetCode #1692](https://leetcode.com/problems/count-ways-to-distribute-candies/description/)。
