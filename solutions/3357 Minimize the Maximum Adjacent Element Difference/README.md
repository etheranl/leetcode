# [3357. 最小化相邻元素的最大差值 (Minimize the Maximum Adjacent Element Difference)](https://leetcode.cn/problems/minimize-the-maximum-adjacent-element-difference/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-the-maximum-adjacent-element-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-the-maximum-adjacent-element-difference/description/) | 源码：[JavaScript](./3357%20Minimize%20the%20Maximum%20Adjacent%20Element%20Difference.js) · [Go](./3357%20Minimize%20the%20Maximum%20Adjacent%20Element%20Difference.go) · [Rust](./3357%20Minimize%20the%20Maximum%20Adjacent%20Element%20Difference.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;。<code>nums</code>&nbsp;中的一些值 <strong>缺失</strong>&nbsp;了，缺失的元素标记为 -1 。</p>

<p>你需要选择 <strong>一个</strong><strong>正</strong>&nbsp;整数数对&nbsp;<code>(x, y)</code> ，并将 <code>nums</code>&nbsp;中每一个 <strong>缺失</strong> 元素用&nbsp;<code>x</code> 或者&nbsp;<code>y</code>&nbsp;替换。</p>

<p>你的任务是替换 <code>nums</code>&nbsp;中的所有缺失元素，<strong>最小化</strong>&nbsp;替换后数组中相邻元素 <strong>绝对差值</strong>&nbsp;的 <strong>最大值</strong>&nbsp;。</p>

<p>请你返回上述要求下的<strong>&nbsp;最小值</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,-1,10,8]</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>选择数对&nbsp;<code>(6, 7)</code>&nbsp;，nums 变为&nbsp;<code>[1, 2, 6, 10, 8]</code>&nbsp;。</p>

<p>相邻元素的绝对差值分别为：</p>

<ul>
	<li><code>|1 - 2| == 1</code></li>
	<li><code>|2 - 6| == 4</code></li>
	<li><code>|6 - 10| == 4</code></li>
	<li><code>|10 - 8| == 2</code></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [-1,-1,-1]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>选择数对 <code>(4, 4)</code>&nbsp;，nums 变为&nbsp;<code>[4, 4, 4]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [-1,10,-1,8]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p>选择数对 <code>(11, 9)</code>&nbsp;，nums 变为&nbsp;<code>[11, 10, 9, 8]</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nums[i]</code>&nbsp;要么是 -1 ，要么是范围&nbsp;<code>[1, 10<sup>9</sup>]</code>&nbsp;中的一个整数。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 把 $\textit{nums}$ 中的 $-1$ 换成 $[1,\textit{limit}]$ 内的数，使相邻差的最大值尽量小。 $n \le 10^5$，应对该最大值二分。
