# [1687. 从仓库到码头运输箱子 (Delivering Boxes from Storage to Ports)](https://leetcode.cn/problems/delivering-boxes-from-storage-to-ports/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`队列`、`数组`、`动态规划`、`前缀和`、`单调队列`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/delivering-boxes-from-storage-to-ports/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delivering-boxes-from-storage-to-ports/description/) | 源码：[JavaScript](./1687%20Delivering%20Boxes%20from%20Storage%20to%20Ports.js) · [Go](./1687%20Delivering%20Boxes%20from%20Storage%20to%20Ports.go) · [Rust](./1687%20Delivering%20Boxes%20from%20Storage%20to%20Ports.rs)

## 题目描述

<p>你有一辆货运卡车，你需要用这一辆车把一些箱子从仓库运送到码头。这辆卡车每次运输有&nbsp;<strong>箱子数目的限制</strong>&nbsp;和 <strong>总重量的限制</strong>&nbsp;。</p>

<p>给你一个箱子数组&nbsp;<code>boxes</code>&nbsp;和三个整数 <code>portsCount</code>, <code>maxBoxes</code>&nbsp;和&nbsp;<code>maxWeight</code>&nbsp;，其中&nbsp;<code>boxes[i] = [ports<sub>​​i</sub>​, weight<sub>i</sub>]</code>&nbsp;。</p>

<ul>
	<li><code>ports<sub>​​i</sub></code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个箱子需要送达的码头，&nbsp;<code>weights<sub>i</sub></code>&nbsp;是第&nbsp;<code>i</code>&nbsp;个箱子的重量。</li>
	<li><code>portsCount</code>&nbsp;是码头的数目。</li>
	<li><code>maxBoxes</code> 和&nbsp;<code>maxWeight</code>&nbsp;分别是卡车每趟运输箱子数目和重量的限制。</li>
</ul>

<p>箱子需要按照 <strong>数组顺序</strong>&nbsp;运输，同时每次运输需要遵循以下步骤：</p>

<ul>
	<li>卡车从&nbsp;<code>boxes</code>&nbsp;队列中按顺序取出若干个箱子，但不能违反&nbsp;<code>maxBoxes</code> 和&nbsp;<code>maxWeight</code>&nbsp;限制。</li>
	<li>对于在卡车上的箱子，我们需要 <strong>按顺序</strong>&nbsp;处理它们，卡车会通过 <strong>一趟行程</strong>&nbsp;将最前面的箱子送到目的地码头并卸货。如果卡车已经在对应的码头，那么不需要 <strong>额外行程</strong>&nbsp;，箱子也会立马被卸货。</li>
	<li>卡车上所有箱子都被卸货后，卡车需要 <strong>一趟行程</strong>&nbsp;回到仓库，从箱子队列里再取出一些箱子。</li>
</ul>

<p>卡车在将所有箱子运输并卸货后，最后必须回到仓库。</p>

