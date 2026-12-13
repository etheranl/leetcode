# [3785. 避免禁用值的最小交换次数 (Minimum Swaps to Avoid Forbidden Values)](https://leetcode.cn/problems/minimum-swaps-to-avoid-forbidden-values/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-swaps-to-avoid-forbidden-values/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-swaps-to-avoid-forbidden-values/description/) | 源码：[JavaScript](./3785%20Minimum%20Swaps%20to%20Avoid%20Forbidden%20Values.js) · [Go](./3785%20Minimum%20Swaps%20to%20Avoid%20Forbidden%20Values.go) · [Rust](./3785%20Minimum%20Swaps%20to%20Avoid%20Forbidden%20Values.rs)

## 题目描述

<p>给你两个长度为 <code>n</code> 的整数数组 <code>nums</code> 和 <code>forbidden</code>。</p>

<p>你可以执行以下操作任意次（包括零次）：</p>

<ul>
	<li>选择两个&nbsp;<strong>不同</strong>&nbsp;下标 <code>i</code> 和 <code>j</code>，然后交换 <code>nums[i]</code> 和 <code>nums[j]</code>。</li>
</ul>

<p>返回使得对于每个下标 <code>i</code>，<code>nums[i]</code> <strong>不等于</strong> <code>forbidden[i]</code> 所需的&nbsp;<strong>最小&nbsp;</strong>交换次数。如果无论如何都无法满足条件，返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3], forbidden = [3,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的交换方案：</p>

<ul>
	<li>选择 <code>nums</code> 中下标 <code>i = 0</code> 和 <code>j = 1</code>，交换它们，得到 <code>nums = [2, 1, 3]</code>。</li>
	<li>交换完成后，对于每个下标 <code>i</code>，<code>nums[i]</code> 都不等于 <code>forbidden[i]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,6,6,5], forbidden = [4,6,5,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>一种最优的交换方案：</p>

<ul>
	<li>选择 <code>nums</code> 中下标 <code>i = 0</code> 和 <code>j = 2</code>，交换它们，得到 <code>nums = [6, 6, 4, 5]</code>。</li>
	<li>选择 <code>nums</code> 中下标 <code>i = 1</code> 和 <code>j = 3</code>，交换它们，得到 <code>nums = [6, 5, 4, 6]</code>。</li>
	<li>交换完成后，对于每个下标 <code>i</code>，<code>nums[i]</code> 都不等于 <code>forbidden[i]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7,7], forbidden = [8,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>无法通过任何交换使得 <code>nums[i]</code> 对于所有下标 <code>i</code> 都不等于 <code>forbidden[i]</code>。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2], forbidden = [2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>无需交换，因为对于每个下标 <code>i</code>，<code>nums[i]</code> 已经不等于 <code>forbidden[i]</code>，因此答案是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length == forbidden.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], forbidden[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 冲突位置是 $\textit{nums}[i]=\textit{forbidden}[i]$ 的下标。若某值在这些位置无处可换（它本身也只出现在冲突里），则无解。冲突点之间互相交换，答案通常是冲突个数减去一个最大置换环的调整；当冲突数为 $0$ 或 $1$ 时单独讨论。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A conflict is an index with $\textit{nums}[i]=\textit{forbidden}[i]$. If a value has no safe destination among those indices, the instance is impossible. Conflicts are resolved by swapping among themselves; the minimum number of swaps is determined by the number of conflicts (with the $0$/$1$ cases handled separately).

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 forbidden"]) --> A["扫描相等冲突位置统计总数 cnt 与候选众数 m"]
    A --> B["统计全数组与冲突位中 m 的频次"]
    B --> C{"是否存在无解的无法交换位置?"}
    C -->|"是"| D(["返回 -1"])
    C -->|"否"| E["计算最大冲突数与半数上取整"]
    E --> Z(["返回 max(ceil(cnt / 2), 众数冲突数)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3785 Minimum Swaps to Avoid Forbidden Values.js](./3785%20Minimum%20Swaps%20to%20Avoid%20Forbidden%20Values.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-swaps-to-avoid-forbidden-values/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} forbidden
 * @return {number}
 */
var minSwaps = function(nums, forbidden) {
  const n = nums.length;
  let m = -1, vote = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] !== forbidden[i]) continue;
    if (vote === 0) m = nums[i];
    vote += nums[i] === m ? 1 : -1;
  }
  let cnt = 0, cntM = 0, bal = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] !== forbidden[i]) {
      if (nums[i] !== m && forbidden[i] !== m) bal++;
    } else {
      cnt++;
      if (nums[i] !== m) {
        bal++;
      } else {
        bal--;
        cntM++;
      }
    }
  }
  return bal >= 0 ? Math.max(cntM, (cnt + 1) >> 1) : -1;
};
```

### Go

> 源码：[3785 Minimum Swaps to Avoid Forbidden Values.go](./3785%20Minimum%20Swaps%20to%20Avoid%20Forbidden%20Values.go)

```go
// @desc see:https://leetcode.com/problems/minimum-swaps-to-avoid-forbidden-values/description/

func minSwaps(nums []int, forbidden []int) int {
	n := len(nums)
	m, vote := -1, 0
	for i := 0; i < n; i++ {
		if nums[i] != forbidden[i] {
			continue
		}
		if vote == 0 {
			m = nums[i]
		}
		if nums[i] == m {
			vote++
		} else {
			vote--
		}
	}

	cnt, cntM, bal := 0, 0, 0
	for i := 0; i < n; i++ {
		if nums[i] != forbidden[i] {
			if nums[i] != m && forbidden[i] != m {
				bal++
			}
		} else {
			cnt++
			if nums[i] != m {
				bal++
			} else {
				bal--
				cntM++
			}
		}
	}

	if bal >= 0 {
		return max(cntM, (cnt+1)>>1)
	}
	return -1
}
```

### Rust

> 源码：[3785 Minimum Swaps to Avoid Forbidden Values.rs](./3785%20Minimum%20Swaps%20to%20Avoid%20Forbidden%20Values.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-swaps-to-avoid-forbidden-values/description/

impl Solution {
    pub fn min_swaps(nums: Vec<i32>, forbidden: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut m = -1i32;
        let mut vote = 0i32;
        for i in 0..n {
            if nums[i] != forbidden[i] {
                continue;
            }
            if vote == 0 {
                m = nums[i];
            }
            vote += if nums[i] == m { 1 } else { -1 };
        }

        let (mut cnt, mut cnt_m, mut bal) = (0i32, 0i32, 0i32);
        for i in 0..n {
            if nums[i] != forbidden[i] {
                if nums[i] != m && forbidden[i] != m {
                    bal += 1;
                }
            } else {
                cnt += 1;
                if nums[i] != m {
                    bal += 1;
                } else {
                    bal -= 1;
                    cnt_m += 1;
                }
            }
        }

        if bal >= 0 {
            cnt_m.max((cnt + 1) >> 1)
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3785](https://leetcode.cn/problems/minimum-swaps-to-avoid-forbidden-values/description/) · [LeetCode #3785](https://leetcode.com/problems/minimum-swaps-to-avoid-forbidden-values/description/)。
