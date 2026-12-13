# [3776. 使循环数组余额非负的最少移动次数 (Minimum Moves to Balance Circular Array)](https://leetcode.cn/problems/minimum-moves-to-balance-circular-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-moves-to-balance-circular-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-moves-to-balance-circular-array/description/) | 源码：[JavaScript](./3776%20Minimum%20Moves%20to%20Balance%20Circular%20Array.js) · [Go](./3776%20Minimum%20Moves%20to%20Balance%20Circular%20Array.go) · [Rust](./3776%20Minimum%20Moves%20to%20Balance%20Circular%20Array.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的 <strong>环形</strong> 数组 <code>balance</code>，其中 <code>balance[i]</code> 是第 <code>i</code> 个人的净余额。</p>

<p>在一次移动中，一个人可以将 <strong>正好</strong> 1 个单位的余额转移给他的左邻居或右邻居。</p>

<p>返回使每个人都拥有 <strong>非负</strong> 余额所需的 <strong>最小</strong> 移动次数。如果无法实现，则返回 <code>-1</code>。</p>

<p><strong>注意</strong>：输入保证初始时 <strong>至多</strong> 有一个下标具有 <strong>负</strong> 余额。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">balance = [5,1,-4]</span></p>

<p><strong>输出：</strong><span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的移动序列如下：</p>

<ul>
	<li>从 <code>i = 1</code> 移动 1 个单位到 <code>i = 2</code>，结果 <code>balance = [5, 0, -3]</code></li>
	<li>从 <code>i = 0</code> 移动 1 个单位到 <code>i = 2</code>，结果 <code>balance = [4, 0, -2]</code></li>
	<li>从 <code>i = 0</code> 移动 1 个单位到 <code>i = 2</code>，结果 <code>balance = [3, 0, -1]</code></li>
	<li>从 <code>i = 0</code> 移动 1 个单位到 <code>i = 2</code>，结果 <code>balance = [2, 0, 0]</code></li>
</ul>

<p>因此，所需的最小移动次数是 4。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">balance = [1,2,-5,2]</span></p>

<p><strong>输出：</strong><span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的移动序列如下：</p>

<ul>
	<li>从 <code>i = 1</code> 移动 1 个单位到 <code>i = 2</code>，结果 <code>balance = [1, 1, -4, 2]</code></li>
	<li>从 <code>i = 1</code> 移动 1 个单位到 <code>i = 2</code>，结果 <code>balance = [1, 0, -3, 2]</code></li>
	<li>从 <code>i = 3</code> 移动 1 个单位到 <code>i = 2</code>，结果 <code>balance = [1, 0, -2, 1]</code></li>
	<li>从 <code>i = 3</code> 移动 1 个单位到 <code>i = 2</code>，结果 <code>balance = [1, 0, -1, 0]</code></li>
	<li>从 <code>i = 0</code> 移动 1 个单位到 <code>i = 1</code>，结果 <code>balance = [0, 1, -1, 0]</code></li>
	<li>从 <code>i = 1</code> 移动 1 个单位到 <code>i = 2</code>，结果 <code>balance = [0, 0, 0, 0]</code></li>
</ul>

<p>因此，所需的最小移动次数是 6。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">balance = [-3,2]</span></p>

