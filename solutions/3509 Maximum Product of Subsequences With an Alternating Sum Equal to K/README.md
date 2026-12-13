# [3509. 最大化交错和为 K 的子序列乘积 (Maximum Product of Subsequences With an Alternating Sum Equal to K)](https://leetcode.cn/problems/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/description/) | 源码：[JavaScript](./3509%20Maximum%20Product%20of%20Subsequences%20With%20an%20Alternating%20Sum%20Equal%20to%20K.js) · [Go](./3509%20Maximum%20Product%20of%20Subsequences%20With%20an%20Alternating%20Sum%20Equal%20to%20K.go) · [Rust](./3509%20Maximum%20Product%20of%20Subsequences%20With%20an%20Alternating%20Sum%20Equal%20to%20K.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和两个整数 <code>k</code> 与 <code>limit</code>，你的任务是找到一个非空的 <strong>子序列</strong>，满足以下条件：</p>

<ul>
	<li>它的&nbsp;<strong>交错和&nbsp;</strong>等于 <code>k</code>。</li>
	<li>在乘积&nbsp;<strong>不超过</strong> <code>limit</code> 的前提下，<strong>最大化&nbsp;</strong>其所有数字的乘积。</li>
</ul>

<p>返回满足条件的子序列的&nbsp;<strong>乘积&nbsp;</strong>。如果不存在这样的子序列，则返回 -1。</p>

<p><strong>子序列&nbsp;</strong>是指可以通过删除原数组中的某些（或不删除）元素并保持剩余元素顺序得到的新数组。</p>

<p><strong>交错和&nbsp;</strong>是指一个&nbsp;<strong>从下标&nbsp;0 开始&nbsp;</strong>的数组中，<strong>偶数下标&nbsp;</strong>的元素之和减去&nbsp;<strong>奇数下标&nbsp;</strong>的元素之和。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3], k = 2, limit = 10</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>交错和为 2 的子序列有：</p>

<ul>
	<li><code>[1, 2, 3]</code>
	<ul>
		<li>交错和：<code>1 - 2 + 3 = 2</code></li>
		<li>乘积：<code>1 * 2 * 3 = 6</code></li>
	</ul>
	</li>
	<li><code>[2]</code>
	<ul>
		<li>交错和：2</li>
		<li>乘积：2</li>
	</ul>
	</li>
</ul>

<p>在 limit 内的最大乘积是 6。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0,2,3], k = -5, limit = 12</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>不存在交错和恰好为 -5 的子序列。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,3,3], k = 0, limit = 9</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>交错和为 0 的子序列包括：</p>

<ul>
	<li><code>[2, 2]</code>
	<ul>
		<li>交错和：<code>2 - 2 = 0</code></li>
		<li>乘积：<code>2 * 2 = 4</code></li>
	</ul>
	</li>
	<li><code>[3, 3]</code>
	<ul>
		<li>交错和：<code>3 - 3 = 0</code></li>
		<li>乘积：<code>3 * 3 = 9</code></li>
	</ul>
	</li>
	<li><code>[2, 2, 3, 3]</code>
	<ul>
		<li>交错和：<code>2 - 2 + 3 - 3 = 0</code></li>
		<li>乘积：<code>2 * 2 * 3 * 3 = 36</code></li>
	</ul>
	</li>
</ul>

<p>子序列 <code>[2, 2, 3, 3]</code> 虽然交错和为 <code>k</code> 且乘积最大，但 <code>36 &gt; 9</code>，超出 limit 。下一个最大且在 limit 范围内的乘积是 9。</p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 150</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 12</code></li>
	<li><code>-10<sup>5</sup> &lt;= k &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= limit &lt;= 5000</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 子序列有 $2^n$ 个， $n \le 150$，不能枚举。交错和与乘积需同时记录，而 $k$ 范围大、 $\textit{limit} \le 5000$、 $\textit{nums}[i] \le 12$，乘积超过 $\textit{limit}$ 后对答案无贡献，可以截断。
