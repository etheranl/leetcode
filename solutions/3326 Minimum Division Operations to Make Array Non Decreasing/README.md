# [3326. 使数组非递减的最少除法操作次数 (Minimum Division Operations to Make Array Non Decreasing)](https://leetcode.cn/problems/minimum-division-operations-to-make-array-non-decreasing/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-division-operations-to-make-array-non-decreasing/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-division-operations-to-make-array-non-decreasing/description/) | 源码：[JavaScript](./3326%20Minimum%20Division%20Operations%20to%20Make%20Array%20Non%20Decreasing.js) · [Go](./3326%20Minimum%20Division%20Operations%20to%20Make%20Array%20Non%20Decreasing.go) · [Rust](./3326%20Minimum%20Division%20Operations%20to%20Make%20Array%20Non%20Decreasing.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>一个正整数 <code>x</code>&nbsp;的任何一个&nbsp;<strong>严格小于</strong>&nbsp;<code>x</code>&nbsp;的&nbsp;<strong>正</strong>&nbsp;因子都被称为 <code>x</code>&nbsp;的 <strong>真因数</strong> 。比方说 2 是 4 的 <strong>真因数</strong>，但 6 不是 6 的 <strong>真因数</strong>。</p>

<p>你可以对 <code>nums</code>&nbsp;的任何数字做任意次 <strong>操作</strong>&nbsp;，一次 <strong>操作</strong>&nbsp;中，你可以选择 <code>nums</code>&nbsp;中的任意一个元素，将它除以它的 <strong>最大真因数</strong> 。</p>

<p>你的目标是将数组变为 <strong>非递减</strong>&nbsp;的，请你返回达成这一目标需要的 <strong>最少操作</strong>&nbsp;次数。</p>

<p>如果 <strong>无法</strong>&nbsp;将数组变成非递减的，请你返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [25,7]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<p>通过一次操作，25 除以 5 ，<code>nums</code>&nbsp;变为&nbsp;<code>[5, 7]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [7,7,6]</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,1,1,1]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 贪心

> **思考**
>
> 每次把 $x$ 除以一个真因数。质数无法再变小；合数除以最大真因数后变成最小质因数，此后不能再除。 $n \le 10^5$、 $M \le 10^6$，需预处理最小质因数。
>
> 从左往右改会破坏尚未确定的右侧约束。从右往左看，右边已经固定为最终值，左边若更大则只能立刻变成 $\textit{lpf}[x]$。
>
> 若变成最小质因数后仍大于右侧，则无法非递减。每个位置至多操作一次，故从右往左扫描并计数即可。

根据题目描述，

如果整数 $x$ 是质数，那么它的最大真因数是 $1$，那么 $x / 1 = x$，即 $x$ 不能再被除了；

如果整数 $x$ 不是质数，我们假设 $x$ 的最大真因数为 $y$，那么 $x / y$ 一定是质数，因此，我们寻找最小质数 $\textit{lpf}[x]$，使得 $x \bmod \textit{lpf}[x] = 0$，使得 $x$ 变成 $\textit{lpf}[x]$，此时无法再被除了。

因此，我们可以预处理出 $1$ 到 $10^6$ 的每个整数的最小质因数，然后从右往左遍历数组，如果当前元素大于下一个元素，我们将当前元素变为它的最小质因数，如果当前元素变为它的最小质因数后，仍然大于下一个元素，说明无法将数组变成非递减的，返回 $-1$。否则，操作次数加一。继续遍历，直到遍历完整个数组。

预处理的时间复杂度为 $O(M \log \log M)$，其中 $M = 10^6$，遍历数组的时间复杂度为 $O(n)$，其中 $n$ 为数组的长度。空间复杂度为 $O(M)$。

## Solution Explanation (English)

### Solution 1: Preprocessing + Greedy

> **Thinking**
>
> An operation divides $x$ by a proper divisor. A prime cannot shrink; a composite becomes its least prime factor after one such division. With $n \le 10^5$ and $M \le 10^6$ we precompute least prime factors.
>
> Editing from the left would fight constraints that are still unknown. From the right, the next value is already final, so a larger left neighbor must become $\textit{lpf}[x]$ immediately.
>
> If even the least prime factor exceeds the right neighbor, the array cannot become non-decreasing. Each index is operated on at most once, so one right-to-left pass counts the answer.

According to the problem description,

If an integer $x$ is a prime number, then its largest proper divisor is $1$, so $x / 1 = x$, meaning $x$ cannot be divided further.

If an integer $x$ is not a prime number, we assume the largest proper divisor of $x$ is $y$, then $x / y$ must be a prime number. Therefore, we find the smallest prime factor $\textit{lpf}[x]$ such that $x \bmod \textit{lpf}[x] = 0$, making $x$ become $\textit{lpf}[x]$, at which point it cannot be divided further.

