# [1580. 把箱子放进仓库里 II (Put Boxes Into the Warehouse II) 🔒](https://leetcode.cn/problems/put-boxes-into-the-warehouse-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/put-boxes-into-the-warehouse-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/put-boxes-into-the-warehouse-ii/description/) | 源码：[JavaScript](./1580%20Put%20Boxes%20Into%20the%20Warehouse%20II.js) · [Go](./1580%20Put%20Boxes%20Into%20the%20Warehouse%20II.go) · [Rust](./1580%20Put%20Boxes%20Into%20the%20Warehouse%20II.rs)

## 题目描述

<p>给定两个正整数数组 <code>boxes</code> 和 <code>warehouse</code> ，分别包含单位宽度的箱子的高度，以及仓库中<code>n</code>个房间各自的高度。仓库的房间分别从<code>0</code> 到 <code>n - 1</code>自左向右编号，<code>warehouse[i]</code>（索引从 0 开始）是第 <code>i</code> 个房间的高度。</p>

<p>箱子放进仓库时遵循下列规则：</p>

<ul>
	<li>箱子不可叠放。</li>
	<li>你可以重新调整箱子的顺序。</li>
	<li>箱子可以从任意方向（左边或右边）推入仓库中。</li>
	<li>如果仓库中某房间的高度小于某箱子的高度，则这个箱子和之后的箱子都会停在这个房间的前面。</li>
</ul>

<p>你最多可以在仓库中放进多少个箱子？</p>

<p> </p>

<p><strong>示例 1:</strong></p>
<img alt="" src="./images/22.png" style="width: 401px; height: 202px;" />
<pre>
<strong>输入:</strong> boxes = [1,2,2,3,4], warehouse = [3,4,1,2]
<strong>输出:</strong> 4
<strong>解释:
<img alt="" src="./images/22-1.png" style="width: 240px; height: 202px;" />
</strong>我们可以按如下顺序推入箱子:
1- 从左边或右边把黄色箱子推入2号房间；
2- 从右边把橙色箱子推入3号房间；
3- 从左边把绿色箱子推入1号房间；
4- 从左边把红色箱子推入0号房间；
还有其他方式推入4个箱子，比如交换红色与绿色箱子，或者交换红色与橙色箱子。
</pre>

<p><strong>示例 2:</strong></p>
<img alt="" src="./images/22-2.png" style="width: 401px; height: 242px;" />
<pre>
<strong>输入:</strong> boxes = [3,5,5,2], warehouse = [2,1,3,4,5]
<strong>输出:</strong> 3
<strong>解释:
<img alt="" src="./images/22-3.png" style="width: 280px; height: 242px;" />
</strong>因为只有一个高度大于等于5的房间，所以无法将两个高度为5的箱子都推入仓库。
还有其他方式推入箱子，比如将绿色箱子推入2号房间，或者在绿色及红色箱子之前将橙色箱子推入2号房间。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> boxes = [1,2,3], warehouse = [1,2,3,4]
<strong>输出:</strong> 3
</pre>

<p><strong>示例 4:</strong></p>

<pre>
<strong>输入:</strong> boxes = [4,5,6], warehouse = [3,3,3,3,3]
<strong>输出:</strong> 0
</pre>

<p> </p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == warehouse.length</code></li>
	<li><code>1 <= boxes.length, warehouse.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= boxes[i], warehouse[i] <= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 排序 + 贪心

> **思考**
>
> 箱子可从仓库两端推入，仍不能越过更矮的房间。 $n\le 10^5$，不能枚举左右入口的分配。房间 $i$ 的有效高度是自身与「从某一端进来时沿途最矮处」的较小者，而两端取较大的那条通路。
>
> 预处理左侧沿途最小高度 $\textit{left}[i]$ 与右侧 $\textit{right}[i]$，再令房间容量为 $\min(\textit{warehouse}[i],\max(\textit{left}[i],\textit{right}[i]))$。之后与箱子一并排序，小箱子优先匹配当前最矮仍够高的房间。

我们先对仓库进行预处理，得到每个房间的最大高度，然后对箱子和仓库进行排序，从最小的箱子开始，从最小的房间开始，如果当前房间的高度大于等于当前箱子的高度，则可以将当前箱子放入当前房间，否则继续寻找下一个房间。

最后返回可以放入的箱子数量。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为仓库的长度。

## Solution Explanation (English)

### Solution 1: Preprocessing + Sorting + Greedy

> **Thinking**
>
> Boxes may enter from either end and still cannot pass a shorter room. $n\le 10^5$ forbids assigning ends by brute force. Room $i$'s usable height is itself capped by the shortest room on the better of the two approach paths.
>
> Precompute the running minima $\textit{left}[i]$ and $\textit{right}[i]$, then set the capacity to $\min(\textit{warehouse}[i],\max(\textit{left}[i],\textit{right}[i]))$. Sort capacities with the boxes and match the smallest box to the shortest still-tall-enough room.

