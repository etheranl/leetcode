# [2702. 使数字变为非正数的最小操作次数 (Minimum Operations to Make Numbers Non-positive) 🔒](https://leetcode.cn/problems/minimum-operations-to-make-numbers-non-positive/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-numbers-non-positive/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-numbers-non-positive/description/) | 源码：[JavaScript](./2702%20Minimum%20Operations%20to%20Make%20Numbers%20Non-positive.js) · [Go](./2702%20Minimum%20Operations%20to%20Make%20Numbers%20Non-positive.go) · [Rust](./2702%20Minimum%20Operations%20to%20Make%20Numbers%20Non-positive.rs)

## 题目描述

<p>给定一个 <strong>下标从0开始</strong> 的整数数组 <code>nums</code>，以及两个整数 <code>x</code> 和 <code>y</code>。在每一次操作中，你需要选择一个满足条件 <code>0 &lt;= i &lt; nums.length</code> 的下标 <code>i</code>&nbsp;，并执行以下操作：</p>

<ul>
	<li>将 <code>nums[i]</code> 减去 <code>x</code>。</li>
	<li>将除了下标为 <code>i</code> 的位置外，其他位置的值都减去 <code>y</code>。</li>
</ul>

<p>返回使得 <code>nums</code> 中的所有整数都 <strong>小于等于零&nbsp;</strong>所需的最小操作次数。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<b>输入：</b>nums = [3,4,1,7,6], x = 4, y = 2
<b>输出：</b>3
<b>解释：</b>你需要进行三次操作。其中一种最优操作序列如下：
操作 1: 选择 i = 3。 然后, nums = [1,2,-1,3,4]. 
操作 2: 选择 i = 3。 然后, nums = [-1,0,-3,-1,2].
操作 3: 选择 i = 4。 然后, nums = [-3,-2,-5,-3,-2].
现在，<code>nums</code> 中的所有数字都是非正数。因此，返回 3。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,1], x = 2, y = 1
<b>输出：</b>1
<b>解释：</b>我们可以在 <code>i = 1</code> 处执行一次操作，得到 <code>nums = [0,0,0]</code>。所有正数都被移除，因此返回 1。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= y &lt; x &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 每次可选一个下标减 $x$，其余位置减 $y$。若枚举每次打在哪一个数上，状态随操作次数增长，而 $\textit{nums}[i]$ 与操作次数均可到 $10^9$ 量级，直接模拟不可行。
>
> 操作次数 $t$ 具有单调性：若 $t$ 次能使全部变为非正，则更多次数亦可。因此对 $t$ 二分。判定时先假定每个数都享受了 $t$ 次全局减 $y$，仍为正的部分必须用「额外减 $x-y$」补齐，将这些次数求和并与 $t$ 比较即可。

我们注意到，如果一个操作次数 $t$ 能够使得所有的数都小于等于 $0$，那么对于任意 $t' > t$，操作次数 $t'$ 也能够使得所有的数都小于等于 $0$。因此我们可以使用二分查找的方法找到最小的操作次数。

我们定义二分查找的左边界 $l=0$，右边界 $r=\max(\textit{nums})$。每一次二分查找，我们找到中间值 $\textit{mid}=\lfloor\frac{l+r}{2}\rfloor$，然后判断是否存在一种操作方法使得操作次数不超过 $\textit{mid}$，使得所有的数都小于等于 $0$。如果存在，那么我们就更新右边界 $r = \textit{mid}$，否则我们就更新左边界 $l = \textit{mid} + 1$。最终当 $l=r$ 时，我们就找到了最小的操作次数，返回 $l$ 即可。

问题的关键在于如何判断是否存在一种操作方法使得操作次数不超过 $t$，使得所有的数都小于等于 $0$。我们可以使用贪心的方法来判断是否存在这样的操作方法。

