# [3886. 可排序整数求和 (Sum of Sortable Integers)](https://leetcode.cn/problems/sum-of-sortable-integers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-sortable-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-sortable-integers/description/) | 源码：[JavaScript](./3886%20Sum%20of%20Sortable%20Integers.js) · [Go](./3886%20Sum%20of%20Sortable%20Integers.go) · [Rust](./3886%20Sum%20of%20Sortable%20Integers.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>如果一个整数 <code>k</code> 满足以下条件，则称其为 <strong>可排序整数</strong>：<code>k</code> 是 <code>n</code> 的&nbsp;<strong>因数</strong>，且可以通过依次执行以下操作将 <code>nums</code> 排序为<strong>&nbsp;非递减顺序</strong>：</p>

<ul>
	<li>将 <code>nums</code> 划分为长度为 <code>k</code> 的<strong>&nbsp;连续子数组</strong>。</li>
	<li><strong>独立地对每个子数组进行循环移动</strong>（左移或右移任意次数）。</li>
</ul>

<p>返回所有可能的可排序整数 <code>k</code> 的和。</p>
<strong>子数组</strong>&nbsp;是数组中的一个连续、非空元素序列。

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong>​​​​​​​</p>

<ul>
	<li>对于 <code>n = 3</code>，可能的因数是 1 和 3。</li>
	<li>对于 <code>k = 1</code>：每个子数组都只有一个元素。无法通过移动使数组排序。</li>
	<li>对于 <code>k = 3</code>：单个子数组 <code>[3, 1, 2]</code> 可以通过左移一次得到 <code>[1, 2, 3]</code>，从而将数组排序。</li>
	<li>只有 <code>k = 3</code> 可排序，因此答案是 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7,6,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>n = 3</code>，可能的因数是 1 和 3。</li>
	<li>对于 <code>k = 1</code>：每个子数组都只有一个元素。无法通过移动使数组排序。</li>
	<li>对于 <code>k = 3</code>：单个子数组 <code>[7, 6, 5]</code> 无法通过任何移动排序为非递减顺序。</li>
	<li>没有任何可排序的&nbsp;<code>k</code>，因此答案是 0。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong>​​​​​​​</p>

<ul>
	<li>对于 <code>n = 2</code>，可能的因数是 1 和 2。</li>
	<li>由于 <code>[5, 8]</code> 本身已经有序，每个因数都可排序。</li>
	<li>因此答案是 <code>1 + 2 = 3</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 模拟

> **思考**
>
> 若对每个因数的每一段都尝试全部 $k$ 种循环移位，单段比较就是 $O(k^2)$。 $n \le 10^5$ 时，这一做法会超出时间限制。
>
> 开销集中在同一段被反复旋转。一段经循环移位后能变成非递减，当且仅当首尾相接后严格下降至多出现一次。各段都旋成非递减之后，每个分界处还要满足左侧最大值不超过右侧最小值，拼接结果才会全局非递减。
>
> 下降次数和两侧最值都落在段的边界上。
>
> 我们预处理前缀最大值、后缀最小值和相邻下降的前缀和，再枚举 $n$ 的因数，对每一段用 $O(1)$ 时间完成判断。

先求出三个辅助数组。 $\textit{prefMax}[i]$ 是 $\textit{nums}[0..i-1]$ 的最大值， $\textit{prefMax}[0] = 0$。 $\textit{suffMin}[i]$ 是 $\textit{nums}[i..n-1]$ 的最小值。 $\textit{prefDrop}[i]$ 统计下标对 $(0,1),\ldots,(i-1,i)$ 中 $\textit{nums}[j-1] > \textit{nums}[j]$ 的次数。

接着枚举 $n$ 的每个因数 $k$，把数组分成若干长度为 $k$ 的段。对起点 $i$，段内相邻下降次数为 $\textit{prefDrop}[i+k-1] - \textit{prefDrop}[i]$，若 $\textit{nums}[i+k-1] > \textit{nums}[i]$ 再加一次。这个总数不超过 $1$，并且 $\textit{prefMax}[i] \le \textit{suffMin}[i]$ 时，该段可以通过循环移位接到前面的有序部分之后。全部分段都通过，就把 $k$ 加入答案。

时间复杂度 $O(n + \sigma(n))$，空间复杂度 $O(n)$。其中 $n$ 是数组长度， $\sigma(n)$ 是 $n$ 的全部正因数之和。

## Solution Explanation (English)

### Solution 1: Enumeration + Simulation

> **Thinking**
>
> Trying every rotation of every block for each divisor $k$ costs $O(k^2)$ per block, which is too slow when $n \le 10^5$.
>
> Those repeated rotations are the bottleneck. A block can be cycled into non-decreasing order exactly when it has at most one strict circular descent. After every block is rotated that way, the concatenation is globally non-decreasing exactly when, at every boundary, the maximum on the left does not exceed the minimum on the right.
>
> Both quantities sit on the block boundaries.
>
> We precompute the prefix maximum, the suffix minimum, and a prefix sum of adjacent descents, then enumerate the divisors of $n$ and judge each block in $O(1)$ time.

First build three auxiliary arrays. $\textit{prefMax}[i]$ is the maximum of $\textit{nums}[0..i-1]$, with $\textit{prefMax}[0] = 0$. $\textit{suffMin}[i]$ is the minimum of $\textit{nums}[i..n-1]$. $\textit{prefDrop}[i]$ counts how many index pairs $(0,1),\ldots,(i-1,i)$ satisfy $\textit{nums}[j-1] > \textit{nums}[j]$.

