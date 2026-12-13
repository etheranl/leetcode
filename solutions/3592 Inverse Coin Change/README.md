# [3592. 硬币面值还原 (Inverse Coin Change)](https://leetcode.cn/problems/inverse-coin-change/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/inverse-coin-change/description/) · [LeetCode 英文题面](https://leetcode.com/problems/inverse-coin-change/description/) | 源码：[JavaScript](./3592%20Inverse%20Coin%20Change.js) · [Go](./3592%20Inverse%20Coin%20Change.go) · [Rust](./3592%20Inverse%20Coin%20Change.rs)

## 题目描述

<p>给你一个&nbsp;<strong>从 1 开始计数&nbsp;</strong>的整数数组 <code>numWays</code>，其中 <code>numWays[i]</code> 表示使用某些&nbsp;<strong>固定&nbsp;</strong>面值的硬币（每种面值可以使用无限次）凑出总金额 <code>i</code> 的方法数。每种面值都是一个&nbsp;<strong>正整数&nbsp;</strong>，并且其值&nbsp;<strong>最多&nbsp;</strong>为 <code>numWays.length</code>。</p>

<p>然而，具体的硬币面值已经&nbsp;<strong>丢失&nbsp;</strong>。你的任务是还原出可能生成这个 <code>numWays</code> 数组的面值集合。</p>

<p>返回一个按从小到大顺序排列的数组，其中包含所有可能的&nbsp;<strong>唯一&nbsp;</strong>整数面值。</p>

<p>如果不存在这样的集合，返回一个&nbsp;<strong>空&nbsp;</strong>数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">numWays = [0,1,0,2,0,3,0,4,0,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,4,6]</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">金额</th>
			<th style="border: 1px solid black;">方法数</th>
			<th style="border: 1px solid black;">解释</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">无法用硬币凑出总金额 1。</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">唯一的方法是 <code>[2]</code>。</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">无法用硬币凑出总金额 3。</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">可以用 <code>[2, 2]</code> 或 <code>[4]</code>。</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">无法用硬币凑出总金额 5。</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">可以用 <code>[2, 2, 2]</code>、<code>[2, 4]</code> 或 <code>[6]</code>。</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">7</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">无法用硬币凑出总金额 7。</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">8</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">可以用 <code>[2, 2, 2, 2]</code>、<code>[2, 2, 4]</code>、<code>[2, 6]</code> 或 <code>[4, 4]</code>。</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">9</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">无法用硬币凑出总金额 9。</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">10</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">可以用 <code>[2, 2, 2, 2, 2]</code>、<code>[2, 2, 2, 4]</code>、<code>[2, 4, 4]</code>、<code>[2, 2, 6]</code> 或 <code>[4, 6]</code>。</td>
		</tr>
	</tbody>
</table>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">numWays = [1,2,2,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,2,5]</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">金额</th>
			<th style="border: 1px solid black;">方法数</th>
			<th style="border: 1px solid black;">解释</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">唯一的方法是 <code>[1]</code>。</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">可以用 <code>[1, 1]</code> 或 <code>[2]</code>。</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">可以用 <code>[1, 1, 1]</code> 或 <code>[1, 2]</code>。</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">可以用 <code>[1, 1, 1, 1]</code>、<code>[1, 1, 2]</code> 或 <code>[2, 2]</code>。</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">可以用 <code>[1, 1, 1, 1, 1]</code>、<code>[1, 1, 1, 2]</code>、<code>[1, 2, 2]</code> 或 <code>[5]</code>。</td>
		</tr>
	</tbody>
</table>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">numWays = [1,2,3,4,15]</span></p>

<p><strong>输出：</strong> <span class="example-io">[]</span></p>

<p><strong>解释：</strong></p>

<p>没有任何面值集合可以生成该数组。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= numWays.length &lt;= 100</code></li>
	<li><code>0 &lt;= numWays[i] &lt;= 2 * 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $\textit{numWays}[i]$ 是用未知面值凑 $i+1$ 的完全背包方案数。从 $1$ 到 $n$ 扫描：若当前金额在已有面值下的方案数比 $\textit{numWays}$ 少 $1$，则必须引入该金额作为新面值；多了或对不上则无解。
>
> 每认定一个面值，就用完全背包更新后续方案数。扫描结束即得递增的面值列表，或在矛盾时返回空数组。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $\textit{numWays}[i]$ is the number of unrestricted combinations that sum to $i+1$ with unknown denominations. Scan amounts from $1$ to $n$: if the complete-knapsack count with the coins found so far is one less than $\textit{numWays}$, the amount itself must be a new coin; any other gap is impossible.
>
> When a coin is accepted, update later amounts with the unbounded knapsack recurrence. The scan yields the increasing list, or an empty array on contradiction.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入方案数数组 numWays"]) --> A["初始化背包 dp[0] = 1 与面值列表 res"]
    A --> B["从 i = 1 到 n 遍历目标金额"]
    B --> C["计算差值 diff = numWays[i-1] - dp[i]"]
    C --> D{"diff 等于 1?"}
    D -->|"是"| E["将 i 加入 res 并执行完全背包更新 dp"]
    D -->|"否"| F{"diff 等于 0?"}
    F -->|"否"| G(["方案矛盾 返回空数组"])
    F -->|"是"| B
    E --> Z(["扫描完成返回 res"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3592 Inverse Coin Change.js](./3592%20Inverse%20Coin%20Change.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/inverse-coin-change/description/
 */

/**
 * @param {number[]} numWays
 * @return {number[]}
 */
var findCoins = function(numWays) {
  const n = numWays.length;
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  const res = [];
  for (let i = 1; i <= n; i++) {
    const diff = numWays[i - 1] - dp[i];
    if (diff === 1) {
      res.push(i);
      for (let j = i; j <= n; j++) {
        dp[j] += dp[j - i];
      }
    } else if (diff !== 0) {
      return [];
    }
  }
  return res;
};
```

### Go

> 源码：[3592 Inverse Coin Change.go](./3592%20Inverse%20Coin%20Change.go)

```go
// @desc see:https://leetcode.com/problems/inverse-coin-change/description/

func findCoins(numWays []int) (ans []int) {
	n := len(numWays)
	f := make([]int, n+1)
	f[0] = 1
	for i := 1; i <= n; i++ {
		ways := numWays[i-1]
		if ways == f[i] {
			continue
		}
		if ways-1 != f[i] {
			return nil
		}
		ans = append(ans, i)
		// 现在得到了一个大小为 i 的物品，用 i 计算完全背包
		for j := i; j <= n; j++ {
			f[j] += f[j-i]
		}
	}
	return
}
```

### Rust

> 源码：[3592 Inverse Coin Change.rs](./3592%20Inverse%20Coin%20Change.rs)

```rust
// @desc see:https://leetcode.com/problems/inverse-coin-change/description/

impl Solution {
    pub fn find_coins(num_ways: Vec<i32>) -> Vec<i32> {
        let n = num_ways.len();
        let mut f = vec![0i64; n + 1];
        f[0] = 1;
        let mut ans = Vec::new();

        for i in 1..=n {
            let ways = num_ways[i - 1] as i64;
            if ways == f[i] {
                continue;
            }
            if ways - 1 != f[i] {
                return Vec::new();
            }
            ans.push(i as i32);
            for j in i..=n {
                f[j] = f[j].saturating_add(f[j - i]);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3592](https://leetcode.cn/problems/inverse-coin-change/description/) · [LeetCode #3592](https://leetcode.com/problems/inverse-coin-change/description/)。
