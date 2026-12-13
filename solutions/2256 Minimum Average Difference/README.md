# [2256. 最小平均差 (Minimum Average Difference)](https://leetcode.cn/problems/minimum-average-difference/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-average-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-average-difference/description/) | 源码：[JavaScript](./2256%20Minimum%20Average%20Difference.js) · [Go](./2256%20Minimum%20Average%20Difference.go) · [Rust](./2256%20Minimum%20Average%20Difference.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>下标 <code>i</code>&nbsp;处的 <strong>平均差</strong>&nbsp;指的是 <code>nums</code>&nbsp;中 <strong>前</strong>&nbsp;<code>i + 1</code>&nbsp;个元素平均值和 <strong>后</strong>&nbsp;<code>n - i - 1</code>&nbsp;个元素平均值的 <strong>绝对差</strong>&nbsp;。两个平均值都需要 <strong>向下取整</strong>&nbsp;到最近的整数。</p>

<p>请你返回产生 <strong>最小平均差</strong>&nbsp;的下标。如果有多个下标最小平均差相等，请你返回 <strong>最小</strong>&nbsp;的一个下标。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>两个数的<strong>&nbsp;绝对差</strong>&nbsp;是两者差的绝对值。</li>
	<li>&nbsp;<code>n</code>&nbsp;个元素的平均值是 <code>n</code>&nbsp;个元素之 <strong>和</strong>&nbsp;除以（整数除法）&nbsp;<code>n</code>&nbsp;。</li>
	<li><code>0</code>&nbsp;个元素的平均值视为&nbsp;<code>0</code>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [2,5,3,9,5,3]
<b>输出：</b>3
<strong>解释：</strong>
- 下标 0 处的平均差为：|2 / 1 - (5 + 3 + 9 + 5 + 3) / 5| = |2 / 1 - 25 / 5| = |2 - 5| = 3 。
- 下标 1 处的平均差为：|(2 + 5) / 2 - (3 + 9 + 5 + 3) / 4| = |7 / 2 - 20 / 4| = |3 - 5| = 2 。
- 下标 2 处的平均差为：|(2 + 5 + 3) / 3 - (9 + 5 + 3) / 3| = |10 / 3 - 17 / 3| = |3 - 5| = 2 。
- 下标 3 处的平均差为：|(2 + 5 + 3 + 9) / 4 - (5 + 3) / 2| = |19 / 4 - 8 / 2| = |4 - 4| = 0 。 
- 下标 4 处的平均差为：|(2 + 5 + 3 + 9 + 5) / 5 - 3 / 1| = |24 / 5 - 3 / 1| = |4 - 3| = 1 。
- 下标 5 处的平均差为：|(2 + 5 + 3 + 9 + 5 + 3) / 6 - 0| = |27 / 6 - 0| = |4 - 0| = 4 。
下标 3 处的平均差为最小平均差，所以返回 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [0]
<b>输出：</b>0
<strong>解释：</strong>
唯一的下标是 0 ，所以我们返回 0 。
下标 0 处的平均差为：|0 / 1 - 0| = |0 - 0| = 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 对每个分割点求左右两段整数平均值之差的绝对值，取最小者的最左下标。 $n \le 10^5$，每点重新求和不可行。左右和可以一边扫描一边维护。
>
> 先记下总和 $\textit{suf}$，从左往右把 $x$ 加入 $\textit{pre}$ 并从 $\textit{suf}$ 减去。左段长度为 $i+1$，右段为空时平均视为 $0$。记下差值最小的下标。

我们直接遍历数组 $\textit{nums}$，对于每个下标 $i$，维护前 $i + 1$ 个元素的和 $\textit{pre}$ 和后 $n - i - 1$ 个元素的和 $\textit{suf}$，计算平均差的绝对值 $t$，如果 $t$ 小于当前最小值 $mi$，则更新答案 $\textit{ans} = i$ 和最小值 $mi = t$。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Traverse

> **Thinking**
>
> For each split, compare the integer averages of the two sides and take the leftmost minimum. $n \le 10^5$ forbids summing from scratch. Both side sums can be maintained while scanning.
>
> Start with total $\textit{suf}$, move $x$ into $\textit{pre}$, and treat an empty right side as average $0$. Record the index of the smallest absolute difference.

We directly traverse the array $\textit{nums}$. For each index $i$, we maintain the sum of the first $i+1$ elements $\textit{pre}$ and the sum of the last $n-i-1$ elements $\textit{suf}$. We calculate the absolute difference of the average of the first $i+1$ elements and the average of the last $n-i-1$ elements, denoted as $t$. If $t$ is less than the current minimum value $mi$, we update the answer $\textit{ans}=i$ and the minimum value $mi=t$.

After the traversal, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["先求总和 suf 并置 pre = 0"]
    A --> B["遍历下标 i = 0..n-1"]
    B --> C["pre 加上 nums[i]，suf 减去 nums[i]"]
    C --> D["算左右整除均值之差（右空取 0）"]
    D --> E["若差值更小则更新最优下标"]
    E --> B
    B -->|"遍历结束"| Z(["返回最小平均差下标"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2256 Minimum Average Difference.js](./2256%20Minimum%20Average%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-average-difference/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumAverageDifference(nums) {
    const n = nums.length;
    let pre = 0;
    let suf = nums.reduce((a, b)=>a + b);
    let ans = 0;
    let mi = suf;
    for(let i = 0; i < n; ++i){
        pre += nums[i];
        suf -= nums[i];
        const a = Math.floor(pre / (i + 1));
        const b = n - i - 1 === 0 ? 0 : Math.floor(suf / (n - i - 1));
        const t = Math.abs(a - b);
        if (t < mi) {
            ans = i;
            mi = t;
        }
    }
    return ans;
}
```

### Go

> 源码：[2256 Minimum Average Difference.go](./2256%20Minimum%20Average%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/minimum-average-difference/description/

func minimumAverageDifference(nums []int) (ans int) {
	n := len(nums)
	pre, suf := 0, 0
	for _, x := range nums {
		suf += x
	}
	mi := suf
	for i, x := range nums {
		pre += x
		suf -= x
		a := pre / (i + 1)
		b := 0
		if n-i-1 != 0 {
			b = suf / (n - i - 1)
		}
		if t := abs(a - b); t < mi {
			ans = i
			mi = t
		}
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2256 Minimum Average Difference.rs](./2256%20Minimum%20Average%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-average-difference/description/

impl Solution {
    pub fn minimum_average_difference(nums: Vec<i32>) -> i32 {
        let mut left_sum = 0;
        let mut left_count = 0;
        let mut right_sum = nums.iter().fold(0_u64, |sum, &x| sum + u64::from(x.cast_unsigned()));
        let mut right_count = nums.len() as u64;
        let mut min_diff = u64::MAX;
        let mut min_diff_index = 0;

        for num in nums {
            let num = u64::from(num.cast_unsigned());

            left_count += 1;
            right_count -= 1;
            left_sum += num;
            right_sum -= num;

            let left_average = left_sum / left_count;
            let right_average = right_sum.checked_div(right_count).unwrap_or(0);

            let diff = left_average.abs_diff(right_average);

            if diff < min_diff {
                min_diff = diff;
                min_diff_index = left_count;

                if diff == 0 {
                    break;
                }
            }
        }

        (min_diff_index - 1) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2256](https://leetcode.cn/problems/minimum-average-difference/description/) · [LeetCode #2256](https://leetcode.com/problems/minimum-average-difference/description/)。
