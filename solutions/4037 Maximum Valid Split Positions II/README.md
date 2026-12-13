# [4037. 最多有效分割位置 II (Maximum Valid Split Positions II)](https://leetcode.cn/problems/maximum-valid-split-positions-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`枚举`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-valid-split-positions-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-valid-split-positions-ii/description/) | 源码：[JavaScript](./4037%20Maximum%20Valid%20Split%20Positions%20II.js) · [Go](./4037%20Maximum%20Valid%20Split%20Positions%20II.go) · [Rust](./4037%20Maximum%20Valid%20Split%20Positions%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>你可以从 <code>nums</code> 中移除&nbsp;<strong>至多一个&nbsp;</strong>元素。记 <code>arr</code> 为按原始顺序保留其余元素后得到的数组，<code>m</code> 为其长度。</p>

<p>如果 <code>arr</code> 的&nbsp;<strong>分割位置</strong> <code>i</code> 满足以下条件，则称其为&nbsp;<strong>有效的&nbsp;</strong>：</p>

<ul>
	<li><code>0 &lt;= i &lt; m - 1</code>，且</li>
	<li><code>gcd(arr[0..i]) == gcd(arr[i + 1..m - 1])</code>。</li>
</ul>

<p>长度为 1 的数组没有有效的分割位置。</p>

<p><code>arr</code> 的&nbsp;<strong>得分&nbsp;</strong>是有效分割位置的数量。</p>

<p>返回 <code>arr</code> 的&nbsp;<strong>最大可能得分&nbsp;</strong>。</p>

<p><code>gcd(a)</code> 表示数组 <code>a</code> 中所有元素的最大公约数。</p>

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
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前后缀 GCD + 枚举候选删除位置

> **思考**
>
> 上一题对每个删除位置 $O(n)$ 计分，在 $n=10^5$ 时不可用。前缀 GCD 每一项都是前一项的约数，整条链至多变化 $O(\log M)$ 次。
>
> 若某下标处前缀与后缀 GCD 都未变化，删除它既不改其余前缀、后缀，又只会把两个分割点合并，得分不增。因此只有 GCD 发生变化的下标值得重算。
>
> 正向、反向各标记一次得到至多 $O(\log M)$ 个候选，对每个候选删除后重新计分，与不删除的得分取最大。

沿用上一题的思路，对于长度为 $m$ 的数组 $\textit{arr}$，我们预处理出前缀 GCD 数组 $\textit{pre}$ 和后缀 GCD 数组 $\textit{suf}$，那么分割位置 $i$ 有效当且仅当 $\textit{pre}[i] = \textit{suf}[i + 1]$，统计满足条件的下标个数即为 $\textit{arr}$ 的得分。但本题 $n$ 可以达到 $10^5$，逐个枚举被移除的下标再 $O(n)$ 统计会超时。

注意到前缀 GCD 序列中每一项都是前一项的约数，一旦发生变化至少减半，因此整个序列最多变化 $O(\log M)$ 次。如果在下标 $i$ 处前缀 GCD 没有变化，即 $\textit{pre}[i] = \textit{pre}[i - 1]$，等价于 $\textit{pre}[i - 1]$ 整除 $\textit{nums}[i]$，那么移除 $\textit{nums}[i]$ 后所有前缀 GCD 都保持不变；同理，如果后缀 GCD 在下标 $i$ 处也没有变化，移除后所有后缀 GCD 也保持不变。此时移除的唯一效果是把原来的分割位置 $i - 1$ 和 $i$ 合并成一个，而这两个位置要么同时有效要么同时无效，因此得分只会减少，不会增加。

所以只有「前缀 GCD 在该下标发生变化」或者「后缀 GCD 在该下标发生变化」的位置才值得枚举，这样的位置至多有 $O(\log M)$ 个。我们用 $\textit{mark}$ 函数正向、反向各标记一次得到候选下标，再对每个候选下标移除后用 $\textit{calc}$ 统计得分，与不移除任何元素时的得分取最大值即可。

