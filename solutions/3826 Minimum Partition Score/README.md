# [3826. 最小分割分数 (Minimum Partition Score)](https://leetcode.cn/problems/minimum-partition-score/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`二分查找`、`分治`、`动态规划`、`前缀和`、`单调队列`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-partition-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-partition-score/description/) | 源码：[JavaScript](./3826%20Minimum%20Partition%20Score.js) · [Go](./3826%20Minimum%20Partition%20Score.go) · [Rust](./3826%20Minimum%20Partition%20Score.rs)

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
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= k &lt;= nums.length </code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 将数组恰好分成 $k$ 段，每段贡献 $\textit{sum}(\textit{sum}+1)/2$，求总分最小。 $n \le 1000$，段内平方和对前缀和二次，直接枚举切点达 $O(n^2 k)$ 量级尚可，但常数需控制。
>
> 多段划分具有最优子结构：前 $i$ 个元素分成 $t$ 段的最优值，只依赖更短前缀的 $t-1$ 段最优。
>
> 注意到代价是前缀和的凸函数，相邻决策单调，可用单调队列优化转移，将每一层从二次降到线性。
>
> 因此按段数递推，用前缀和计算段值，再依凸性维护决策队列。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Split the array into exactly $k$ pieces, each scoring $\textit{sum}(\textit{sum}+1)/2$, and minimize the total. $n \le 1000$ makes $O(n^2 k)$ borderline; constants matter.
>
> The partition has optimal substructure: the best $t$-piece split of a prefix depends only on $(t-1)$-piece splits of shorter prefixes.
>
> The piece cost is convex in the prefix sum, so adjacent decisions are monotone and a deque can reduce each layer from quadratic to linear.
>
> We therefore DP by number of pieces, evaluate a piece from prefix sums, and maintain the decision queue implied by convexity.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与段数 k"]) --> A["计算前缀和数组 prefix"]
    A --> B["外层按分割段数 t = 1 至 k 递推"]
    B --> C["内层遍历右端点 i 利用代价凸性维护决策单调队列"]
    C --> D["弹出过期队头并用最优决策转移 nextDp[i]"]
    D --> C
    C -->|"本层结束滚动更新 dp"| B
    B -->|"完成 k 段分割"| Z(["返回 dp[n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3826 Minimum Partition Score.js](./3826%20Minimum%20Partition%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-partition-score/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minPartitionScore = function(nums, k) {
  const n = nums.length;
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] + nums[i];
  }
  let dp = new Float64Array(n + 1).fill(Infinity);
  let nextDp = new Float64Array(n + 1);
  dp[0] = 0;
  const hm = new Float64Array(n + 1);
  const hb = new Float64Array(n + 1);

  for (let j = 0; j < k; j++) {
    nextDp.fill(Infinity);
    let head = 0, tail = 0;
    const end = n - k + j;
    for (let i = j; i <= end; i++) {
      if (dp[i] < Infinity) {
        const px = prefix[i];
        const m = -px;
        const b = dp[i] + (px * px - px) / 2;
        while (
          tail - head >= 2 &&
          BigInt(hb[tail - 1] - hb[tail - 2]) * BigInt(hm[tail - 1] - m) >=
            BigInt(b - hb[tail - 1]) * BigInt(hm[tail - 2] - hm[tail - 1])
        ) {
          tail--;
        }
        hm[tail] = m;
        hb[tail] = b;
        tail++;
      }
      const x = prefix[i + 1];
      while (
        tail - head >= 2 &&
        hm[head] * x + hb[head] >= hm[head + 1] * x + hb[head + 1]
      ) {
        head++;
      }
      nextDp[i + 1] = hm[head] * x + hb[head] + (x * x + x) / 2;
    }
    const tmp = dp;
    dp = nextDp;
    nextDp = tmp;
  }
  return dp[n];
};
```

### Go

> 源码：[3826 Minimum Partition Score.go](./3826%20Minimum%20Partition%20Score.go)

```go
// @desc see:https://leetcode.com/problems/minimum-partition-score/description/

import (
	"math"
	"math/big"
)
type vec struct{ x, y int }

