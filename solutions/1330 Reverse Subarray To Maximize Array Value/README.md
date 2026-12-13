# [1330. 翻转子数组得到最大的数组值 (Reverse Subarray To Maximize Array Value)](https://leetcode.cn/problems/reverse-subarray-to-maximize-array-value/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/reverse-subarray-to-maximize-array-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reverse-subarray-to-maximize-array-value/description/) | 源码：[JavaScript](./1330%20Reverse%20Subarray%20To%20Maximize%20Array%20Value.js) · [Go](./1330%20Reverse%20Subarray%20To%20Maximize%20Array%20Value.go) · [Rust](./1330%20Reverse%20Subarray%20To%20Maximize%20Array%20Value.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code> 。「数组值」定义为所有满足&nbsp;<code>0 &lt;= i &lt; nums.length-1</code>&nbsp;的&nbsp;<code>|nums[i]-nums[i+1]|</code>&nbsp;的和。</p>

<p>你可以选择给定数组的任意子数组，并将该子数组翻转。但你只能执行这个操作&nbsp;<strong>一次</strong> 。</p>

<p>请你找到可行的最大 <strong>数组值&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,3,1,5,4]
<strong>输出：</strong>10
<strong>解释：</strong>通过翻转子数组 [3,1,5] ，数组变成 [2,5,1,3,4] ，数组值为 10 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,4,9,24,2,1,10]
<strong>输出：</strong>68
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 3*10<sup>4</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li>答案保证在 32 位整数范围内。</li>
</ul>

## 解题思路（中文）

### 方法一：分类讨论 + 枚举

> **思考**
>
> 数组值为相邻差的绝对值之和，允许翻转一段。 $n \le 3 \times 10^4$，枚举左右端为平方级。翻转只改动与翻转边界相邻的那几条边。
>
> 不翻转的和记为 $s$。翻转贴着左端或右端时，枚举另一端即可 $O(n)$ 更新。内部翻转把相邻对看成 $(x,y)$，增量写成四个线性组合的最大差，对各组合维护 $a-b$ 的最大与 $a+b$ 的最小，一次扫描得到最优增量。

根据题目描述，我们需要求出：在翻转一次子数组的情况下，数组值 $\sum_{i=0}^{n-2} |a_i - a_{i+1}|$ 的最大值。

接下来，我们分以下几种情况讨论：

1. 不翻转子数组
1. 翻转子数组，且子数组“包含”第一个元素
1. 翻转子数组，且子数组“包含”最后一个元素
1. 翻转子数组，且子数组“不包含”第一个元素和最后一个元素

我们记不翻转子数组时的数组值为 $s$，此时有 $s = \sum_{i=0}^{n-2} |a_i - a_{i+1}|$。我们可以将答案 $\textit{ans}$ 初始化为 $s$。

如果翻转子数组，且子数组包含第一个元素，我们可以枚举翻转的子数组的最后一个元素 $a_i$，其中 $0 \leq i \lt n-1$，此时有 $\textit{ans} = \max(\textit{ans}, s + |a_0 - a_{i+1}| - |a_i - a_{i+1}|)$。

<p><img alt="" src="./images/1-drawio.png" /></p>

同理，如果翻转子数组，且子数组包含最后一个元素，我们可以枚举翻转的子数组的第一个元素 $a_{i+1}$，其中 $0 \leq i \lt n-1$，此时有 $\textit{ans} = \max(\textit{ans}, s + |a_{n-1} - a_i| - |a_i - a_{i+1}|)$。

<p><img alt="" src="./images/2-drawio.png" /></p>

如果翻转子数组，且子数组不包含第一个元素和最后一个元素，我们将数组任意两个相邻元素视为一个点对 $(x, y)$，记翻转的第一个元素为 $y_1$，其左侧相邻元素为 $x_1$；翻转的最后一个元素为 $x_2$，其右侧相邻元素为 $y_2$。

<p><img alt="" src="./images/3-drawio.png" /></p>

此时相比较于不翻转子数组，数组值的变化量为 $|x_1 - x_2| + |y_1 - y_2| - |x_1 - y_1| - |x_2 - y_2|$，其中，前两项可以表示为：

$$
\left | x_1 - x_2 \right |  + \left | y_1 - y_2 \right | = \max \begin{cases} (x_1 + y_1) - (x_2 + y_2) \\ (x_1 - y_1) - (x_2 - y_2) \\ (-x_1 + y_1) - (-x_2 + y_2) \\ (-x_1 - y_1) - (-x_2 - y_2) \end{cases}
$$

那么数组值变化量为：

$$
\left | x_1 - x_2 \right |  + \left | y_1 - y_2 \right | - \left | x_1 - y_1 \right | - \left | x_2 - y_2 \right |  = \max \begin{cases} (x_1 + y_1) - \left |x_1 - y_1 \right | - \left ( (x_2 + y_2) + \left |x_2 - y_2 \right | \right ) \\ (x_1 - y_1) - \left |x_1 - y_1 \right | - \left ( (x_2 - y_2) + \left |x_2 - y_2 \right | \right ) \\ (-x_1 + y_1) - \left |x_1 - y_1 \right | - \left ( (-x_2 + y_2) + \left |x_2 - y_2 \right | \right ) \\ (-x_1 - y_1) - \left |x_1 - y_1 \right | - \left ( (-x_2 - y_2) + \left |x_2 - y_2 \right | \right ) \end{cases}
$$

