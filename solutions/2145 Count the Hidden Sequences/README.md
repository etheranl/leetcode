# [2145. 统计隐藏数组数目 (Count the Hidden Sequences)](https://leetcode.cn/problems/count-the-hidden-sequences/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-hidden-sequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-hidden-sequences/description/) | 源码：[JavaScript](./2145%20Count%20the%20Hidden%20Sequences.js) · [Go](./2145%20Count%20the%20Hidden%20Sequences.go) · [Rust](./2145%20Count%20the%20Hidden%20Sequences.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始且长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>differences</code>&nbsp;，它表示一个长度为&nbsp;<code>n + 1</code>&nbsp;的&nbsp;<strong>隐藏</strong>&nbsp;数组&nbsp;<strong>相邻</strong>&nbsp;元素之间的&nbsp;<strong>差值</strong>&nbsp;。更正式的表述为：我们将隐藏数组记作&nbsp;<code>hidden</code>&nbsp;，那么&nbsp;<code>differences[i] = hidden[i + 1] - hidden[i]</code>&nbsp;。</p>

<p>同时给你两个整数&nbsp;<code>lower</code> 和&nbsp;<code>upper</code>&nbsp;，它们表示隐藏数组中所有数字的值都在 <strong>闭</strong>&nbsp;区间&nbsp;<code>[lower, upper]</code>&nbsp;之间。</p>

<ul>
	<li>比方说，<code>differences = [1, -3, 4]</code>&nbsp;，<code>lower = 1</code>&nbsp;，<code>upper = 6</code>&nbsp;，那么隐藏数组是一个长度为 <code>4</code>&nbsp;且所有值都在&nbsp;<code>1</code>&nbsp;和&nbsp;<code>6</code>&nbsp;（包含两者）之间的数组。
    <ul>
    	<li><code>[3, 4, 1, 5]</code> 和&nbsp;<code>[4, 5, 2, 6]</code>&nbsp;都是符合要求的隐藏数组。</li>
    	<li><code>[5, 6, 3, 7]</code>&nbsp;不符合要求，因为它包含大于 <code>6</code>&nbsp;的元素。</li>
    	<li><code>[1, 2, 3, 4]</code>&nbsp;不符合要求，因为相邻元素的差值不符合给定数据。</li>
    </ul>
    </li>
</ul>

