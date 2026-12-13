# [1710. 卡车上的最大单元数 (Maximum Units on a Truck)](https://leetcode.cn/problems/maximum-units-on-a-truck/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-units-on-a-truck/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-units-on-a-truck/description/) | 源码：[JavaScript](./1710%20Maximum%20Units%20on%20a%20Truck.js) · [Go](./1710%20Maximum%20Units%20on%20a%20Truck.go) · [Rust](./1710%20Maximum%20Units%20on%20a%20Truck.rs)

## 题目描述

<p>请你将一些箱子装在 <strong>一辆卡车</strong> 上。给你一个二维数组 <code>boxTypes</code> ，其中 <code>boxTypes[i] = [numberOfBoxes<sub>i</sub>, numberOfUnitsPerBox<sub>i</sub>]</code> ：</p>

<ul>
	<li><code>numberOfBoxes<sub>i</sub></code> 是类型 <code>i</code> 的箱子的数量。</li>
	<li><code>numberOfUnitsPerBox<sub>i</sub></code><sub> </sub>是类型 <code>i</code> 每个箱子可以装载的单元数量。</li>
</ul>

<p>整数 <code>truckSize</code> 表示卡车上可以装载 <strong>箱子</strong> 的 <strong>最大数量</strong> 。只要箱子数量不超过 <code>truckSize</code> ，你就可以选择任意箱子装到卡车上。</p>

<p>返回卡车可以装载 <strong>单元</strong> 的 <strong>最大</strong> 总数<em>。</em></p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>boxTypes = [[1,3],[2,2],[3,1]], truckSize = 4
<strong>输出：</strong>8
<strong>解释：</strong>箱子的情况如下：
- 1 个第一类的箱子，里面含 3 个单元。
- 2 个第二类的箱子，每个里面含 2 个单元。
- 3 个第三类的箱子，每个里面含 1 个单元。
可以选择第一类和第二类的所有箱子，以及第三类的一个箱子。
单元总数 = (1 * 3) + (2 * 2) + (1 * 1) = 8</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>boxTypes = [[5,10],[2,5],[4,7],[3,9]], truckSize = 10
<strong>输出：</strong>91
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= boxTypes.length <= 1000</code></li>
	<li><code>1 <= numberOfBoxes<sub>i</sub>, numberOfUnitsPerBox<sub>i</sub> <= 1000</code></li>
	<li><code>1 <= truckSize <= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 卡车容量按箱计数，而目标是单元数最大。同类箱单元数相同，应优先装单元密度高的箱子。
>
> 按每箱单元数降序排序后，依次装入 $\min(\textit{truckSize},\text{箱数})$ 个，更新剩余容量，容量耗尽即停。

根据题意，我们应该选择尽可能多的单元数，因此，我们先对 `boxTypes` 按照单元数从大到小的顺序排列。

然后从前往后遍历 `boxTypes`，选择最多 $\textit{truckSize}$ 个箱子，累加单元数。

时间复杂度 $O(n \log n)$。其中 $n$ 表示二维数组 $\textit{boxTypes}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Capacity is measured in boxes, but the objective is units. Boxes of one type share the same unit count, so denser types should be taken first.
>
> Sort by units per box descending and load $\min(\textit{truckSize},\textit{count})$ of each type, decreasing remaining capacity until it is gone.

According to the problem, we should choose as many units as possible. Therefore, we first sort `boxTypes` in descending order of the number of units.

Then we traverse `boxTypes` from front to back, choose up to $\textit{truckSize}$ boxes, and accumulate the number of units.

The time complexity is $O(n \log n)$, where $n$ is the length of the two-dimensional array $\textit{boxTypes}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 boxTypes 与卡车容量 truckSize"]) --> A["按每箱单元数从大到小排序 boxTypes"]
    A --> B["依次遍历每类箱子 [count, size]"]
    B --> C["装入箱数 = min(truckSize, count)，累加单元数"]
    C --> D["truckSize 减去 count"]
    D --> E{"truckSize ≤ 0?"}
    E -->|"是"| Z(["提前终止，返回总单元数 ans"])
    E -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1710 Maximum Units on a Truck.js](./1710%20Maximum%20Units%20on%20a%20Truck.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-units-on-a-truck/description/
 */

/**
 * @param {number[][]} boxTypes
 * @param {number} truckSize
 * @return {number}
 */
function maximumUnits(boxTypes, truckSize) {
    boxTypes.sort(([_, a], [__, b])=>b - a);
    let ans = 0;
    for (const [count, size] of boxTypes){
        ans += Math.min(truckSize, count) * size;
        truckSize -= count;
        if (truckSize < 0) {
            break;
        }
    }
    return ans;
}
```

### Go

> 源码：[1710 Maximum Units on a Truck.go](./1710%20Maximum%20Units%20on%20a%20Truck.go)

```go
// @desc see:https://leetcode.com/problems/maximum-units-on-a-truck/description/

func maximumUnits(boxTypes [][]int, truckSize int) (ans int) {
	sort.Slice(boxTypes, func(i, j int) bool { return boxTypes[i][1] > boxTypes[j][1] })
	for _, e := range boxTypes {
		a, b := e[0], e[1]
		ans += b * min(truckSize, a)
		truckSize -= a
		if truckSize <= 0 {
			break
		}
	}
	return
}
```

### Rust

> 源码：[1710 Maximum Units on a Truck.rs](./1710%20Maximum%20Units%20on%20a%20Truck.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-units-on-a-truck/description/

impl Solution {
    pub fn maximum_units(mut box_types: Vec<Vec<i32>>, truck_size: i32) -> i32 {
        box_types.sort_by(|a, b| b[1].cmp(&a[1]));
        let mut sum = 0;
        let mut ans = 0;
        for box_type in box_types.iter() {
            if sum + box_type[0] < truck_size {
                sum += box_type[0];
                ans += box_type[0] * box_type[1];
            } else {
                ans += (truck_size - sum) * box_type[1];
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
- 题目来源：[力扣中文 #1710](https://leetcode.cn/problems/maximum-units-on-a-truck/description/) · [LeetCode #1710](https://leetcode.com/problems/maximum-units-on-a-truck/description/)。