<p><strong>输出：</strong><span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>对于 <code>balance = [-3, 2]</code>，无法使所有余额都非负，所以答案是 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == balance.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= balance[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>balance</code> 中初始至多有一个负值。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 至多一个负余额，环上单位转移的代价是距离。总和为负则无解；否则只需把唯一的亏空用左右两侧的正余额填平，按距离从近到远取用，移动次数为取出量乘距离。

我们首先计算数组 $\textit{balance}$ 的总和，如果总和小于 $0$，则无法使所有余额都非负，直接返回 $-1$。接着找到数组中最小的余额及其下标。如果最小余额大于等于 $0$，则所有余额已经是非负的，直接返回 $0$。

接下来，我们计算需要补足的余额数量 $\textit{need}$，即最小余额的相反数。然后从最小余额的下标开始，向左和向右遍历数组，依次从每个位置取出尽可能多的余额来补足 $\textit{need}$，并计算移动次数。直到 $\textit{need}$ 为 $0$，返回总的移动次数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{balance}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> At most one balance is negative, and a unit transfer on the ring costs its circular distance. A negative total is impossible; otherwise we fill the unique deficit from the nearest positive neighbors outward, adding $\textit{amount}\times\textit{distance}$ each time.

We first calculate the sum of the array $\textit{balance}$. If the sum is less than $0$, it is impossible to make all balances non-negative, so we directly return $-1$. Then we find the minimum balance in the array and its index. If the minimum balance is greater than or equal to $0$, all balances are already non-negative, so we directly return $0$.

Next, we calculate the amount of balance needed $\textit{need}$, which is the opposite of the minimum balance. Then starting from the index of the minimum balance, we traverse the array to the left and right, taking as much balance as possible from each position to fill $\textit{need}$, and calculate the number of moves. We continue until $\textit{need}$ becomes $0$, and return the total number of moves.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{balance}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入循环余额数组 balance"]) --> A{"数组总和小于 0?"}
    A -->|"是"| B(["总和不足，返回 -1"])
    A -->|"否"| C["找最小元素下标 idx，若 ≥ 0 则返回 0"]
    C --> D["从 idx 起按步距 dist = 1, 2.. 向左右环形取正余额补缺口"]
    D --> E["每次取 min(缺口, 邻居余额) 乘步距 dist 累加移动数"]
    E --> Z(["补足全部缺口后返回最少移动次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3776 Minimum Moves to Balance Circular Array.js](./3776%20Minimum%20Moves%20to%20Balance%20Circular%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-moves-to-balance-circular-array/description/
 */

/**
 * @param {number[]} balance
 * @return {number}
 */
function minMoves(balance) {
    const sum = balance.reduce((a, b)=>a + b, 0);
    if (sum < 0) {
        return -1;
    }
    const n = balance.length;
    let mn = balance[0], idx = 0;
    for(let i = 1; i < n; i++){
        if (balance[i] < mn) {
            mn = balance[i];
            idx = i;
        }
    }
    if (mn >= 0) {
        return 0;
    }
    let need = -mn;
    let ans = 0;
    for(let j = 1; j < n; j++){
        const a = balance[(idx - j + n) % n];
        const b = balance[(idx + j) % n];
        const c1 = Math.min(a, need);
        need -= c1;
        ans += c1 * j;
        const c2 = Math.min(b, need);
        need -= c2;
        ans += c2 * j;
    }
    return ans;
}
```

### Go

> 源码：[3776 Minimum Moves to Balance Circular Array.go](./3776%20Minimum%20Moves%20to%20Balance%20Circular%20Array.go)

```go
// @desc see:https://leetcode.com/problems/minimum-moves-to-balance-circular-array/description/

func minMoves(balance []int) int64 {
	var sum int64
	for _, b := range balance {
		sum += int64(b)
	}
	if sum < 0 {
		return -1
	}

	n := len(balance)
	mn := balance[0]
	idx := 0
	for i := 1; i < n; i++ {
		if balance[i] < mn {
			mn = balance[i]
			idx = i
		}
	}

	if mn >= 0 {
		return 0
	}

	need := -mn
	var ans int64

	for j := 1; j < n; j++ {
		a := balance[(idx-j+n)%n]
		b := balance[(idx+j)%n]

		c1 := min(a, need)
		need -= c1
		ans += int64(c1) * int64(j)

		c2 := min(b, need)
		need -= c2
		ans += int64(c2) * int64(j)
	}

	return ans
}
```

### Rust

> 源码：[3776 Minimum Moves to Balance Circular Array.rs](./3776%20Minimum%20Moves%20to%20Balance%20Circular%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-moves-to-balance-circular-array/description/

impl Solution {
    pub fn min_moves(balance: Vec<i32>) -> i64 {
        let sum: i64 = balance.iter().map(|&b| b as i64).sum();
        if sum < 0 {
            return -1;
        }

        let n = balance.len();
        let mut mn = balance[0];
        let mut idx = 0;
        for (i, &b) in balance.iter().enumerate().skip(1) {
            if b < mn {
                mn = b;
                idx = i;
            }
        }
        if mn >= 0 {
            return 0;
        }

        let mut need = -(mn as i64);
        let mut ans = 0i64;
        for j in 1..n {
            let a = balance[(idx + n - j) % n] as i64;
            let b = balance[(idx + j) % n] as i64;
            let c1 = a.min(need);
            need -= c1;
            ans += c1 * j as i64;
            let c2 = b.min(need);
            need -= c2;
            ans += c2 * j as i64;
            if need == 0 {
                break;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3776](https://leetcode.cn/problems/minimum-moves-to-balance-circular-array/description/) · [LeetCode #3776](https://leetcode.com/problems/minimum-moves-to-balance-circular-array/description/)。
