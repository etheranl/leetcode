# [3686. 稳定子序列的数量 (Number of Stable Subsequences)](https://leetcode.cn/problems/number-of-stable-subsequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-stable-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-stable-subsequences/description/) | 源码：[JavaScript](./3686%20Number%20of%20Stable%20Subsequences.js) · [Go](./3686%20Number%20of%20Stable%20Subsequences.go) · [Rust](./3686%20Number%20of%20Stable%20Subsequences.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果一个&nbsp;<strong>子序列</strong>&nbsp;中&nbsp;<strong>不存在连续三个</strong>&nbsp;元素奇偶性相同（<strong>仅考虑该子序列内</strong>），则称该子序列为<strong>稳定子序列&nbsp;</strong>。</p>

<p>请返回所有稳定子序列的数量。</p>

<p>由于结果可能非常大，请将答案对 <code>10<sup>9</sup> + 7</code> 取余数后返回。</p>

<p><strong>子序列</strong>&nbsp;是一个从数组中通过删除某些元素（或不删除任何元素），并保持剩余元素相对顺序不变的<b>&nbsp;非空</b>&nbsp;数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>稳定子序列为：<code>[1]</code>, <code>[3]</code>, <code>[5]</code>, <code>[1, 3]</code>, <code>[1, 5]</code>, 和 <code>[3, 5]</code>。</li>
	<li>子序列 <code>[1, 3, 5]</code> 不稳定，因为它包含三个连续的奇数。因此答案是 6。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,4,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">14</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>唯一一个不稳定子序列是 <code>[2, 4, 2]</code>，因为它包含三个连续的偶数。</li>
	<li>所有其他子序列都是稳定子序列。因此答案是 14。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 稳定子序列限制奇偶（或相邻差）不能连续过长。 $n\le 10^5$，需线性 DP。
>
> 按奇偶分类：令 $f_0,f_1$ 为以偶数/奇数结尾、且末尾连续奇数个同类的方案，再细分连续 $1$ 个与 $2$ 个，禁止连续 $3$ 个相同奇偶。
>
> 遇到 $x$ 时，只能接在另一奇偶的状态后，或接在同一奇偶但连续长度尚小于 $2$ 的状态后。对 $10^9+7$ 取模，答案为所有合法状态之和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A stable subsequence forbids a too-long run of the same parity. $n\le 10^5$ needs a linear DP.
>
> Let states distinguish the last parity and whether the current run has length $1$ or $2$; a run of $3$ is illegal.
>
> A new $x$ may follow the opposite parity, or the same parity when the run is still shorter than $2$. Reduce modulo $10^9+7$ and sum every legal state.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化状态 e1, e2 (偶末长1/2) 与 o1, o2 (奇末长1/2)"]
    A --> B["遍历元素 x 判断奇偶性"]
    B --> C{"x 为偶数?"}
    C -->|"是"| D["e2 += e1, e1 += 1 + o1 + o2 (均模 M)"]
    C -->|"否"| E["o2 += o1, o1 += 1 + e1 + e2 (均模 M)"]
    D --> F{"还有剩余元素?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["返回 (e1 + e2 + o1 + o2) mod M"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3686 Number of Stable Subsequences.js](./3686%20Number%20of%20Stable%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-stable-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var countStableSubsequences = function(nums) {
    const MOD = 1000000007;
    let e1 = 0, e2 = 0, o1 = 0, o2 = 0;
    for (let i = 0; i < nums.length; i++) {
        if ((nums[i] & 1) === 0) {
            e2 = (e2 + e1) % MOD;
            e1 = (e1 + 1 + o1 + o2) % MOD;
        } else {
            o2 = (o2 + o1) % MOD;
            o1 = (o1 + 1 + e1 + e2) % MOD;
        }
    }
    return (e1 + e2 + o1 + o2) % MOD;
};
```

### Go

> 源码：[3686 Number of Stable Subsequences.go](./3686%20Number%20of%20Stable%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/number-of-stable-subsequences/description/

func countStableSubsequences(nums []int) int {
	const mod = 1_000_000_007
	f := [2][2]int{}
	for _, x := range nums {
		x %= 2
		f[x][1] = (f[x][1] + f[x][0]) % mod
		f[x][0] = (f[x][0] + f[x^1][0] + f[x^1][1] + 1) % mod
	}
	return (f[0][0] + f[0][1] + f[1][0] + f[1][1]) % mod
}
```

### Rust

> 源码：[3686 Number of Stable Subsequences.rs](./3686%20Number%20of%20Stable%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-stable-subsequences/description/

impl Solution {
    pub fn count_stable_subsequences(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut f = [[0i64; 2]; 2];
        for x in nums {
            let p = (x & 1) as usize;
            f[p][1] = (f[p][1] + f[p][0]) % MOD;
            f[p][0] = (f[p][0] + f[p ^ 1][0] + f[p ^ 1][1] + 1) % MOD;
        }
        ((f[0][0] + f[0][1] + f[1][0] + f[1][1]) % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3686](https://leetcode.cn/problems/number-of-stable-subsequences/description/) · [LeetCode #3686](https://leetcode.com/problems/number-of-stable-subsequences/description/)。
