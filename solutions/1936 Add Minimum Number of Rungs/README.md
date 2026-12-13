# [1936. 新增的最少台阶数 (Add Minimum Number of Rungs)](https://leetcode.cn/problems/add-minimum-number-of-rungs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/add-minimum-number-of-rungs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/add-minimum-number-of-rungs/description/) | 源码：[JavaScript](./1936%20Add%20Minimum%20Number%20of%20Rungs.js) · [Go](./1936%20Add%20Minimum%20Number%20of%20Rungs.go) · [Rust](./1936%20Add%20Minimum%20Number%20of%20Rungs.rs)

## 题目描述

<p>给你一个 <strong>严格递增</strong> 的整数数组 <code>rungs</code> ，用于表示梯子上每一台阶的 <strong>高度</strong> 。当前你正站在高度为 <code>0</code> 的地板上，并打算爬到最后一个台阶。</p>

<p>另给你一个整数 <code>dist</code> 。每次移动中，你可以到达下一个距离你当前位置（地板或台阶）<strong>不超过</strong> <code>dist</code> 高度的台阶。当然，你也可以在任何正 <strong>整数</strong> 高度处插入尚不存在的新台阶。</p>

<p>返回爬到最后一阶时必须添加到梯子上的 <strong>最少</strong> 台阶数。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>rungs = [1,3,5,10], dist = 2
<strong>输出：</strong>2
<strong>解释：
</strong>现在无法到达最后一阶。
在高度为 7 和 8 的位置增设新的台阶，以爬上梯子。 
梯子在高度为 [1,3,5,<strong><em>7</em></strong>,<strong><em>8</em></strong>,10] 的位置上有台阶。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>rungs = [3,6,8,10], dist = 3
<strong>输出：</strong>0
<strong>解释：</strong>
这个梯子无需增设新台阶也可以爬上去。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>rungs = [3,4,6,7], dist = 2
<strong>输出：</strong>1
<strong>解释：</strong>
现在无法从地板到达梯子的第一阶。 
在高度为 1 的位置增设新的台阶，以爬上梯子。 
梯子在高度为 [<strong><em>1</em></strong>,3,4,6,7] 的位置上有台阶。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>rungs = [5], dist = 10
<strong>输出：</strong>0
<strong>解释：</strong>这个梯子无需增设新台阶也可以爬上去。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= rungs.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= rungs[i] <= 10<sup>9</sup></code></li>
	<li><code>1 <= dist <= 10<sup>9</sup></code></li>
	<li><code>rungs</code> <strong>严格递增</strong></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 模拟

> **思考**
>
> 相邻两档高度差超过 $\textit{dist}$ 时必须插入新档，且新档也受 $\textit{dist}$ 限制。 $n\le 10^5$、高度达 $10^9$，不能逐步模拟每一档。
>
> 从高度 $a$ 到 $b$ 最少插入 $\lfloor(b-a-1)/\textit{dist}\rfloor$ 档。在起点补 $0$ 后对相邻高度求和即可。
>
> 贪心把插入位置尽量拉满 $\textit{dist}$，不会比该公式更优。

根据题目描述，我们知道，每一次计划爬上一个新的台阶，都需要满足新的台阶的高度与当前所在位置的高度之差不超过 $\textit{dist}$，否则，我们需要贪心地在距离当前位置 $\textit{dist}$ 的地方插入一个新的台阶，爬上一个新的台阶，一共需要插入的台阶数为 $\lfloor \frac{b - a - 1}{\textit{dist}} \rfloor$，其中 $a$ 和 $b$ 分别为当前位置和新台阶的高度。那么答案即为所有插入的台阶数之和。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为 $\textit{rungs}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Simulation

> **Thinking**
>
> A gap larger than $\textit{dist}$ needs extra rungs, each also at most $\textit{dist}$ apart. Heights reach $10^9$, so we cannot step one rung at a time.
>
> The fewest inserts from $a$ to $b$ are $\lfloor(b-a-1)/\textit{dist}\rfloor$. Prefixing $0$ and summing adjacent pairs gives the total.
>
> Stretching each insert to $\textit{dist}$ is optimal for that closed form.

According to the problem description, we know that every time we plan to climb a new rung, we need to ensure that the height difference between the new rung and the current position does not exceed $\textit{dist}$. Otherwise, we need to greedily insert a new rung at a distance of $\textit{dist}$ from the current position, climb a new rung, and the total number of rungs to be inserted is $\lfloor \frac{b - a - 1}{\textit{dist}} \rfloor$, where $a$ and $b$ are the current position and the height of the new rung, respectively. The answer is the sum of all inserted rungs.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of $\textit{rungs}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入台阶 rungs 与步长 dist"]) --> A["初始化当前高度 prev=0 与新增数 ans=0"]
    A --> B["顺序遍历每个台阶高度 x"]
    B --> C["计算需补台阶数: ans += ⌊(x - prev - 1) / dist⌋"]
    C --> D["更新当前高度 prev = x"]
    D --> E{"遍历完所有台阶?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最少新增台阶数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1936 Add Minimum Number of Rungs.js](./1936%20Add%20Minimum%20Number%20of%20Rungs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/add-minimum-number-of-rungs/description/
 */

/**
 * @param {number[]} rungs
 * @param {number} dist
 * @return {number}
 */
function addRungs(rungs, dist) {
    let ans = 0;
    let prev = 0;
    for (const x of rungs){
        ans += (x - prev - 1) / dist | 0;
        prev = x;
    }
    return ans;
}
```

### Go

> 源码：[1936 Add Minimum Number of Rungs.go](./1936%20Add%20Minimum%20Number%20of%20Rungs.go)

```go
// @desc see:https://leetcode.com/problems/add-minimum-number-of-rungs/description/

func addRungs(rungs []int, dist int) (ans int) {
	prev := 0
	for _, x := range rungs {
		ans += (x - prev - 1) / dist
		prev = x
	}
	return
}
```

### Rust

> 源码：[1936 Add Minimum Number of Rungs.rs](./1936%20Add%20Minimum%20Number%20of%20Rungs.rs)

```rust
// @desc see:https://leetcode.com/problems/add-minimum-number-of-rungs/description/

impl Solution {
    pub fn add_rungs(rungs: Vec<i32>, dist: i32) -> i32 {
        let mut ans = 0;
        let mut prev = 0;

        for &x in rungs.iter() {
            ans += (x - prev - 1) / dist;
            prev = x;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1936](https://leetcode.cn/problems/add-minimum-number-of-rungs/description/) · [LeetCode #1936](https://leetcode.com/problems/add-minimum-number-of-rungs/description/)。
