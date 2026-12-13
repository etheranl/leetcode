# [2279. 装满石头的背包的最大数量 (Maximum Bags With Full Capacity of Rocks)](https://leetcode.cn/problems/maximum-bags-with-full-capacity-of-rocks/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-bags-with-full-capacity-of-rocks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/description/) | 源码：[JavaScript](./2279%20Maximum%20Bags%20With%20Full%20Capacity%20of%20Rocks.js) · [Go](./2279%20Maximum%20Bags%20With%20Full%20Capacity%20of%20Rocks.go) · [Rust](./2279%20Maximum%20Bags%20With%20Full%20Capacity%20of%20Rocks.rs)

## 题目描述

<p>现有编号从&nbsp;<code>0</code> 到 <code>n - 1</code> 的 <code>n</code> 个背包。给你两个下标从 <strong>0</strong> 开始的整数数组 <code>capacity</code> 和 <code>rocks</code> 。第 <code>i</code> 个背包最大可以装 <code>capacity[i]</code> 块石头，当前已经装了 <code>rocks[i]</code> 块石头。另给你一个整数 <code>additionalRocks</code> ，表示<span class="text-only" data-eleid="10" style="white-space: pre;">你可以放置的额外石头数量，石头可以往 </span><strong><span class="text-only" data-eleid="11" style="white-space: pre;">任意</span></strong><span class="text-only" data-eleid="12" style="white-space: pre;"> 背包中放置。</span></p>

<p>请你将额外的石头放入一些背包中，并返回放置后装满石头的背包的 <strong>最大 </strong>数量<em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>capacity = [2,3,4,5], rocks = [1,2,4,4], additionalRocks = 2
<strong>输出：</strong>3
<strong>解释：</strong>
1 块石头放入背包 0 ，1 块石头放入背包 1 。
每个背包中的石头总数是 [2,3,4,4] 。
背包 0 、背包 1 和 背包 2 都装满石头。
总计 3 个背包装满石头，所以返回 3 。
可以证明不存在超过 3 个背包装满石头的情况。
注意，可能存在其他放置石头的方案同样能够得到 3 这个结果。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>capacity = [10,2,2], rocks = [2,2,0], additionalRocks = 100
<strong>输出：</strong>3
<strong>解释：</strong>
8 块石头放入背包 0 ，2 块石头放入背包 2 。
每个背包中的石头总数是 [10,2,2] 。
背包 0 、背包 1 和背包 2 都装满石头。
总计 3 个背包装满石头，所以返回 3 。
可以证明不存在超过 3 个背包装满石头的情况。
注意，不必用完所有的额外石头。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == capacity.length == rocks.length</code></li>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= capacity[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= rocks[i] &lt;= capacity[i]</code></li>
	<li><code>1 &lt;= additionalRocks &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 额外石头要尽量装满更多背包。每个背包的缺口独立， $n \le 5\times 10^4$，应优先填缺口小的。
>
> 把 $\textit{capacity}[i]-\textit{rocks}[i]$ 排序后从小到大扣除 $\textit{additionalRocks}$，一旦不够就返回已装满的个数。

我们首先将每个背包的剩余容量计算出来，然后对剩余容量进行排序，接着我们从小到大遍历剩余容量，将额外的石头放入背包中，直到额外的石头用完或者背包的剩余容量用完为止，返回此时的背包数量即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为背包的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Greedy

> **Thinking**
>
> Extra rocks should fill as many bags as possible. Gaps are independent and $n \le 5\times 10^4$, so smaller gaps should be filled first.
>
> Sort $\textit{capacity}[i]-\textit{rocks}[i]$ and subtract from $\textit{additionalRocks}$ in increasing order; stop when the next gap does not fit.

First, we calculate the remaining capacity of each bag, then sort the remaining capacities. Next, we traverse the remaining capacities from smallest to largest, putting the extra stones into the bags until the extra stones are used up or the remaining capacities of the bags are exhausted. Finally, we return the number of bags at this point.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of bags.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 capacity, rocks 与 additionalRocks"]) --> A["计算各背包缺口 rem[i] = capacity[i] - rocks[i]"]
    A --> B["将缺口数组 rem 升序排列"]
    B --> C["从小到大消耗额外石头填补缺口"]
    C --> D{"额外石头充足且未越界?"}
    D -->|"是"| E["扣除缺口并令满包计数加一"]
    E --> C
    D -->|"否"| Z(["返回装满背包最大数量"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2279 Maximum Bags With Full Capacity of Rocks.js](./2279%20Maximum%20Bags%20With%20Full%20Capacity%20of%20Rocks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/description/
 */

/**
 * @param {number[]} capacity
 * @param {number[]} rocks
 * @param {number} additionalRocks
 * @return {number}
 */
function maximumBags(capacity, rocks, additionalRocks) {
    const n = rocks.length;
    for(let i = 0; i < n; ++i){
        capacity[i] -= rocks[i];
    }
    capacity.sort((a, b)=>a - b);
    for(let i = 0; i < n; ++i){
        additionalRocks -= capacity[i];
        if (additionalRocks < 0) {
            return i;
        }
    }
    return n;
}
```

### Go

> 源码：[2279 Maximum Bags With Full Capacity of Rocks.go](./2279%20Maximum%20Bags%20With%20Full%20Capacity%20of%20Rocks.go)

```go
// @desc see:https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/description/

func maximumBags(capacity []int, rocks []int, additionalRocks int) int {
	for i, x := range rocks {
		capacity[i] -= x
	}
	sort.Ints(capacity)
	for i, x := range capacity {
		additionalRocks -= x
		if additionalRocks < 0 {
			return i
		}
	}
	return len(capacity)
}
```

### Rust

> 源码：[2279 Maximum Bags With Full Capacity of Rocks.rs](./2279%20Maximum%20Bags%20With%20Full%20Capacity%20of%20Rocks.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/description/

impl Solution {
    pub fn maximum_bags(mut capacity: Vec<i32>, rocks: Vec<i32>, mut additional_rocks: i32) -> i32 {
        for i in 0..rocks.len() {
            capacity[i] -= rocks[i];
        }
        capacity.sort();
        for i in 0..capacity.len() {
            additional_rocks -= capacity[i];
            if additional_rocks < 0 {
                return i as i32;
            }
        }
        capacity.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2279](https://leetcode.cn/problems/maximum-bags-with-full-capacity-of-rocks/description/) · [LeetCode #2279](https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/description/)。
