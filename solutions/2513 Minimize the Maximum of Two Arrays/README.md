# [2513. 最小化两个数组中的最大值 (Minimize the Maximum of Two Arrays)](https://leetcode.cn/problems/minimize-the-maximum-of-two-arrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`二分查找`、`数论`、`容斥原理`、`最小公倍数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-the-maximum-of-two-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-the-maximum-of-two-arrays/description/) | 源码：[JavaScript](./2513%20Minimize%20the%20Maximum%20of%20Two%20Arrays.js) · [Go](./2513%20Minimize%20the%20Maximum%20of%20Two%20Arrays.go) · [Rust](./2513%20Minimize%20the%20Maximum%20of%20Two%20Arrays.rs)

## 题目描述

<p>给你两个数组&nbsp;<code>arr1</code> 和&nbsp;<code>arr2</code>&nbsp;，它们一开始都是空的。你需要往它们中添加正整数，使它们满足以下条件：</p>

<ul>
	<li><code>arr1</code>&nbsp;包含&nbsp;<code>uniqueCnt1</code>&nbsp;个<strong>&nbsp;互不相同</strong>&nbsp;的正整数，每个整数都&nbsp;<strong>不能 </strong>被&nbsp;<code>divisor1</code>&nbsp;<strong>整除</strong>&nbsp;。</li>
	<li><code>arr2</code>&nbsp;包含&nbsp;<code>uniqueCnt2</code>&nbsp;个<strong>&nbsp;互不相同</strong>&nbsp;的正整数，每个整数都&nbsp;<strong>不能</strong>&nbsp;被&nbsp;<code>divisor2</code>&nbsp;<strong>整除</strong>&nbsp;。</li>
	<li><code>arr1</code> 和&nbsp;<code>arr2</code>&nbsp;中的元素&nbsp;<strong>互不相同</strong>&nbsp;。</li>
</ul>

<p>给你&nbsp;<code>divisor1</code>&nbsp;，<code>divisor2</code>&nbsp;，<code>uniqueCnt1</code>&nbsp;和&nbsp;<code>uniqueCnt2</code>&nbsp;，请你返回两个数组中&nbsp;<strong>最大元素</strong>&nbsp;的&nbsp;<strong>最小值</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>divisor1 = 2, divisor2 = 7, uniqueCnt1 = 1, uniqueCnt2 = 3
<b>输出：</b>4
<b>解释：</b>
我们可以把前 4 个自然数划分到 arr1 和 arr2 中。
arr1 = [1] 和 arr2 = [2,3,4] 。
可以看出两个数组都满足条件。
最大值是 4 ，所以返回 4 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>divisor1 = 3, divisor2 = 5, uniqueCnt1 = 2, uniqueCnt2 = 1
<b>输出：</b>3
<b>解释：</b>
arr1 = [1,2] 和 arr2 = [3] 满足所有条件。
最大值是 3 ，所以返回 3 。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>divisor1 = 2, divisor2 = 4, uniqueCnt1 = 8, uniqueCnt2 = 2
<b>输出：</b>15
<b>解释：</b>
最终数组为 arr1 = [1,3,5,7,9,11,13,15] 和 arr2 = [2,6] 。
上述方案是满足所有条件的最优解。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= divisor1, divisor2 &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= uniqueCnt1, uniqueCnt2 &lt; 10<sup>9</sup></code></li>
	<li><code>2 &lt;= uniqueCnt1 + uniqueCnt2 &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要在正整数中为两个数组分别选出指定个数的互异元素，且第一数组不能含 $\textit{divisor1}$ 的倍数、第二数组不能含 $\textit{divisor2}$ 的倍数，最小化所用到的最大整数。最大值可达很大，不能从 $1$ 起逐个分配。