>
> 按位置做 DP，状态取已选长度的奇偶、当前交错和以及截断后的乘积，转移为选或不选当前数。存在 $0$ 时需单独处理乘积为零的情形。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> There are $2^n$ subsequences and $n \le 150$. Alternating sum and product must be tracked together; $k$ is wide, but $\textit{limit} \le 5000$ and $\textit{nums}[i] \le 12$, so products above $\textit{limit}$ can be discarded.
>
> DP over the index, the parity of the chosen length, the running alternating sum, and the capped product. A zero in $\textit{nums}$ needs a separate zero-product case.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、目标 k 与上限 limit"]) --> A{"k 超出元素总和上下界?"}
    A -->|"是"| Z(["返回 -1"])
    A -->|"否"| B["按位置 DP 记录奇偶、交错和与截断乘积"]
    B --> C["转移选或不选当前数并单独处理 0"]
    C --> D["汇总交错和等于 k 且乘积 ≤ limit 状态"]
    D --> E(["返回最大合法子序列乘积"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3509 Maximum Product of Subsequences With an Alternating Sum Equal to K.js](./3509%20Maximum%20Product%20of%20Subsequences%20With%20an%20Alternating%20Sum%20Equal%20to%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} limit
 * @return {number}
 */
var maxProduct = function(nums, k, limit) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) total += nums[i];
  if (k > total || k < -total) return -1;

  const cap = limit + 1;
  const stateCount = (2 * total + 1) * 2;
  const dp = new Array(stateCount).fill(null);
  const active = [];

  const addState = (key, val) => {
    let s = dp[key];
    if (s === null) {
      s = new Set();
      dp[key] = s;
      active.push(key);
    }
    s.add(val);
  };

  for (let idx = 0; idx < nums.length; idx++) {
    const x = nums[idx];
    const pendKey = [];
    const pendVal = [];

    for (let ai = 0; ai < active.length; ai++) {
      const key = active[ai];
      const p = key & 1;
      const sum = (key >> 1) - total;
      const nsum = sum + (p === 0 ? x : -x);
      const nkey = ((nsum + total) << 1) | (p ^ 1);
      const existing = dp[nkey];

      if (x === 0) {
        if (!existing || !existing.has(0)) {
          pendKey.push(nkey);
          pendVal.push(0);
        }
      } else {
        let addedCap = false;
        for (const v of dp[key]) {
          let nv = v * x;
          if (nv > limit) {
            if (addedCap) continue;
            addedCap = true;
            nv = cap;
          }
          if (!existing || !existing.has(nv)) {
            pendKey.push(nkey);
            pendVal.push(nv);
          }
        }
      }
    }

    const singleKey = ((x + total) << 1) | 1;
    addState(singleKey, x > limit ? cap : x);

    for (let i = 0; i < pendKey.length; i++) {
      addState(pendKey[i], pendVal[i]);
    }
  }

  let res = -1;
  for (let p = 0; p < 2; p++) {
    const s = dp[((k + total) << 1) | p];
    if (s) {
      for (const v of s) {
        if (v <= limit && v > res) res = v;
      }
    }
  }
  return res;
};
```

### Go

> 源码：[3509 Maximum Product of Subsequences With an Alternating Sum Equal to K.go](./3509%20Maximum%20Product%20of%20Subsequences%20With%20an%20Alternating%20Sum%20Equal%20to%20K.go)

```go
// @desc see:https://leetcode.com/problems/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/description/