Thus, we can preprocess the smallest prime factor for each integer from $1$ to $10^6$. Then, we traverse the array from right to left. If the current element is greater than the next element, we change the current element to its smallest prime factor. If after changing the current element to its smallest prime factor it is still greater than the next element, it means the array cannot be made non-decreasing, and we return $-1$. Otherwise, we increment the operation count by one. Continue traversing until the entire array is processed.

The time complexity for preprocessing is $O(M \log \log M)$, where $M = 10^6$. The time complexity for traversing the array is $O(n)$, where $n$ is the length of the array. The space complexity is $O(M)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["埃氏筛预处理 1..10^6 每个数的最小质因数 lpf"]
    A --> B["从倒数第二个元素向左逆序遍历 i = n - 2..0"]
    B --> C{"nums[i] 大于 nums[i + 1]?"}
    C -->|"是"| D["将 nums[i] 除以最大真因数变为 lpf[nums[i]]，次数加 1"]
    D --> E{"操作后 nums[i] 仍大于 nums[i + 1]?"}
    E -->|"是"| Z1(["无法非递减，返回 -1"])
    E -->|"否"| B
    C -->|"否"| B
    B --> Z2(["遍历完成返回总操作次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3326 Minimum Division Operations to Make Array Non Decreasing.js](./3326%20Minimum%20Division%20Operations%20to%20Make%20Array%20Non%20Decreasing.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-division-operations-to-make-array-non-decreasing/description/
 */

const mx = 10 ** 6;
const lpf = Array(mx + 1).fill(0);
for(let i = 2; i <= mx; ++i){
    for(let j = i; j <= mx; j += i){
        if (lpf[j] === 0) {
            lpf[j] = i;
        }
    }
}
/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    let ans = 0;
    for(let i = nums.length - 2; ~i; --i){
        if (nums[i] > nums[i + 1]) {
            nums[i] = lpf[nums[i]];
            if (nums[i] > nums[i + 1]) {
                return -1;
            }
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[3326 Minimum Division Operations to Make Array Non Decreasing.go](./3326%20Minimum%20Division%20Operations%20to%20Make%20Array%20Non%20Decreasing.go)

```go
// @desc see:https://leetcode.com/problems/minimum-division-operations-to-make-array-non-decreasing/description/

const mx int = 1e6

var lpf = [mx + 1]int{}

func init() {
	for i := 2; i <= mx; i++ {
		if lpf[i] == 0 {
			for j := i; j <= mx; j += i {
				if lpf[j] == 0 {
					lpf[j] = i
				}
			}
		}
	}
}

func minOperations(nums []int) (ans int) {
	for i := len(nums) - 2; i >= 0; i-- {
		if nums[i] > nums[i+1] {
			nums[i] = lpf[nums[i]]
			if nums[i] > nums[i+1] {
				return -1
			}
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3326 Minimum Division Operations to Make Array Non Decreasing.rs](./3326%20Minimum%20Division%20Operations%20to%20Make%20Array%20Non%20Decreasing.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-division-operations-to-make-array-non-decreasing/description/

impl Solution {
    pub fn get_min_factors(n: u32) -> Box<[u16]> {
        let n = n as usize;
        let mut result = vec![0; n + 1].into_boxed_slice();
        let middle = n.isqrt();

        assert!(middle < result.len());

        for factor in 2..=middle {
            if result[factor] == 0 {
                result
                    .iter_mut()
                    .skip(factor * factor)
                    .step_by(factor)
                    .for_each(|target| {
                        if *target == 0 {
                            *target = factor as _;
                        }
                    });
            }
        }

        result
    }

    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let max = nums.iter().copied().fold(0, u32::max);
        let min_factors = Self::get_min_factors(max);
        let mut low = 0;
        let mut low_cost = 0;
        let mut high = 0;
        let mut high_cost = 0;

        for num in nums {
            let new_high_cost = if high <= num {
                high_cost
            } else if low <= num {
                low_cost
            } else {
                return -1;
            };

            let min_factor = u32::from(min_factors[num as usize]);

            let (new_low, new_low_cost) = 'outer: {
                'inner: {
                    if min_factor != 0 {
                        let new_low_cost = (if high <= min_factor {
                            high_cost
                        } else if low <= min_factor {
                            low_cost
                        } else {
                            break 'inner;
                        }) + 1;

                        break 'outer (min_factor, new_low_cost);
                    }

                    break 'inner;
                }

                (num, new_high_cost)
            };

            (low, low_cost, high, high_cost) = (new_low, new_low_cost, num, new_high_cost);
        }

        high_cost
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3326](https://leetcode.cn/problems/minimum-division-operations-to-make-array-non-decreasing/description/) · [LeetCode #3326](https://leetcode.com/problems/minimum-division-operations-to-make-array-non-decreasing/description/)。
