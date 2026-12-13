# [3477. 水果成篮 II (Fruits Into Baskets II)](https://leetcode.cn/problems/fruits-into-baskets-ii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`二分查找`、`有序集合`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/fruits-into-baskets-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/fruits-into-baskets-ii/description/) | 源码：[JavaScript](./3477%20Fruits%20Into%20Baskets%20II.js) · [Go](./3477%20Fruits%20Into%20Baskets%20II.go) · [Rust](./3477%20Fruits%20Into%20Baskets%20II.rs)

## 题目描述

<p>给你两个长度为 <code>n</code>&nbsp;的整数数组，<code>fruits</code> 和 <code>baskets</code>，其中 <code>fruits[i]</code> 表示第 <code>i</code>&nbsp;种水果的 <strong>数量</strong>，<code>baskets[j]</code> 表示第 <code>j</code>&nbsp;个篮子的 <strong>容量</strong>。</p>

<p>你需要对 <code>fruits</code> 数组从左到右按照以下规则放置水果：</p>

<ul>
	<li>每种水果必须放入第一个 <strong>容量大于等于</strong> 该水果数量的 <strong>最左侧可用篮子</strong> 中。</li>
	<li>每个篮子只能装 <b>一种</b> 水果。</li>
	<li>如果一种水果 <b>无法放入</b> 任何篮子，它将保持 <b>未放置</b>。</li>
</ul>

<p>返回所有可能分配完成后，剩余未放置的水果种类的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">fruits = [4,2,5], baskets = [3,5,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>fruits[0] = 4</code> 放入 <code>baskets[1] = 5</code>。</li>
	<li><code>fruits[1] = 2</code> 放入 <code>baskets[0] = 3</code>。</li>
	<li><code>fruits[2] = 5</code> 无法放入 <code>baskets[2] = 4</code>。</li>
</ul>

<p>由于有一种水果未放置，我们返回 1。</p>
</div>

<p><strong class="example">示例 2</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">fruits = [3,6,1], baskets = [6,4,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>fruits[0] = 3</code> 放入 <code>baskets[0] = 6</code>。</li>
	<li><code>fruits[1] = 6</code> 无法放入 <code>baskets[1] = 4</code>（容量不足），但可以放入下一个可用的篮子 <code>baskets[2] = 7</code>。</li>
	<li><code>fruits[2] = 1</code> 放入 <code>baskets[1] = 4</code>。</li>
</ul>

<p>由于所有水果都已成功放置，我们返回 0。</p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>n == fruits.length == baskets.length</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= fruits[i], baskets[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 每个水果放进最左侧容量足够且尚未使用的篮子。数据规模允许对每个水果扫描全部篮子。
>
> 需要标记已用篮子，否则同一篮子会被重复占用。
>
> 布尔数组 $\textit{vis}$ 记录占用。水果从左到右，篮子同样从左到右找第一只合格者；找不到则计入未放置数。

我们用一个长度为 $n$ 的布尔数组 $\textit{vis}$ 记录已经被使用的篮子，用一个答案变量 $\textit{ans}$ 记录所有未被放置的水果，初始时 $\textit{ans} = n$。

接下来，我们遍历每一种水果 $x$，对于当前水果，我们遍历所有的篮子，找出第一个未被使用，且容量大于等于 $x$ 的篮子 $i$。如果找到了，那么答案 $\textit{ans}$ 减 $1$。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{fruits}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each fruit goes into the leftmost unused basket that can hold it. The limits allow a scan of every basket per fruit.
>
> Used baskets must be marked, or the same basket would be reused.
>
> A boolean array $\textit{vis}$ records occupancy. Fruits and baskets are both tried from the left; a miss increments the unplaced count.

We use a boolean array $\textit{vis}$ of length $n$ to record the baskets that have already been used, and a variable $\textit{ans}$ to record the number of fruits that have not been placed, initially $\textit{ans} = n$.

Next, we traverse each fruit $x$. For the current fruit, we traverse all the baskets to find the first unused basket $i$ with a capacity greater than or equal to $x$. If found, we decrement $\textit{ans}$ by $1$.

After traversing, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{fruits}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 fruits 与 baskets"]) --> A["初始化占用标记 vis 与未放置数 ans=n"]
    A --> B{"遍历每种水果 x?"}
    B -->|"是"| C["从左到右找首个未用且容量 ≥ x 的篮子 i"]
    C --> D{"找到合法篮子?"}
    D -->|"是"| E["标记 vis[i]=true，ans 减一"]
    D -->|"否"| B
    E --> B
    B -->|"否"| Z(["返回剩余未放置数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3477 Fruits Into Baskets II.js](./3477%20Fruits%20Into%20Baskets%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/fruits-into-baskets-ii/description/
 */

/**
 * @param {number[]} fruits
 * @param {number[]} baskets
 * @return {number}
 */
function numOfUnplacedFruits(fruits, baskets) {
    const n = fruits.length;
    const vis = Array(n).fill(false);
    let ans = n;
    for (const x of fruits){
        for(let i = 0; i < n; ++i){
            if (baskets[i] >= x && !vis[i]) {
                vis[i] = true;
                --ans;
                break;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3477 Fruits Into Baskets II.go](./3477%20Fruits%20Into%20Baskets%20II.go)

```go
// @desc see:https://leetcode.com/problems/fruits-into-baskets-ii/description/

func numOfUnplacedFruits(fruits []int, baskets []int) int {
	n := len(fruits)
	ans := n
	vis := make([]bool, n)
	for _, x := range fruits {
		for i, y := range baskets {
			if y >= x && !vis[i] {
				vis[i] = true
				ans--
				break
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3477 Fruits Into Baskets II.rs](./3477%20Fruits%20Into%20Baskets%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/fruits-into-baskets-ii/description/

impl Solution {
    pub fn num_of_unplaced_fruits(fruits: Vec<i32>, baskets: Vec<i32>) -> i32 {
        let mut baskets = baskets;
        let mut result = fruits.len() as i32;

        for required in fruits {
            if let Some(capacity) = baskets.iter_mut().find(|capacity| **capacity >= required) {
                *capacity = 0;
                result -= 1;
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
- 题目来源：[力扣中文 #3477](https://leetcode.cn/problems/fruits-into-baskets-ii/description/) · [LeetCode #3477](https://leetcode.com/problems/fruits-into-baskets-ii/description/)。
