# [1029. 两地调度 (Two City Scheduling)](https://leetcode.cn/problems/two-city-scheduling/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`匈牙利算法`、`排序`、`SSP 算法`
>
> [力扣中文题面](https://leetcode.cn/problems/two-city-scheduling/description/) · [LeetCode 英文题面](https://leetcode.com/problems/two-city-scheduling/description/) | 源码：[JavaScript](./1029%20Two%20City%20Scheduling.js) · [Go](./1029%20Two%20City%20Scheduling.go) · [Rust](./1029%20Two%20City%20Scheduling.rs)

## 题目描述

<p>公司计划面试 <code>2n</code> 人。给你一个数组 <code>costs</code> ，其中 <code>costs[i] = [aCost<sub>i</sub>, bCost<sub>i</sub>]</code> 。第 <code>i</code> 人飞往 <code>a</code> 市的费用为 <code>aCost<sub>i</sub></code> ，飞往 <code>b</code> 市的费用为 <code>bCost<sub>i</sub></code> 。</p>

<p>返回将每个人都飞到 <code>a</code> 、<code>b</code> 中某座城市的最低费用，要求每个城市都有 <code>n</code> 人抵达<strong>。</strong></p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>costs = [[10,20],[30,200],[400,50],[30,20]]
<strong>输出：</strong>110
<strong>解释：</strong>
第一个人去 a 市，费用为 10。
第二个人去 a 市，费用为 30。
第三个人去 b 市，费用为 50。
第四个人去 b 市，费用为 20。

最低总费用为 10 + 30 + 50 + 20 = 110，每个城市都有一半的人在面试。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>costs = [[259,770],[448,54],[926,667],[184,139],[840,118],[577,469]]
<strong>输出：</strong>1859
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>costs = [[515,563],[451,713],[537,709],[343,819],[855,779],[457,60],[650,359],[631,42]]
<strong>输出：</strong>3086
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 * n == costs.length</code></li>
	<li><code>2 <= costs.length <= 100</code></li>
	<li><code>costs.length</code> 为偶数</li>
	<li><code>1 <= aCost<sub>i</sub>, bCost<sub>i</sub> <= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 从 $2n$ 人中选 $n$ 个去 $A$、其余去 $B$，子集枚举不可行。先让所有人去 $B$，再改派 $n$ 人去 $A$，总费用的变化是 $\textit{aCost}-\textit{bCost}$。
>
> 减少量越大（差值越小）的人越应该改去 $A$。按 $\textit{aCost}-\textit{bCost}$ 升序排序后，前 $n$ 人去 $A$、后 $n$ 人去 $B$，即为最优分配。
>
> 排序后对半求和即可。

我们不妨先假设所有人都去 $b$ 市，然后我们要从中选出 $n$ 个人去 $a$ 市，使得总费用最小。如果一个人去 $a$ 市的费用比去 $b$ 市的费用小，我们把这个人从 $b$ 市调到 $a$ 市，这样总费用就会减少。因此，我们可以将所有人按照去 $a$ 市的费用与去 $b$ 市的费用的差值从小到大排序，然后选出前 $n$ 个人去 $a$ 市，剩下的人去 $b$ 市，这样总费用就是最小的。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{costs}$ 的长度。

相似题目：

- [2611. 老鼠和奶酪](https://github.com/doocs/leetcode/blob/main/solution/2600-2699/2611.Mice%20and%20Cheese/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Choosing which $n$ of $2n$ people fly to $A$ is exponential if done by subsets. Sending everyone to $B$ and then switching $n$ people to $A$ changes the cost by $\textit{aCost}-\textit{bCost}$.
>
> The people with the smallest (most negative) differences save the most when switched. Sorting by $\textit{aCost}-\textit{bCost}$ and sending the first half to $A$ and the rest to $B$ is optimal.
>
> The answer is the corresponding half-and-half sum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入费用数组 costs"]) --> A["按 aCost - bCost 升序排序"]
    A --> B["令半数 n = costs.length / 2, 初始化 ans = 0"]
    B --> C["遍历 i 从 0 到 n - 1"]
    C --> D["前 n 人去 A 市, 后 n 人去 B 市: ans += costs[i][0] + costs[i+n][1]"]
    D --> C
    C -->|"累加结束"| Z(["返回最低总费用 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1029 Two City Scheduling.js](./1029%20Two%20City%20Scheduling.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/two-city-scheduling/description/
 */

/**
 * @param {number[][]} costs
 * @return {number}
 */
function twoCitySchedCost(costs) {
    costs.sort((a, b)=>a[0] - a[1] - (b[0] - b[1]));
    const n = costs.length >> 1;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        ans += costs[i][0] + costs[i + n][1];
    }
    return ans;
}
```

### Go

> 源码：[1029 Two City Scheduling.go](./1029%20Two%20City%20Scheduling.go)

```go
// @desc see:https://leetcode.com/problems/two-city-scheduling/description/

func twoCitySchedCost(costs [][]int) (ans int) {
	sort.Slice(costs, func(i, j int) bool {
		return costs[i][0]-costs[i][1] < costs[j][0]-costs[j][1]
	})
	n := len(costs) >> 1
	for i, a := range costs[:n] {
		ans += a[0] + costs[i+n][1]
	}
	return
}
```

### Rust

> 源码：[1029 Two City Scheduling.rs](./1029%20Two%20City%20Scheduling.rs)

```rust
// @desc see:https://leetcode.com/problems/two-city-scheduling/description/

impl Solution {
    pub fn two_city_sched_cost(costs: Vec<Vec<i32>>) -> i32 {
        let n = costs.len() / 2;
        let mut cache = vec![u32::MAX / 2; n + 1];

        cache[0] = 0;

        for (max_count, cost) in (2..).zip(&costs) {
            let [cost_a, cost_b] = <[_; 2]>::try_from(cost.as_slice()).unwrap();
            let (cost_a, cost_b) = (cost_a.cast_unsigned(), cost_b.cast_unsigned());
            let count = max_count.min(n + 1);

            let mut iter = cache[..count].iter_mut().rev();
            let mut next = iter.next().unwrap();

            for current in iter {
                *next = (*current + cost_a).min(*next + cost_b);
                next = current;
            }

            *next += cost_b;
        }

        *cache.last().unwrap() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1029](https://leetcode.cn/problems/two-city-scheduling/description/) · [LeetCode #1029](https://leetcode.com/problems/two-city-scheduling/description/)。
