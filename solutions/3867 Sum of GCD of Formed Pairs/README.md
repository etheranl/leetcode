# [3867. 数对的最大公约数之和 (Sum of GCD of Formed Pairs)](https://leetcode.cn/problems/sum-of-gcd-of-formed-pairs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`双指针`、`数论`、`排序`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-gcd-of-formed-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-gcd-of-formed-pairs/description/) | 源码：[JavaScript](./3867%20Sum%20of%20GCD%20of%20Formed%20Pairs.js) · [Go](./3867%20Sum%20of%20GCD%20of%20Formed%20Pairs.go) · [Rust](./3867%20Sum%20of%20GCD%20of%20Formed%20Pairs.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>构造一个数组 <code>prefixGcd</code>，其中对于每个下标&nbsp;<code>i</code>：</p>

<ul>
	<li>令 <code>mx<sub>i</sub> = max(nums[0], nums[1], ..., nums[i])</code>。</li>
	<li><code>prefixGcd[i] = gcd(nums[i], mx<sub>i</sub>)</code>。</li>
</ul>

<p>在构造 <code>prefixGcd</code> 之后：</p>

<ul>
	<li>将 <code>prefixGcd</code> 按 <strong>非递减</strong> 顺序排序。</li>
	<li>通过取 <strong>最小的未配对</strong> 元素和 <strong>最大的未配对</strong> 元素来形成数对。</li>
	<li>重复此过程，直到无法再形成更多数对。</li>
	<li>对于每个形成的数对，<strong>计算</strong> 两个元素的最大公约数&nbsp;<code>gcd</code>。</li>
	<li>如果 <code>n</code> 是奇数，<code>prefixGcd</code> 数组中的 <strong>中间</strong> 元素保持 <strong>未配对</strong> 状态，并应被忽略。</li>
</ul>

<p>返回一个整数，表示所有形成数对的 <strong>最大公约数之和</strong>。</p>
术语 <code>gcd(a, b)</code> 表示 <code>a</code> 和 <code>b</code> 的 <strong>最大公约数</strong>。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,6,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>构造 <code>prefixGcd</code>：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>nums[i]</code></th>
			<th style="border: 1px solid black;"><code>mx<sub>i</sub></code></th>
			<th style="border: 1px solid black;"><code>prefixGcd[i]</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;">6</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>

<p><code>prefixGcd = [2, 6, 2]</code>。排序后形成 <code>[2, 2, 6]</code>。</p>

<p>将最小和最大的元素配对：<code>gcd(2, 6) = 2</code>。剩下的中间元素 2 被忽略。因此，总和为 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,6,2,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>构造 <code>prefixGcd</code>：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>nums[i]</code></th>
			<th style="border: 1px solid black;"><code>mx<sub>i</sub></code></th>
			<th style="border: 1px solid black;"><code>prefixGcd[i]</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;">6</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">8</td>
			<td style="border: 1px solid black;">8</td>
			<td style="border: 1px solid black;">8</td>
		</tr>
	</tbody>
</table>

<p><code>prefixGcd = [3, 6, 2, 8]</code>。排序后形成 <code>[2, 3, 6, 8]</code>。</p>

<p>形成数对：<code>gcd(2, 8) = 2</code> 和 <code>gcd(3, 6) = 3</code>。因此，总和为 <code>2 + 3 = 5</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 先由前缀最大值构造 $\textit{prefixGcd}$，排序后最小与最大配对应的 $\gcd$ 之和。 $n \le 10^5$，按定义做即可。
>
> 前缀最大值可在一次扫描中维护，同时算 $\gcd(\textit{nums}[i],mx)$。
>
> 排序后第 $i$ 小与第 $i$ 大配对，奇数中间元丢弃。
>
> 配对次数为 $\lfloor n/2 \rfloor$。

根据题目描述模拟即可。

我们创建一个数组 $\textit{prefixGcd}$ 来存储每个下标 $i$ 的值。我们还维护一个变量 $mx$ 来记录当前的最大值。对于每个元素 $\textit{nums}[i]$，我们更新 $mx$ 并计算 $\textit{prefixGcd}[i]$ 的值。然后我们对 $\textit{prefixGcd}$ 进行排序，并计算数对的最大公约数之和。