>
> 若上界 $x$ 可行，则更大的上界也可行，故对 $x$ 二分。 $[1,x]$ 中不能被 $d$ 整除的个数为 $x-\lfloor x/d\rfloor$。第一、第二数组分别需要足够多的非倍数，且两数组合计不能超过 $[1,x]$ 中不能同时被二者整除（即不能被 $\textit{lcm}$ 整除）的个数。 $\textit{bisect\_left}$ 找出最小可行 $x$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must pick $\textit{uniqueCnt1}$ and $\textit{uniqueCnt2}$ distinct positives for the two arrays, forbidding multiples of $\textit{divisor1}$ and $\textit{divisor2}$ respectively, while minimizing the largest integer used. That maximum can be huge, so assigning from $1$ upward is impractical.
>
> Feasibility is monotone in the upper bound $x$, so binary-search $x$. The count of integers in $[1,x]$ not divisible by $d$ is $x-\lfloor x/d\rfloor$. Each array needs enough non-multiples of its divisor, and together they cannot exceed the count of integers not divisible by $\textit{lcm}(\textit{divisor1},\textit{divisor2})$. $\textit{bisect\_left}$ returns the smallest feasible $x$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 divisor1、divisor2、cnt1、cnt2"]) --> A["计算 divisor1 与 divisor2 的最小公倍数 lcm"]
    A --> B["在范围 [1, 2×10^9] 内二分查找上界 x"]
    B --> C["检验非 d1 倍数 ≥ cnt1、非 d2 倍数 ≥ cnt2"]
    C --> D{"且非 lcm 倍数总个数 ≥ cnt1 + cnt2?"}
    D -->|"是"| E["x 可行，收缩右边界 r = x"]
    D -->|"否"| F["x 过小，收缩左边界 l = x + 1"]
    E --> B
    F --> B
    B -->|"二分结束"| Z(["返回最小上界 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2513 Minimize the Maximum of Two Arrays.js](./2513%20Minimize%20the%20Maximum%20of%20Two%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-the-maximum-of-two-arrays/description/
 */

/**
 * @param {number} divisor1
 * @param {number} divisor2
 * @param {number} uniqueCnt1
 * @param {number} uniqueCnt2
 * @return {number}
 */
var minimizeSet = function(divisor1, divisor2, uniqueCnt1, uniqueCnt2) {
  const gcd = (a, b) => {
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a;
  };
  const lcm = (divisor1 / gcd(divisor1, divisor2)) * divisor2;
  const totalNeeded = uniqueCnt1 + uniqueCnt2;
  let left = 1;
  let right = 2 * totalNeeded;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    const cnt1 = mid - Math.floor(mid / divisor1);
    const cnt2 = mid - Math.floor(mid / divisor2);
    const cnt = mid - Math.floor(mid / lcm);
    if (cnt1 >= uniqueCnt1 && cnt2 >= uniqueCnt2 && cnt >= totalNeeded) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }
  return left;
};
```

### Go

> 源码：[2513 Minimize the Maximum of Two Arrays.go](./2513%20Minimize%20the%20Maximum%20of%20Two%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/minimize-the-maximum-of-two-arrays/description/

func minimizeSet(divisor1 int, divisor2 int, uniqueCnt1 int, uniqueCnt2 int) int {
	divisor := lcm(divisor1, divisor2)
	left, right := 1, 10000000000
	for left < right {
		mid := (left + right) >> 1
		cnt1 := mid/divisor1*(divisor1-1) + mid%divisor1
		cnt2 := mid/divisor2*(divisor2-1) + mid%divisor2
		cnt := mid/divisor*(divisor-1) + mid%divisor
		if cnt1 >= uniqueCnt1 && cnt2 >= uniqueCnt2 && cnt >= uniqueCnt1+uniqueCnt2 {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}

func lcm(a, b int) int {
	return a * b / gcd(a, b)
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[2513 Minimize the Maximum of Two Arrays.rs](./2513%20Minimize%20the%20Maximum%20of%20Two%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-the-maximum-of-two-arrays/description/

impl Solution {
    fn gcd(mut x: u32, mut y: u32) -> u32 {
        while y != 0 {
            (x, y) = (y, x % y);
        }

        x
    }

    /// Returns smallest `x` such that `x - x / divisor >= count`.
    fn needed(count: u32, divisor: u32) -> u32 {
        count + (count - 1) / (divisor - 1)
    }

    pub fn minimize_set(divisor1: i32, divisor2: i32, unique_cnt1: i32, unique_cnt2: i32) -> i32 {
        let divisor1 = divisor1.cast_unsigned();
        let divisor2 = divisor2.cast_unsigned();
        let unique_cnt1 = unique_cnt1.cast_unsigned();
        let unique_cnt2 = unique_cnt2.cast_unsigned();
        let total_count = unique_cnt1 + unique_cnt2;
        let lcm = (divisor1 / Self::gcd(divisor1, divisor2)).checked_mul(divisor2);

        Self::needed(unique_cnt1, divisor1)
            .max(Self::needed(unique_cnt2, divisor2))
            .max(lcm.map_or(total_count, |lcm| Self::needed(total_count, lcm)))
            .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2513](https://leetcode.cn/problems/minimize-the-maximum-of-two-arrays/description/) · [LeetCode #2513](https://leetcode.com/problems/minimize-the-maximum-of-two-arrays/description/)。