我们遍历数组中的每一个数 $v$，如果 $v \leq t \times y$，那么我们不需要进行任何操作。否则，我们需要的操作次数为 $\lceil\frac{v - t \times y}{x - y}\rceil$。我们将所有的操作次数相加，如果小于等于 $t$，那么就说明存在一种操作方法使得操作次数不超过 $t$，使得所有的数都小于等于 $0$。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别是数组的长度和数组中的最大值。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Each operation subtracts $x$ from one index and $y$ from the rest. Enumerating which index is hit each time grows with the number of operations, and both values and the answer can reach $10^9$, so a direct simulation is not viable.
>
> The feasible operation count $t$ is monotonic: if $t$ works, any larger count also works, so we binary-search $t$. To test a candidate, give every element $t$ global subtractions of $y$; whatever remains positive must be finished by extra $x-y$ hits. Sum those extras and compare with $t$.

We notice that if an operation count $t$ can make all numbers less than or equal to $0$, then for any $t' > t$, the operation count $t'$ can also make all numbers less than or equal to $0$. Therefore, we can use binary search to find the minimum operation count.

We define the left boundary of the binary search as $l=0$, and the right boundary as $r=\max(\textit{nums})$. Each time we perform a binary search, we find the middle value $\textit{mid}=\lfloor\frac{l+r}{2}\rfloor$, and then determine whether there exists an operation method that does not exceed $\textit{mid}$ and makes all numbers less than or equal to $0$. If it exists, we update the right boundary $r = \textit{mid}$, otherwise, we update the left boundary

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, x, y"]) --> A["二分区间设 l = 0, r = max(nums)"]
    A --> B{"l 小于 r?"}
    B -->|"否"| Z(["返回最小操作次数 l"])
    B -->|"是"| C["取中点 mid，累计需额外减 (x-y) 的总次数 cnt"]
    C --> D{"cnt ≤ mid?"}
    D -->|"是"| E["可行，令 r = mid"]
    D -->|"否"| F["不可行，令 l = mid + 1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2702 Minimum Operations to Make Numbers Non-positive.js](./2702%20Minimum%20Operations%20to%20Make%20Numbers%20Non-positive.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-numbers-non-positive/description/
 */

function minOperations(nums, x, y) {
    let l = 0;
    let r = Math.max(...nums);
    const check = (t)=>{
        let cnt = 0;
        for (const v of nums){
            if (v > t * y) {
                cnt += Math.ceil((v - t * y) / (x - y));
            }
        }
        return cnt <= t;
    };
    while(l < r){
        const mid = l + r >> 1;
        if (check(mid)) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l;
}
```

### Go

> 源码：[2702 Minimum Operations to Make Numbers Non-positive.go](./2702%20Minimum%20Operations%20to%20Make%20Numbers%20Non-positive.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-numbers-non-positive/description/

func minOperations(nums []int, x int, y int) int {
	check := func(t int) bool {
		cnt := 0
		for _, v := range nums {
			if v > t*y {
				cnt += (v - t*y + x - y - 1) / (x - y)
			}
		}
		return cnt <= t
	}

	l, r := 0, slices.Max(nums)
	for l < r {
		mid := (l + r) >> 1
		if check(mid) {
			r = mid
		} else {
			l = mid + 1
		}
	}
	return l
}
```

### Rust

> 源码：[2702 Minimum Operations to Make Numbers Non-positive.rs](./2702%20Minimum%20Operations%20to%20Make%20Numbers%20Non-positive.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-numbers-non-positive/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, x: i32, y: i32) -> i32 {
        let x = x as i64;
        let y = y as i64;
        let check = |t: i64| -> bool {
            let mut cnt = 0i64;
            for &v in &nums {
                let v = v as i64;
                if v > t * y {
                    cnt += (v - t * y + x - y - 1) / (x - y);
                }
            }
            cnt <= t
        };

        let mut l = 0i64;
        let mut r = *nums.iter().max().unwrap_or(&0) as i64;
        while l < r {
            let mid = l + ((r - l) >> 1);
            if check(mid) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        l as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2702](https://leetcode.cn/problems/minimum-operations-to-make-numbers-non-positive/description/) · [LeetCode #2702](https://leetcode.com/problems/minimum-operations-to-make-numbers-non-positive/description/)。