因此，我们只要求出 $k_1 \times x + k_2 \times y$ 的最大值 $mx$，其中 $k_1, k_2 \in \{-1, 1\}$，以及对应的 $|x - y|$ 的最小值 $mi$，那么数组值变化量的最大值为 $mx - mi$。答案为 $\textit{ans} = \max(\textit{ans}, s + \max(0, mx - mi))$。

在代码实现上，我们定义了一个长度为 $5$ 的数组 $\textit{dirs}=[1, -1, -1, 1, 1]$，每次取数组相邻两个元素作为 $k_1, k_2$ 的值，这样可以覆盖 $k_1, k_2 \in \{-1, 1\}$ 的所有情况。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

相似题目：

- [1131. 绝对值表达式的最大值](https://github.com/doocs/leetcode/blob/main/solution/1100-1199/1131.Maximum%20of%20Absolute%20Value%20Expression/README.md)

## Solution Explanation (English)

### Solution 1: Classification Discussion + Enumeration

> **Thinking**
>
> The array value is the sum of adjacent absolute differences; one subarray may be reversed. $n \le 3 \times 10^4$ rules out enumerating both ends. A reversal only changes the edges that touch the cut.
>
> Let $s$ be the unreverted sum. Reversals that include either end are $O(n)$ after enumerating the other end. An interior reversal treats pairs $(x,y)$; the gain is the max gap among four linear forms, obtained by tracking $a-b$ maxima and $a+b$ minima in one pass.

According to the problem description, we need to find the maximum value of the array $\sum_{i=0}^{n-2} |a_i - a_{i+1}|$ when reversing a subarray once.

Next, we discuss the following cases:

1. Do not reverse the subarray.
2. Reverse the subarray, and the subarray "includes" the first element.
3. Reverse the subarray, and the subarray "includes" the last element.
4. Reverse the subarray, and the subarray "does not include" the first and last elements.

Let $s$ be the array value when the subarray is not reversed, then $s = \sum_{i=0}^{n-2} |a_i - a_{i+1}|$. We can initialize the answer $\textit{ans}$ to $s$.

If we reverse the subarray and the subarray includes the first element, we can enumerate the last element $a_i$ of the reversed subarray, where $0 \leq i < n-1$. In this case, $\textit{ans} = \max(\textit{ans}, s + |a_0 - a_{i+1}| - |a_i - a_{i+1}|)$.

<p><img alt="" src="./images/1-drawio.png" /></p>

Similarly, if we reverse the subarray and the subarray includes the last element, we can enumerate the first element $a_{i+1}$ of the reversed subarray, where $0 \leq i < n-1$. In this case, $\textit{ans} = \max(\textit{ans}, s + |a_{n-1} - a_i| - |a_i - a_{i+1}|)$.

<p><img alt="" src="./images/2-drawio.png" /></p>

If we reverse the subarray and the subarray does not include the first and last elements, we consider any two adjacent elements in the array as a point pair $(x, y)$. Let the first element of the reversed subarray be $y_1$, and its left adjacent element be $x_1$; let the last element of the reversed subarray be $x_2$, and its right adjacent element be $y_2$.

<p><img alt="" src="./images/3-drawio.png" /></p>

At this time, compared to not reversing the subarray, the change in the array value is $|x_1 - x_2| + |y_1 - y_2| - |x_1 - y_1| - |x_2 - y_2|$, where the first two terms can be expressed as:

$$
\left | x_1 - x_2 \right |  + \left | y_1 - y_2 \right | = \max \begin{cases} (x_1 + y_1) - (x_2 + y_2) \\ (x_1 - y_1) - (x_2 - y_2) \\ (-x_1 + y_1) - (-x_2 + y_2) \\ (-x_1 - y_1) - (-x_2 - y_2) \end{cases}
$$

Then the change in the array value is:

$$
\left | x_1 - x_2 \right |  + \left | y_1 - y_2 \right | - \left | x_1 - y_1 \right | - \left | x_2 - y_2 \right |  = \max \begin{cases} (x_1 + y_1) - \left |x_1 - y_1 \right | - \left ( (x_2 + y_2) + \left |x_2 - y_2 \right | \right ) \\ (x_1 - y_1) - \left |x_1 - y_1 \right | - \left ( (x_2 - y_2) + \left |x_2 - y_2 \right | \right ) \\ (-x_1 + y_1) - \left |x_1 - y_1 \right | - \left ( (-x_2 + y_2) + \left |x_2 - y_2 \right | \right ) \\ (-x_1 - y_1) - \left |x_1 - y_1 \right | - \left ( (-x_2 - y_2) + \left |x_2 - y_2 \right | \right ) \end{cases}
$$

Therefore, we only need to find the maximum value $mx$ of $k_1 \times x + k_2 \times y$, where $k_1, k_2 \in \{-1, 1\}$, and the corresponding minimum value $mi$ of $|x - y|$. Then the maximum change in the array value is $mx - mi$. The answer is $\textit{ans} = \max(\textit{ans}, s + \max(0, mx - mi))$.

In the code implementation, we define an array of length 5, $\textit{dirs}=[1, -1, -1, 1, 1]$. Each time we take two adjacent elements of the array as the values of $k_1$ and $k_2$, which can cover all cases of $k_1, k_2 \in \{-1, 1\}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

Similar problems:

- [1131. Maximum of Absolute Value Expression](https://github.com/doocs/leetcode/blob/main/solution/1100-1199/1131.Maximum%20of%20Absolute%20Value%20Expression/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["累加原相邻绝对差总和 s"]
    A --> B["枚举贴着左端或右端翻转更新最优 ans"]
    B --> C["将内部相邻对转为四种符号线性组合"]
    C --> D["维护各组合最大差 a-b 与最小和 a+b"]
    D --> E["取内部翻转最大增量与边界翻转较大者"]
    E --> Z(["返回最大数组值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1330 Reverse Subarray To Maximize Array Value.js](./1330%20Reverse%20Subarray%20To%20Maximize%20Array%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reverse-subarray-to-maximize-array-value/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxValueAfterReverse(nums) {
    const n = nums.length;
    let s = 0;
    for(let i = 0; i < n - 1; ++i){
        s += Math.abs(nums[i] - nums[i + 1]);
    }
    let ans = s;
    for(let i = 0; i < n - 1; ++i){
        const d = Math.abs(nums[i] - nums[i + 1]);
        ans = Math.max(ans, s + Math.abs(nums[0] - nums[i + 1]) - d);
        ans = Math.max(ans, s + Math.abs(nums[n - 1] - nums[i]) - d);
    }
    const dirs = [
        1,
        -1,
        -1,
        1,
        1
    ];
    const inf = 1 << 30;
    for(let k = 0; k < 4; ++k){
        let mx = -inf;
        let mi = inf;
        for(let i = 0; i < n - 1; ++i){
            const a = dirs[k] * nums[i] + dirs[k + 1] * nums[i + 1];
            const b = Math.abs(nums[i] - nums[i + 1]);
            mx = Math.max(mx, a - b);
            mi = Math.min(mi, a + b);
        }
        ans = Math.max(ans, s + Math.max(0, mx - mi));
    }
    return ans;
}
```

### Go

> 源码：[1330 Reverse Subarray To Maximize Array Value.go](./1330%20Reverse%20Subarray%20To%20Maximize%20Array%20Value.go)

```go
// @desc see:https://leetcode.com/problems/reverse-subarray-to-maximize-array-value/description/

func maxValueAfterReverse(nums []int) int {
	s, n := 0, len(nums)
	for i, x := range nums[:n-1] {
		y := nums[i+1]
		s += abs(x - y)
	}
	ans := s
	for i, x := range nums[:n-1] {
		y := nums[i+1]
		ans = max(ans, s+abs(nums[0]-y)-abs(x-y))
		ans = max(ans, s+abs(nums[n-1]-x)-abs(x-y))
	}
	dirs := [5]int{1, -1, -1, 1, 1}
	const inf = 1 << 30
	for k := 0; k < 4; k++ {
		k1, k2 := dirs[k], dirs[k+1]
		mx, mi := -inf, inf
		for i, x := range nums[:n-1] {
			y := nums[i+1]
			a := k1*x + k2*y
			b := abs(x - y)
			mx = max(mx, a-b)
			mi = min(mi, a+b)
		}
		ans = max(ans, s+max(mx-mi, 0))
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

> 源码：[1330 Reverse Subarray To Maximize Array Value.rs](./1330%20Reverse%20Subarray%20To%20Maximize%20Array%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/reverse-subarray-to-maximize-array-value/description/

// See <https://leetcode.com/problems/reverse-subarray-to-maximize-array-value/discuss/490652/concise-C%2B%2B-O(N)-40ms-beats-100-(-maxmin-minmax-)>.

impl Solution {
    pub fn max_value_after_reverse(nums: Vec<i32>) -> i32 {
        let mut min_top = i32::MAX / 2;
        let mut max_bottom = -i32::MAX / 2;
        let mut base = 0;
        let mut extra = 0;
        let (&first, rest) = nums.split_first().unwrap();
        let last = *nums.last().unwrap();
        let mut prev = first;

        for &num in rest {
            let (bottom, top) = if num < prev { (num, prev) } else { (prev, num) };
            let diff = top - bottom;

            base += diff;
            extra = extra.max((num - first).abs().max((last - prev).abs()) - diff);
            min_top = min_top.min(top);
            max_bottom = max_bottom.max(bottom);
            prev = num;
        }

        base + extra.max((max_bottom - min_top) * 2)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1330](https://leetcode.cn/problems/reverse-subarray-to-maximize-array-value/description/) · [LeetCode #1330](https://leetcode.com/problems/reverse-subarray-to-maximize-array-value/description/)。
