# [3929. 最小分割分数 II (Minimum Partition Score II) 🔒](https://leetcode.cn/problems/minimum-partition-score-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`二分查找`、`动态规划`、`前缀和`、`单调队列`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-partition-score-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-partition-score-ii/description/) | 源码：[JavaScript](./3929%20Minimum%20Partition%20Score%20II.js) · [Go](./3929%20Minimum%20Partition%20Score%20II.go) · [Rust](./3929%20Minimum%20Partition%20Score%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>你的任务是将 <code>nums</code> 分割成 <strong>恰好</strong> <code>k</code> 个子数组，并返回所有有效分割方案中 <strong>最小可能的分数</strong>。</p>

<p>一个分割方案的 <strong>分数</strong> 是其所有子数组 <strong>值</strong> 的 <strong>总和</strong>。</p>

<p>子数组的 <strong>值</strong> 定义为 <code>sumArr * (sumArr + 1) / 2</code>，其中 <code>sumArr</code> 是该子数组元素的总和。</p>

<p><strong>子数组</strong> 是数组中连续的非空元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,1,2,1], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">25</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>我们必须将数组分割成 <code>k = 2</code> 个子数组。一种最优方案是 <code>[5]</code> 和 <code>[1, 2, 1]</code>。</li>
	<li>第一个子数组的 <code>sumArr = 5</code>，<code>value = 5 × 6 / 2 = 15</code>。</li>
	<li>第二个子数组的 <code>sumArr = 1 + 2 + 1 = 4</code>，<code>value = 4 × 5 / 2 = 10</code>。</li>
	<li>该分割方案的分数为 <code>15 + 10 = 25</code>，这是可能的最小分数。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">55</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>由于必须分割成 <code>k = 1</code> 个子数组，所有元素都属于同一个子数组：<code>[1, 2, 3, 4]</code>。</li>
	<li>该子数组的 <code>sumArr = 1 + 2 + 3 + 4 = 10</code>，<code>value = 10 × 11 / 2 = 55</code>。</li>
	<li>该分割方案的分数为 55，这是可能的最小分数。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,1], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>我们必须将数组分割成 <code>k = 3</code> 个子数组。唯一的有效分割方案是 <code>[1], [1], [1]</code>。</li>
	<li>每个子数组的 <code>sumArr = 1</code>，<code>value = 1 × 2 / 2 = 1</code>。</li>
	<li>该分割方案的分数为 <code>1 + 1 + 1 = 3</code>，这是可能的最小分数。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>3</sup></code></li>
	<li><code>1 &lt;= k &lt;= nums.length </code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 子数组值为 $\textit{sum}(\textit{sum}+1)/2$，分割分数对段和二次。枚举分割位置的朴素 DP 为 $O(n^2k)$， $n\le 5\times 10^4$ 不可接受。
