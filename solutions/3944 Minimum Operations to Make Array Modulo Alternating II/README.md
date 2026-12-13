# [3944. 使数组变为模交替数组的最少操作次数 II (Minimum Operations to Make Array Modulo Alternating II) 🔒](https://leetcode.cn/problems/minimum-operations-to-make-array-modulo-alternating-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-array-modulo-alternating-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-ii/description/) | 源码：[JavaScript](./3944%20Minimum%20Operations%20to%20Make%20Array%20Modulo%20Alternating%20II.js) · [Go](./3944%20Minimum%20Operations%20to%20Make%20Array%20Modulo%20Alternating%20II.go) · [Rust](./3944%20Minimum%20Operations%20to%20Make%20Array%20Modulo%20Alternating%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> 。</p>

<p>在一步操作中，你可以将 <code>nums</code> 中的任意元素 <strong>增加</strong> 或 <strong>减少</strong> 1 。</p>

<p>如果存在两个 <strong>不同</strong> 的整数 <code>x</code> 和 <code>y</code> （<code>0 &lt;= x, y &lt; k</code>）满足以下条件，则称数组为 <strong>模交替</strong> 数组：</p>

<ul>
	<li>对于每个 <strong>偶数</strong> 下标 <code>i</code> ，<code>nums[i] % k == x</code></li>
	<li>对于每个 <strong>奇数</strong> 下标 <code>i</code> ，<code>nums[i] % k == y</code></li>
</ul>

<p>返回使 <code>nums</code> 成为 <strong>模交替</strong> 数组所需的 <strong>最少</strong> 操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,2,8], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>让我们为偶数下标选择 <code>x = 1</code> ，为奇数下标选择 <code>y = 2</code> 。</li>
	<li>执行以下操作：
	<ul>
		<li>将 <code>nums[1] = 4</code> 增加 1 ，得到 <code>nums = [1, 5, 2, 8]</code> 。</li>
		<li>将 <code>nums[2] = 2</code> 减少 1 ，得到 <code>nums = [1, 5, 1, 8]</code> 。</li>
	</ul>
	</li>
	<li>现在，对于偶数下标，<code>nums[i] % k = 1</code> ，对于奇数下标，<code>nums[i] % k = 2</code> 。</li>
	<li>因此，所需的总操作次数为 2 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,1], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>将 <code>nums[1]</code> 增加 1 得到 <code>nums = [1, 2, 1]</code> ，满足 <code>x = 1</code> 且 <code>y = 2</code> 的条件。</li>
	<li>因此，所需的总操作次数为 1 。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [6,7,8], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>数组已经满足条件，<code>x = 0</code> 且 <code>y = 1</code>。因此，无需进行操作。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>2 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 与 I 相同的目标，但 $n,k\le 10^5$，枚举全部 $(x,y)$ 对已不可行。每个位置对目标余数 $t$ 的代价是环上距离，只依赖 $v\bmod k$。