时间复杂度 $O(n \log M + n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度，而 $M$ 是数组中整数的最大值。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Build $\textit{prefixGcd}$ from prefix maxima, sort, and sum $\gcd$ of min-max pairs. $n \le 10^5$, so follow the definition.
>
> A prefix maximum is maintained in one scan while computing $\gcd(\textit{nums}[i],mx)$.
>
> After sorting, pair the $i$-th smallest with the $i$-th largest; the middle element is dropped when $n$ is odd.
>
> There are $\lfloor n/2 \rfloor$ pairs.

We simulate according to the problem description.

We create an array $\textit{prefixGcd}$ to store the value for each index $i$. We also maintain a variable $mx$ to track the current maximum value. For each element $\textit{nums}[i]$, we update $mx$ and compute the value of $\textit{prefixGcd}[i]$. Then we sort $\textit{prefixGcd}$ and calculate the sum of GCDs of the formed pairs.

The time complexity is $O(n \log M + n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array and $M$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["遍历维护前缀最大值 mx，构造 prefixGcd[i] = gcd(x, mx)"]
    A --> B["将 prefixGcd 数组升序排序"]
    B --> C["双指针从两端向中间配对 i 与 n - 1 - i"]
    C --> D["累加每一对的最大公约数 gcd(prefixGcd[i], prefixGcd[n-1-i])"]
    D --> C
    C -->|"完成 floor(n/2) 对"| Z(["返回累加和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3867 Sum of GCD of Formed Pairs.js](./3867%20Sum%20of%20GCD%20of%20Formed%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-gcd-of-formed-pairs/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function gcdSum(nums) {
    const n = nums.length;
    const prefixGcd = new Array(n);
    let mx = 0;
    for(let i = 0; i < n; i++){
        const x = nums[i];
        mx = Math.max(mx, x);
        prefixGcd[i] = gcd(x, mx);
    }
    prefixGcd.sort((a, b)=>a - b);
    let ans = 0;
    for(let i = 0; i < n >> 1; i++){
        ans += gcd(prefixGcd[i], prefixGcd[n - i - 1]);
    }
    return ans;
}
function gcd(a, b) {
    while(b !== 0){
        const t = a % b;
        a = b;
        b = t;
    }
    return a;
}
```

### Go

> 源码：[3867 Sum of GCD of Formed Pairs.go](./3867%20Sum%20of%20GCD%20of%20Formed%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-gcd-of-formed-pairs/description/

func gcdSum(nums []int) int64 {
	n := len(nums)
	prefixGcd := make([]int, n)
	mx := 0

	for i, x := range nums {
		if x > mx {
			mx = x
		}
		prefixGcd[i] = gcd(x, mx)
	}

	sort.Ints(prefixGcd)

	var ans int64
	for i := 0; i < n/2; i++ {
		ans += int64(gcd(prefixGcd[i], prefixGcd[n-i-1]))
	}

	return ans
}

func gcd(a, b int) int {
	for b != 0 {
		a, b = b, a%b
	}
	return a
}
```

### Rust

> 源码：[3867 Sum of GCD of Formed Pairs.rs](./3867%20Sum%20of%20GCD%20of%20Formed%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-gcd-of-formed-pairs/description/

use std::num::NonZero;

impl Solution {
    fn gcd(mut x: u32, mut y: NonZero<u32>) -> NonZero<u32> {
        loop {
            if let Some(z) = NonZero::new(x % y) {
                (x, y) = (y.get(), z);
            } else {
                return y;
            }
        }
    }

    pub fn gcd_sum(nums: Vec<i32>) -> i64 {
        let mut max = 0;

        let mut prefix_grid = nums
            .into_iter()
            .map(|num| {
                let num = NonZero::new(num.cast_unsigned()).unwrap();

                max = max.max(num.get());

                Self::gcd(max, num)
            })
            .collect::<Vec<_>>();

        prefix_grid.sort_unstable();

        let n = prefix_grid.len();
        let (left, right) = prefix_grid.split_at(n / 2);

        left.iter()
            .zip(right.iter().rev())
            .fold(0, |result, (&x, &y)| result + i64::from(Self::gcd(x.get(), y).get()))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3867](https://leetcode.cn/problems/sum-of-gcd-of-formed-pairs/description/) · [LeetCode #3867](https://leetcode.com/problems/sum-of-gcd-of-formed-pairs/description/)。
