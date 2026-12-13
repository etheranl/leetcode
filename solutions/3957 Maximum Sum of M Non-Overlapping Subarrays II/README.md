# [3957. M 个非重叠子数组最大和 II (Maximum Sum of M Non-Overlapping Subarrays II)](https://leetcode.cn/problems/maximum-sum-of-m-non-overlapping-subarrays-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`二分查找`、`动态规划`、`前缀和`、`滑动窗口`、`单调队列`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-of-m-non-overlapping-subarrays-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-ii/description/) | 源码：[JavaScript](./3957%20Maximum%20Sum%20of%20M%20Non-Overlapping%20Subarrays%20II.js) · [Go](./3957%20Maximum%20Sum%20of%20M%20Non-Overlapping%20Subarrays%20II.go) · [Rust](./3957%20Maximum%20Sum%20of%20M%20Non-Overlapping%20Subarrays%20II.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>，以及三个整数 <code>m</code>、<code>l</code> 和 <code>r</code>。</p>

<p>你的任务是从 <code>nums</code> 中选择&nbsp;<strong>至少</strong>&nbsp;一个且<strong>&nbsp;至多</strong> <code>m</code> 个<strong>&nbsp;互不重叠的子数组</strong>，并满足：</p>

<ul>
	<li>每个被选择的<strong>&nbsp;子数组</strong>&nbsp;的长度都在 <code>[l, r]</code> 范围内（包含两端）。</li>
	<li>所有被选择<strong>&nbsp;子数组&nbsp;</strong>的总和&nbsp;<strong>最大&nbsp;</strong>。</li>
</ul>

<p>返回你能够取得的<strong>&nbsp;最大</strong>&nbsp;总和。</p>

<p><strong>子数组</strong>&nbsp;是数组中一个连续的&nbsp;<b>非空&nbsp;</b>元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,1,-5,2], m = 2, l = 1, r = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p>一种最优策略是：</p>

<ul>
	<li>选择子数组 <code>[4, 1]</code>，其和为 <code>4 + 1 = 5</code>；再选择子数组 <code>[2]</code>，其和为 2。两个子数组的长度都在 <code>[l, r]</code> 范围内。</li>
	<li>这些子数组的总和为 <code>5 + 2 = 7</code>，这是在至多 <code>m = 2</code> 个子数组下能够取得的最大总和。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,0,3,4], m = 2, l = 1, r = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<p>一种最优策略是：</p>

<ul>
	<li>选择子数组 <code>[1]</code>，其和为 <code>1</code>；再选择子数组 <code>[3, 4]</code>，其和为 <code>3 + 4 = 7</code>。两个子数组的长度都在 <code>[l, r]</code> 范围内。</li>
	<li>这些子数组的总和为 <code>1 + 7 = 8</code>，这是在至多 <code>m = 2</code> 个子数组下能够取得的最大总和。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-1,7,-4], m = 1, l = 2, r = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择 <code>nums</code> 中的子数组 <code>[-1, 7]</code>，其长度在 <code>[l, r]</code> 范围内。</li>
	<li>该子数组的总和为 <code>-1 + 7 = 6</code>，这是在至多 <code>m = 1</code> 个子数组下能够取得的最大总和。</li>
</ul>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-3,-4,-1], m = 2, l = 1, r = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>nums</code> 的所有子数组和均为负数。最优策略是选择子数组 <code>[-1]</code>，它的长度在 <code>[l, r]</code> 范围内。</li>
	<li>该子数组的总和为 -1，这是在至多 <code>m = 2</code> 个子数组下能够取得的最大总和。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m &lt;= n</code></li>
	<li><code>1 &lt;= l &lt;= r &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 题面与 I 相同而约束更紧，枚举段长的 DP 不再够用。需要把「最后一段长度在 $[l,r]$」写成滑动窗口上前缀和的最大值，使每层转移降为 $O(n)$。
