# [2644. 找出可整除性得分最大的整数 (Find the Maximum Divisibility Score)](https://leetcode.cn/problems/find-the-maximum-divisibility-score/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-maximum-divisibility-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-maximum-divisibility-score/description/) | 源码：[JavaScript](./2644%20Find%20the%20Maximum%20Divisibility%20Score.js) · [Go](./2644%20Find%20the%20Maximum%20Divisibility%20Score.go) · [Rust](./2644%20Find%20the%20Maximum%20Divisibility%20Score.rs)

## 题目描述

<p>给你两个整数数组 <code>nums</code> 和 <code>divisors</code> 。</p>

<p><code>divisors[i]</code> 的 <strong>可整除性得分</strong> 等于满足 <code>nums[j]</code> 能被 <code>divisors[i]</code> 整除的下标 <code>j</code> 的数量。</p>

<p>返回 <strong>可整除性得分</strong> 最大的整数 <code>divisors[i]</code> 。如果有多个整数具有最大得分，则返回数值最小的一个。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [2,9,15,50], divisors = [5,3,7,2]</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><code>divisors[0]</code>&nbsp;的可整除性分数为 2 因为&nbsp;<code>nums[2]</code> 和&nbsp;<code>nums[3]</code>&nbsp;能被 5 整除。</p>

<p><code>divisors[1]</code> 的可整除性分数为 2 因为&nbsp;<code>nums[1]</code>&nbsp;和&nbsp;<code>nums[2]</code>&nbsp;能被 3 整除。</p>

<p><code>divisors[2]</code> 的可整除性分数为 0 因为&nbsp;<code>nums</code>&nbsp;中没有数字能被 7 整除。</p>

<p><code>divisors[3]</code> 的可整除性分数为 2 因为 <code>nums[0]</code> 和&nbsp;<code>nums[3]</code>&nbsp;能够被 2 整除。</p>

<p>因为&nbsp;<code>divisors[0]</code>&nbsp;、<code>divisor[1]</code> 和&nbsp;<code>divisors[3]</code>&nbsp;有相同的可整除性分数，我们返回更小的那个&nbsp;<code>divisors[3]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [4,7,9,3,9], divisors = [5,2,3]</span></p>

<p><strong>输出：</strong><span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><code>divisors[0]</code> 的可整除性分数为 0&nbsp;因为&nbsp;<code>nums</code>&nbsp;中没有数字能被 5 整除。</p>

<p><code>divisors[1]</code> 的可整除性分数为 1 因为只有 <code>nums[0]</code>&nbsp;能被 2 整除。</p>

<p><code>divisors[2]</code> 的可整除性分数为 3 因为&nbsp;<code>nums[2]</code>&nbsp;，<code>nums[3]</code>&nbsp;和&nbsp;<code>nums[4]</code>&nbsp;能被 3 整除。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [20,14,21,10], divisors = [10,16,20]</span></p>

<p><strong>输出：</strong><span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<p><code>divisors[0]</code> 的可整除性分数为 2 因为&nbsp;<code>nums[0]</code>&nbsp;和&nbsp;<code>nums[3]</code> 能被 10 整除。</p>

<p><code>divisors[1]</code> 的可整除性分数为 0 因为&nbsp;<code>nums</code>&nbsp;中没有数字能被 16&nbsp;整除。</p>

<p><code>divisors[2]</code> 的可整除性分数为 1 因为&nbsp;<code>nums[0]</code>&nbsp;能被 20&nbsp;整除。</p>