>
> 分别统计偶数下标、奇数下标上各余数的代价和，再枚举 $x\neq y$ 时可用「全体余数代价的最小值 + 次小值」在 $O(k)$ 内拼出最优异偶对，而不必 $O(k^2)$。
>
> 仓库中该题尚无实现代码，思考止于「按奇偶聚合余数代价后线性选异值对」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The goal matches part I, but now $n,k\le 10^5$, so enumerating every pair $(x,y)$ is impossible. The cost of sending a value to residue $t$ is a circular distance and depends only on $v\bmod k$.
>
> Aggregate those costs for even indices and odd indices separately. The best pair $x\neq y$ is then a combination of the smallest and second-smallest residues on each side, which can be assembled in $O(k)$ rather than $O(k^2)$.
>
> This directory has no implemented solution yet; the walkthrough stops at aggregating residue costs by parity.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长数组 nums 与大模数 k"]) --> A["按奇偶下标分别统计各余数出现次数"]
    A --> B["分别计算偶位与奇位变为各目标余数的总环距"]
    B --> C["提取偶位与奇位代价最小及次小的两个候选余数"]
    C --> D{"偶位最优与奇位最优余数是否相同?"}
    D -->|"否"| E(["直接相加两最优代价并返回"])
    D -->|"是"| Z(["交叉取最小加次小两种搭配的较小值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3944 Minimum Operations to Make Array Modulo Alternating II.js](./3944%20Minimum%20Operations%20to%20Make%20Array%20Modulo%20Alternating%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-ii/description/
 */

var minOperations = function(nums, k) {
  const cnt0 = new Int32Array(k);
  const cnt1 = new Int32Array(k);
  for (let i = 0; i < nums.length; i++) {
    if (i & 1) cnt1[nums[i] % k]++;
    else cnt0[nums[i] % k]++;
  }

  const half = Math.floor(k / 2);
  const isOdd = k & 1;

  const top2Dist = (cnt) => {
    let total = 0;
    let dist0 = 0;
    for (let i = 0; i < k; i++) {
      const x = cnt[i];
      total += x;
      dist0 += x * (i < k - i ? i : k - i);
    }
    let c = 0;
    for (let i = 1; i <= half; i++) c += cnt[i];

    let m1 = dist0, id1 = 0;
    let m2 = Infinity, id2 = -1;
    let prev = dist0;
    for (let i = 1; i < k; i++) {
      const midIdx = (i + half) % k;
      const cur = prev - c + (total - c) - (isOdd ? cnt[midIdx] : 0);
      c += cnt[midIdx] - cnt[i];
      if (cur < m1) {
        m2 = m1; id2 = id1;
        m1 = cur; id1 = i;
      } else if (cur < m2) {
        m2 = cur; id2 = i;
      }
      prev = cur;
    }
    return [m1, id1, m2, id2];
  };

  const [a1, ia1, a2] = top2Dist(cnt0);
  const [b1, ib1, b2] = top2Dist(cnt1);
  if (ia1 !== ib1) return a1 + b1;
  return a1 + b2 < a2 + b1 ? a1 + b2 : a2 + b1;
};
```

### Go

> 源码：[3944 Minimum Operations to Make Array Modulo Alternating II.go](./3944%20Minimum%20Operations%20to%20Make%20Array%20Modulo%20Alternating%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-ii/description/

import "math"

func minOperations(nums []int, k int) int64 {
	cnt0 := make([]int64, k)
	cnt1 := make([]int64, k)
	for i, v := range nums {
		if i&1 != 0 {
			cnt1[v%k]++
		} else {
			cnt0[v%k]++
		}
	}

	half := k / 2
	isOdd := (k & 1) != 0

	top2Dist := func(cnt []int64) (int64, int, int64) {
		var total, dist0 int64
		for i := 0; i < k; i++ {
			x := cnt[i]
			total += x
			d := i
			if k-i < d {
				d = k - i
			}
			dist0 += x * int64(d)
		}
		var c int64
		for i := 1; i <= half; i++ {
			c += cnt[i]
		}

		m1, id1 := dist0, 0
		var m2 int64 = math.MaxInt64
		prev := dist0
		for i := 1; i < k; i++ {
			midIdx := (i + half) % k
			cur := prev - c + (total - c)
			if isOdd {
				cur -= cnt[midIdx]
			}
			c += cnt[midIdx] - cnt[i]
			if cur < m1 {
				m2 = m1
				m1 = cur
				id1 = i
			} else if cur < m2 {
				m2 = cur
			}
			prev = cur
		}
		return m1, id1, m2
	}

	a1, ia1, a2 := top2Dist(cnt0)
	b1, ib1, b2 := top2Dist(cnt1)
	if ia1 != ib1 {
		return a1 + b1
	}
	if a1+b2 < a2+b1 {
		return a1 + b2
	}
	return a2 + b1
}
```

### Rust

> 源码：[3944 Minimum Operations to Make Array Modulo Alternating II.rs](./3944%20Minimum%20Operations%20to%20Make%20Array%20Modulo%20Alternating%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-ii/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32) -> i64 {
        let k_us = k as usize;
        let mut cnt0 = vec![0i64; k_us];
        let mut cnt1 = vec![0i64; k_us];
        for (i, x) in nums.into_iter().enumerate() {
            let r = x.rem_euclid(k) as usize;
            if i & 1 == 1 {
                cnt1[r] += 1;
            } else {
                cnt0[r] += 1;
            }
        }

        let half = k_us / 2;
        let is_odd = (k_us & 1) == 1;

        let top2_dist = |cnt: &[i64]| -> (i64, usize, i64) {
            let mut total = 0i64;
            let mut dist0 = 0i64;
            for (i, &x) in cnt.iter().enumerate() {
                total += x;
                dist0 += x * (i.min(k_us - i) as i64);
            }
            let mut c: i64 = cnt[1..=half].iter().sum();

            let mut m1 = dist0;
            let mut id1 = 0usize;
            let mut m2 = i64::MAX;
            let mut prev = dist0;
            for i in 1..k_us {
                let mid_idx = (i + half) % k_us;
                let cur = prev - c + (total - c) - if is_odd { cnt[mid_idx] } else { 0 };
                c += cnt[mid_idx] - cnt[i];
                if cur < m1 {
                    m2 = m1;
                    m1 = cur;
                    id1 = i;
                } else if cur < m2 {
                    m2 = cur;
                }
                prev = cur;
            }
            (m1, id1, m2)
        };

        let (a1, ia1, a2) = top2_dist(&cnt0);
        let (b1, ib1, b2) = top2_dist(&cnt1);
        if ia1 != ib1 {
            a1 + b1
        } else {
            (a1 + b2).min(a2 + b1)
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3944](https://leetcode.cn/problems/minimum-operations-to-make-array-modulo-alternating-ii/description/) · [LeetCode #3944](https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-ii/description/)。
