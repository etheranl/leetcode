# [1131. 绝对值表达式的最大值 (Maximum of Absolute Value Expression)](https://leetcode.cn/problems/maximum-of-absolute-value-expression/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-of-absolute-value-expression/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-of-absolute-value-expression/description/) | 源码：[JavaScript](./1131%20Maximum%20of%20Absolute%20Value%20Expression.js) · [Go](./1131%20Maximum%20of%20Absolute%20Value%20Expression.go) · [Rust](./1131%20Maximum%20of%20Absolute%20Value%20Expression.rs)

## 题目描述

<p>给你两个长度相等的整数数组，返回下面表达式的最大值：</p>

<p><code>|arr1[i] - arr1[j]| + |arr2[i] - arr2[j]| + |i - j|</code></p>

<p>其中下标 <code>i</code>，<code>j</code> 满足&nbsp;<code>0 &lt;= i, j &lt; arr1.length</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr1 = [1,2,3,4], arr2 = [-1,4,5,6]
<strong>输出：</strong>13
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr1 = [1,-2,-5,0,10], arr2 = [0,-2,-1,-7,-4]
<strong>输出：</strong>20</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= arr1.length == arr2.length &lt;= 40000</code></li>
	<li><code>-10^6 &lt;= arr1[i], arr2[i] &lt;= 10^6</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学 + 枚举

> **思考**
>
> 表达式含两层绝对值，直接枚举 $i,j$ 为平方级。去掉绝对值后， $|x_i-x_j|+|y_i-y_j|+|i-j|$ 化为四种符号组合下 $(a x+b y+\text{下标})$ 的极差。
>
> 对 $a,b\in\{\pm 1\}$ 各扫一遍维护最大最小，答案取所有极差的最大者，线性即可。

我们不妨令 $x_i = \textit{arr1}[i]$, $y_i = \textit{arr2}[i]$，由于 $i$ 和 $j$ 的大小关系不影响表达式的值，我们不妨假设 $i \ge j$，那么表达式可以变为：

$$
| x_i - x_j | + | y_i - y_j | + i - j = \max \begin{cases} (x_i + y_i) - (x_j + y_j) \\ (x_i - y_i) - (x_j - y_j) \\ (-x_i + y_i) - (-x_j + y_j) \\ (-x_i - y_i) - (-x_j - y_j) \end{cases} + i - j\\
= \max \begin{cases} (x_i + y_i + i) - (x_j + y_j + j) \\ (x_i - y_i + i) - (x_j - y_j + j) \\ (-x_i + y_i + i) - (-x_j + y_j + j) \\ (-x_i - y_i + i) - (-x_j - y_j + j) \end{cases}
$$

因此，我们只要求出 $a \times x_i + b \times y_i + i$ 的最大值 $mx$，以及最小值 $mi$，其中 $a, b \in \{-1, 1\}$。那么答案就是所有 $mx - mi$ 中的最大值。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组长度。

相似题目：

