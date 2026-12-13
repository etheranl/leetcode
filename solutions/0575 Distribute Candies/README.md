# [575. 分糖果 (Distribute Candies)](https://leetcode.cn/problems/distribute-candies/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/distribute-candies/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distribute-candies/description/) | 源码：[JavaScript](./575%20Distribute%20Candies.js) · [Go](./575%20Distribute%20Candies.go) · [Rust](./575%20Distribute%20Candies.rs)

## 题目描述

<p>Alice 有 <code>n</code> 枚糖，其中第 <code>i</code> 枚糖的类型为 <code>candyType[i]</code> 。Alice 注意到她的体重正在增长，所以前去拜访了一位医生。</p>

<p>医生建议 Alice 要少摄入糖分，只吃掉她所有糖的 <code>n / 2</code> 即可（<code>n</code> 是一个偶数）。Alice 非常喜欢这些糖，她想要在遵循医生建议的情况下，尽可能吃到最多不同种类的糖。</p>

<p>给你一个长度为 <code>n</code> 的整数数组 <code>candyType</code> ，返回： Alice <em>在仅吃掉 <code>n / 2</code> 枚糖的情况下，可以吃到糖的 <strong>最多</strong> 种类数</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>candyType = [1,1,2,2,3,3]
<strong>输出：</strong>3
<strong>解释：</strong>Alice 只能吃 6 / 2 = 3 枚糖，由于只有 3 种糖，她可以每种吃一枚。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>candyType = [1,1,2,3]
<strong>输出：</strong>2
<strong>解释：</strong>Alice 只能吃 4 / 2 = 2 枚糖，不管她选择吃的种类是 [1,2]、[1,3] 还是 [2,3]，她只能吃到两种不同类的糖。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>candyType = [6,6,6,6]
<strong>输出：</strong>1
<strong>解释：</strong>Alice 只能吃 4 / 2 = 2 枚糖，尽管她能吃 2 枚，但只能吃到 1 种糖。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == candyType.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>n</code> 是一个偶数</li>
	<li><code>-10<sup>5</sup> &lt;= candyType[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> Alice 只能拿一半糖果，希望种类尽量多。种类数超过 $n/2$ 时，多出来的种类也拿不到。
>
> 用集合（或哈希表）统计不同种类数，答案为 $\min(\text{种类数},\ n/2)$。不必真正模拟分配。

我们用一个哈希表来存储糖果的种类，如果糖果的种类数小于 $n / 2$，那么 Alice 最多可以吃到的糖果种类数就是糖果的种类数；否则，Alice 最多可以吃到的糖果种类数就是 $n / 2$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为糖果的数量。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Alice receives half the candies and wants as many types as possible. Extra types beyond $n/2$ cannot be taken.
>
> The number of distinct types is the set size; the answer is $\min(\textit{types},\ n/2)$. No need to simulate the split.

We use a hash table to store the types of candies. If the number of candy types is less than $n / 2$, then the maximum number of candy types that Alice can eat is the number of candy types. Otherwise, the maximum number of candy types that Alice can eat is $n / 2$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of candies.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入糖果数组 candyType"]) --> A["用 Set 统计不同糖果种类数"]
    A --> B["计算允许取走上限 n / 2"]
    B --> C["取 min(种类数, n / 2)"]
    C --> Z(["返回最多可获得的种类数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[575 Distribute Candies.js](./575%20Distribute%20Candies.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distribute-candies/description/
 */

/**
 * @param {number[]} candyType
 * @return {number}
 */
var distributeCandies = function (candyType) {
  return Math.min(new Set(candyType).size, candyType.length / 2);
};
```

### Go

> 源码：[575 Distribute Candies.go](./575%20Distribute%20Candies.go)

```go
// @desc see:https://leetcode.com/problems/distribute-candies/description/

func distributeCandies(candyType []int) int {
	s := hashset.New()
	for _, c := range candyType {
		s.Add(c)
	}
	return min(len(candyType)>>1, s.Size())
}
```

### Rust

> 源码：[575 Distribute Candies.rs](./575%20Distribute%20Candies.rs)

```rust
// @desc see:https://leetcode.com/problems/distribute-candies/description/

use std::collections::HashSet;

impl Solution {
    pub fn distribute_candies(candy_type: Vec<i32>) -> i32 {
        let half = candy_type.len() / 2;
        let mut unique_types = HashSet::with_capacity(half);

        for t in candy_type {
            if unique_types.insert(t) && unique_types.len() == half {
                break;
            }
        }

        unique_types.len() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #575](https://leetcode.cn/problems/distribute-candies/description/) · [LeetCode #575](https://leetcode.com/problems/distribute-candies/description/)。
