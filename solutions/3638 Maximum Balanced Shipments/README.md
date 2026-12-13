# [3638. 平衡装运的最大数量 (Maximum Balanced Shipments)](https://leetcode.cn/problems/maximum-balanced-shipments/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`动态规划`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-balanced-shipments/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-balanced-shipments/description/) | 源码：[JavaScript](./3638%20Maximum%20Balanced%20Shipments.js) · [Go](./3638%20Maximum%20Balanced%20Shipments.go) · [Rust](./3638%20Maximum%20Balanced%20Shipments.rs)

## 题目描述

<p data-end="365" data-start="23">给你一个长度为 <code data-end="76" data-start="73">n</code> 的整数数组 <code data-end="62" data-start="54">weight</code>，表示按直线排列的 <code data-end="109" data-start="106">n</code> 个包裹的重量。<b>装运</b>&nbsp;定义为包裹的一个连续子数组。如果一个装运满足以下条件，则称其为 <strong data-end="247" data-start="235">平衡装运</strong>：<strong data-end="284" data-start="269">最后一个包裹的重量</strong> <strong>严格小于&nbsp;</strong>该装运中所有包裹中&nbsp;<strong data-end="329" data-start="311">最大重量&nbsp;</strong>。</p>

<p data-end="528" data-start="371">选择若干个&nbsp;<strong data-end="406" data-start="387">不重叠&nbsp;</strong>的连续平衡装运，并满足&nbsp;<strong data-end="496" data-start="449">每个包裹最多出现在一次装运中</strong>（部分包裹可以不被装运）。</p>

<p data-end="587" data-start="507">返回 <strong data-end="545" data-start="518">可以形成的平衡装运的最大数量&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">weight = [2,5,1,4,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p data-end="136" data-start="62">我们可以形成最多两个平衡装运：</p>

<ul>
	<li data-end="163" data-start="140">装运 1: <code>[2, 5, 1]</code>
    <ul>
    	<li data-end="195" data-start="168">包裹的最大重量 = 5</li>
    	<li data-end="275" data-start="200">最后一个包裹的重量 = 1，严格小于 5，因此这是平衡装运。</li>
    </ul>
    </li>
    <li data-end="299" data-start="279">装运 2: <code>[4, 3]</code>
    <ul>
    	<li data-end="331" data-start="304">包裹的最大重量 = 4</li>
    	<li data-end="411" data-start="336">最后一个包裹的重量 = 3，严格小于 4，因此这是平衡装运。</li>
    </ul>
    </li>
</ul>

<p data-end="519" data-start="413">无法通过其他方式划分包裹获得超过两个平衡装运，因此答案是 2。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">weight = [4,4]</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<p data-end="635" data-start="574">在这种情况下无法形成平衡装运：</p>

<ul>
	<li data-end="772" data-start="639">装运 <code>[4, 4]</code> 的最大重量为 4，而最后一个包裹的重量也是 4，不严格小于最大重量，因此不是平衡的。</li>
	<li data-end="885" data-start="775">单个包裹的装运 <code>[4]</code> 中，最后一个包裹的重量等于最大重量，因此也不是平衡的。</li>
</ul>

<p data-end="958" data-is-last-node="" data-is-only-node="" data-start="887">由于无法形成任何平衡装运，答案是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li data-end="8706" data-start="8671"><code data-end="8704" data-start="8671">2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li data-end="8733" data-start="8709"><code data-end="8733" data-start="8709">1 &lt;= weight[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 平衡装运要求最后一件严格小于该段最大值。装运越多越好，且分段互不重叠、保持原序。
>
> 贪心尽早截断：维护当前段最大值，一旦出现比它小的 $x$，即可在此处结束一段并清空最大值。
>
> 尽早截断把后面的元素留给后续装运，不会减少段数。一次遍历即可。

我们维护当前遍历的数组的最大值 $mx$，并遍历数组中的每个元素 $x$。如果 $x < mx$，则说明当前元素可以作为一个平衡装运的最后一个包裹，因此我们就将答案加一，并将 $mx$ 重置为 0。否则，我们更新 $mx$ 为当前元素 $x$ 的值。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> A balanced shipment ends with a package strictly lighter than the segment maximum. Segments are contiguous and we want as many as possible.
>
> Cut as soon as possible: keep the running maximum and close the shipment when a strictly smaller $x$ appears, then reset the maximum.
>
> Early cuts free later elements for further shipments and never decrease the count. One pass suffices.

We maintain the maximum value $mx$ of the currently traversed array, and iterate through each element $x$ in the array. If $x < mx$, it means the current element can serve as the last parcel of a balanced shipment, so we increment the answer by one and reset $mx$ to 0. Otherwise, we update $mx$ to the value of the current element $x$.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入包裹重量数组 weight"]) --> A["初始化装运计数 ans = 0 与当前最大值 mx = 0"]
    A --> B["顺序遍历包裹重量 x"]
    B --> C["更新当前段最大值 mx = max(mx, x)"]
    C --> D{"x 严格小于 mx?"}
    D -->|"是"| E["在此截断装运 ans++ 且重置 mx = 0"]
    D -->|"否"| B
    E --> F{"是否遍历完所有包裹?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回最大平衡装运数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3638 Maximum Balanced Shipments.js](./3638%20Maximum%20Balanced%20Shipments.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-balanced-shipments/description/
 */

/**
 * @param {number[]} weight
 * @return {number}
 */
function maxBalancedShipments(weight) {
    let [ans, mx] = [
        0,
        0
    ];
    for (const x of weight){
        mx = Math.max(mx, x);
        if (x < mx) {
            ans++;
            mx = 0;
        }
    }
    return ans;
}
```

### Go

> 源码：[3638 Maximum Balanced Shipments.go](./3638%20Maximum%20Balanced%20Shipments.go)

```go
// @desc see:https://leetcode.com/problems/maximum-balanced-shipments/description/

func maxBalancedShipments(weight []int) (ans int) {
	mx := 0
	for _, x := range weight {
		mx = max(mx, x)
		if x < mx {
			ans++
			mx = 0
		}
	}
	return
}
```

### Rust

> 源码：[3638 Maximum Balanced Shipments.rs](./3638%20Maximum%20Balanced%20Shipments.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-balanced-shipments/description/

impl Solution {
    pub fn max_balanced_shipments(weight: Vec<i32>) -> i32 {
        let weight = weight.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut prev = 0;
        let mut result = 0;

        for weight in weight {
            if weight < prev {
                prev = 0;
                result += 1;
            } else {
                prev = weight;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3638](https://leetcode.cn/problems/maximum-balanced-shipments/description/) · [LeetCode #3638](https://leetcode.com/problems/maximum-balanced-shipments/description/)。