<p>请你返回将所有箱子送到相应码头的&nbsp;<b>最少行程</b>&nbsp;次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>boxes = [[1,1],[2,1],[1,1]], portsCount = 2, maxBoxes = 3, maxWeight = 3
<b>输出：</b>4
<b>解释：</b>最优策略如下：
- 卡车将所有箱子装上车，到达码头 1 ，然后去码头 2 ，然后再回到码头 1 ，最后回到仓库，总共需要 4 趟行程。
所以总行程数为 4 。
注意到第一个和第三个箱子不能同时被卸货，因为箱子需要按顺序处理（也就是第二个箱子需要先被送到码头 2 ，然后才能处理第三个箱子）。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>boxes = [[1,2],[3,3],[3,1],[3,1],[2,4]], portsCount = 3, maxBoxes = 3, maxWeight = 6
<b>输出：</b>6
<b>解释：</b>最优策略如下：
- 卡车首先运输第一个箱子，到达码头 1 ，然后回到仓库，总共 2 趟行程。
- 卡车运输第二、第三、第四个箱子，到达码头 3 ，然后回到仓库，总共 2 趟行程。
- 卡车运输第五个箱子，到达码头 2 ，回到仓库，总共 2 趟行程。
总行程数为 2 + 2 + 2 = 6 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>boxes = [[1,4],[1,2],[2,1],[2,1],[3,2],[3,4]], portsCount = 3, maxBoxes = 6, maxWeight = 7
<b>输出：</b>6
<b>解释：</b>最优策略如下：
- 卡车运输第一和第二个箱子，到达码头 1 ，然后回到仓库，总共 2 趟行程。
- 卡车运输第三和第四个箱子，到达码头 2 ，然后回到仓库，总共 2 趟行程。
- 卡车运输第五和第六个箱子，到达码头 3 ，然后回到仓库，总共 2 趟行程。
总行程数为 2 + 2 + 2 = 6 。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<b>输入：</b>boxes = [[2,4],[2,5],[3,1],[3,2],[3,7],[3,1],[4,4],[1,3],[5,2]], portsCount = 5, maxBoxes = 5, maxWeight = 7
<b>输出：</b>14
<b>解释：</b>最优策略如下：
- 卡车运输第一个箱子，到达码头 2 ，然后回到仓库，总共 2 趟行程。
- 卡车运输第二个箱子，到达码头 2 ，然后回到仓库，总共 2 趟行程。
- 卡车运输第三和第四个箱子，到达码头 3 ，然后回到仓库，总共 2 趟行程。
- 卡车运输第五个箱子，到达码头 3 ，然后回到仓库，总共 2 趟行程。
- 卡车运输第六和第七个箱子，到达码头 3 ，然后去码头 4 ，然后回到仓库，总共 3 趟行程。
- 卡车运输第八和第九个箱子，到达码头 1 ，然后去码头 5 ，然后回到仓库，总共 3 趟行程。
总行程数为 2 + 2 + 2 + 2 + 3 + 3 = 14 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= boxes.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= portsCount, maxBoxes, maxWeight &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= ports<sub>​​i</sub> &lt;= portsCount</code></li>
	<li><code>1 &lt;= weights<sub>i</sub> &lt;= maxWeight</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 箱子必须按序连续装车，每趟有件数、重量上限，行程包含往返仓库以及相邻不同码头的跳转。 $f[i]$ 为送完前 $i$ 箱的最少行程，枚举上一趟的分界 $j$。
>
> 码头跳转次数用前缀和 $cs$ 在 $O(1)$ 内得到，再加上往返的 $2$。 $n$ 达 $10^5$ 时该 $O(n^2)$ 转移仅作为正确但不实用的基线。

我们定义 $f[i]$ 表示把前 $i$ 个箱子从仓库运送到相应码头的最少行程数，那么答案就是 $f[n]$。

箱子需要按数组顺序运输，每一次运输，卡车会按顺序取出连续的几个箱子，然后依次送往对应的码头，全部送达之后，又回到了仓库。

因此，我们可以枚举上一次运输的最后一个箱子的编号 $j$，那么 $f[i]$ 就可以从 $f[j]$ 转移而来，转移的时候，我们需要考虑以下几个问题：

- 从 $f[j]$ 转移过来的时候，卡车上的箱子数量不能超过 $\textit{maxBoxes}$
- 从 $f[j]$ 转移过来的时候，卡车上的箱子总重量不能超过 $\textit{maxWeight}$

状态转移方程为：

$$
f[i] = \min_{j \in [i - \textit{maxBoxes}, i - 1]} \left(f[j] + \sum_{k = j + 1}^i \textit{cost}(k)\right)
$$

其中 $\sum_{k = j + 1}^i \textit{cost}(k)$ 表示通过一次运输，把 $[j+1,..i]$ 这些箱子送往对应的码头所需要的行程数。这部分行程数可以通过前缀和快速计算出来。

