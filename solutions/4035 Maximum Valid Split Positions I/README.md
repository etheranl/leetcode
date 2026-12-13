# [4035. 最多有效分割位置 I (Maximum Valid Split Positions I)](https://leetcode.cn/problems/maximum-valid-split-positions-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`枚举`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-valid-split-positions-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-valid-split-positions-i/description/) | 源码：[JavaScript](./4035%20Maximum%20Valid%20Split%20Positions%20I.js) · [Go](./4035%20Maximum%20Valid%20Split%20Positions%20I.go) · [Rust](./4035%20Maximum%20Valid%20Split%20Positions%20I.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>你可以从 <code>nums</code> 中移除&nbsp;<strong>至多一个&nbsp;</strong>元素。记 <code>arr</code> 为按原始顺序保留其余元素后得到的数组，<code>m</code> 为其长度。</p>

<p>如果 <code>arr</code> 的&nbsp;<strong>分割位置</strong> <code>i</code> 满足以下条件，则称其为&nbsp;<strong>有效的&nbsp;</strong>：</p>

<ul>
	<li><code>0 &lt;= i &lt; m - 1</code>，且</li>
	<li><code>gcd(arr[0..i]) == gcd(arr[i + 1..m - 1])</code>。</li>
</ul>

<p>长度为 1 的数组没有有效的分割位置。</p>

<p><code>arr</code> 的&nbsp;<strong>得分&nbsp;</strong>是其有效分割位置的数量。</p>

<p>返回 <code>arr</code> 的&nbsp;<strong>最大可能得分&nbsp;</strong>。</p>

<p>在这里，<code>gcd(a)</code> 表示数组 <code>a</code> 中所有元素的最大公约数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [10,30,15,10]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>一种最优解是移除 <code>nums[2] = 15</code>。此时 <code>arr = [10, 30, 10]</code>。</p>

<p>分割位置如下：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse; text-align:center;">
	<tbody>
		<tr>
			<th>分割位置 <code>i</code></th>
			<th><code>gcd(arr[0..i])</code></th>
			<th><code>gcd(arr[i + 1..m - 1])</code></th>
		</tr>
		<tr>
			<td>0</td>
			<td>10</td>
			<td>10</td>
		</tr>
		<tr>
			<td>1</td>
			<td>10</td>
			<td>10</td>
		</tr>
	</tbody>
</table>

<p>所有分割位置都是有效的。因此，答案为 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,10,14]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>一种最优解是不移除任何元素。此时 <code>arr = [2, 10, 14]</code>。</p>

<p>分割位置如下：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse; text-align:center;">
	<tbody>
		<tr>
			<th>分割位置 <code>i</code></th>
			<th><code>gcd(arr[0..i])</code></th>
			<th><code>gcd(arr[i + 1..m - 1])</code></th>
		</tr>
		<tr>
			<td>0</td>
			<td>2</td>
			<td>2</td>
		</tr>
		<tr>
			<td>1</td>
			<td>2</td>
			<td>14</td>
		</tr>
	</tbody>
</table>

<p>只有下标 0 处的分割位置是有效的。因此，答案为 1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>唯一拥有分割位置的剩余数组是 <code>arr = [2, 4]</code>。</p>

<p>分割位置如下：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse; text-align:center;">
	<tbody>
		<tr>
			<th>分割位置 <code>i</code></th>
			<th><code>gcd(arr[0..i])</code></th>
			<th><code>gcd(arr[i + 1..m - 1])</code></th>
		</tr>
		<tr>
			<td>0</td>
			<td>2</td>
			<td>4</td>
		</tr>
	</tbody>
</table>

<p>没有有效的分割位置。因此，答案为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举删除位置 + 前后缀 GCD

> **思考**
>
> 分割位置 $i$ 有效当且仅当左侧前缀 GCD 等于右侧后缀 GCD。 $n\le 1000$，若再对 GCD 链做精细的删除分析并无必要。
>
> 枚举被删除的下标（以及一个都不删），对得到的数组预处理前缀、后缀 GCD，统计相等的分割点，取所有情形的最大值。
>
> 单次计分为 $O(n \log M)$，总时间 $O(n^2 \log M)$ 可以接受。

由于数组长度 $n \leq 1000$，我们可以枚举被移除元素的下标（包括不移除任何元素的情况），得到数组 $\textit{arr}$，再统计 $\textit{arr}$ 的得分，取所有情况的最大值。

对于长度为 $m$ 的数组 $\textit{arr}$，我们预处理出前缀 GCD 数组 $\textit{pre}$ 和后缀 GCD 数组 $\textit{suf}$，其中 $\textit{pre}[i] = \gcd(\textit{arr}[0..i])$， $\textit{suf}[i] = \gcd(\textit{arr}[i..m - 1])$。那么分割位置 $i$ 有效当且仅当 $\textit{pre}[i] = \textit{suf}[i + 1]$，统计满足条件的下标个数即为 $\textit{arr}$ 的得分。

时间复杂度 $O(n^2 \log M)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Enumerate the Removed Index + Prefix and Suffix GCD

