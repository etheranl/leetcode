# [3284. 连续子数组的和 (Sum of Consecutive Subarrays) 🔒](https://leetcode.cn/problems/sum-of-consecutive-subarrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-consecutive-subarrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-consecutive-subarrays/description/) | 源码：[JavaScript](./3284%20Sum%20of%20Consecutive%20Subarrays.js) · [Go](./3284%20Sum%20of%20Consecutive%20Subarrays.go) · [Rust](./3284%20Sum%20of%20Consecutive%20Subarrays.rs)

## 题目描述

<p>如果一个长度为&nbsp;<code>n</code>&nbsp;的数组&nbsp;<code>arr</code>&nbsp;符合下面其中一个条件，可以称它 <strong>连续</strong>：</p>

<ul>
	<li>对于所有的&nbsp;<code>1 &lt;= i &lt; n</code>，<code>arr[i] - arr[i - 1] == 1</code>。</li>
	<li>对于所有的&nbsp;<code>1 &lt;= i &lt; n</code>，<code>arr[i] - arr[i - 1] == -1</code>。</li>
</ul>

<p>数组的 <strong>值</strong> 是其元素的和。</p>

<p>例如，<code>[3, 4, 5]</code>&nbsp;是一个值为 12 的连续数组，并且&nbsp;<code>[9, 8]</code>&nbsp;是另一个值为 17 的连续数组。而&nbsp;<code>[3, 4, 3]</code> 和&nbsp;<code>[8, 6]</code>&nbsp;都不连续。</p>

<p>给定一个整数数组&nbsp;<code>nums</code>，返回所有 <strong>连续</strong> <span data-keyword="subarray-nonempty">子数组</span> 的 <strong>值</strong> 之和。</p>

<p>由于答案可能很大，返回它对&nbsp;<code>10<sup>9 </sup>+ 7</code>&nbsp;<strong>取模</strong>&nbsp;的值。</p>

<p><strong>注意</strong>&nbsp;长度为 1 的数组也被认为是连续的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3]</span></p>

<p><span class="example-io"><b>输出：</b>20</span></p>

<p><strong>解释：</strong></p>

<p>连续子数组为：<code>[1]</code>，<code>[2]</code>，<code>[3]</code>，<code>[1, 2]</code>，<code>[2, 3]</code>，<code>[1, 2, 3]</code>。<br />
它们的值之和为：<code>1 + 2 + 3 + 3 + 5 + 6 = 20</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,3,5,7]</span></p>

<p><span class="example-io"><b>输出：</b>16</span></p>

<p><strong>解释：</strong></p>

<p>连续子数组为：<code>[1]</code>，<code>[3]</code>，<code>[5]</code>，<code>[7]</code>。<br />
它们的值之和为：<code>1 + 3 + 5 + 7 = 16</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [7,6,1,2]</span></p>

<p><strong>输出：</strong><span class="example-io">32</span></p>

<p><strong>解释：</strong></p>

<p>连续子数组为：<code>[7]</code>，<code>[6]</code>，<code>[1]</code>，<code>[2]</code>，<code>[7, 6]</code>，<code>[1, 2]</code>。<br />
它们的值之和为&nbsp;<code>7 + 6 + 1 + 2 + 13 + 3 = 32</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：递推

> **思考**
>
> 连续子数组指相邻差恰为 $\pm 1$ 的段，要求和（单点也算）。 $n$ 较大时不能枚举段。以 $i$ 结尾的递增段、递减段的个数与和可递推。
>
> 相邻差为 $1$ 则延长递增段并更新段内和；为 $-1$ 则延长递减段；否则只加单点。注意差为 $\pm 1$ 时单点已含在对应段和中，避免重复。滚动四个变量即可。

我们定义两个变量 $f$ 和 $g$，分别表示以当前元素结尾的递增子数组的长度和以当前元素结尾的递减子数组的长度，用另外两个变量 $s$ 和 $t$ 分别表示以当前元素结尾的递增子数组的和和以当前元素结尾的递减子数组的和。初始时 $f = g = 1$，而 $s = t = \textit{nums}[0]$。

接下来，我们从第二个元素开始遍历数组，对于当前元素 $\textit{nums}[i]$，我们分别考虑以 $\textit{nums}[i]$ 结尾的递增子数组和递减子数组。

如果 $\textit{nums}[i] - \textit{nums}[i - 1] = 1$，那么 $\textit{nums}[i]$ 可以加入到以 $\textit{nums}[i - 1]$ 结尾的递增子数组中，此时我们更新 $f$ 和 $s$，并将 $s$ 加到答案中；

如果 $\textit{nums}[i] - \textit{nums}[i - 1] = -1$，那么 $\textit{nums}[i]$ 可以加入到以 $\textit{nums}[i - 1]$ 结尾的递减子数组中，此时我们更新 $g$ 和 $t$，并将 $t$ 加到答案中。

否则， $\textit{nums}[i]$ 无法加入到以 $\textit{nums}[i - 1]$ 结尾的递增子数组或递减子数组中，我们将 $\textit{nums}[i]$ 加到答案中。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Recurrence

