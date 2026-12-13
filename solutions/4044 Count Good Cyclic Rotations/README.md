# [4044. 统计好循环移位的数量 (Count Good Cyclic Rotations)](https://leetcode.cn/problems/count-good-cyclic-rotations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-good-cyclic-rotations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-good-cyclic-rotations/description/) | 源码：[JavaScript](./4044%20Count%20Good%20Cyclic%20Rotations.js) · [Go](./4044%20Count%20Good%20Cyclic%20Rotations.go) · [Rust](./4044%20Count%20Good%20Cyclic%20Rotations.rs)

## 题目描述

<p>给你一个长度为偶数 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p><code>nums</code> 的一次&nbsp;<strong>循环移位&nbsp;</strong>可以通过以下方式得到：选择 <code>nums</code> 的一个长度在 0 到 <code>n - 1</code>（包含两端）之间的&nbsp;<strong>前缀&nbsp;</strong>，并将其移动到数组末尾，同时保持所有元素的相对顺序不变。</p>

<p>如果一次循环移位后的数组中，前 <code>n / 2</code> 个元素之和&nbsp;<strong>严格大于</strong>&nbsp;后 <code>n / 2</code> 个元素之和，则称该循环移位是&nbsp;<strong>好循环移位&nbsp;</strong>。</p>

<p>返回 <code>nums</code>&nbsp;中好循环移位的数量。</p>

<p>数组的<strong>&nbsp;前缀</strong>&nbsp;是指从数组开头开始，并延伸到数组中某个位置的子数组。</p>

<p><strong>子数组&nbsp;</strong>是数组中一段连续的元素序列，可以为空。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4,5,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 的所有循环移位如下：</p>

<table>
	<thead>
		<tr>
			<th style="text-align: center; padding: 6px 12px;">循环移位</th>
			<th style="text-align: center; padding: 6px 12px;">前 <code>n / 2</code> 个元素之和</th>
			<th style="text-align: center; padding: 6px 12px;">后 <code>n / 2</code> 个元素之和</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align: center; padding: 6px 12px;"><code>[1, 2, 3, 4, 5, 6]</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>1 + 2 + 3 = 6</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>4 + 5 + 6 = 15</code></td>
		</tr>
		<tr>
			<td style="text-align: center; padding: 6px 12px;"><code>[2, 3, 4, 5, 6, 1]</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>2 + 3 + 4 = 9</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>5 + 6 + 1 = 12</code></td>
		</tr>
		<tr>
			<td style="text-align: center; padding: 6px 12px;"><code>[3, 4, 5, 6, 1, 2]</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>3 + 4 + 5 = 12</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>6 + 1 + 2 = 9</code></td>
		</tr>
		<tr>
			<td style="text-align: center; padding: 6px 12px;"><code>[4, 5, 6, 1, 2, 3]</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>4 + 5 + 6 = 15</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>1 + 2 + 3 = 6</code></td>
		</tr>
		<tr>
			<td style="text-align: center; padding: 6px 12px;"><code>[5, 6, 1, 2, 3, 4]</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>5 + 6 + 1 = 12</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>2 + 3 + 4 = 9</code></td>
		</tr>
		<tr>
			<td style="text-align: center; padding: 6px 12px;"><code>[6, 1, 2, 3, 4, 5]</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>6 + 1 + 2 = 9</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>3 + 4 + 5 = 12</code></td>
		</tr>
	</tbody>
</table>

<p>共有 3 种循环移位满足前半部分元素之和大于后半部分元素之和。因此，答案为 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 的所有循环移位如下：</p>

<table>
	<thead>
		<tr>
			<th style="text-align: center; padding: 6px 12px;">循环移位</th>
			<th style="text-align: center; padding: 6px 12px;">前 <code>n / 2</code> 个元素之和</th>
			<th style="text-align: center; padding: 6px 12px;">后 <code>n / 2</code> 个元素之和</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align: center; padding: 6px 12px;"><code>[1, 2, 1, 2]</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>1 + 2 = 3</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>1 + 2 = 3</code></td>
		</tr>
		<tr>
			<td style="text-align: center; padding: 6px 12px;"><code>[2, 1, 2, 1]</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>2 + 1 = 3</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>2 + 1 = 3</code></td>
		</tr>
		<tr>
			<td style="text-align: center; padding: 6px 12px;"><code>[1, 2, 1, 2]</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>1 + 2 = 3</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>1 + 2 = 3</code></td>
		</tr>
		<tr>
			<td style="text-align: center; padding: 6px 12px;"><code>[2, 1, 2, 1]</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>2 + 1 = 3</code></td>
			<td style="text-align: center; padding: 6px 12px;"><code>2 + 1 = 3</code></td>
		</tr>
	</tbody>
</table>

