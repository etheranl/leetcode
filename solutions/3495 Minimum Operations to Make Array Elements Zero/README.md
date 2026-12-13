# [3495. 使数组元素都变为零的最少操作次数 (Minimum Operations to Make Array Elements Zero)](https://leetcode.cn/problems/minimum-operations-to-make-array-elements-zero/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-array-elements-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-array-elements-zero/description/) | 源码：[JavaScript](./3495%20Minimum%20Operations%20to%20Make%20Array%20Elements%20Zero.js) · [Go](./3495%20Minimum%20Operations%20to%20Make%20Array%20Elements%20Zero.go) · [Rust](./3495%20Minimum%20Operations%20to%20Make%20Array%20Elements%20Zero.rs)

## 题目描述

<p>给你一个二维数组 <code>queries</code>，其中 <code>queries[i]</code> 形式为 <code>[l, r]</code>。每个 <code>queries[i]</code>&nbsp;表示了一个元素范围从 <code>l</code> 到 <code>r</code>&nbsp;（包括 <strong>l</strong> 和 <strong>r</strong>&nbsp;）的整数数组 <code>nums</code>&nbsp;。</p>

<p>在一次操作中，你可以：</p>

<ul>
	<li>选择一个查询数组中的两个整数 <code>a</code> 和 <code>b</code>。</li>
	<li>将它们替换为 <code>floor(a / 4)</code> 和 <code>floor(b / 4)</code>。</li>
</ul>

<p>你的任务是确定对于每个查询，将数组中的所有元素都变为零的 <strong>最少</strong>&nbsp;操作次数。返回所有查询结果的总和。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">queries = [[1,2],[2,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>对于 <code>queries[0]</code>：</p>

<ul>
	<li>初始数组为 <code>nums = [1, 2]</code>。</li>
	<li>在第一次操作中，选择 <code>nums[0]</code> 和 <code>nums[1]</code>。数组变为 <code>[0, 0]</code>。</li>
	<li>所需的最小操作次数为 1。</li>
</ul>

<p>对于 <code>queries[1]</code>：</p>

<ul>
	<li>初始数组为 <code>nums = [2, 3, 4]</code>。</li>
	<li>在第一次操作中，选择 <code>nums[0]</code> 和 <code>nums[2]</code>。数组变为 <code>[0, 3, 1]</code>。</li>
	<li>在第二次操作中，选择 <code>nums[1]</code> 和 <code>nums[2]</code>。数组变为 <code>[0, 0, 0]</code>。</li>
	<li>所需的最小操作次数为 2。</li>
</ul>

<p>输出为 <code>1 + 2 = 3</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">queries = [[2,6]]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>对于 <code>queries[0]</code>：</p>

<ul>
	<li>初始数组为 <code>nums = [2, 3, 4, 5, 6]</code>。</li>
	<li>在第一次操作中，选择 <code>nums[0]</code> 和 <code>nums[3]</code>。数组变为 <code>[0, 3, 4, 1, 6]</code>。</li>
	<li>在第二次操作中，选择 <code>nums[2]</code> 和 <code>nums[4]</code>。数组变为 <code>[0, 3, 1, 1, 1]</code>。</li>
	<li>在第三次操作中，选择 <code>nums[1]</code> 和 <code>nums[2]</code>。数组变为 <code>[0, 0, 0, 1, 1]</code>。</li>
	<li>在第四次操作中，选择 <code>nums[3]</code> 和 <code>nums[4]</code>。数组变为 <code>[0, 0, 0, 0, 0]</code>。</li>
	<li>所需的最小操作次数为 4。</li>
</ul>

<p>输出为 4。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>queries[i] == [l, r]</code></li>
	<li><code>1 &lt;= l &lt; r &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 一次操作把范围内两个正数除以 $4$ 向下取整。 $l,r$ 达 $10^9$，询问 $10^5$，不能对区间逐个模拟。
>
> 单个 $x$ 变成 $0$ 的次数是满足 $4^p>x$ 的最小 $p$，按 $[4^{i-1},4^i)$ 分段。一次操作处理两个数，故区间总次数约为次数和的一半，但最慢的那个数仍可能单独卡住。
>
> $f(x)$ 为 $[1,x]$ 的次数前缀和。对 $[l,r]$ 取 $\max(\lceil s/2\rceil,mx)$，其中 $s=f(r)-f(l-1)$， $mx$ 为 $r$ 自己的次数。

根据题目描述，我们不妨假设把一个元素 $x$ 变为 $0$ 需要的最小操作次数为 $p$，那么 $p$ 是满足 $4^p \gt x$ 的最小整数。

我们知道了一个元素的最小操作次数，那么对于一个范围 $[l, r]$，我们假设 $[l, r]$ 范围内所有元素的**最小操作次数之和**为 $s$，**最大操作次数**为元素 $r$ 的操作次数 $mx$，那么 $[l, r]$ 范围内所有元素变为 $0$ 的最少操作次数为 $\max(\lceil s / 2 \rceil, mx)$。

