# [4005. 使数组中所有元素相等的最小操作数 III (Minimum Operations to Make Array Equal III) 🔒](https://leetcode.cn/problems/minimum-operations-to-make-array-equal-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`计数`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-array-equal-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-array-equal-iii/description/) | 源码：[JavaScript](./4005%20Minimum%20Operations%20to%20Make%20Array%20Equal%20III.js) · [Go](./4005%20Minimum%20Operations%20to%20Make%20Array%20Equal%20III.go) · [Rust](./4005%20Minimum%20Operations%20to%20Make%20Array%20Equal%20III.rs)

## 题目描述

<p>给定一个整数数组 <code>nums</code>。</p>

<p>在一次操作中，你可以选择任意元素 <code>nums[i]</code>，并执行以下操作之一：</p>

<ul>
	<li><strong>乘法</strong>：将 <code>nums[i]</code> 乘以一个整数 <code>k</code>，其中 <code>k &gt;= 2</code>。</li>
	<li><strong>除法</strong>：将 <code>nums[i]</code> 除以一个整数 <code>k</code>，其中 <code>2 &lt;= k &lt; nums[i]</code>，并且要求 <code>nums[i]</code> 可以被 <code>k</code> 整除。</li>
</ul>

<p>返回使 <code>nums</code> 中所有元素 <strong>相等</strong> 所需的 <strong>最少操作次数</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [6,12,8]</span></p>

<p><strong>输出：</strong> 3</p>

<p><strong>解释：</strong></p>

<p>我们可以执行以下操作，使所有数字变为 6：</p>

<ul>
	<li>将 <code>nums[1] = 12</code> 除以 2，得到 6。</li>
	<li>将 <code>nums[2] = 8</code> 除以 4，得到 2。</li>
	<li>将 <code>nums[2] = 2</code> 乘以 3，得到 6。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,15,20]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>我们可以执行以下操作，使所有数字变为 5：</p>

<ul>
	<li>将 <code>nums[1] = 15</code> 除以 3，得到 5。</li>
	<li>将 <code>nums[2] = 20</code> 除以 4，得到 5。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7,7,7]</span></p>

<p><strong>输出：</strong> 0</p>

<p><strong>解释：</strong></p>

<p>所有元素已经相等，因此不需要任何操作。</p>
</div>

<p>&nbsp;</p>

<p><strong>约束条件：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n$ 达 $10^5$、元素达 $10^9$，不能对每一对元素模拟乘除，也不能把所有可达整数当作相等目标逐一验证。
>
> 一次乘法或一次整除就可以把一个数跳到它的任意倍数或真因数，因而会合到同一目标的代价由公因数以及各自还需补上或剥去的因子决定，而不是中间整数的个数。
>
> 为此应先按因数分解压缩每个数，再在规模远小于 $10^9$ 的候选目标上累计最少操作。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> With $n$ up to $10^5$ and values up to $10^9$, we cannot simulate multiplications and divisions on every pair, nor test every reachable integer as a common target.
>
> A single multiply or exact divide jumps a number to any multiple or proper divisor, so the cost of meeting at one target is governed by common factors and the extra factors each value must add or strip—not by the number of intermediate integers.
>
> We therefore compress each number by its factorization and accumulate the minimum operations over a candidate set far smaller than $10^9$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["按最高位长度将元素分桶并计数"]
    A --> B{"是否已全部位于同一长度桶?"}
    B -->|"是"| C["仅需桶内合并与共同倍数约数调整"]
    B -->|"否"| D["分解因子并枚举公共目标候选集合"]
    C --> E["累计各元素到候选目标的乘除代价"]
    D --> E
    E --> Z(["取全部候选目标最小操作数返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4005 Minimum Operations to Make Array Equal III.js](./4005%20Minimum%20Operations%20to%20Make%20Array%20Equal%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal-iii/description/
 */

var minOperations = function(nums) {
    const n = nums.length;
    const buckets = Array.from({ length: 32 }, () => new Map());
    const totals = new Int32Array(32);
    for (let i = 0; i < n; i++) {
        const x = nums[i];
        const l = 32 - Math.clz32(x);
        buckets[l].set(x, (buckets[l].get(x) || 0) + 1);
        totals[l]++;
    }
    if (totals[1] === n) return 0;

    const candidates = [];
    for (let l = 2; l < 32; l++) {
        if (totals[l] === 0) continue;
        const total = totals[l];
        for (const [x, c] of buckets[l]) {
            if (c * 2 > total) {
                candidates.push(x);
                break;
            }
        }
    }

    let result = n;
    for (let t = 0; t < candidates.length; t++) {
        const target = candidates[t];
        let c = 0;
        for (let i = 0; i < n; i++) {
            const x = nums[i];
            if (x === target) continue;
            if (x % target === 0 || target % x === 0) {
                c++;
            } else {
                c += 2;
            }
        }
        if (c < result) result = c;
    }
    return result;
};
```

### Go

> 源码：[4005 Minimum Operations to Make Array Equal III.go](./4005%20Minimum%20Operations%20to%20Make%20Array%20Equal%20III.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal-iii/description/

import "math/bits"

func minOperations(nums []int) int {
	n := len(nums)
	buckets := make([]map[int]int, 32)
	var totals [32]int
	for _, x := range nums {
		l := bits.Len(uint(x))
		if buckets[l] == nil {
			buckets[l] = make(map[int]int)
		}
		buckets[l][x]++
		totals[l]++
	}
	if totals[1] == n {
		return 0
	}

	candidates := make([]int, 0)
	for l := 2; l < 32; l++ {
		if totals[l] == 0 {
			continue
		}
		total := totals[l]
		for x, c := range buckets[l] {
			if c*2 > total {
				candidates = append(candidates, x)
				break
			}
		}
	}

	result := n
	for _, target := range candidates {
		c := 0
		for _, x := range nums {
			if x == target {
				continue
			}
			if x%target == 0 || target%x == 0 {
				c++
			} else {
				c += 2
			}
		}
		if c < result {
			result = c
		}
	}
	return result
}
```

### Rust

> 源码：[4005 Minimum Operations to Make Array Equal III.rs](./4005%20Minimum%20Operations%20to%20Make%20Array%20Equal%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal-iii/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut buckets: Vec<HashMap<i32, usize>> = vec![HashMap::new(); 32];
        let mut totals = [0usize; 32];

        for &x in &nums {
            let l = (32 - x.leading_zeros()) as usize;
            *buckets[l].entry(x).or_insert(0) += 1;
            totals[l] += 1;
        }
        if totals[1] == n {
            return 0;
        }

        let mut candidates = Vec::new();
        for l in 2..32 {
            let total = totals[l];
            if total == 0 {
                continue;
            }
            for (&x, &c) in &buckets[l] {
                if c * 2 > total {
                    candidates.push(x);
                    break;
                }
            }
        }

        let mut result = n as i32;
        for target in candidates {
            let mut c = 0i32;
            for &x in &nums {
                if x == target {
                    continue;
                }
                if x % target == 0 || target % x == 0 {
                    c += 1;
                } else {
                    c += 2;
                }
            }
            result = result.min(c);
        }
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4005](https://leetcode.cn/problems/minimum-operations-to-make-array-equal-iii/description/) · [LeetCode #4005](https://leetcode.com/problems/minimum-operations-to-make-array-equal-iii/description/)。