<p>请你返回 <strong>符合</strong>&nbsp;要求的隐藏数组的数目。如果没有符合要求的隐藏数组，请返回 <code>0</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>differences = [1,-3,4], lower = 1, upper = 6
<b>输出：</b>2
<b>解释：</b>符合要求的隐藏数组为：
- [3, 4, 1, 5]
- [4, 5, 2, 6]
所以返回 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>differences = [3,-4,5,1,-2], lower = -4, upper = 5
<b>输出：</b>4
<b>解释：</b>符合要求的隐藏数组为：
- [-3, 0, -4, 1, 2, 0]
- [-2, 1, -3, 2, 3, 1]
- [-1, 2, -2, 3, 4, 2]
- [0, 3, -1, 4, 5, 3]
所以返回 4 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>differences = [4,-7,2], lower = 3, upper = 6
<b>输出：</b>0
<b>解释：</b>没有符合要求的隐藏数组，所以返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == differences.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= differences[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= lower &lt;= upper &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 相邻差已给定，隐数组在平移意义下形状固定，合法起点必须使全程落在 $[\textit{lower},\textit{upper}]$。若枚举起点再模拟，值域可达 $10^5$ 量级以外的平移，且 $n$ 也大。
>
> 设首项为 $0$ 做前缀和，记最小、最大前缀为 $mi$、 $mx$。真实首项 $x$ 需满足 $\textit{lower}-mi\le x\le \textit{upper}-mx$，个数为区间长度与 $0$ 的较大者。
>
> 一遍扫描维护前缀极值即可。

由于数组 $\textit{differences}$ 已经确定，那么数组 $\textit{hidden}$ 的元素最大值与最小值之差也是固定的，我们只要确保差值不超过 $\textit{upper} - \textit{lower}$ 即可。

我们不妨假设数组 $\textit{hidden}$ 的第一个元素为 $0$，那么 $\textit{hidden}[i] = \textit{hidden}[i - 1] + \textit{differences}[i - 1]$，其中 $1 \leq i \leq n$。记数组 $\textit{hidden}$ 的最大值为 $mx$，最小值为 $mi$，如果 $mx - mi \leq \textit{upper} - \textit{lower}$，那么我们就可以构造出一个合法的 $\textit{hidden}$ 数组，可以构造的个数为 $\textit{upper} - \textit{lower} - (mx - mi) + 1$。否则，无法构造出合法的 $\textit{hidden}$ 数组，返回 $0$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{differences}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> The adjacent differences fix the hidden array up to a translation; the start must keep every value inside $[\textit{lower},\textit{upper}]$. Trying every start and replaying the differences is unnecessary.
>
> Build prefix sums from a dummy start of $0$ and record $mi$ and $mx$. A real start $x$ must satisfy $\textit{lower}-mi\le x\le \textit{upper}-mx$; the count is that length, or zero if empty.
>
> One pass maintains the prefix extrema.

Since the array $\textit{differences}$ is already determined, the difference between the maximum and minimum values of the elements in the array $\textit{hidden}$ is also fixed. We just need to ensure that this difference does not exceed $\textit{upper} - \textit{lower}$.

Let's assume the first element of the array $\textit{hidden}$ is $0$. Then, $\textit{hidden}[i] = \textit{hidden}[i - 1] + \textit{differences}[i - 1]$, where $1 \leq i \leq n$. Let the maximum value of the array $\textit{hidden}$ be $mx$ and the minimum value be $mi$. If $mx - mi \leq \textit{upper} - \textit{lower}$, then we can construct a valid $\textit{hidden}$ array. The number of possible constructions is $\textit{upper} - \textit{lower} - (mx - mi) + 1$. Otherwise, it is impossible to construct a valid $\textit{hidden}$ array, and we return $0$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{differences}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入差值数组 differences 与上下界 [lower, upper]"]) --> A["置首项参考值 x=0 与极值 mi=0、mx=0"]
    A --> B["遍历差值 d, 累加 x += d 并更新 mi 与 mx"]
    B --> C["计算真实首项合法区间宽度 upper - lower - (mx - mi) + 1"]
    C --> D["将结果与 0 取最大值截断负区间"]
    D --> Z(["返回符合要求的隐藏数组总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2145 Count the Hidden Sequences.js](./2145%20Count%20the%20Hidden%20Sequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-hidden-sequences/description/
 */

/**
 * @param {number[]} differences
 * @param {number} lower
 * @param {number} upper
 * @return {number}
 */
function numberOfArrays(differences, lower, upper) {
    let [x, mi, mx] = [
        0,
        0,
        0
    ];
    for (const d of differences){
        x += d;
        mi = Math.min(mi, x);
        mx = Math.max(mx, x);
    }
    return Math.max(0, upper - lower - (mx - mi) + 1);
}
```

### Go

> 源码：[2145 Count the Hidden Sequences.go](./2145%20Count%20the%20Hidden%20Sequences.go)

```go
// @desc see:https://leetcode.com/problems/count-the-hidden-sequences/description/

func numberOfArrays(differences []int, lower int, upper int) int {
	x, mi, mx := 0, 0, 0
	for _, d := range differences {
		x += d
		mi = min(mi, x)
		mx = max(mx, x)
	}
	return max(0, upper-lower-(mx-mi)+1)
}
```

### Rust

> 源码：[2145 Count the Hidden Sequences.rs](./2145%20Count%20the%20Hidden%20Sequences.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-hidden-sequences/description/

impl Solution {
    pub fn number_of_arrays(differences: Vec<i32>, lower: i32, upper: i32) -> i32 {
        let iter = differences.iter();
        let mut iter_2 = iter.clone();

        iter_2.next();

        let mut current = 0;
        let mut min = 0;
        let mut max = 0;
        let (chunks, remainder) = differences.as_chunks::<2>();

        for &[diff_1, diff_2] in chunks {
            current += diff_1;

            let left = current;

            current += diff_2;

            if current < left {
                min = min.min(current);
                max = max.max(left);
            } else {
                min = min.min(left);
                max = max.max(current);
            }
        }

        if let &[diff] = remainder {
            current += diff;

            if current < min {
                min = current;
            } else if current > max {
                max = current;
            }
        }

        let actual_range = max - min;
        let available_range = upper - lower;

        (available_range.cast_unsigned() + 1).saturating_sub(actual_range.cast_unsigned()) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2145](https://leetcode.cn/problems/count-the-hidden-sequences/description/) · [LeetCode #2145](https://leetcode.com/problems/count-the-hidden-sequences/description/)。