First, we preprocess the warehouse to get the maximum height of each room. Then, we sort both the boxes and the warehouse. Starting with the smallest box and the smallest room, if the current room's height is greater than or equal to the current box's height, we can place the current box in the current room; otherwise, we continue to the next room.

Finally, we return the number of boxes that can be placed.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the warehouse.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入箱子 boxes 与仓库 warehouse"]) --> A["预处理从左到右最小高度 left[i] 与从右到左最小 right[i]"]
    A --> B["计算每格有效容量 cap[i] = min(warehouse[i], max(left[i], right[i]))"]
    B --> C["将 boxes 与有效容量 cap 均升序排序"]
    C --> D["双指针贪心：用最小够用的房间匹配当前最小箱子"]
    D --> Z(["返回最多放入的箱子数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1580 Put Boxes Into the Warehouse II.js](./1580%20Put%20Boxes%20Into%20the%20Warehouse%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/put-boxes-into-the-warehouse-ii/description/
 */

/**
 * @param {number[]} boxes
 * @param {number[]} warehouse
 * @return {number}
 */
var maxBoxesInWarehouse = function(boxes, warehouse) {
  boxes.sort((a, b) => a - b);

  let leftPointer = 0;
  let rightPointer = warehouse.length - 1;
  let leftMaxHeight = warehouse[0];
  let rightMaxHeight = warehouse[warehouse.length - 1];
  let result = 0;

  while (result < warehouse.length && leftPointer <= rightPointer && boxes.length > 0) {
    while (boxes.length > 0 && boxes[boxes.length - 1] > leftMaxHeight
          && boxes[boxes.length - 1] > rightMaxHeight) {
      boxes.pop();
    }

    if (boxes.length === 0) break;

    const canFitLeft = boxes[boxes.length - 1] <= leftMaxHeight;
    const canFitRight = boxes[boxes.length - 1] <= rightMaxHeight;

    if (canFitLeft && (!canFitRight || leftMaxHeight <= rightMaxHeight)) {
      boxes.pop();
      leftPointer++;
      result++;
      if (leftPointer < warehouse.length) {
        leftMaxHeight = Math.min(warehouse[leftPointer], leftMaxHeight);
      }
    } else if (canFitRight) {
      boxes.pop();
      rightPointer--;
      result++;
      if (rightPointer >= 0) {
        rightMaxHeight = Math.min(warehouse[rightPointer], rightMaxHeight);
      }
    } else {
      break;
    }
  }

  return result;
};
```

### Go

> 源码：[1580 Put Boxes Into the Warehouse II.go](./1580%20Put%20Boxes%20Into%20the%20Warehouse%20II.go)

```go
// @desc see:https://leetcode.com/problems/put-boxes-into-the-warehouse-ii/description/

func maxBoxesInWarehouse(boxes []int, warehouse []int) (ans int) {
	n := len(warehouse)
	left := make([]int, n)
	right := make([]int, n)
	const inf = 1 << 30
	left[0] = inf
	right[n-1] = inf
	for i := 1; i < n; i++ {
		left[i] = min(left[i-1], warehouse[i-1])
	}
	for i := n - 2; i >= 0; i-- {
		right[i] = min(right[i+1], warehouse[i+1])
	}
	for i := 0; i < n; i++ {
		warehouse[i] = min(warehouse[i], max(left[i], right[i]))
	}
	sort.Ints(boxes)
	sort.Ints(warehouse)
	i := 0
	for _, x := range boxes {
		for i < n && warehouse[i] < x {
			i++
		}
		if i == n {
			break
		}
		ans++
		i++
	}
	return
}
```

### Rust

> 源码：[1580 Put Boxes Into the Warehouse II.rs](./1580%20Put%20Boxes%20Into%20the%20Warehouse%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/put-boxes-into-the-warehouse-ii/description/

impl Solution {
    pub fn max_boxes_in_warehouse(mut boxes: Vec<i32>, warehouse: Vec<i32>) -> i32 {
        boxes.sort_unstable();
        let n = warehouse.len();
        let mut l = 0;
        let mut r = n - 1;
        let mut limit = warehouse[l].max(warehouse[r]);
        let mut res = 0;
        while l <= r {
            let taller = warehouse[l].max(warehouse[r]);
            while let Some(&max) = boxes.last() {
                if max > limit || max > taller {
                    boxes.pop();
                } else {
                    break;
                }
            }
            if boxes.pop().is_none() {
                break;
            }
            res += 1;
            if l == r {
                break;
            }
            if warehouse[l] <= warehouse[r] {
                limit = limit.min(warehouse[r]);
                r -= 1;
            } else {
                limit = limit.min(warehouse[l]);
                l += 1;
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1580](https://leetcode.cn/problems/put-boxes-into-the-warehouse-ii/description/) · [LeetCode #1580](https://leetcode.com/problems/put-boxes-into-the-warehouse-ii/description/)。
