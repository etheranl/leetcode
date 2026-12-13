# [2861. 最大合金数 (Maximum Number of Alloys)](https://leetcode.cn/problems/maximum-number-of-alloys/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-alloys/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-alloys/description/) | 源码：[JavaScript](./2861%20Maximum%20Number%20of%20Alloys.js) · [Go](./2861%20Maximum%20Number%20of%20Alloys.go) · [Rust](./2861%20Maximum%20Number%20of%20Alloys.rs)

## 题目描述

<p>假设你是一家合金制造公司的老板，你的公司使用多种金属来制造合金。现在共有 <code>n</code> 种不同类型的金属可以使用，并且你可以使用 <code>k</code> 台机器来制造合金。每台机器都需要特定数量的每种金属来创建合金。</p>

<p>对于第 <code>i</code> 台机器而言，创建合金需要 <code>composition[i][j]</code> 份 <code>j</code> 类型金属。最初，你拥有 <code>stock[x]</code> 份 <code>x</code> 类型金属，而每购入一份 <code>x</code> 类型金属需要花费 <code>cost[x]</code> 的金钱。</p>

<p>给你整数 <code>n</code>、<code>k</code>、<code>budget</code>，下标从 <strong>1</strong> 开始的二维数组 <code>composition</code>，两个下标从 <strong>1</strong> 开始的数组 <code>stock</code> 和 <code>cost</code>，请你在预算不超过 <code>budget</code> 金钱的前提下，<strong>最大化</strong> 公司制造合金的数量。</p>

<p><strong>所有合金都需要由同一台机器制造。</strong></p>

