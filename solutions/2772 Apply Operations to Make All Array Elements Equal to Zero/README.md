# [2772. 使数组中的所有元素都等于零 (Apply Operations to Make All Array Elements Equal to Zero)](https://leetcode.cn/problems/apply-operations-to-make-all-array-elements-equal-to-zero/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/apply-operations-to-make-all-array-elements-equal-to-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/apply-operations-to-make-all-array-elements-equal-to-zero/description/) | 源码：[JavaScript](./2772%20Apply%20Operations%20to%20Make%20All%20Array%20Elements%20Equal%20to%20Zero.js) · [Go](./2772%20Apply%20Operations%20to%20Make%20All%20Array%20Elements%20Equal%20to%20Zero.go) · [Rust](./2772%20Apply%20Operations%20to%20Make%20All%20Array%20Elements%20Equal%20to%20Zero.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 和一个正整数 <code>k</code> 。</p>

<p>你可以对数组执行下述操作 <strong>任意次</strong> ：</p>

<ul>
	<li>从数组中选出长度为 <code>k</code> 的 <strong>任一</strong> 子数组，并将子数组中每个元素都 <strong>减去</strong> <code>1</code> 。</li>
</ul>

<p>如果你可以使数组中的所有元素都等于 <code>0</code> ，返回&nbsp; <code>true</code><em> </em>；否则，返回<em> </em><code>false</code><em> </em>。</p>

<p><strong>子数组</strong> 是数组中的一个非空连续元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [2,2,3,1,1,0], k = 3
<strong>输出：</strong>true
<strong>解释：</strong>可以执行下述操作：
- 选出子数组 [2,2,3] ，执行操作后，数组变为 nums = [<em><strong>1</strong></em>,<em><strong>1</strong></em>,<em><strong>2</strong></em>,1,1,0] 。
- 选出子数组 [2,1,1] ，执行操作后，数组变为 nums = [1,1,<em><strong>1</strong></em>,<em><strong>0</strong></em>,<em><strong>0</strong></em>,0] 。
- 选出子数组 [1,1,1] ，执行操作后，数组变为 nums = [<em><strong>0</strong></em>,<em><strong>0</strong></em>,<em><strong>0</strong></em>,0,0,0] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,3,1,1], k = 2
<strong>输出：</strong>false
<strong>解释：</strong>无法使数组中的所有元素等于 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组 + 前缀和

> **思考**
>
> 每次把长度为 $k$ 的窗口同时减 $1$，问能否把数组减成全零。模拟每次减一会超时，且必须从左到右确定每个位置被减的次数。
>
> 最左的非零位置 $i$ 只能靠覆盖 $i$ 的窗口来消掉，次数即为当前值。差分数组记录这段区间减操作，扫描时用前缀和还原实际值；若变负或窗口越界则失败。

我们先考虑 $\textit{nums}$ 的第一个元素 $\textit{nums}[0]$：

- 如果 $\textit{nums}[0] = 0$，那么我们可以不用操作；
- 如果 $\textit{nums}[0] \gt 0$，那么我们需要对 $\textit{nums}[0..k-1]$ 操作 $\textit{nums}[0]$ 次，使得 $\textit{nums}[0..k-1]$ 中的元素都减去 $\textit{nums}[0]$，这样 $\textit{nums}[0]$ 就变成了 $0$。

对一段连续的元素同时进行加减操作，我们可以使用差分数组来维护这些操作，我们用 $d[i]$ 表示差分数组，对差分数组求前缀和，就可以得到每个位置的数值的变化量。

因此，我们遍历 $\textit{nums}$，对于每个元素 $\textit{nums}[i]$，当前位置的变化量 $s = \sum_{j=0}^{i} d[j]$，我们将 $\textit{nums}[i]$ 加上 $s$，就得到了当前 $\textit{nums}[i]$ 的实际值。

- 如果 $\textit{nums}[i] = 0$，那么无须进行操作，直接跳过。
- 如果 $\textit{nums}[i]=0$，或者 $i + k \gt n$，说明经过前面的操作， $\textit{nums}[i]$ 已经变成了负数，或者 $\textit{nums}[i..i+k-1]$ 越界，那么无法使得 $\textit{nums}$ 中的所有元素都等于 $0$，返回 `false`。否则，我们需要将 $[i..i+k-1]$ 这段区间的所有元素都减去 $\textit{nums}[i]$，因此我们将 $s$ 减去 $\textit{nums}[i]$，并将 $d[i+k]$ 加上 $\textit{nums}[i]$。
- 继续遍历下一个元素。

遍历结束，说明可以使得 $\textit{nums}$ 中的所有元素都等于 $0$，返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Difference Array + Prefix Sum