>
> 已填好的相邻对给出下界；空位形成若干段，每段可用至多两个常数去填，需检查在阈值 $d$ 下是否接得上两端。
>
> 若某段过长或两端差距超过 $2d$，则 $d$ 不可行。二分最小可行 $d$ 即为答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We replace every $-1$ by a value in $[1,\textit{limit}]$ to minimize the maximum adjacent difference. With $n \le 10^5$ we binary-search that maximum.
>
> Filled neighbors give a lower bound. Gaps are runs of $-1$ that we fill with at most two constants, and we test whether those constants can meet both ends under threshold $d$.
>
> A run that is too long or whose ends differ by more than $2d$ rejects $d$. The smallest feasible $d$ is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入含 -1 的数组 nums"]) --> A["算非空相邻最大差 maxDiff 及相邻极值 minVal, maxVal"]
    A --> B["在 [maxDiff, maxVal - minVal] 内二分最大差值 mid"]
    B --> C["取 x = minVal + mid 与 y = maxVal - mid 校验所有 -1 段"]
    C --> D{"所有空位段均可被 x 或 y 在差 mid 内接通?"}
    D -->|"是"| E["mid 可行，收缩右界 r = mid"]
    D -->|"否"| F["mid 过小，增大左界 l = mid + 1"]
    E --> G{"l 小于 r?"}
    F --> G
    G -->|"是"| B
    G -->|"否"| Z(["返回最小化后的最大差值 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3357 Minimize the Maximum Adjacent Element Difference.js](./3357%20Minimize%20the%20Maximum%20Adjacent%20Element%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-the-maximum-adjacent-element-difference/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minDifference = function(nums) {
  const n = nums.length;
  let maxDiff = 0;
  let minVal = Infinity;
  let maxVal = -Infinity;

  for (let i = 0; i < n; i++) {
    if (nums[i] !== -1) {
      if (i + 1 < n && nums[i + 1] !== -1) {
        const d = Math.abs(nums[i] - nums[i + 1]);
        if (d > maxDiff) maxDiff = d;
      }
      continue;
    }
    if (i - 1 >= 0 && nums[i - 1] !== -1) {
      if (nums[i - 1] < minVal) minVal = nums[i - 1];
      if (nums[i - 1] > maxVal) maxVal = nums[i - 1];
    }
    if (i + 1 < n && nums[i + 1] !== -1) {
      if (nums[i + 1] < minVal) minVal = nums[i + 1];
      if (nums[i + 1] > maxVal) maxVal = nums[i + 1];
    }
  }

  if (minVal > maxVal) return maxDiff;

  function check(d) {
    const x = minVal + d;
    const y = maxVal - d;
    if (x >= y) return true;

    let prev = -1;
    let cnt = 0;
    for (let i = 0; i < n; i++) {
      if (nums[i] === -1) {
        cnt++;
        continue;
      }
      const cur = nums[i];
      if (cnt > 0) {
        if (prev === -1) {
          if (Math.min(Math.abs(cur - x), Math.abs(cur - y)) > d) return false;
        } else {
          const singleBest = Math.min(
            Math.max(Math.abs(prev - x), Math.abs(cur - x)),
            Math.max(Math.abs(prev - y), Math.abs(cur - y))
          );
          if (singleBest > d) {
            if (cnt === 1 || y - x > d) return false;
            if (Math.min(Math.abs(prev - x), Math.abs(prev - y)) > d) return false;
            if (Math.min(Math.abs(cur - x), Math.abs(cur - y)) > d) return false;
          }
        }
        cnt = 0;
      }
      prev = cur;
    }
    if (cnt > 0 && prev !== -1) {
      if (Math.min(Math.abs(prev - x), Math.abs(prev - y)) > d) return false;
    }
    return true;
  }

  let lo = maxDiff;
  let hi = Math.max(maxDiff, Math.ceil((maxVal - minVal) / 2));
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (check(mid)) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;
};
```

### Go

> 源码：[3357 Minimize the Maximum Adjacent Element Difference.go](./3357%20Minimize%20the%20Maximum%20Adjacent%20Element%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/minimize-the-maximum-adjacent-element-difference/description/

import "math"

func minDifference(nums []int) int {
	n := len(nums)
	var maxDiff int64
	minVal := int64(math.MaxInt64)
	maxVal := int64(math.MinInt64)

	abs64 := func(a int64) int64 {
		if a < 0 {
			return -a
		}
		return a
	}

	for i := 0; i < n; i++ {
		if nums[i] != -1 {
			if i+1 < n && nums[i+1] != -1 {
				d := abs64(int64(nums[i]) - int64(nums[i+1]))
				if d > maxDiff {
					maxDiff = d
				}
			}
			continue
		}
		if i-1 >= 0 && nums[i-1] != -1 {
			v := int64(nums[i-1])
			if v < minVal {
				minVal = v
			}
			if v > maxVal {
				maxVal = v
			}
		}
		if i+1 < n && nums[i+1] != -1 {
			v := int64(nums[i+1])
			if v < minVal {
				minVal = v
			}
			if v > maxVal {
				maxVal = v
			}
		}
	}

	if minVal > maxVal {
		return int(maxDiff)
	}

	check := func(d int64) bool {
		x := minVal + d
		y := maxVal - d
		if x >= y {
			return true
		}

		var prev int64 = -1
		cnt := 0
		for i := 0; i < n; i++ {
			if nums[i] == -1 {
				cnt++
				continue
			}
			cur := int64(nums[i])
			if cnt > 0 {
				if prev == -1 {
					if min(abs64(cur-x), abs64(cur-y)) > d {
						return false
					}
				} else {
					singleBest := min(
						max(abs64(prev-x), abs64(cur-x)),
						max(abs64(prev-y), abs64(cur-y)),
					)
					if singleBest > d {
						if cnt == 1 || y-x > d {
							return false
						}
						if min(abs64(prev-x), abs64(prev-y)) > d {
							return false
						}
						if min(abs64(cur-x), abs64(cur-y)) > d {
							return false
						}
					}
				}
				cnt = 0
			}
			prev = cur
		}
		if cnt > 0 && prev != -1 {
			if min(abs64(prev-x), abs64(prev-y)) > d {
				return false
			}
		}
		return true
	}

	lo := maxDiff
	hi := max(maxDiff, (maxVal-minVal+1)/2)
	for lo < hi {
		mid := lo + (hi-lo)/2
		if check(mid) {
			hi = mid
		} else {
			lo = mid + 1
		}
	}
	return int(lo)
}
```

### Rust

> 源码：[3357 Minimize the Maximum Adjacent Element Difference.rs](./3357%20Minimize%20the%20Maximum%20Adjacent%20Element%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-the-maximum-adjacent-element-difference/description/

impl Solution {
    pub fn min_difference(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut max_diff: i64 = 0;
        let mut min_val: i64 = i64::MAX;
        let mut max_val: i64 = i64::MIN;

        for i in 0..n {
            if nums[i] != -1 {
                if i + 1 < n && nums[i + 1] != -1 {
                    let d = (nums[i] as i64 - nums[i + 1] as i64).abs();
                    max_diff = max_diff.max(d);
                }
                continue;
            }
            if i > 0 && nums[i - 1] != -1 {
                let v = nums[i - 1] as i64;
                min_val = min_val.min(v);
                max_val = max_val.max(v);
            }
            if i + 1 < n && nums[i + 1] != -1 {
                let v = nums[i + 1] as i64;
                min_val = min_val.min(v);
                max_val = max_val.max(v);
            }
        }

        if min_val > max_val {
            return max_diff as i32;
        }

        let check = |d: i64| -> bool {
            let x = min_val + d;
            let y = max_val - d;
            if x >= y {
                return true;
            }

            let mut prev: i64 = -1;
            let mut cnt = 0usize;
            for &val in &nums {
                if val == -1 {
                    cnt += 1;
                    continue;
                }
                let cur = val as i64;
                if cnt > 0 {
                    if prev == -1 {
                        if (cur - x).abs().min((cur - y).abs()) > d {
                            return false;
                        }
                    } else {
                        let single_best = (prev - x)
                            .abs()
                            .max((cur - x).abs())
                            .min((prev - y).abs().max((cur - y).abs()));
                        if single_best > d {
                            if cnt == 1 || y - x > d {
                                return false;
                            }
                            if (prev - x).abs().min((prev - y).abs()) > d {
                                return false;
                            }
                            if (cur - x).abs().min((cur - y).abs()) > d {
                                return false;
                            }
                        }
                    }
                    cnt = 0;
                }
                prev = cur;
            }
            if cnt > 0 && prev != -1 && (prev - x).abs().min((prev - y).abs()) > d {
                return false;
            }
            true
        };

        let mut lo = max_diff;
        let mut hi = max_diff.max((max_val - min_val + 1) / 2);
        while lo < hi {
            let mid = lo + (hi - lo) / 2;
            if check(mid) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        lo as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3357](https://leetcode.cn/problems/minimize-the-maximum-adjacent-element-difference/description/) · [LeetCode #3357](https://leetcode.com/problems/minimize-the-maximum-adjacent-element-difference/description/)。