func maxProduct(nums []int, k int, limit int) int {
	total := 0
	for _, v := range nums {
		total += v
	}
	if k > total || k < -total {
		return -1
	}

	capVal := limit + 1
	stateCount := (2*total + 1) * 2
	dp := make([]map[int]struct{}, stateCount)
	var active []int

	addState := func(key, val int) {
		s := dp[key]
		if s == nil {
			s = make(map[int]struct{})
			dp[key] = s
			active = append(active, key)
		}
		s[val] = struct{}{}
	}

	for _, x := range nums {
		var pendKey, pendVal []int
		for _, key := range active {
			p := key & 1
			sum := (key >> 1) - total
			nsum := sum + x
			if p != 0 {
				nsum = sum - x
			}
			nkey := ((nsum + total) << 1) | (p ^ 1)
			existing := dp[nkey]

			if x == 0 {
				if existing == nil {
					pendKey = append(pendKey, nkey)
					pendVal = append(pendVal, 0)
				} else if _, ok := existing[0]; !ok {
					pendKey = append(pendKey, nkey)
					pendVal = append(pendVal, 0)
				}
			} else {
				addedCap := false
				for v := range dp[key] {
					var nv int
					if int64(v)*int64(x) > int64(limit) {
						if addedCap {
							continue
						}
						addedCap = true
						nv = capVal
					} else {
						nv = v * x
					}
					if existing == nil {
						pendKey = append(pendKey, nkey)
						pendVal = append(pendVal, nv)
					} else if _, ok := existing[nv]; !ok {
						pendKey = append(pendKey, nkey)
						pendVal = append(pendVal, nv)
					}
				}
			}
		}

		singleKey := ((x + total) << 1) | 1
		sv := x
		if x > limit {
			sv = capVal
		}
		addState(singleKey, sv)

		for i := range pendKey {
			addState(pendKey[i], pendVal[i])
		}
	}

	res := -1
	for p := 0; p < 2; p++ {
		if s := dp[((k+total)<<1)|p]; s != nil {
			for v := range s {
				if v <= limit && v > res {
					res = v
				}
			}
		}
	}
	return res
}
```

### Rust

> 源码：[3509 Maximum Product of Subsequences With an Alternating Sum Equal to K.rs](./3509%20Maximum%20Product%20of%20Subsequences%20With%20an%20Alternating%20Sum%20Equal%20to%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/description/

use std::collections::HashSet;

impl Solution {
    pub fn max_product(nums: Vec<i32>, k: i32, limit: i32) -> i32 {
        let total: i32 = nums.iter().sum();
        if k > total || k < -total {
            return -1;
        }

        let cap = limit + 1;
        let state_count = (2 * total as usize + 1) * 2;
        let mut dp: Vec<HashSet<i32>> = vec![HashSet::new(); state_count];
        let mut active: Vec<usize> = Vec::new();

        for x in nums {
            let mut pend: Vec<(usize, i32)> = Vec::new();
            for &key in &active {
                let p = (key & 1) as i32;
                let sum = (key >> 1) as i32 - total;
                let nsum = sum + if p == 0 { x } else { -x };
                let nkey = (((nsum + total) as usize) << 1) | ((p ^ 1) as usize);

                if x == 0 {
                    if !dp[nkey].contains(&0) {
                        pend.push((nkey, 0));
                    }
                } else {
                    let mut added_cap = false;
                    for &v in &dp[key] {
                        let prod = (v as i64) * (x as i64);
                        let nv = if prod > limit as i64 {
                            if added_cap {
                                continue;
                            }
                            added_cap = true;
                            cap
                        } else {
                            prod as i32
                        };
                        if !dp[nkey].contains(&nv) {
                            pend.push((nkey, nv));
                        }
                    }
                }
            }

            let single_key = (((x + total) as usize) << 1) | 1;
            if dp[single_key].is_empty() {
                active.push(single_key);
            }
            dp[single_key].insert(if x > limit { cap } else { x });

            for (nk, nv) in pend {
                if dp[nk].is_empty() {
                    active.push(nk);
                }
                dp[nk].insert(nv);
            }
        }

        let mut res = -1i32;
        for p in 0..2usize {
            let key = (((k + total) as usize) << 1) | p;
            for &v in &dp[key] {
                if v <= limit && v > res {
                    res = v;
                }
            }
        }

        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3509](https://leetcode.cn/problems/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/description/) · [LeetCode #3509](https://leetcode.com/problems/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/description/)。