<p>对于每一种循环移位，前半部分和后半部分的元素之和都相等，因此不存在好循环移位。因此，答案为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>n</code> 为偶数。</li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 一次旋转是否「好」只取决于前半和是否严格大于后半和。每次重新求和是平方级的。
>
> 左旋一位时，前半失去 $\textit{nums}[i]$、得到 $\textit{nums}[(i+m)\bmod n]$，后半恰好相反，因而两个半区和都可以 $O(1)$ 更新。
>
> 从原数组出发旋转 $n$ 次，统计 $l>r$ 的次数即可。

记数组长度为 $n$， $m = n / 2$。我们先计算原数组前 $m$ 个元素之和 $l$ 以及后 $m$ 个元素之和 $r$。若 $l > r$，则将答案加 $1$。

接下来从原数组出发，依次循环左移一位，共进行 $n - 1$ 次。第 $i$ 次左移时（ $i$ 从 $0$ 开始），前半部分失去 $\textit{nums}[i]$、得到 $\textit{nums}[(i + m) \bmod n]$，后半部分恰好相反。据此 $O(1)$ 更新 $l$ 和 $r$，若 $l > r$ 则答案加 $1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> A rotation is good only when the first half-sum is strictly larger than the second. Resumming both halves every time would be quadratic.
>
> A left shift drops $\textit{nums}[i]$ from the first half and receives $\textit{nums}[(i+m)\bmod n]$; the second half does the opposite. Both sums therefore update in $O(1)$.
>
> Starting from the original array we rotate $n$ times and count how often $l>r$.

Let $n$ be the length of the array and $m = n / 2$. First compute the sum $l$ of the first $m$ elements of the original array and the sum $r$ of the last $m$ elements. If $l > r$, increment the answer by $1$.

Then start from the original array and cyclically shift it left by one position, $n - 1$ times in total. On the $i$-th shift ($i$ starts from $0$), the first half loses $\textit{nums}[i]$ and gains $\textit{nums}[(i + m) \bmod n]$, while the second half does the opposite. Update $l$ and $r$ in $O(1)$ time, and increment the answer whenever $l > r$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入偶数长度数组 nums"]) --> A["计算原前半和 l 与后半和 r, 判 l 大于 r 初始化 ans"]
    A --> B["循环向右推进左旋边界 i"]
    B --> C["从 l 减去 nums[i] 并加上新进入前半元素"]
    C --> D["同步反向增减更新后半和 r"]
    D --> E{"l 严格大于 r?"}
    E -->|"是"| F["好循环移位计数 ans 加 1"]
    E -->|"否"| B
    F --> Z(["返回好循环移位总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4044 Count Good Cyclic Rotations.js](./4044%20Count%20Good%20Cyclic%20Rotations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-good-cyclic-rotations/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countGoodRotations(nums) {
    const n = nums.length;
    const m = Math.floor(n / 2);
    let l = 0, r = 0;
    for(let i = 0; i < m; i++){
        l += nums[i];
    }
    for(let i = m; i < n; i++){
        r += nums[i];
    }
    let ans = l > r ? 1 : 0;
    for(let i = 0; i < n - 1; i++){
        l -= nums[i];
        r += nums[i];
        l += nums[(i + m) % n];
        r -= nums[(i + m) % n];
        ans += l > r ? 1 : 0;
    }
    return ans;
}
```

### Go

> 源码：[4044 Count Good Cyclic Rotations.go](./4044%20Count%20Good%20Cyclic%20Rotations.go)

```go
// @desc see:https://leetcode.com/problems/count-good-cyclic-rotations/description/

func countGoodRotations(nums []int) int {
	n := len(nums)
	m := n / 2

	var l, r int64
	for i := 0; i < m; i++ {
		l += int64(nums[i])
	}
	for i := m; i < n; i++ {
		r += int64(nums[i])
	}

	ans := 0
	if l > r {
		ans++
	}

	for i := 0; i < n-1; i++ {
		l -= int64(nums[i])
		r += int64(nums[i])
		l += int64(nums[(i+m)%n])
		r -= int64(nums[(i+m)%n])
		if l > r {
			ans++
		}
	}

	return ans
}
```

### Rust

> 源码：[4044 Count Good Cyclic Rotations.rs](./4044%20Count%20Good%20Cyclic%20Rotations.rs)

```rust
// @desc see:https://leetcode.com/problems/count-good-cyclic-rotations/description/

impl Solution {
    pub fn count_good_rotations(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let m = n / 2;
        let mut l: i64 = nums[..m].iter().map(|&x| x as i64).sum();
        let mut r: i64 = nums[m..].iter().map(|&x| x as i64).sum();

        let mut ans = if l > r { 1 } else { 0 };
        for i in 0..n - 1 {
            let out_left = nums[i] as i64;
            let into_left = nums[(i + m) % n] as i64;
            l -= out_left;
            r += out_left;
            l += into_left;
            r -= into_left;
            if l > r {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4044](https://leetcode.cn/problems/count-good-cyclic-rotations/description/) · [LeetCode #4044](https://leetcode.com/problems/count-good-cyclic-rotations/description/)。