<p>因为&nbsp;<code>divisors[0]</code>&nbsp;的可整除性分数最大，我们返回&nbsp;<code>divisors[0]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length, divisors.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i], divisors[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 得分是 $\textit{nums}$ 中能被该除数整除的个数，并列取最小除数。两数组长度 $\le 1000$，枚举每个除数扫描 $\textit{nums}$ 即可。
>
> 维护当前最大计数及对应除数，计数相等时改取更小的 $\textit{div}$。

我们可以枚举 $\textit{divisors}$ 中的每个元素 $\textit{div}$，计算 $\textit{nums}$ 中有多少个元素能被 $\textit{div}$ 整除，记为 $\textit{cnt}$。

- 如果 $\textit{cnt}$ 大于当前最大的可整除性得分 $mx$，则更新 $mx = \textit{cnt}$，并且更新 $\textit{ans} = \textit{div}$。
- 如果 $\textit{cnt}$ 等于 $mx$ 并且 $\textit{div}$ 小于 $\textit{ans}$，则更新 $\textit{ans} = \textit{div}$。

最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是 $\textit{nums}$ 和 $\textit{divisors}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> The score is how many $\textit{nums}$ are divisible by a candidate; ties take the smaller divisor. Both arrays have length $\le 1000$, so each divisor can scan $\textit{nums}$.
>
> Keep the best count and its divisor; on a tie, replace it with the smaller $\textit{div}$.

We can enumerate each element $\textit{div}$ in $\textit{divisors}$, and calculate how many elements in $\textit{nums}$ can be divided by $\textit{div}$, denoted as $\textit{cnt}$.

- If $\textit{cnt}$ is greater than the current maximum divisibility score $mx$, then update $mx = \textit{cnt}$, and update $\textit{ans} = \textit{div}$.
- If $\textit{cnt}$ equals $mx$ and $\textit{div}$ is less than $\textit{ans}$, then update $\textit{ans} = \textit{div}$.

Finally, return $\textit{ans}$.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of $\textit{nums}$ and $\textit{divisors}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 divisors"]) --> A["初始化最大得分 mx = 0, ans = divisors[0]"]
    A --> B["枚举每个除数 div"]
    B --> C["扫描 nums 统计能整除 div 的元素数 cnt"]
    C --> D{"cnt 大于 mx 或 (cnt = mx 且 div 更小)?"}
    D -->|"是"| E["更新最优解 mx = cnt, ans = div"]
    D -->|"否"| F{"还有未枚举的除数?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["返回除数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2644 Find the Maximum Divisibility Score.js](./2644%20Find%20the%20Maximum%20Divisibility%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-maximum-divisibility-score/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} divisors
 * @return {number}
 */
function maxDivScore(nums, divisors) {
    let ans = divisors[0];
    let mx = 0;
    for (const div of divisors){
        const cnt = nums.reduce((a, b)=>a + (b % div == 0 ? 1 : 0), 0);
        if (mx < cnt) {
            mx = cnt;
            ans = div;
        } else if (mx === cnt && ans > div) {
            ans = div;
        }
    }
    return ans;
}
```

### Go

> 源码：[2644 Find the Maximum Divisibility Score.go](./2644%20Find%20the%20Maximum%20Divisibility%20Score.go)

```go
// @desc see:https://leetcode.com/problems/find-the-maximum-divisibility-score/description/

func maxDivScore(nums []int, divisors []int) int {
	ans, mx := divisors[0], 0
	for _, div := range divisors {
		cnt := 0
		for _, x := range nums {
			if x%div == 0 {
				cnt++
			}
		}
		if mx < cnt {
			ans, mx = div, cnt
		} else if mx == cnt && ans > div {
			ans = div
		}
	}
	return ans
}
```

### Rust

> 源码：[2644 Find the Maximum Divisibility Score.rs](./2644%20Find%20the%20Maximum%20Divisibility%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-maximum-divisibility-score/description/

impl Solution {
    pub fn max_div_score(nums: Vec<i32>, divisors: Vec<i32>) -> i32 {
        let mut ans = divisors[0];
        let mut mx = 0;

        for &div in &divisors {
            let mut cnt = 0;

            for &n in &nums {
                if n % div == 0 {
                    cnt += 1;
                }
            }

            if cnt > mx || (cnt >= mx && div < ans) {
                mx = cnt;
                ans = div;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2644](https://leetcode.cn/problems/find-the-maximum-divisibility-score/description/) · [LeetCode #2644](https://leetcode.com/problems/find-the-maximum-divisibility-score/description/)。