简单举个例子，假设我们取出了 $1, 2, 3$ 这三个箱子，需要送往 $4, 4, 5$ 这三个码头，那么我们首先要从仓库到 $4$ 号码头，然后再从 $4$ 号码头到 $5$ 号码头，最后再从 $5$ 号码头回到仓库。可以发现，从仓库到码头，以及从码头到仓库，需要花费 $2$ 趟行程，而从码头到码头的行程数，取决于相邻两个码头是否相同，如果不相同，那么行程数会增加 $1$，否则不变。因此，我们可以通过前缀和，计算出码头之间的行程数，再加上首尾两趟行程，就能把 $[j+1,..i]$ 这些箱子送往对应的码头所需要的行程数计算出来。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是箱子的数量。本题数据规模达到 $10^5$，该做法会超出时间限制。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Boxes must be taken in contiguous prefix segments with count and weight caps. A trip includes the warehouse round-trip plus jumps between distinct adjacent ports. $f[i]$ is the fewest trips to finish $i$ boxes, enumerating the previous cut $j$.
>
> Port jumps are a prefix $cs$ plus $2$ for the round-trip. At $n=10^5$ this $O(n^2)$ transition is only a correct baseline.

We define $f[i]$ as the minimum number of trips required to transport the first $i$ boxes from the warehouse to the corresponding docks, so the answer is $f[n]$.

The boxes need to be transported in the order of the array. Each time, the truck will take out several consecutive boxes in order, then deliver them to the corresponding docks one by one. After all are delivered, it returns to the warehouse.

Therefore, we can enumerate the index $j$ of the last box transported in the last trip. Then $f[i]$ can be transferred from $f[j]$. During the transfer, we need to consider the following issues:

- When transferring from $f[j]$, the number of boxes on the truck cannot exceed $\textit{maxBoxes}$
- When transferring from $f[j]$, the total weight of the boxes on the truck cannot exceed $\textit{maxWeight}$

The state transition equation is:

$$
f[i] = \min_{j \in [i - \textit{maxBoxes}, i - 1]} \left(f[j] + \sum_{k = j + 1}^i \textit{cost}(k)\right)
$$

Where $\sum_{k = j + 1}^i \textit{cost}(k)$ represents the number of trips required to deliver the boxes in $[j+1,..i]$ to their corresponding docks in one trip. This part of the trip count can be quickly calculated using prefix sums.