> **Thinking**
>
> Split $i$ is valid if and only if the prefix GCD on the left equals the suffix GCD on the right. For $n\le 1000$ we need not analyse how a deletion perturbs the GCD chain.
>
> Enumerate the deleted index (and the case of deleting nothing), build prefix and suffix GCDs of the remaining array, count equal splits, and keep the maximum.
>
> One scoring pass is $O(n \log M)$, so the total $O(n^2 \log M)$ time is acceptable.

Since the array length satisfies $n \leq 1000$, we can enumerate the index of the removed element (including the case where nothing is removed) to obtain the array $\textit{arr}$, compute the score of $\textit{arr}$, and take the maximum over all cases.

For an array $\textit{arr}$ of length $m$, we precompute the prefix GCD array $\textit{pre}$ and the suffix GCD array $\textit{suf}$, where $\textit{pre}[i] = \gcd(\textit{arr}[0..i])$ and $\textit{suf}[i] = \gcd(\textit{arr}[i..m - 1])$. A split position $i$ is valid if and only if $\textit{pre}[i] = \textit{suf}[i + 1]$, so the score of $\textit{arr}$ is the number of indices satisfying this condition.

The time complexity is $O(n^2 \log M)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the maximum value in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["定义函数 calc: 求前后缀 GCD 并统计相等分割"]
    A --> B["先计算不删除任何元素的基准分割数 ans"]
    B --> C["循环枚举被删除的下标 i 从 0 到 n-1"]
    C --> D["构造剔除第 i 个元素后的新数组 arr"]
    D --> E["调用 calc(arr) 更新最大分割数 ans"]
    E --> F{"是否枚举完所有下标?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回最多有效分割位置数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4035 Maximum Valid Split Positions I.js](./4035%20Maximum%20Valid%20Split%20Positions%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-valid-split-positions-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxValidSplits(nums) {
    const n = nums.length;
    const gcd = (a, b)=>b === 0 ? a : gcd(b, a % b);
    const calc = (arr)=>{
        const m = arr.length;
        const pre = Array(m).fill(0);
        const suf = Array(m).fill(0);
        pre[0] = arr[0];
        for(let i = 1; i < m; ++i){
            pre[i] = gcd(pre[i - 1], arr[i]);
        }
        suf[m - 1] = arr[m - 1];
        for(let i = m - 2; i >= 0; --i){
            suf[i] = gcd(suf[i + 1], arr[i]);
        }
        let ans = 0;
        for(let i = 0; i < m - 1; ++i){
            if (pre[i] === suf[i + 1]) {
                ++ans;
            }
        }
        return ans;
    };
    let ans = 0;
    for(let del = -1; del < n; ++del){
        const arr = [];
        for(let i = 0; i < n; ++i){
            if (i !== del) {
                arr.push(nums[i]);
            }
        }
        ans = Math.max(ans, calc(arr));
    }
    return ans;
}
```

### Go

> 源码：[4035 Maximum Valid Split Positions I.go](./4035%20Maximum%20Valid%20Split%20Positions%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximum-valid-split-positions-i/description/

func maxValidSplits(nums []int) int {
	n := len(nums)
	calc := func(arr []int) int {
		m := len(arr)
		pre := make([]int, m)
		suf := make([]int, m)
		pre[0] = arr[0]
		for i := 1; i < m; i++ {
			pre[i] = gcd(pre[i-1], arr[i])
		}
		suf[m-1] = arr[m-1]
		for i := m - 2; i >= 0; i-- {
			suf[i] = gcd(suf[i+1], arr[i])
		}
		ans := 0
		for i := 0; i < m-1; i++ {
			if pre[i] == suf[i+1] {
				ans++
			}
		}
		return ans
	}
	ans := 0
	for del := -1; del < n; del++ {
		arr := make([]int, 0, n)
		for i, x := range nums {
			if i != del {
				arr = append(arr, x)
			}
		}
		ans = max(ans, calc(arr))
	}
	return ans
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[4035 Maximum Valid Split Positions I.rs](./4035%20Maximum%20Valid%20Split%20Positions%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-valid-split-positions-i/description/

impl Solution {
    fn gcd(mut a: i32, mut b: i32) -> i32 {
        while b != 0 {
            let t = a % b;
            a = b;
            b = t;
        }
        a
    }

    fn calc(arr: &[i32]) -> i32 {
        let m = arr.len();
        if m < 2 {
            return 0;
        }
        let mut pre = vec![0; m];
        let mut suf = vec![0; m];
        pre[0] = arr[0];
        for i in 1..m {
            pre[i] = Self::gcd(pre[i - 1], arr[i]);
        }
        suf[m - 1] = arr[m - 1];
        for i in (0..m - 1).rev() {
            suf[i] = Self::gcd(suf[i + 1], arr[i]);
        }
        let mut ans = 0;
        for i in 0..m - 1 {
            if pre[i] == suf[i + 1] {
                ans += 1;
            }
        }
        ans
    }

    pub fn max_valid_splits(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = Self::calc(&nums);
        let mut arr = Vec::with_capacity(n);
        for del in 0..n {
            arr.clear();
            for (i, &x) in nums.iter().enumerate() {
                if i != del {
                    arr.push(x);
                }
            }
            ans = ans.max(Self::calc(&arr));
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4035](https://leetcode.cn/problems/maximum-valid-split-positions-i/description/) · [LeetCode #4035](https://leetcode.com/problems/maximum-valid-split-positions-i/description/)。