Then enumerate every divisor $k$ of $n$ and split the array into blocks of length $k$. For a block starting at $i$, the number of adjacent descents inside the block is $\textit{prefDrop}[i+k-1] - \textit{prefDrop}[i]$, plus one more when $\textit{nums}[i+k-1] > \textit{nums}[i]$. If this total is at most $1$ and $\textit{prefMax}[i] \le \textit{suffMin}[i]$, the block can be cyclically rotated onto the already ordered prefix. When every block passes, add $k$ to the answer.

The time complexity is $O(n + \sigma(n))$, and the space complexity is $O(n)$, where $n$ is the length of the array and $\sigma(n)$ is the sum of all positive divisors of $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["预处理前缀最大 prefMax、后缀最小 suffMin 与相邻下降前缀和"]
    A --> B["枚举长度 n 的所有因数 k"]
    B --> C["O(1) 检查每段内部下降数加首尾折返下降 ≤ 1"]
    C --> D["检查相邻段边界满足左侧最大值 ≤ 右侧最小值"]
    D --> E{"所有段均合法?"}
    E -->|"是"| F["将因数 k 累加到 ans"]
    E -->|"否"| B
    F --> B
    B -->|"因数枚举完"| Z(["返回可排序整数之和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3886 Sum of Sortable Integers.js](./3886%20Sum%20of%20Sortable%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-sortable-integers/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function sortableIntegers(nums) {
    const n = nums.length;
    const prefMax = new Array(n + 1).fill(0);
    for(let i = 0; i < n; i++){
        prefMax[i + 1] = Math.max(prefMax[i], nums[i]);
    }
    const suffMin = new Array(n + 1).fill(1e9);
    for(let i = n - 1; i >= 0; i--){
        suffMin[i] = Math.min(nums[i], suffMin[i + 1]);
    }
    const prefDrop = new Array(n).fill(0);
    for(let i = 1; i < n; i++){
        prefDrop[i] = prefDrop[i - 1] + (nums[i - 1] > nums[i] ? 1 : 0);
    }
    const check = (k)=>{
        for(let start = 0; start < n; start += k){
            const end = start + k - 1;
            let drops = prefDrop[end] - prefDrop[start];
            if (nums[end] > nums[start]) {
                drops++;
            }
            if (drops > 1 || prefMax[start] > suffMin[start]) {
                return false;
            }
        }
        return true;
    };
    let ans = 0;
    for(let i = 1; i <= Math.floor(n / i); i++){
        if (n % i === 0) {
            const other = n / i;
            if (check(i)) {
                ans += i;
            }
            if (i !== other && check(other)) {
                ans += other;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[3886 Sum of Sortable Integers.go](./3886%20Sum%20of%20Sortable%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-sortable-integers/description/

func sortableIntegers(nums []int) int {
	n := len(nums)
	prefMax := make([]int, n+1)
	for i, x := range nums {
		prefMax[i+1] = max(prefMax[i], x)
	}
	suffMin := make([]int, n+1)
	suffMin[n] = 1000000000
	for i := n - 1; i >= 0; i-- {
		suffMin[i] = min(nums[i], suffMin[i+1])
	}
	prefDrop := make([]int, n)
	for i := 1; i < n; i++ {
		prefDrop[i] = prefDrop[i-1]
		if nums[i-1] > nums[i] {
			prefDrop[i]++
		}
	}
	check := func(k int) bool {
		for start := 0; start < n; start += k {
			end := start + k - 1
			drops := prefDrop[end] - prefDrop[start]
			if nums[end] > nums[start] {
				drops++
			}
			if drops > 1 || prefMax[start] > suffMin[start] {
				return false
			}
		}
		return true
	}
	ans := 0
	for i := 1; i <= n/i; i++ {
		if n%i == 0 {
			if check(i) {
				ans += i
			}
			if i != n/i && check(n/i) {
				ans += n / i
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[3886 Sum of Sortable Integers.rs](./3886%20Sum%20of%20Sortable%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-sortable-integers/description/

impl Solution {
    pub fn sortable_integers(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut pref_max = vec![i32::MIN; n + 1];
        for (i, &x) in nums.iter().enumerate() {
            pref_max[i + 1] = pref_max[i].max(x);
        }
        let mut suff_min = vec![i32::MAX; n + 1];
        for i in (0..n).rev() {
            suff_min[i] = nums[i].min(suff_min[i + 1]);
        }
        let mut pref_drop = vec![0usize; n];
        for i in 1..n {
            pref_drop[i] = pref_drop[i - 1] + usize::from(nums[i - 1] > nums[i]);
        }

        let check = |k: usize| -> bool {
            for start in (0..n).step_by(k) {
                let end = start + k - 1;
                let drops = pref_drop[end] - pref_drop[start]
                    + usize::from(nums[end] > nums[start]);
                if drops > 1 || pref_max[start] > suff_min[start] {
                    return false;
                }
            }
            true
        };

        let mut ans = 0i32;
        let mut i = 1usize;
        while i * i <= n {
            if n % i == 0 {
                if check(i) {
                    ans += i as i32;
                }
                if i != n / i && check(n / i) {
                    ans += (n / i) as i32;
                }
            }
            i += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3886](https://leetcode.cn/problems/sum-of-sortable-integers/description/) · [LeetCode #3886](https://leetcode.com/problems/sum-of-sortable-integers/description/)。