>
> 用单调队列维护 $f[j][t-1]-s_j$ 在合法 $j$ 窗口内的最大，即可在 $O(nm)$ 完成。仓库中该题尚无实现代码，思考止于「I 的转移用滑窗加速」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The statement matches part I with tighter limits, so a DP that enumerates segment length is no longer enough. The last segment length in $[l,r]$ must become a sliding-window maximum over prefix sums, making each layer $O(n)$.
>
> A monotonic queue of $f[j][t-1]-s_j$ on the legal $j$-window yields $O(nm)$. This directory has no implemented solution yet; the walkthrough stops at accelerating part I’s transfer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大数据 nums、m 与区间 [l, r]"]) --> A["计算 Float64 前缀和 prefix"]
    A --> B["按段数 t=1..m 滚动迭代 dp 数组"]
    B --> C["单调队列维护窗口 [i-r, i-l] 内最优决策点 j"]
    C --> D["弹出队头过期下标及队尾劣质下标"]
    D --> E["由队头值加 prefix[i] 与 dp[i-1] 取最大得 nextDp[i]"]
    E --> B
    B -->|"迭代完成"| Z(["返回最终最大子数组和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3957 Maximum Sum of M Non-Overlapping Subarrays II.js](./3957%20Maximum%20Sum%20of%20M%20Non-Overlapping%20Subarrays%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} m
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var maximumSum = function(nums, m, l, r) {
  const n = nums.length;
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];

  const dq = new Int32Array(n + 1);
  const dpVal = new Float64Array(n + 1);
  const dpCnt = new Int32Array(n + 1);

  const bestSingle = () => {
    let result = -Infinity;
    let head = 0, tail = 0;
    for (let i = 1; i <= n; i++) {
      const j = i - l;
      if (j >= 0) {
        const pj = prefix[j];
        while (head < tail && prefix[dq[tail - 1]] >= pj) tail--;
        dq[tail++] = j;
      }
      while (head < tail && dq[head] < i - r) head++;
      if (head < tail) {
        const cand = prefix[i] - prefix[dq[head]];
        if (cand > result) result = cand;
      }
    }
    return result;
  };

  const evaluate = (penalty) => {
    dpVal[0] = 0;
    dpCnt[0] = 0;
    let head = 0, tail = 0;
    for (let i = 1; i <= n; i++) {
      const j = i - l;
      if (j >= 0) {
        const vj = dpVal[j] - prefix[j];
        const cj = dpCnt[j];
        while (head < tail) {
          const b = dq[tail - 1];
          const vb = dpVal[b] - prefix[b];
          if (vj > vb || (vj === vb && cj < dpCnt[b])) tail--;
          else break;
        }
        dq[tail++] = j;
      }
      while (head < tail && dq[head] < i - r) head++;
      let bestV = dpVal[i - 1];
      let bestC = dpCnt[i - 1];
      if (head < tail) {
        const f = dq[head];
        const candV = (dpVal[f] - prefix[f]) + prefix[i] - penalty;
        const candC = dpCnt[f] + 1;
        if (candV > bestV || (candV === bestV && candC < bestC)) {
          bestV = candV;
          bestC = candC;
        }
      }
      dpVal[i] = bestV;
      dpCnt[i] = bestC;
    }
    return [dpVal[n], dpCnt[n]];
  };

  const single = bestSingle();
  const [dp0, cnt0] = evaluate(0);
  if (cnt0 === 0) return single;
  if (cnt0 <= m) return dp0;

  let left = 1, right = single;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (evaluate(mid)[1] <= m) right = mid - 1;
    else left = mid + 1;
  }
  return evaluate(left)[0] + m * left;
};
```

### Go

> 源码：[3957 Maximum Sum of M Non-Overlapping Subarrays II.go](./3957%20Maximum%20Sum%20of%20M%20Non-Overlapping%20Subarrays%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-ii/description/

import "math"

func maximumSum(nums []int, m int, l int, r int) int64 {
	n := len(nums)
	prefix := make([]int64, n+1)
	for i := 0; i < n; i++ {
		prefix[i+1] = prefix[i] + int64(nums[i])
	}

	dq := make([]int, n+1)
	dpVal := make([]int64, n+1)
	dpCnt := make([]int, n+1)

	bestSingle := func() int64 {
		var result int64 = math.MinInt64
		head, tail := 0, 0
		for i := 1; i <= n; i++ {
			j := i - l
			if j >= 0 {
				pj := prefix[j]
				for head < tail && prefix[dq[tail-1]] >= pj {
					tail--
				}
				dq[tail] = j
				tail++
			}
			for head < tail && dq[head] < i-r {
				head++
			}
			if head < tail {
				cand := prefix[i] - prefix[dq[head]]
				if cand > result {
					result = cand
				}
			}
		}
		return result
	}

	evaluate := func(penalty int64) (int64, int) {
		dpVal[0] = 0
		dpCnt[0] = 0
		head, tail := 0, 0
		for i := 1; i <= n; i++ {
			j := i - l
			if j >= 0 {
				vj := dpVal[j] - prefix[j]
				cj := dpCnt[j]
				for head < tail {
					b := dq[tail-1]
					vb := dpVal[b] - prefix[b]
					if vj > vb || (vj == vb && cj < dpCnt[b]) {
						tail--
					} else {
						break
					}
				}
				dq[tail] = j
				tail++
			}
			for head < tail && dq[head] < i-r {
				head++
			}
			bestV := dpVal[i-1]
			bestC := dpCnt[i-1]
			if head < tail {
				f := dq[head]
				candV := (dpVal[f] - prefix[f]) + prefix[i] - penalty
				candC := dpCnt[f] + 1
				if candV > bestV || (candV == bestV && candC < bestC) {
					bestV = candV
					bestC = candC
				}
			}
			dpVal[i] = bestV
			dpCnt[i] = bestC
		}
		return dpVal[n], dpCnt[n]
	}

	single := bestSingle()
	dp0, cnt0 := evaluate(0)
	if cnt0 == 0 {
		return single
	}
	if cnt0 <= m {
		return dp0
	}

	var left, right int64 = 1, single
	for left <= right {
		mid := left + (right-left)/2
		if _, cnt := evaluate(mid); cnt <= m {
			right = mid - 1
		} else {
			left = mid + 1
		}
	}
	ans, _ := evaluate(left)
	return ans + int64(m)*left
}
```

