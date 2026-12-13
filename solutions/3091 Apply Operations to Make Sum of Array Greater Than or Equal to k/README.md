# [3091. 执行操作使数据元素之和大于等于 K (Apply Operations to Make Sum of Array Greater Than or Equal to k)](https://leetcode.cn/problems/apply-operations-to-make-sum-of-array-greater-than-or-equal-to-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/apply-operations-to-make-sum-of-array-greater-than-or-equal-to-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/apply-operations-to-make-sum-of-array-greater-than-or-equal-to-k/description/) | 源码：[JavaScript](./3091%20Apply%20Operations%20to%20Make%20Sum%20of%20Array%20Greater%20Than%20or%20Equal%20to%20k.js) · [Go](./3091%20Apply%20Operations%20to%20Make%20Sum%20of%20Array%20Greater%20Than%20or%20Equal%20to%20k.go) · [Rust](./3091%20Apply%20Operations%20to%20Make%20Sum%20of%20Array%20Greater%20Than%20or%20Equal%20to%20k.rs)

## 题目描述

<p>给你一个<strong>正整数</strong> <code>k</code> 。最初，你有一个数组 <code>nums = [1]</code> 。</p>

<p>你可以对数组执行以下 <strong>任意 </strong>操作 <strong>任意 </strong>次数（<strong>可能为零</strong>）：</p>

<ul>
	<li>选择数组中的任何一个元素，然后将它的值<strong> 增加</strong> <code>1</code> 。</li>
	<li>复制数组中的任何一个元素，然后将它附加到数组的末尾。</li>
</ul>

<p>返回使得最终数组元素之<strong> 和 </strong>大于或等于 <code>k</code> 所需的 <strong>最少 </strong>操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">k = 11</span></p>

<p><strong>输出：</strong><span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>可以对数组 <code>nums = [1]</code> 执行以下操作：</p>

<ul>
	<li>将元素的值增加 <code>1</code> 三次。结果数组为 <code>nums = [4]</code> 。</li>
	<li>复制元素两次。结果数组为 <code>nums = [4,4,4]</code> 。</li>
</ul>

<p>最终数组的和为 <code>4 + 4 + 4 = 12</code> ，大于等于 <code>k = 11</code> 。<br />
执行的总操作次数为 <code>3 + 2 = 5</code> 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">k = 1</span></p>

<p><strong>输出：</strong><span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>原始数组的和已经大于等于 <code>1</code> ，因此不需要执行操作。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 数组从 $[1]$ 开始，可把某个数加一，或把某个数追加一份。目标是元素和 $\ge k$， $k \le 10^5$。
>
> 追加是复制当前值，因此应先把某一个数加到 $x$，再复制 $x$。操作次数为 $(x-1)+(\lceil k/x \rceil-1)$。
>
> 枚举加一次数 $a$（即 $x=a+1$），计算对应复制次数并取 $a+b$ 最小。

我们应该将复制的操作（即操作 $2$）放后面，这样可以减少操作次数。

因此，我们在 $[0, k]$ 的范围内枚举操作 $1$ 的次数 $a$，那么操作 $2$ 的次数 $b = \left\lceil \frac{k}{a+1} \right\rceil - 1$。取最小的 $a+b$ 即可。

时间复杂度 $O(k)$，空间复杂度 $O(1)$。其中 $k$ 为输入的正整数 $k$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> The array starts as $[1]$. We may increment an element or append a copy of one, aiming for a sum of at least $k \le 10^5$.
>
> Appending copies the current value, so we should increment one element to $x$ and then copy $x$. The cost is $(x-1)+(\lceil k/x \rceil-1)$.
>
> Enumerate the number of increments $a$ (so $x=a+1$), compute the matching number of copies, and minimize $a+b$.

We should put the copy operation (i.e., operation $2$) at the end to reduce the number of operations.

Therefore, we enumerate the number of times $a$ for operation $1$ in the range $[0, k]$, then the number of times $b$ for operation $2$ is $\left\lceil \frac{k}{a+1} \right\rceil - 1$. We take the minimum of $a+b$.

The time complexity is $O(k)$, and the space complexity is $O(1)$, where $k$ is the input positive integer $k$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标和 k"]) --> A["贪心策略: 先加一再复制最优"]
    A --> B["枚举操作一加一次数 a 从 0 到 k-1"]
    B --> C["得到基准值 x = a + 1"]
    C --> D["计算复制次数 b = ceil(k/x) - 1"]
    D --> E["更新最小操作数 ans = min(ans, a+b)"]
    E --> Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3091 Apply Operations to Make Sum of Array Greater Than or Equal to k.js](./3091%20Apply%20Operations%20to%20Make%20Sum%20of%20Array%20Greater%20Than%20or%20Equal%20to%20k.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/apply-operations-to-make-sum-of-array-greater-than-or-equal-to-k/description/
 */

/**
 * @param {number} k
 * @return {number}
 */
function minOperations(k) {
    let ans = k;
    for(let a = 0; a < k; ++a){
        const x = a + 1;
        const b = Math.ceil(k / x) - 1;
        ans = Math.min(ans, a + b);
    }
    return ans;
}
```

### Go

> 源码：[3091 Apply Operations to Make Sum of Array Greater Than or Equal to k.go](./3091%20Apply%20Operations%20to%20Make%20Sum%20of%20Array%20Greater%20Than%20or%20Equal%20to%20k.go)

```go
// @desc see:https://leetcode.com/problems/apply-operations-to-make-sum-of-array-greater-than-or-equal-to-k/description/

func minOperations(k int) int {
	ans := k
	for a := 0; a < k; a++ {
		x := a + 1
		b := (k+x-1)/x - 1
		ans = min(ans, a+b)
	}
	return ans
}
```

### Rust

> 源码：[3091 Apply Operations to Make Sum of Array Greater Than or Equal to k.rs](./3091%20Apply%20Operations%20to%20Make%20Sum%20of%20Array%20Greater%20Than%20or%20Equal%20to%20k.rs)

```rust
// @desc see:https://leetcode.com/problems/apply-operations-to-make-sum-of-array-greater-than-or-equal-to-k/description/

impl Solution {
    pub fn min_operations(k: i32) -> i32 {
        let mut ans = k;
        for a in 0..k {
            let x = a + 1;
            let b = (k + x - 1) / x - 1;
            ans = ans.min(a + b);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3091](https://leetcode.cn/problems/apply-operations-to-make-sum-of-array-greater-than-or-equal-to-k/description/) · [LeetCode #3091](https://leetcode.com/problems/apply-operations-to-make-sum-of-array-greater-than-or-equal-to-k/description/)。
