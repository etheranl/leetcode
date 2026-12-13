# [3074. 重新分装苹果 (Apple Redistribution into Boxes)](https://leetcode.cn/problems/apple-redistribution-into-boxes/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/apple-redistribution-into-boxes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/apple-redistribution-into-boxes/description/) | 源码：[JavaScript](./3074%20Apple%20Redistribution%20into%20Boxes.js) · [Go](./3074%20Apple%20Redistribution%20into%20Boxes.go) · [Rust](./3074%20Apple%20Redistribution%20into%20Boxes.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的数组 <code>apple</code> 和另一个长度为 <code>m</code> 的数组 <code>capacity</code> 。</p>

<p>一共有 <code>n</code> 个包裹，其中第 <code>i</code> 个包裹中装着 <code>apple[i]</code> 个苹果。同时，还有 <code>m</code> 个箱子，第 <code>i</code> 个箱子的容量为 <code>capacity[i]</code> 个苹果。</p>

<p>请你选择一些箱子来将这 <code>n</code> 个包裹中的苹果重新分装到箱子中，返回你需要选择的箱子的<strong> 最小</strong> 数量。</p>

<p><strong>注意</strong>，同一个包裹中的苹果可以分装到不同的箱子中。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>apple = [1,3,2], capacity = [4,3,1,5,2]
<strong>输出：</strong>2
<strong>解释：</strong>使用容量为 4 和 5 的箱子。
总容量大于或等于苹果的总数，所以可以完成重新分装。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>apple = [5,5,5], capacity = [2,4,2,7]
<strong>输出：</strong>4
<strong>解释：</strong>需要使用所有箱子。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == apple.length &lt;= 50</code></li>
	<li><code>1 &lt;= m == capacity.length &lt;= 50</code></li>
	<li><code>1 &lt;= apple[i], capacity[i] &lt;= 50</code></li>
	<li>输入数据保证可以将包裹中的苹果重新分装到箱子中。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 苹果可任意重装，箱子容量固定，求最少箱子数。 $n,m \le 50$。
>
> 只需容量之和达到苹果总数，与分配细节无关。优先用大箱子能最快凑够。
>
> 容量降序排列，累减苹果总和直至非正，返回已用只数。

为了使得需要的箱子数量尽可能少，我们应该优先使用容量大的箱子。因此，我们可以对箱子按照容量从大到小排序，然后依次使用箱子，直到所有的苹果都被分装完，返回此时使用的箱子数量。

时间复杂度 $O(m \log m + n)$，空间复杂度 $O(\log m)$。其中 $m$ 和 $n$ 分别是数组 $\textit{capacity}$ 和 $\textit{apple}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Apples may be reboxed arbitrarily; we want the fewest boxes. $n,m \le 50$.
>
> Only the sum of capacities versus the total number of apples matters. Larger boxes reach that sum sooner.
>
> Sort capacities decreasingly, subtract from the apple total, and return how many boxes were used.

To minimize the number of boxes needed, we should prioritize using boxes with larger capacities. Therefore, we can sort the boxes in descending order of capacity, and then use the boxes one by one until all the apples are packed. We return the number of boxes used at this point.

The time complexity is $O(m \log m + n)$, and the space complexity is $O(\log m)$, where $m$ and $n$ are the lengths of the arrays $\textit{capacity}$ and $\textit{apple}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 apple 与 capacity"]) --> A["求苹果总数 s, 将 capacity 降序排列"]
    A --> B["从大到小取第 i 个箱子, 令 s 减去 capacity[i-1]"]
    B --> C{"s ≤ 0?"}
    C -->|"否"| B
    C -->|"是"| Z(["返回已用箱子数 i"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3074 Apple Redistribution into Boxes.js](./3074%20Apple%20Redistribution%20into%20Boxes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/apple-redistribution-into-boxes/description/
 */

/**
 * @param {number[]} apple
 * @param {number[]} capacity
 * @return {number}
 */
function minimumBoxes(apple, capacity) {
    capacity.sort((a, b)=>b - a);
    let s = apple.reduce((acc, cur)=>acc + cur, 0);
    for(let i = 1;; ++i){
        s -= capacity[i - 1];
        if (s <= 0) {
            return i;
        }
    }
}
```

### Go

> 源码：[3074 Apple Redistribution into Boxes.go](./3074%20Apple%20Redistribution%20into%20Boxes.go)

```go
// @desc see:https://leetcode.com/problems/apple-redistribution-into-boxes/description/

func minimumBoxes(apple []int, capacity []int) int {
	sort.Ints(capacity)
	s := 0
	for _, x := range apple {
		s += x
	}
	for i := 1; ; i++ {
		s -= capacity[len(capacity)-i]
		if s <= 0 {
			return i
		}
	}
}
```

### Rust

> 源码：[3074 Apple Redistribution into Boxes.rs](./3074%20Apple%20Redistribution%20into%20Boxes.rs)

```rust
// @desc see:https://leetcode.com/problems/apple-redistribution-into-boxes/description/

impl Solution {
    pub fn minimum_boxes(apple: Vec<i32>, mut capacity: Vec<i32>) -> i32 {
        capacity.sort();

        let mut s: i32 = apple.iter().sum();

        let n = capacity.len();
        let mut i = 1;
        loop {
            s -= capacity[n - i];
            if s <= 0 {
                return i as i32;
            }
            i += 1;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3074](https://leetcode.cn/problems/apple-redistribution-into-boxes/description/) · [LeetCode #3074](https://leetcode.com/problems/apple-redistribution-into-boxes/description/)。