- [1330. 翻转子数组得到最大的数组值](https://github.com/doocs/leetcode/blob/main/solution/1300-1399/1330.Reverse%20Subarray%20To%20Maximize%20Array%20Value/README.md)

## Solution Explanation (English)

### Solution 1: Mathematics + Enumeration

> **Thinking**
>
> Two layers of absolute value make a double loop $O(n^2)$. Expanding $|x_i-x_j|+|y_i-y_j|+|i-j|$ yields the range of $ax+by+\textit{index}$ under four sign pairs.
>
> For each $a,b\in\{\pm 1\}$ scan once for the max and min; the answer is the largest of those ranges, in linear time.

Let's denote $x_i = \textit{arr1}[i]$, $y_i = \textit{arr2}[i]$. Since the size relationship between $i$ and $j$ does not affect the value of the expression, we can assume $i \ge j$. Then the expression can be transformed into:

$$
| x_i - x_j | + | y_i - y_j | + i - j = \max \begin{cases} (x_i + y_i) - (x_j + y_j) \\ (x_i - y_i) - (x_j - y_j) \\ (-x_i + y_i) - (-x_j + y_j) \\ (-x_i - y_i) - (-x_j - y_j) \end{cases} + i - j\\
= \max \begin{cases} (x_i + y_i + i) - (x_j + y_j + j) \\ (x_i - y_i + i) - (x_j - y_j + j) \\ (-x_i + y_i + i) - (-x_j + y_j + j) \\ (-x_i - y_i + i) - (-x_j - y_j + j) \end{cases}
$$

Therefore, we just need to find the maximum value $mx$ and the minimum value $mi$ of $a \times x_i + b \times y_i + i$, where $a, b \in \{-1, 1\}$. The answer is the maximum value among all $mx - mi$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

Similar problems:

- [1330. Reverse Subarray To Maximize Array Value](https://github.com/doocs/leetcode/blob/main/solution/1300-1399/1330.Reverse%20Subarray%20To%20Maximize%20Array%20Value/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等长数组 arr1 与 arr2"]) --> A["枚举两项符号组合 (a, b) ∈ {±1}"]
    A --> B["重置当前极值 mx=-∞, mi=+∞"]
    B --> C["线性遍历计算 v = a×arr1[i] + b×arr2[i] + i"]
    C --> D["更新当前最大 mx 与最小 mi"]
    D --> E["用极差 mx - mi 更新全局答案 ans"]
    E --> F{"四组符号枚举完?"}
    F -->|"否"| A
    F -->|"是"| Z(["返回最大表达式值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1131 Maximum of Absolute Value Expression.js](./1131%20Maximum%20of%20Absolute%20Value%20Expression.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-of-absolute-value-expression/description/
 */

/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number}
 */
function maxAbsValExpr(arr1, arr2) {
    const dirs = [
        1,
        -1,
        -1,
        1,
        1
    ];
    const inf = 1 << 30;
    let ans = -inf;
    for(let k = 0; k < 4; ++k){
        const [a, b] = [
            dirs[k],
            dirs[k + 1]
        ];
        let mx = -inf;
        let mi = inf;
        for(let i = 0; i < arr1.length; ++i){
            const [x, y] = [
                arr1[i],
                arr2[i]
            ];
            mx = Math.max(mx, a * x + b * y + i);
            mi = Math.min(mi, a * x + b * y + i);
            ans = Math.max(ans, mx - mi);
        }
    }
    return ans;
}
```

### Go

> 源码：[1131 Maximum of Absolute Value Expression.go](./1131%20Maximum%20of%20Absolute%20Value%20Expression.go)

```go
// @desc see:https://leetcode.com/problems/maximum-of-absolute-value-expression/description/

func maxAbsValExpr(arr1 []int, arr2 []int) int {
	dirs := [5]int{1, -1, -1, 1, 1}
	const inf = 1 << 30
	ans := -inf
	for k := 0; k < 4; k++ {
		a, b := dirs[k], dirs[k+1]
		mx, mi := -inf, inf
		for i, x := range arr1 {
			y := arr2[i]
			mx = max(mx, a*x+b*y+i)
			mi = min(mi, a*x+b*y+i)
			ans = max(ans, mx-mi)
		}
	}
	return ans
}
```

### Rust

> 源码：[1131 Maximum of Absolute Value Expression.rs](./1131%20Maximum%20of%20Absolute%20Value%20Expression.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-of-absolute-value-expression/description/

impl Solution {
    pub fn max_abs_val_expr(arr1: Vec<i32>, arr2: Vec<i32>) -> i32 {
        let mut result = i32::MIN;
        let mut min_sub_sub = i32::MAX / 2;
        let mut min_sub_plus = i32::MAX / 2;
        let mut min_plus_sub = i32::MAX / 2;
        let mut min_plus_plus = i32::MAX / 2;

        for (i, (x, y)) in (0..).zip(arr1.into_iter().zip(arr2)) {
            let sub_sub = -x - y + i;
            let sub_plus = -x + y + i;
            let plus_sub = x - y + i;
            let plus_plus = x + y + i;

            result = result.max(sub_sub - min_sub_sub);
            result = result.max(sub_plus - min_sub_plus);
            result = result.max(plus_sub - min_plus_sub);
            result = result.max(plus_plus - min_plus_plus);

            min_sub_sub = min_sub_sub.min(sub_sub);
            min_sub_plus = min_sub_plus.min(sub_plus);
            min_plus_sub = min_plus_sub.min(plus_sub);
            min_plus_plus = min_plus_plus.min(plus_plus);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1131](https://leetcode.cn/problems/maximum-of-absolute-value-expression/description/) · [LeetCode #1131](https://leetcode.com/problems/maximum-of-absolute-value-expression/description/)。