> **Thinking**
>
> A consecutive subarray is a run whose adjacent differences are $\pm 1$; we sum all of them, including singletons. Large $n$ forbids listing runs. The length and sum of the increasing (resp. decreasing) run ending at $i$ recur.
>
> Difference $1$ extends the increasing run; $-1$ extends the decreasing run; otherwise add the singleton only. When the difference is $\pm 1$ the singleton already sits in that run sum. Four rolling variables suffice.

We define two variables $f$ and $g$, representing the length of the increasing subarray ending at the current element and the length of the decreasing subarray ending at the current element, respectively. We use two other variables $s$ and $t$ to represent the sum of the increasing subarray ending at the current element and the sum of the decreasing subarray ending at the current element, respectively. Initially, $f = g = 1$, and $s = t = \textit{nums}[0]$.

Next, we traverse the array starting from the second element. For the current element $\textit{nums}[i]$, we consider the increasing subarray and the decreasing subarray ending at $\textit{nums}[i]$.

If $\textit{nums}[i] - \textit{nums}[i - 1] = 1$, then $\textit{nums}[i]$ can be added to the increasing subarray ending at $\textit{nums}[i - 1]$. In this case, we update $f$ and $s$, and add $s$ to the answer.

If $\textit{nums}[i] - \textit{nums}[i - 1] = -1$, then $\textit{nums}[i]$ can be added to the decreasing subarray ending at $\textit{nums}[i - 1]$. In this case, we update $g$ and $t$, and add $t$ to the answer.

Otherwise, $\textit{nums}[i]$ cannot be added to the increasing or decreasing subarray ending at $\textit{nums}[i - 1]$. We add $\textit{nums}[i]$ to the answer.

After the traversal, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化递增/递减长 f=g=1，对应和 s=t=nums[0]，ans=nums[0]"]
    A --> B["遍历相邻对 x = nums[i-1], y = nums[i]"]
    B --> C{"y - x 是否为 ±1?"}
    C -->|"y - x == 1"| D["延长递增段 f++，s += f × y，ans += s，重置递减段"]
    C -->|"y - x == -1"| E["延长递减段 g++，t += g × y，ans += t，重置递增段"]
    C -->|"均非 ±1"| F["重置 f=g=1，s=t=y，单独累加 ans += y"]
    D --> B
    E --> B
    F --> B
    B -->|"遍历结束"| Z(["返回总和取模结果 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3284 Sum of Consecutive Subarrays.js](./3284%20Sum%20of%20Consecutive%20Subarrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-consecutive-subarrays/description/
 */

function getSum(nums) {
    const mod = 10 ** 9 + 7;
    let f = 1, g = 1;
    let s = nums[0], t = nums[0];
    let ans = nums[0];
    for(let i = 1; i < nums.length; i++){
        const x = nums[i - 1];
        const y = nums[i];
        if (y - x === 1) {
            f++;
            s += f * y;
            ans = (ans + s) % mod;
        } else {
            f = 1;
            s = y;
        }
        if (y - x === -1) {
            g++;
            t += g * y;
            ans = (ans + t) % mod;
        } else {
            g = 1;
            t = y;
        }
        if (Math.abs(y - x) !== 1) {
            ans = (ans + y) % mod;
        }
    }
    return ans;
}
```

### Go

> 源码：[3284 Sum of Consecutive Subarrays.go](./3284%20Sum%20of%20Consecutive%20Subarrays.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-consecutive-subarrays/description/

func getSum(nums []int) int {
	const mod int = 1e9 + 7
	f, g := 1, 1
	s, t := nums[0], nums[0]
	ans := nums[0]

	for i := 1; i < len(nums); i++ {
		x, y := nums[i-1], nums[i]

		if y-x == 1 {
			f++
			s += f * y
			ans = (ans + s) % mod
		} else {
			f = 1
			s = y
		}

		if y-x == -1 {
			g++
			t += g * y
			ans = (ans + t) % mod
		} else {
			g = 1
			t = y
		}

		if abs(y-x) != 1 {
			ans = (ans + y) % mod
		}
	}

	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3284 Sum of Consecutive Subarrays.rs](./3284%20Sum%20of%20Consecutive%20Subarrays.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-consecutive-subarrays/description/

impl Solution {
    pub fn get_sum(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut f = 1i64;
        let mut g = 1i64;
        let mut s = nums[0] as i64;
        let mut t = nums[0] as i64;
        let mut ans = nums[0] as i64;

        for w in nums.windows(2) {
            let x = w[0] as i64;
            let y = w[1] as i64;

            if y - x == 1 {
                f += 1;
                s = (s + f * y) % MOD;
                ans = (ans + s) % MOD;
            } else {
                f = 1;
                s = y;
            }

            if y - x == -1 {
                g += 1;
                t = (t + g * y) % MOD;
                ans = (ans + t) % MOD;
            } else {
                g = 1;
                t = y;
            }

            if (y - x).abs() != 1 {
                ans = (ans + y) % MOD;
            }
        }

        (ans % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3284](https://leetcode.cn/problems/sum-of-consecutive-subarrays/description/) · [LeetCode #3284](https://leetcode.com/problems/sum-of-consecutive-subarrays/description/)。