>
> 二次费用暗示对前缀和做凸优化或四边形不等式加速的 $k$ 段划分。令 $s_i$ 为前缀和， $f[i][t]$ 表示前 $i$ 个元素分成 $t$ 段的最小费用，转移为 $f[j][t-1]+(s_i-s_j)(s_i-s_j+1)/2$。
>
> 仓库中该题尚无实现代码，思考止于「二次段和费用下的 $k$ 段划分 DP」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A segment’s value is $\textit{sum}(\textit{sum}+1)/2$, so the partition score is quadratic in segment sums. A naïve DP over split points is $O(n^2k)$, which fails for $n\le 5\times 10^4$.
>
> Quadratic cost suggests a $k$-partition DP accelerated by convex hull or quadrangle inequality. With prefix sums $s_i$, $f[i][t]$ is the minimum cost of the first $i$ elements in $t$ segments, transferring as $f[j][t-1]+(s_i-s_j)(s_i-s_j+1)/2$.
>
> This directory has no implemented solution yet; the walkthrough stops at that $k$-partition DP.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与段数 k"]) --> A["预处理前缀和数组 prefix"]
    A --> B["设 f[i][t] 为前 i 项分 t 段最小二次代价"]
    B --> C["按段数 t 分层并利用决策单调性"]
    C --> D["单调队列维护最优前驱转移点 j"]
    D --> E["更新 f[i][t] = f[j][t-1] + 段和二次代价"]
    E --> C
    C -->|"完成 k 层"| Z(["返回 f[n][k]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3929 Minimum Partition Score II.js](./3929%20Minimum%20Partition%20Score%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-partition-score-ii/description/
 */

var minPartitionScore = function(nums, k) {
  const n = nums.length;
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] + nums[i];
  }

  let mx = 0;
  const totalSum = prefix[n];
  for (let i = 1; i < n; i++) {
    const diff = prefix[i] * (totalSum - prefix[i]);
    if (diff > mx) mx = diff;
  }

  const hm = new Float64Array(n + 1);
  const hb = new Float64Array(n + 1);
  const hc = new Int32Array(n + 1);

  const keepMiddle = (i1, i2, m3, b3) => {
    const lhs = BigInt(hb[i2] - hb[i1]) * BigInt(hm[i2] - m3);
    const rhs = BigInt(b3 - hb[i2]) * BigInt(hm[i1] - hm[i2]);
    return lhs < rhs;
  };

  const evaluate = (lambda) => {
    let head = 0, tail = 1;
    hm[0] = 0;
    hb[0] = 0;
    hc[0] = 0;
    let dp = 0, cnt = 0;
    for (let i = 0; i < n; i++) {
      const x = prefix[i + 1];
      while (tail - head >= 2 && hm[head] * x + hb[head] > hm[head + 1] * x + hb[head + 1]) {
        head++;
      }
      dp = (hm[head] * x + hb[head]) + (x * x + x) / 2 + lambda;
      cnt = hc[head] + 1;
      const m3 = -x;
      const b3 = dp + (x * x - x) / 2;
      while (tail - head >= 2 && !keepMiddle(tail - 2, tail - 1, m3, b3)) {
        tail--;
      }
      hm[tail] = m3;
      hb[tail] = b3;
      hc[tail] = cnt;
      tail++;
    }
    return [dp, cnt];
  };

  let left = 0, right = mx;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (evaluate(mid)[1] <= k) right = mid - 1;
    else left = mid + 1;
  }
  return evaluate(left)[0] - k * left;
};
```

### Go

> 源码：[3929 Minimum Partition Score II.go](./3929%20Minimum%20Partition%20Score%20II.go)

```go
// @desc see:https://leetcode.com/problems/minimum-partition-score-ii/description/

import "math/bits"