<p>返回公司可以制造的最大合金数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3, k = 2, budget = 15, composition = [[1,1,1],[1,1,10]], stock = [0,0,0], cost = [1,2,3]
<strong>输出：</strong>2
<strong>解释：</strong>最优的方法是使用第 1 台机器来制造合金。
要想制造 2 份合金，我们需要购买：
- 2 份第 1 类金属。
- 2 份第 2 类金属。
- 2 份第 3 类金属。
总共需要 2 * 1 + 2 * 2 + 2 * 3 = 12 的金钱，小于等于预算 15 。
注意，我们最开始时候没有任何一类金属，所以必须买齐所有需要的金属。
可以证明在示例条件下最多可以制造 2 份合金。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3, k = 2, budget = 15, composition = [[1,1,1],[1,1,10]], stock = [0,0,100], cost = [1,2,3]
<strong>输出：</strong>5
<strong>解释：</strong>最优的方法是使用第 2 台机器来制造合金。 
要想制造 5 份合金，我们需要购买： 
- 5 份第 1 类金属。
- 5 份第 2 类金属。 
- 0 份第 3 类金属。 
总共需要 5 * 1 + 5 * 2 + 0 * 3 = 15 的金钱，小于等于预算 15 。 
可以证明在示例条件下最多可以制造 5 份合金。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 2, k = 3, budget = 10, composition = [[2,1],[1,2],[1,1]], stock = [1,1], cost = [5,5]
<strong>输出：</strong>2
<strong>解释：</strong>最优的方法是使用第 3 台机器来制造合金。
要想制造 2 份合金，我们需要购买：
- 1 份第 1 类金属。
- 1 份第 2 类金属。
总共需要 1 * 5 + 1 * 5 = 10 的金钱，小于等于预算 10 。
可以证明在示例条件下最多可以制造 2 份合金。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, k &lt;= 100</code></li>
	<li><code>0 &lt;= budget &lt;= 10<sup>8</sup></code></li>
	<li><code>composition.length == k</code></li>
	<li><code>composition[i].length == n</code></li>
	<li><code>1 &lt;= composition[i][j] &lt;= 100</code></li>
	<li><code>stock.length == cost.length == n</code></li>
	<li><code>0 &lt;= stock[i] &lt;= 10<sup>8</sup></code></li>
	<li><code>1 &lt;= cost[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 全部合金须由同一台机器制造。产量越大花费越多，故对每台机器二分产量 $x$，用库存与单价计算补料费用是否不超过预算，再在所有机器中取最大可行 $x$。

我们注意到，所有合金都需要由同一台机器制造，因此我们可以枚举使用哪一台机器来制造合金。

对于每一台机器，我们可以使用二分查找的方法找出最大的整数 $x$，使得我们可以使用这台机器制造 $x$ 份合金。找出所有 $x$ 中的最大值即为答案。

时间复杂度 $O(nk \log M)$，空间复杂度 $O(1)$。其中 $M$ 是二分查找的上界，本题中 $M \leq 2 \times 10^8$。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Every alloy must come from one machine. Cost grows with the number produced, so for each machine we binary-search the largest $x$ whose extra-metal cost stays within budget, then take the best $x$ over machines.

We note that all alloys need to be made by the same machine, so we can enumerate which machine to use to make the alloy.

For each machine, we can use binary search to find the maximum integer $x$ such that we can use this machine to make $x$ alloys. The maximum of all $x$ is the answer.

The time complexity is $O(nk \log M)$, and the space complexity is $O(1)$, where $M$ is the upper bound of the binary search, and in this problem, $M \leq 2 \times 10^8$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 composition、库存 stock 与预算 budget"]) --> A["设置二分下界 l = 0，上界 r = budget + stock[0]"]
    A --> B["二分查找目标产量 mid"]
    B --> C["枚举每台机器累加 max(0, mid × need - stock) × cost"]
    C --> D{"存在一台机器总花费 ≤ budget?"}
    D -->|"是"| E["可行，收紧左边界 l = mid"]
    D -->|"否"| F["超支，收紧右边界 r = mid - 1"]
    E --> B
    F --> B
    B -->|"二分结束"| Z(["返回最大可行合金数 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2861 Maximum Number of Alloys.js](./2861%20Maximum%20Number%20of%20Alloys.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-alloys/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @param {number} budget
 * @param {number[][]} composition
 * @param {number[]} stock
 * @param {number[]} cost
 * @return {number}
 */
function maxNumberOfAlloys(n, k, budget, composition, stock, cost) {
    let l = 0;
    let r = budget + stock[0];
    const isValid = (target)=>{
        for (const currMachine of composition){
            let remain = budget;
            for(let i = 0; i < n; ++i){
                let need = Math.max(0, target * currMachine[i] - stock[i]);
                remain -= need * cost[i];
            }
            if (remain >= 0) {
                return true;
            }
        }
        return false;
    };
    while(l < r){
        const mid = l + r + 1 >> 1;
        if (isValid(mid)) {
            l = mid;
        } else {
            r = mid - 1;
        }
    }
    return l;
}
```

### Go

> 源码：[2861 Maximum Number of Alloys.go](./2861%20Maximum%20Number%20of%20Alloys.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-alloys/description/

func maxNumberOfAlloys(n int, k int, budget int, composition [][]int, stock []int, cost []int) int {
	isValid := func(target int) bool {
		for _, currMachine := range composition {
			remain := budget
			for i, x := range currMachine {
				need := max(0, x*target-stock[i])
				remain -= need * cost[i]
			}
			if remain >= 0 {
				return true
			}
		}
		return false
	}

	l, r := 0, budget+stock[0]
	for l < r {
		mid := (l + r + 1) >> 1
		if isValid(mid) {
			l = mid
		} else {
			r = mid - 1
		}
	}
	return l
}
```

### Rust

> 源码：[2861 Maximum Number of Alloys.rs](./2861%20Maximum%20Number%20of%20Alloys.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-alloys/description/

impl Solution {
    pub fn max_number_of_alloys(
        n: i32,
        k: i32,
        budget: i32,
        composition: Vec<Vec<i32>>,
        stock: Vec<i32>,
        cost: Vec<i32>,
    ) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2861](https://leetcode.cn/problems/maximum-number-of-alloys/description/) · [LeetCode #2861](https://leetcode.com/problems/maximum-number-of-alloys/description/)。