For example, suppose we take out boxes $1, 2, 3$ and need to deliver them to docks $4, 4, 5$. We first go from the warehouse to dock $4$, then from dock $4$ to dock $5$, and finally from dock $5$ back to the warehouse. It can be seen that it takes $2$ trips to go from the warehouse to the dock and from the dock back to the warehouse. The number of trips from dock to dock depends on whether the two adjacent docks are the same. If they are not the same, the number of trips will increase by $1$, otherwise it remains the same. Therefore, we can calculate the number of trips between docks using prefix sums, and add two trips for the start and end, to calculate the number of trips required to deliver the boxes in $[j+1,..i]$ to their corresponding docks.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the number of boxes. This approach exceeds the time limit under the given constraints.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 boxes、maxBoxes、maxWeight"]) --> A["初始化 DP 数组 minTrips，窗口左端 start = 0"]
    A --> B["右移右端点 i，累加箱数、重量与码头跳变 portChanges"]
    B --> C{"超出件数、重量或左端多余?"}
    C -->|"是"| D["右移 start 并扣除对应箱重与跳变"]
    D --> C
    C -->|"否"| E["转移 minTrips[i + 1] = minTrips[start] + portChanges + 2"]
    E --> B
    B --> Z(["返回 minTrips[n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1687 Delivering Boxes from Storage to Ports.js](./1687%20Delivering%20Boxes%20from%20Storage%20to%20Ports.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delivering-boxes-from-storage-to-ports/description/
 */

/**
 * @param {number[][]} boxes
 * @param {number} portsCount
 * @param {number} maxBoxes
 * @param {number} maxWeight
 * @return {number}
 */
var boxDelivering = function(boxes, portsCount, maxBoxes, maxWeight) {
  const n = boxes.length;
  const minTrips = new Array(n + 1).fill(0);
  let start = 0;
  let portChanges = 0;

  for (let end = 0; end < n; end++) {
    maxBoxes--;
    maxWeight -= boxes[end][1];
    if (end > 0 && boxes[end][0] !== boxes[end - 1][0]) portChanges++;

    while (maxBoxes < 0 || maxWeight < 0
          || (start < end && minTrips[start + 1] === minTrips[start])) {
      maxBoxes++;
      maxWeight += boxes[start++][1];
      if (start > 0 && boxes[start][0] !== boxes[start - 1][0]) portChanges--;
    }

    minTrips[end + 1] = portChanges + 2 + minTrips[start];
  }

  return minTrips[n];
};
```

### Go

> 源码：[1687 Delivering Boxes from Storage to Ports.go](./1687%20Delivering%20Boxes%20from%20Storage%20to%20Ports.go)

```go
// @desc see:https://leetcode.com/problems/delivering-boxes-from-storage-to-ports/description/

func boxDelivering(boxes [][]int, portsCount int, maxBoxes int, maxWeight int) int {
	n := len(boxes)
	ws := make([]int, n+1)
	cs := make([]int, n)
	for i, box := range boxes {
		p, w := box[0], box[1]
		ws[i+1] = ws[i] + w
		if i < n-1 {
			t := 0
			if p != boxes[i+1][0] {
				t++
			}
			cs[i+1] = cs[i] + t
		}
	}
	f := make([]int, n+1)
	for i := 1; i <= n; i++ {
		f[i] = 1 << 30
		for j := max(0, i-maxBoxes); j < i; j++ {
			if ws[i]-ws[j] <= maxWeight {
				f[i] = min(f[i], f[j]+cs[i-1]-cs[j]+2)
			}
		}
	}
	return f[n]
}
```

### Rust

> 源码：[1687 Delivering Boxes from Storage to Ports.rs](./1687%20Delivering%20Boxes%20from%20Storage%20to%20Ports.rs)

```rust
// @desc see:https://leetcode.com/problems/delivering-boxes-from-storage-to-ports/description/

struct Window {
    start: usize,
    weight: u32,
    trips: u32,
}

impl Window {
    fn shift_start(&mut self, boxes: &[(u32, u32)]) {
        let (old_port, old_weight) = boxes[self.start];

        self.weight -= old_weight;
        self.trips -= u32::from(old_port != boxes[self.start + 1].0);
        self.start += 1;
    }
}

impl Solution {
    pub fn box_delivering(boxes: Vec<Vec<i32>>, ports_count: i32, max_boxes: i32, max_weight: i32) -> i32 {
        let boxes = boxes
            .into_iter()
            .map(|box_| {
                let [port, weight] = box_.try_into().ok().unwrap();

                (port.cast_unsigned(), weight.cast_unsigned())
            })
            .collect::<Box<_>>();

        let _ = ports_count;
        let max_boxes = max_boxes.cast_unsigned() as usize;
        let max_weight = max_weight.cast_unsigned();
        let mut cache = vec![0_u32; boxes.len()].into_boxed_slice();

        let mut window = Window {
            start: 0,
            weight: 0,
            trips: 1,
        };

        let mut prev_port = u32::MAX;

        for (i, &(port, weight)) in boxes.iter().enumerate() {
            window.weight += weight;
            window.trips += u32::from(port != prev_port);
            prev_port = port;

            while window.weight > max_weight {
                window.shift_start(&boxes);
            }

            if i - window.start == max_boxes {
                window.shift_start(&boxes);
            }

            let prev_trips = cache.get(window.start.wrapping_sub(1)).copied().unwrap_or_default();

            for &cost in &cache[window.start..i] {
                if cost == prev_trips {
                    window.shift_start(&boxes);
                } else {
                    break;
                }
            }

            cache[i] = prev_trips + window.trips;
        }

        *cache.last().unwrap() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1687](https://leetcode.cn/problems/delivering-boxes-from-storage-to-ports/description/) · [LeetCode #1687](https://leetcode.com/problems/delivering-boxes-from-storage-to-ports/description/)。