> **Thinking**
>
> Each operation subtracts one from a window of length $k$; we ask whether the array can become all zeros. Subtracting one at a time is too slow, and the number of hits at each index is forced from the left.
>
> The leftmost nonzero index $i$ can be cleared only by windows that cover $i$, exactly equal to its current value. A difference array records that range decrement; a prefix sum restores the live value. A negative value or a window past the end fails.

First, let's consider the first element of $\textit{nums}$, $\textit{nums}[0]$:

- If $\textit{nums}[0] = 0$, we don't need to do anything.
- If $\textit{nums}[0] > 0$, we need to operate on $\textit{nums}[0..k-1]$ for $\textit{nums}[0]$ times, subtracting $\textit{nums}[0]$ from all elements in $\textit{nums}[0..k-1]$, so $\textit{nums}[0]$ becomes $0$.

To perform the add and subtract operations on a contiguous segment of elements simultaneously, we can use a difference array to manage these operations. We represent the difference array with $d[i]$, and calculating the prefix sum of the difference array gives us the change of the value at each position.

Therefore, we iterate over $\textit{nums}$. For each element $\textit{nums}[i]$, the current position's change quantity is $s = \sum_{j=0}^{i} d[j]$. We add $s$ to $\textit{nums}[i]$ to get the actual value of $\textit{nums}[i]$.

- If $\textit{nums}[i] = 0$, there's no need for any operation, and we can skip directly.
- If $\textit{nums}[i]=0$ or $i + k > n$, it indicates that after the previous operations, $\textit{nums}[i]$ has become negative, or $\textit{nums}[i..i+k-1]$ is out of bounds. Therefore, it's impossible to make all elements in $\textit{nums}$ equal to $0$. We return `false`. Otherwise, we need to subtract $\textit{nums}[i]$ from all elements in the interval $[i..i+k-1]$. Therefore, we subtract $\textit{nums}[i]$ from $s$ and add $\textit{nums}[i]$ to $d[i+k]$.
- We continue to iterate over the next element.

If the iteration ends, it means that all elements in $\textit{nums}$ can be made equal to $0$, so we return `true`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与窗口长度 k"]) --> A["初始化差分数组 d[n+1] 与前缀偏移 s = 0"]
    A --> B["遍历 i，还原当前值 nums[i] += (s += d[i])"]
    B --> C{"nums[i] 小于 0 或非零时 i + k 大于 n?"}
    C -->|"是"| Z1(["无法消零，返回 false"])
    C -->|"否"| D["若 nums[i] 大于 0 则 s -= nums[i], d[i+k] += nums[i]"]
    D --> E{"是否遍历完 nums?"}
    E -->|"否"| B
    E -->|"是"| Z2(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2772 Apply Operations to Make All Array Elements Equal to Zero.js](./2772%20Apply%20Operations%20to%20Make%20All%20Array%20Elements%20Equal%20to%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/apply-operations-to-make-all-array-elements-equal-to-zero/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
function checkArray(nums, k) {
    const n = nums.length;
    const d = Array(n + 1).fill(0);
    let s = 0;
    for(let i = 0; i < n; ++i){
        s += d[i];
        nums[i] += s;
        if (nums[i] === 0) {
            continue;
        }
        if (nums[i] < 0 || i + k > n) {
            return false;
        }
        s -= nums[i];
        d[i + k] += nums[i];
    }
    return true;
}
```

### Go

> 源码：[2772 Apply Operations to Make All Array Elements Equal to Zero.go](./2772%20Apply%20Operations%20to%20Make%20All%20Array%20Elements%20Equal%20to%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/apply-operations-to-make-all-array-elements-equal-to-zero/description/

func checkArray(nums []int, k int) bool {
	n := len(nums)
	d := make([]int, n+1)
	s := 0
	for i, x := range nums {
		s += d[i]
		x += s
		if x == 0 {
			continue
		}
		if x < 0 || i+k > n {
			return false
		}
		s -= x
		d[i+k] += x
	}
	return true
}
```

### Rust

> 源码：[2772 Apply Operations to Make All Array Elements Equal to Zero.rs](./2772%20Apply%20Operations%20to%20Make%20All%20Array%20Elements%20Equal%20to%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/apply-operations-to-make-all-array-elements-equal-to-zero/description/

impl Solution {
    pub fn check_array(nums: Vec<i32>, k: i32) -> bool {
        let n = nums.len();
        let k = k as usize;
        let mut d = vec![0i64; n + 1];
        let mut s = 0i64;
        for (i, &num) in nums.iter().enumerate() {
            s += d[i];
            let x = num as i64 + s;
            if x == 0 {
                continue;
            }
            if x < 0 || i + k > n {
                return false;
            }
            s -= x;
            d[i + k] += x;
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2772](https://leetcode.cn/problems/apply-operations-to-make-all-array-elements-equal-to-zero/description/) · [LeetCode #2772](https://leetcode.com/problems/apply-operations-to-make-all-array-elements-equal-to-zero/description/)。