func (a vec) sub(b vec) vec { return vec{a.x - b.x, a.y - b.y} }
func (a vec) dot(b vec) int { return a.x*b.x + a.y*b.y }
func (a vec) det(b vec) int { return a.x*b.y - a.y*b.x } // 如果乘法会溢出，用 detCmp
func (a vec) detCmp(b vec) int {
	v := new(big.Int).Mul(big.NewInt(int64(a.x)), big.NewInt(int64(b.y)))
	w := new(big.Int).Mul(big.NewInt(int64(a.y)), big.NewInt(int64(b.x)))
	return v.Cmp(w)
}

func minPartitionScore(nums []int, k int) int64 {
	n := len(nums)
	sum := make([]int, n+1)
	for i, x := range nums {
		sum[i+1] = sum[i] + x
	}

	f := make([]int, n+1)
	for i := 1; i <= n; i++ {
		f[i] = math.MaxInt / 2
	}

	for K := 1; K <= k; K++ {
		s := sum[K-1]
		q := []vec{{s, f[K-1] + s*s - s}}
		for i := K; i <= n-(k-K); i++ {
			s = sum[i]
			p := vec{-2 * s, 1}
			for len(q) > 1 && p.dot(q[0]) >= p.dot(q[1]) {
				q = q[1:]
			}

			v := vec{s, f[i] + s*s - s}
			f[i] = p.dot(q[0]) + s*s + s

			// 读者可以把 detCmp 改成 det 感受下这个算法的效率
			// 目前 det 也能过，可以试试 hack 一下
			for len(q) > 1 && q[len(q)-1].sub(q[len(q)-2]).detCmp(v.sub(q[len(q)-1])) <= 0 {
				q = q[:len(q)-1]
			}
			q = append(q, v)
		}
	}

	return int64(f[n] / 2)
}

//func main() {
//	a := make([]int, 1000)
//	for i := range a {
//		a[i] = 1e4
//	}
//	fmt.Println(minPartitionScore(a, 2))
//}
```

### Rust

> 源码：[3826 Minimum Partition Score.rs](./3826%20Minimum%20Partition%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-partition-score/description/

impl Solution {
    pub fn min_partition_score(nums: Vec<i32>, k: i32) -> i64 {
        #[derive(Clone, Copy)]
        struct Vec2 {
            x: i128,
            y: i128,
        }
        impl Vec2 {
            fn sub(self, b: Self) -> Self {
                Self {
                    x: self.x - b.x,
                    y: self.y - b.y,
                }
            }
            fn dot(self, b: Self) -> i128 {
                self.x * b.x + self.y * b.y
            }
            fn det(self, b: Self) -> i128 {
                self.x * b.y - self.y * b.x
            }
        }

        let n = nums.len();
        let k = k as usize;
        let mut sum = vec![0i128; n + 1];
        for (i, &x) in nums.iter().enumerate() {
            sum[i + 1] = sum[i] + x as i128;
        }

        let mut f = vec![1i128 << 100; n + 1];
        f[0] = 0;

        for kk in 1..=k {
            let s0 = sum[kk - 1];
            let mut q = vec![Vec2 {
                x: s0,
                y: f[kk - 1] + s0 * s0 - s0,
            }];
            let mut head = 0;
            for i in kk..=(n - (k - kk)) {
                let s = sum[i];
                let p = Vec2 { x: -2 * s, y: 1 };
                while head + 1 < q.len() && p.dot(q[head]) >= p.dot(q[head + 1]) {
                    head += 1;
                }
                let v = Vec2 {
                    x: s,
                    y: f[i] + s * s - s,
                };
                f[i] = p.dot(q[head]) + s * s + s;
                while q.len() > head + 1
                    && q[q.len() - 1]
                        .sub(q[q.len() - 2])
                        .det(v.sub(q[q.len() - 1]))
                        <= 0
                {
                    q.pop();
                }
                q.push(v);
            }
        }

        (f[n] / 2) as i64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3826](https://leetcode.cn/problems/minimum-partition-score/description/) · [LeetCode #3826](https://leetcode.com/problems/minimum-partition-score/description/)。