时间复杂度 $O(n \log^2 M)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Prefix and Suffix GCD + Enumerate Candidate Removed Indices

> **Thinking**
>
> Scoring every deletion in $O(n)$ no longer works for $n=10^5$. Each prefix GCD divides the previous one, so the chain changes at most $O(\log M)$ times.
>
> If neither the prefix nor the suffix GCD changes at an index, deleting it leaves every other GCD untouched and only merges two split positions, so the score cannot increase. Only indices where a GCD actually changes are worth recomputing.
>
> One forward mark and one backward mark produce $O(\log M)$ candidates; we rescore each deletion and take the maximum with the score of the intact array.

Following the idea of the previous problem, for an array $\textit{arr}$ of length $m$ we precompute the prefix GCD array $\textit{pre}$ and the suffix GCD array $\textit{suf}$. A split position $i$ is valid if and only if $\textit{pre}[i] = \textit{suf}[i + 1]$, so the score of $\textit{arr}$ is the number of indices satisfying this condition. However, $n$ can be as large as $10^5$ here, so enumerating every removed index and spending $O(n)$ on each of them is too slow.

Observe that every entry of the prefix GCD sequence divides the previous one, so it is at least halved whenever it changes, meaning the whole sequence changes only $O(\log M)$ times. If the prefix GCD does not change at index $i$, i.e. $\textit{pre}[i] = \textit{pre}[i - 1]$, which is equivalent to $\textit{pre}[i - 1]$ dividing $\textit{nums}[i]$, then removing $\textit{nums}[i]$ leaves every prefix GCD unchanged. Likewise, if the suffix GCD does not change at index $i$ either, removing it leaves every suffix GCD unchanged as well. In that case the only effect of the removal is to merge the split positions $i - 1$ and $i$ into a single one, and those two positions are either both valid or both invalid, so the score can only decrease.

Therefore only the indices where the prefix GCD changes or the suffix GCD changes are worth enumerating, and there are at most $O(\log M)$ of them. We call $\textit{mark}$ once forward and once backward to collect the candidate indices, then compute the score with $\textit{calc}$ after removing each candidate, and take the maximum together with the score of the untouched array.