### Rust

> 源码：[3957 Maximum Sum of M Non-Overlapping Subarrays II.rs](./3957%20Maximum%20Sum%20of%20M%20Non-Overlapping%20Subarrays%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-ii/description/

use std::collections::VecDeque;

impl Solution {
    pub fn maximum_sum(nums: Vec<i32>, m: i32, l: i32, r: i32) -> i64 {
        let n = nums.len();
        let l_us = l as usize;
        let r_us = r as usize;
        let m64 = m as i64;

        let mut prefix = vec![0i64; n + 1];
        for (i, &x) in nums.iter().enumerate() {
            prefix[i + 1] = prefix[i] + x as i64;
        }

        let best_single = || -> i64 {
            let mut result = i64::MIN;
            let mut dq = VecDeque::new();
            for i in 1..=n {
                if i >= l_us {
                    let j = i - l_us;
                    let pj = prefix[j];
                    while let Some(&back) = dq.back() {
                        if prefix[back] >= pj {
                            dq.pop_back();
                        } else {
                            break;
                        }
                    }
                    dq.push_back(j);
                }
                while let Some(&front) = dq.front() {
                    if front + r_us < i {
                        dq.pop_front();
                    } else {
                        break;
                    }
                }
                if let Some(&front) = dq.front() {
                    result = result.max(prefix[i] - prefix[front]);
                }
            }
            result
        };

        let mut dp_val = vec![0i64; n + 1];
        let mut dp_cnt = vec![0i64; n + 1];
        let mut evaluate = |penalty: i64| -> (i64, i64) {
            dp_val[0] = 0;
            dp_cnt[0] = 0;
            let mut dq = VecDeque::new();
            for i in 1..=n {
                if i >= l_us {
                    let j = i - l_us;
                    let vj = dp_val[j] - prefix[j];
                    let cj = dp_cnt[j];
                    while let Some(&back) = dq.back() {
                        let vb = dp_val[back] - prefix[back];
                        if vj > vb || (vj == vb && cj < dp_cnt[back]) {
                            dq.pop_back();
                        } else {
                            break;
                        }
                    }
                    dq.push_back(j);
                }
                while let Some(&front) = dq.front() {
                    if front + r_us < i {
                        dq.pop_front();
                    } else {
                        break;
                    }
                }
                let mut best_v = dp_val[i - 1];
                let mut best_c = dp_cnt[i - 1];
                if let Some(&front) = dq.front() {
                    let cand_v = (dp_val[front] - prefix[front]) + prefix[i] - penalty;
                    let cand_c = dp_cnt[front] + 1;
                    if cand_v > best_v || (cand_v == best_v && cand_c < best_c) {
                        best_v = cand_v;
                        best_c = cand_c;
                    }
                }
                dp_val[i] = best_v;
                dp_cnt[i] = best_c;
            }
            (dp_val[n], dp_cnt[n])
        };

        let single = best_single();
        let (dp0, cnt0) = evaluate(0);
        if cnt0 == 0 {
            return single;
        }
        if cnt0 <= m64 {
            return dp0;
        }

        let mut left = 1i64;
        let mut right = single;
        while left <= right {
            let mid = left + (right - left) / 2;
            if evaluate(mid).1 <= m64 {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        evaluate(left).0 + m64 * left
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3957](https://leetcode.cn/problems/maximum-sum-of-m-non-overlapping-subarrays-ii/description/) · [LeetCode #3957](https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-ii/description/)。
