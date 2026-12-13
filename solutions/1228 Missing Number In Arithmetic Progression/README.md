# [1228. 等差数列中缺失的数字 (Missing Number In Arithmetic Progression) 🔒](https://leetcode.cn/problems/missing-number-in-arithmetic-progression/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/missing-number-in-arithmetic-progression/description/) · [LeetCode 英文题面](https://leetcode.com/problems/missing-number-in-arithmetic-progression/description/) | 源码：[JavaScript](./1228%20Missing%20Number%20In%20Arithmetic%20Progression.js) · [Go](./1228%20Missing%20Number%20In%20Arithmetic%20Progression.go) · [Rust](./1228%20Missing%20Number%20In%20Arithmetic%20Progression.rs)

## 题目描述

<p>在某个数组&nbsp;<code>arr</code>&nbsp;中，值符合等差数列的数值规律：在&nbsp;<code>0 &lt;= i &lt; arr.length - 1</code>&nbsp;的前提下，<code>arr[i+1] - arr[i]</code>&nbsp;的值都相等。</p>

<p>我们会从该数组中删除一个 <strong>既不是第一个 </strong>也<strong>&nbsp;不是最后一个的值</strong>，得到一个新的数组&nbsp;&nbsp;<code>arr</code>。</p>

<p>给你这个缺值的数组&nbsp;<code>arr</code>，返回 <em>被删除的那个数</em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [5,7,11,13]
<strong>输出：</strong>9
<strong>解释：</strong>原来的数组是 [5,7,<strong>9</strong>,11,13]。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [15,13,12]
<strong>输出：</strong>14
<strong>解释：</strong>原来的数组是 [15,<strong>14</strong>,13,12]。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= arr.length &lt;= 1000</code></li>
	<li><code>0 &lt;= arr[i] &lt;= 10<sup>5</sup></code></li>
	<li>给定的数组 <strong>保证</strong> 是一个有效的数组。</li>
</ul>

## 解题思路（中文）

### 方法一：等差数列求和公式

> **思考**
>
> 数组由等差数列删去一项得到， $n \le 1000$。完整数列有 $n+1$ 项，首末项已知，其和可由求和公式写出；与当前数组元素和之差即缺失项。一次求和即可，不必先求公差。

等差数列求和公式为 $\frac{(a_1 + a_n)n}{2}$，其中 $n$ 为等差数列的项数，等差数列的首项为 $a_1$，末项为 $a_n$。

因为题目中给出的数组是一个等差数列，且缺失了一个数，所以数组的项数为 $n + 1$，首项为 $a_1$，末项为 $a_n$，则数组的和为 $\frac{(a_1 + a_n)(n + 1)}{2}$。

因此，缺失的数为 $\frac{(a_1 + a_n)(n + 1)}{2} - \sum_{i = 0}^n a_i$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Arithmetic Series Sum Formula

> **Thinking**
>
> The array is an arithmetic progression with one term removed, $n \le 1000$. The full sequence has $n+1$ terms and known endpoints, so its sum follows the closed formula; subtracting the array sum yields the missing term. One summation suffices; we never compute the common difference.

The sum formula for an arithmetic series is $\frac{(a_1 + a_n)n}{2}$, where $n$ is the number of terms in the arithmetic series, the first term is $a_1$, and the last term is $a_n$.

Since the array given in the problem is an arithmetic series with one missing number, the number of terms in the array is $n + 1$, the first term is $a_1$, and the last term is $a_n$. Therefore, the sum of the array is $\frac{(a_1 + a_n)(n + 1)}{2}$.

Thus, the missing number is $\frac{(a_1 + a_n)(n + 1)}{2} - \sum_{i = 0}^n a_i$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入缺项等差数组 arr"]) --> A["按 n+1 项套用首末项求和公式得完整和 x"]
    A --> B["累加数组现有元素总和 y"]
    B --> C["计算差值 x - y"]
    C --> Z(["返回缺失的数字"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1228 Missing Number In Arithmetic Progression.js](./1228%20Missing%20Number%20In%20Arithmetic%20Progression.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/missing-number-in-arithmetic-progression/description/
 */

function missingNumber(arr) {
    const x = (arr[0] + arr.at(-1)) * (arr.length + 1) >> 1;
    const y = arr.reduce((acc, cur)=>acc + cur, 0);
    return x - y;
}
```

### Go

> 源码：[1228 Missing Number In Arithmetic Progression.go](./1228%20Missing%20Number%20In%20Arithmetic%20Progression.go)

```go
// @desc see:https://leetcode.com/problems/missing-number-in-arithmetic-progression/description/

func missingNumber(arr []int) int {
	n := len(arr)
	x := (arr[0] + arr[n-1]) * (n + 1) / 2
	y := 0
	for _, v := range arr {
		y += v
	}
	return x - y
}
```

### Rust

> 源码：[1228 Missing Number In Arithmetic Progression.rs](./1228%20Missing%20Number%20In%20Arithmetic%20Progression.rs)

```rust
// @desc see:https://leetcode.com/problems/missing-number-in-arithmetic-progression/description/

impl Solution {
    pub fn missing_number(arr: Vec<i32>) -> i32 {
        let n = arr.len();
        let delta = (arr[n - 1] - arr[0]) / n as i32;
        for i in 1..n {
            let v = arr[0] + delta * i as i32;
            if arr[i] != v {
                return v;
            }
        }
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1228](https://leetcode.cn/problems/missing-number-in-arithmetic-progression/description/) · [LeetCode #1228](https://leetcode.com/problems/missing-number-in-arithmetic-progression/description/)。