我们定义一个函数 $f(x)$，表示范围 $[1, x]$ 内所有元素的最小操作次数之和，那么对于每个查询 $[l, r]$，我们可以计算出 $s = f(r) - f(l - 1)$ 和 $mx = f(r) - f(r - 1)$，从而得到答案。

时间复杂度 $O(q \log M)$，空间复杂度 $O(1)$。其中 $q$ 是查询次数，而 $M$ 是查询范围的最大值。

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> An operation replaces two positive numbers in the range by $\lfloor x/4\rfloor$. $l,r$ reach $10^9$ with $10^5$ queries, so the range cannot be simulated.
>
> A single $x$ needs the smallest $p$ with $4^p>x$, constant on $[4^{i-1},4^i)$. One operation touches two numbers, so the range cost is about half the sum of $p$, except the slowest value may dominate.
>
> $f(x)$ is the prefix sum of those $p$ on $[1,x]$. For $[l,r]$ the answer is $\max(\lceil s/2\rceil,mx)$ with $s=f(r)-f(l-1)$ and $mx$ equal to $r$’s own $p$.

According to the problem description, suppose the minimum number of operations required to make an element $x$ become $0$ is $p$, where $p$ is the smallest integer such that $4^p > x$.

Once we know the minimum number of operations for each element, for a range $[l, r]$, let $s$ be the sum of the minimum operations for all elements in $[l, r]$, and let $mx$ be the maximum number of operations, which is the number of operations for element $r$. Then, the minimum number of operations to make all elements in $[l, r]$ become $0$ is $\max(\lceil s / 2 \rceil, mx)$.

We define a function $f(x)$ to represent the sum of the minimum operations for all elements in the range $[1, x]$. For each query $[l, r]$, we can compute $s = f(r) - f(l - 1)$ and $mx = f(r) - f(r - 1)$ to obtain the answer.

The time complexity is $O(q \log M)$, and the space complexity is $O(1)$, where $q$ is the number of queries and $M$ is the maximum value in the query range.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间查询列表 queries"]) --> A["分段推导前缀函数 f(x) 计算 1 到 x 单数归零总次数"]
    A --> B{"遍历查询 [l, r]?"}
    B -->|"是"| C["算区间总次数 s = f(r)-f(l-1) 与最大单数次数 mx"]
    C --> D["单次可消两数，本查询最少操作取 max(⌈s/2⌉, mx) 并累加"]
    D --> B
    B -->|"否"| Z(["返回总最少操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3495 Minimum Operations to Make Array Elements Zero.js](./3495%20Minimum%20Operations%20to%20Make%20Array%20Elements%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-elements-zero/description/
 */

/**
 * @param {number[][]} queries
 * @return {number}
 */
function minOperations(queries) {
    const f = (x)=>{
        let res = 0;
        let p = 1;
        let i = 1;
        while(p <= x){
            const cnt = Math.min(p * 4 - 1, x) - p + 1;
            res += cnt * i;
            i++;
            p *= 4;
        }
        return res;
    };
    let ans = 0;
    for (const [l, r] of queries){
        const s = f(r) - f(l - 1);
        const mx = f(r) - f(r - 1);
        ans += Math.max(Math.ceil(s / 2), mx);
    }
    return ans;
}
```

### Go

> 源码：[3495 Minimum Operations to Make Array Elements Zero.go](./3495%20Minimum%20Operations%20to%20Make%20Array%20Elements%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-elements-zero/description/

func minOperations(queries [][]int) (ans int64) {
	f := func(x int64) (res int64) {
		var p int64 = 1
		i := int64(1)
		for p <= x {
			cnt := min(p*4-1, x) - p + 1
			res += cnt * i
			i++
			p *= 4
		}
		return
	}
	for _, q := range queries {
		l, r := int64(q[0]), int64(q[1])
		s := f(r) - f(l-1)
		mx := f(r) - f(r-1)
		ans += max((s+1)/2, mx)
	}
	return
}
```

### Rust

> 源码：[3495 Minimum Operations to Make Array Elements Zero.rs](./3495%20Minimum%20Operations%20to%20Make%20Array%20Elements%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-elements-zero/description/

impl Solution {
    pub fn min_operations(queries: Vec<Vec<i32>>) -> i64 {
        let f = |x: i64| -> i64 {
            let mut res: i64 = 0;
            let mut p: i64 = 1;
            let mut i: i64 = 1;
            while p <= x {
                let cnt = std::cmp::min(p * 4 - 1, x) - p + 1;
                res += cnt * i;
                i += 1;
                p *= 4;
            }
            res
        };

        let mut ans: i64 = 0;
        for q in queries {
            let l = q[0] as i64;
            let r = q[1] as i64;
            let s = f(r) - f(l - 1);
            let mx = f(r) - f(r - 1);
            ans += std::cmp::max((s + 1) / 2, mx);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3495](https://leetcode.cn/problems/minimum-operations-to-make-array-elements-zero/description/) · [LeetCode #3495](https://leetcode.com/problems/minimum-operations-to-make-array-elements-zero/description/)。