func minPartitionScore(nums []int, k int) int64 {
	n := len(nums)
	prefix := make([]int64, n+1)
	for i := 0; i < n; i++ {
		prefix[i+1] = prefix[i] + int64(nums[i])
	}

	var mx int64
	totalSum := prefix[n]
	for i := 1; i < n; i++ {
		diff := prefix[i] * (totalSum - prefix[i])
		if diff > mx {
			mx = diff
		}
	}

	hm := make([]int64, n+1)
	hb := make([]int64, n+1)
	hc := make([]int, n+1)

	abs64 := func(v int64) uint64 {
		if v < 0 {
			return uint64(-v)
		}
		return uint64(v)
	}

	mul128Less := func(a, b, c, d int64) bool {
		s1 := 0
		if a != 0 && b != 0 {
			if (a < 0) != (b < 0) {
				s1 = -1
			} else {
				s1 = 1
			}
		}
		s2 := 0
		if c != 0 && d != 0 {
			if (c < 0) != (d < 0) {
				s2 = -1
			} else {
				s2 = 1
			}
		}
		if s1 != s2 {
			return s1 < s2
		}
		if s1 == 0 {
			return false
		}
		hi1, lo1 := bits.Mul64(abs64(a), abs64(b))
		hi2, lo2 := bits.Mul64(abs64(c), abs64(d))
		if s1 > 0 {
			return hi1 < hi2 || (hi1 == hi2 && lo1 < lo2)
		}
		return hi1 > hi2 || (hi1 == hi2 && lo1 > lo2)
	}

	keepMiddle := func(i1, i2 int, m3, b3 int64) bool {
		return mul128Less(hb[i2]-hb[i1], hm[i2]-m3, b3-hb[i2], hm[i1]-hm[i2])
	}

	tri := func(x int64) int64 {
		if x&1 == 0 {
			return (x / 2) * (x + 1)
		}
		return x * ((x + 1) / 2)
	}

	evaluate := func(lambda int64) (int64, int) {
		head, tail := 0, 1
		hm[0] = 0
		hb[0] = 0
		hc[0] = 0
		var dp int64
		cnt := 0
		for i := 0; i < n; i++ {
			x := prefix[i+1]
			for tail-head >= 2 && hm[head]*x+hb[head] > hm[head+1]*x+hb[head+1] {
				head++
			}
			dp = hm[head]*x + hb[head] + tri(x) + lambda
			cnt = hc[head] + 1
			m3 := -x
			b3 := dp + tri(x-1)
			for tail-head >= 2 && !keepMiddle(tail-2, tail-1, m3, b3) {
				tail--
			}
			hm[tail] = m3
			hb[tail] = b3
			hc[tail] = cnt
			tail++
		}
		return dp, cnt
	}

	var left, right int64 = 0, mx
	for left <= right {
		mid := left + (right-left)/2
		if _, cnt := evaluate(mid); cnt <= k {
			right = mid - 1
		} else {
			left = mid + 1
		}
	}
	ans, _ := evaluate(left)
	return ans - int64(k)*left
}
```

### Rust

> 源码：[3929 Minimum Partition Score II.rs](./3929%20Minimum%20Partition%20Score%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-partition-score-ii/description/

impl Solution {
    pub fn min_partition_score(nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let mut prefix = vec![0_i128; n + 1];
        for i in 0..n {
            prefix[i + 1] = prefix[i] + nums[i] as i128;
        }

        let mut mx = 0_i128;
        let total_sum = prefix[n];
        for i in 1..n {
            let diff = prefix[i] * (total_sum - prefix[i]);
            if diff > mx {
                mx = diff;
            }
        }

        let mut hm = vec![0_i128; n + 1];
        let mut hb = vec![0_i128; n + 1];
        let mut hc = vec![0_i32; n + 1];

        let mut evaluate = |lambda: i128| -> (i128, i32) {
            let mut head = 0usize;
            let mut tail = 1usize;
            hm[0] = 0;
            hb[0] = 0;
            hc[0] = 0;
            let mut dp = 0_i128;
            let mut cnt = 0_i32;

            for i in 0..n {
                let x = prefix[i + 1];
                while tail - head >= 2
                    && hm[head] * x + hb[head] > hm[head + 1] * x + hb[head + 1]
                {
                    head += 1;
                }
                dp = (hm[head] * x + hb[head]) + (x * x + x) / 2 + lambda;
                cnt = hc[head] + 1;
                let m3 = -x;
                let b3 = dp + (x * x - x) / 2;
                while tail - head >= 2 {
                    let i1 = tail - 2;
                    let i2 = tail - 1;
                    let lhs = (hb[i2] - hb[i1]) * (hm[i2] - m3);
                    let rhs = (b3 - hb[i2]) * (hm[i1] - hm[i2]);
                    if lhs >= rhs {
                        tail -= 1;
                    } else {
                        break;
                    }
                }
                hm[tail] = m3;
                hb[tail] = b3;
                hc[tail] = cnt;
                tail += 1;
            }
            (dp, cnt)
        };

        let mut left = 0_i128;
        let mut right = mx;
        while left <= right {
            let mid = left + (right - left) / 2;
            if evaluate(mid).1 <= k {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        (evaluate(left).0 - (k as i128) * left) as i64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3929](https://leetcode.cn/problems/minimum-partition-score-ii/description/) · [LeetCode #3929](https://leetcode.com/problems/minimum-partition-score-ii/description/)。