The time complexity is $O(n \log^2 M)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the maximum value in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["正反扫描前缀 GCD 变化处, 标记至多 O(log M) 候选"]
    A --> B["计算不删除元素时的有效分割数作为初值 ans"]
    B --> C["遍历数组下标 i"]
    C --> D{"i 是否在正向或反向变化候选中?"}
    D -->|"是"| E["删除元素 i 并重算前后缀 GCD 分割数更新 ans"]
    D -->|"否"| F["直接跳过该下标"]
    E --> Z(["返回最大有效分割数 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4037 Maximum Valid Split Positions II.js](./4037%20Maximum%20Valid%20Split%20Positions%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-valid-split-positions-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxValidSplits(nums) {
    const n = nums.length;
    const pos1 = mark(nums);
    const rev = [
        ...nums
    ].reverse();
    const pos2 = mark(rev);
    let ans = calc(nums);
    for(let i = 0; i < n; ++i){
        if (pos1[i] || pos2[n - 1 - i]) {
            const arr = nums.slice(0, i).concat(nums.slice(i + 1));
            ans = Math.max(ans, calc(arr));
        }
    }
    return ans;
}
function mark(nums) {
    const n = nums.length;
    const pos = Array(n).fill(false);
    pos[0] = true;
    let g = nums[0];
    for(let i = 1; i < n; ++i){
        const ng = gcd(g, nums[i]);
        pos[i] = ng !== g;
        g = ng;
    }
    return pos;
}
function calc(arr) {
    const n = arr.length;
    const pre = Array(n);
    const suf = Array(n);
    pre[0] = arr[0];
    for(let i = 1; i < n; ++i){
        pre[i] = gcd(pre[i - 1], arr[i]);
    }
    suf[n - 1] = arr[n - 1];
    for(let i = n - 2; i >= 0; --i){
        suf[i] = gcd(suf[i + 1], arr[i]);
    }
    let ans = 0;
    for(let i = 0; i + 1 < n; ++i){
        if (pre[i] === suf[i + 1]) {
            ++ans;
        }
    }
    return ans;
}
function gcd(a, b) {
    while(b !== 0){
        [a, b] = [
            b,
            a % b
        ];
    }
    return a;
}
```

### Go

> 源码：[4037 Maximum Valid Split Positions II.go](./4037%20Maximum%20Valid%20Split%20Positions%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-valid-split-positions-ii/description/

func maxValidSplits(nums []int) int {
	n := len(nums)

	pos1 := mark(nums)

	rev := make([]int, n)
	for i := 0; i < n; i++ {
		rev[i] = nums[n-1-i]
	}
	pos2 := mark(rev)

	ans := calc(nums)

	for i := 0; i < n; i++ {
		if pos1[i] || pos2[n-1-i] {
			arr := make([]int, 0, n-1)
			for j := 0; j < n; j++ {
				if i != j {
					arr = append(arr, nums[j])
				}
			}
			ans = max(ans, calc(arr))
		}
	}

	return ans
}

func mark(nums []int) []bool {
	n := len(nums)
	pos := make([]bool, n)

	pos[0] = true
	g := nums[0]

	for i := 1; i < n; i++ {
		ng := gcd(g, nums[i])
		pos[i] = ng != g
		g = ng
	}

	return pos
}

func calc(arr []int) int {
	n := len(arr)
	pre := make([]int, n)
	suf := make([]int, n)

	pre[0] = arr[0]
	for i := 1; i < n; i++ {
		pre[i] = gcd(pre[i-1], arr[i])
	}

	suf[n-1] = arr[n-1]
	for i := n - 2; i >= 0; i-- {
		suf[i] = gcd(suf[i+1], arr[i])
	}

	ans := 0
	for i := 0; i+1 < n; i++ {
		if pre[i] == suf[i+1] {
			ans++
		}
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

> 源码：[4037 Maximum Valid Split Positions II.rs](./4037%20Maximum%20Valid%20Split%20Positions%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-valid-split-positions-ii/description/

impl Solution {
    fn gcd(mut a: i32, mut b: i32) -> i32 {
        while b != 0 {
            let t = a % b;
            a = b;
            b = t;
        }
        a
    }

    fn mark(nums: &[i32]) -> Vec<bool> {
        let n = nums.len();
        let mut pos = vec![false; n];
        pos[0] = true;
        let mut g = nums[0];
        for i in 1..n {
            let ng = Self::gcd(g, nums[i]);
            pos[i] = ng != g;
            g = ng;
        }
        pos
    }

    fn calc(arr: &[i32]) -> i32 {
        let n = arr.len();
        if n < 2 {
            return 0;
        }
        let mut pre = vec![0; n];
        let mut suf = vec![0; n];
        pre[0] = arr[0];
        for i in 1..n {
            pre[i] = Self::gcd(pre[i - 1], arr[i]);
        }
        suf[n - 1] = arr[n - 1];
        for i in (0..n - 1).rev() {
            suf[i] = Self::gcd(suf[i + 1], arr[i]);
        }
        let mut ans = 0;
        for i in 0..n - 1 {
            if pre[i] == suf[i + 1] {
                ans += 1;
            }
        }
        ans
    }

    pub fn max_valid_splits(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let pos1 = Self::mark(&nums);
        let rev: Vec<i32> = nums.iter().copied().rev().collect();
        let pos2 = Self::mark(&rev);

        let mut ans = Self::calc(&nums);
        let mut arr = Vec::with_capacity(n - 1);
        for i in 0..n {
            if pos1[i] || pos2[n - 1 - i] {
                arr.clear();
                for (j, &x) in nums.iter().enumerate() {
                    if i != j {
                        arr.push(x);
                    }
                }
                ans = ans.max(Self::calc(&arr));
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4037](https://leetcode.cn/problems/maximum-valid-split-positions-ii/description/) · [LeetCode #4037](https://leetcode.com/problems/maximum-valid-split-positions-ii/description/)。
