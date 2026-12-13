# [4095. 统计频次阶梯子数组的数目 II (Count Frequency Staircase Subarrays II)](https://leetcode.cn/problems/count-frequency-staircase-subarrays-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/count-frequency-staircase-subarrays-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-frequency-staircase-subarrays-ii/description/) | 源码：[JavaScript](./4095%20Count%20Frequency%20Staircase%20Subarrays%20II.js) · [Go](./4095%20Count%20Frequency%20Staircase%20Subarrays%20II.go) · [Rust](./4095%20Count%20Frequency%20Staircase%20Subarrays%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>考虑一个<strong>子数组</strong>中的所有<strong>不同值</strong>，并按它们首次出现的顺序排列。</p>

<p>如果其中有 <code>k</code> 个不同值，且第一个不同值<strong>恰好出现一次</strong>，第二个不同值<strong>恰好出现两次</strong>，以此类推，第 <code>k</code>&nbsp;个不同值<strong>恰好</strong>出现 <code>k</code> 次，则称该子数组为<strong>频次阶梯</strong>。</p>

<p>即，按首次出现的顺序排列的各个不同值，其出现次数必须恰好为 <code>1, 2, 3, ..., k</code>。</p>

<p>返回 <code>nums</code> 中频次阶梯子数组的<strong>数量</strong>。</p>

<p><strong>子数组</strong>是数组中一段连续且<strong>非空</strong>的元素序列。</p>

<p>一个值在子数组中的<strong>频次</strong>，是指它在该子数组中出现的次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,8,8,2,2,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>每个单元素子数组的频次序列都是 <code>[1]</code>，这样的子数组共有 6 个。另外还有 3 个更长的子数组符合条件：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">子数组</th>
			<th scope="col" style="text-align:center;">按首次出现顺序排列的值</th>
			<th scope="col" style="text-align:center;">频次</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;"><code>nums[0...2] = [5, 8, 8]</code></td>
			<td style="text-align:center;">先 5，后 8</td>
			<td style="text-align:center;">[1, 2]</td>
		</tr>
		<tr>
			<td style="text-align:center;"><code>nums[2...4] = [8, 2, 2]</code></td>
			<td style="text-align:center;">先 8，后 2</td>
			<td style="text-align:center;">[1, 2]</td>
		</tr>
		<tr>
			<td style="text-align:center;"><code>nums[0...5] = [5, 8, 8, 2, 2, 2]</code></td>
			<td style="text-align:center;">依次为 5、8、2</td>
			<td style="text-align:center;">[1, 2, 3]</td>
		</tr>
	</tbody>
</table>

<p>因此，答案为 <code>6 + 3 = 9</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [6,6,9,9]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>每个单元素子数组的频次序列都是 <code>[1]</code>，这样的子数组共有 4 个。另外还有 1 个更长的子数组符合条件：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">子数组</th>
			<th scope="col" style="text-align:center;">按首次出现顺序排列的值</th>
			<th scope="col" style="text-align:center;">频次</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;"><code>nums[1...3] = [6, 9, 9]</code></td>
			<td style="text-align:center;">先 6，后 9</td>
			<td style="text-align:center;">[1, 2]</td>
		</tr>
	</tbody>
</table>

<p>因此，答案为 <code>4 + 1 = 5</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,4,4,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<p>每个单元素子数组的频次序列都是 <code>[1]</code>，这样的子数组共有 6 个。另外还有 2 个更长的子数组符合条件：</p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th scope="col" style="text-align:center;">子数组</th>
			<th scope="col" style="text-align:center;">按首次出现顺序排列的值</th>
			<th scope="col" style="text-align:center;">频次</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="text-align:center;"><code>nums[1...3] = [3, 4, 4]</code></td>
			<td style="text-align:center;">先 3，后 4</td>
			<td style="text-align:center;">[1, 2]</td>
		</tr>
		<tr>
			<td style="text-align:center;"><code>nums[0...5] = [2, 3, 4, 4, 3, 4]</code></td>
			<td style="text-align:center;">依次为 2、3、4</td>
			<td style="text-align:center;">[1, 2, 3]</td>
		</tr>
	</tbody>
</table>

<p>因此，答案为 <code>6 + 2 = 8</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：倒序枚举左端点 + 出现位置维护

> **思考**
>
> 若一个频次阶梯子数组包含 $k$ 个不同值，其长度必为 $1 + 2 + \cdots + k = \frac{k(k+1)}{2} \le n$，因此不同值个数 $k = O(\sqrt{n})$。
>
> 固定左端点 $\textit{left}$ 并向右扩张 $\textit{right}$：每当遇到一个在 $[\textit{left}, \textit{right}]$ 内首次出现的值，它必须是第 $d$ 个不同值，从而它在合法子数组中的出现次数被严格锁定为恰好 $d$ 次——这意味着右端点 $\textit{right}$ 必须**不小于**该值从 $\textit{left}$ 起第 $d$ 次出现的位置，且**严格小于**它第 $d + 1$ 次出现的位置。
>
> 如果倒序枚举 $\textit{left}$，为每个值记录它在 $[\textit{left}, n - 1]$ 内的所有下标（倒序存放），就能 $O(1)$ 判断某个值是否首次出现、以及查询它的第 $d$ 和第 $d+1$ 次出现位置。更妙的是，可以严格证明每个 $\textit{right}$ 至多只会被 $O(\sqrt{n})$ 个 $\textit{left}$ 访问到，因此总时间复杂度严格为 $O(n \sqrt{n})$！

我们从 $\textit{left} = n - 1$ 倒序枚举到 $0$，用数组 $\textit{lookup}[v]$ 按从大到小的顺序保存值 $v$ 在 $[\textit{left}, n - 1]$ 中出现的所有下标。这样对任意已出现的值 $v$（令 $\textit{len} = \textit{lookup}[v].\text{length}$）：

- $\textit{lookup}[v][\textit{len} - 1]$ 是 $v$ 在 $\textit{left}$ 及之后的第 $1$ 次出现位置；
- $\textit{lookup}[v][\textit{len} - d]$ 是第 $d$ 次出现位置（当 $\textit{len} \ge d$）；
- $\textit{lookup}[v][\textit{len} - 1 - d]$ 是第 $d + 1$ 次出现位置（当 $\textit{len} \ge d + 1$）。

处理当前 $\textit{left}$ 时，先将 $\textit{left}$ 压入 $\textit{lookup}[\textit{nums}[\textit{left}]]$，然后令 $\textit{right} = \textit{left}$、不同值个数 $d = 0$、合法右端点下界 $l = -1$、严格上界 $r = n$，在 $\textit{right} < r$ 且 $l < r$ 时不断右移 $\textit{right}$：

1. 取当前值对应的下标列表 $\textit{idxs} = \textit{lookup}[\textit{nums}[\textit{right}]]$。若 $\textit{idxs}[\textit{len} - 1] = \textit{right}$，说明 $\textit{nums}[\textit{right}]$ 在 $[\textit{left}, \textit{right}]$ 内首次出现：
   - 令 $d$ 加 $1$。若 $\textit{len} < d$，该值在后缀中根本不足 $d$ 次，无法继续构成频次阶梯，直接跳出循环。
   - 若 $\textit{len} \ge d + 1$，取其第 $d + 1$ 次出现位置 $\textit{bound} = \textit{idxs}[\textit{len} - 1 - d]$，更新上界 $r = \min(r, \textit{bound})$（由于 $d \ge 1$，必有 $\textit{bound} > \textit{right}$，故当前迭代仍保持 $\textit{right} < r$）。
   - 取其第 $d$ 次出现位置 $\textit{need} = \textit{idxs}[\textit{len} - d]$，更新下界 $l = \max(l, \textit{need})$。
2. 若 $l \le \textit{right}$（此时同时满足 $\textit{right} < r$），说明 $[\textit{left}, \textit{right}]$ 内每个第 $t$ 次新出现的值都恰好出现 $t$ 次，将答案 $\textit{result}$ 加 $1$，然后令 $\textit{right}$ 加 $1$。

**复杂度证明**：固定任意右端点 $\textit{right}$，考察所有内层循环能到达 $\textit{right}$ 的左端点集合 $S$。任意两个 $i_1 < i_2 \in S$ 必满足 $\textit{nums}[i_1] \ne \textit{nums}[i_2]$（否则在 $\textit{left} = i_1$、$d = 1$ 时，$r$ 就已被限制为不超过 $\textit{nums}[i_1]$ 的下一次出现位置 $\le i_2 \le \textit{right}$，无法到达 $\textit{right}$）。因此 $S$ 中各左端点的值两两不同。取 $i_1 = \min S$，它在到达 $\textit{right}$ 之前已经无中断地经过了至少 $|S| - 1$ 个不同值，这些值在后缀中的出现次数至少为 $1, 2, \ldots, |S| - 1$，从而 $\frac{(|S|-1)|S|}{2} \le n$，即 $|S| \le \sqrt{2n} + 1$。对所有 $n$ 个 $\textit{right}$ 求和，内层循环总迭代次数为 $O(n \sqrt{n})$。

时间复杂度 $O(n \sqrt{n} + M)$，空间复杂度 $O(n + M)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，$M = \max \textit{nums}$ 是数组中的最大值。

## Solution Explanation (English)

### Solution 1: Reverse Enumeration of Left Endpoint + Occurrence Tracking

> **Thinking**
>
> If a frequency-staircase subarray contains $k$ distinct values, its length must be $1 + 2 + \cdots + k = \frac{k(k+1)}{2} \le n$, so the number of distinct values satisfies $k = O(\sqrt{n})$.
>
> Fix a left endpoint $\textit{left}$ and expand $\textit{right}$ rightward: whenever a value appears for the first time in $[\textit{left}, \textit{right}]$, it must be the $d$-th distinct value, so its required count in any valid subarray is strictly locked to $d$—meaning the right endpoint $\textit{right}$ must be **at least** the position of its $d$-th occurrence starting from $\textit{left}$, and **strictly less than** the position of its $(d + 1)$-th occurrence.
>
> By enumerating $\textit{left}$ in reverse and storing each value's indices in $[\textit{left}, n - 1]$ in descending order, we can test in $O(1)$ whether a value is appearing for the first time and look up its $d$-th and $(d + 1)$-th occurrence positions. Even better, we can rigorously prove that each $\textit{right}$ is visited by at most $O(\sqrt{n})$ left endpoints, so the total time complexity is strictly $O(n \sqrt{n})$!

We iterate $\textit{left}$ in reverse from $n - 1$ down to $0$, using an array $\textit{lookup}[v]$ to store all indices where value $v$ occurs in $[\textit{left}, n - 1]$ in descending order. Thus for any seen value $v$ (with $\textit{len} = \textit{lookup}[v].\text{length}$):

- $\textit{lookup}[v][\textit{len} - 1]$ is the $1$-st occurrence of $v$ at or after $\textit{left}$;
- $\textit{lookup}[v][\textit{len} - d]$ is the $d$-th occurrence (when $\textit{len} \ge d$);
- $\textit{lookup}[v][\textit{len} - 1 - d]$ is the $(d + 1)$-th occurrence (when $\textit{len} \ge d + 1$).

When processing the current $\textit{left}$, first push $\textit{left}$ onto $\textit{lookup}[\textit{nums}[\textit{left}]]$. Then initialize $\textit{right} = \textit{left}$, distinct value count $d = 0$, valid right-endpoint lower bound $l = -1$, and strict upper bound $r = n$. While $\textit{right} < r$ and $l < r$, advance $\textit{right}$:

1. Let $\textit{idxs} = \textit{lookup}[\textit{nums}[\textit{right}]]$. If $\textit{idxs}[\textit{len} - 1] = \textit{right}$, then $\textit{nums}[\textit{right}]$ appears for the first time in $[\textit{left}, \textit{right}]$:
   - Increment $d$ by $1$. If $\textit{len} < d$, this value does not appear $d$ times in the suffix, so it can no longer form a frequency staircase; break out of the loop.
   - If $\textit{len} \ge d + 1$, take its $(d + 1)$-th occurrence $\textit{bound} = \textit{idxs}[\textit{len} - 1 - d]$ and tighten the upper bound $r = \min(r, \textit{bound})$ (since $d \ge 1$, we necessarily have $\textit{bound} > \textit{right}$, so $\textit{right} < r$ still holds in the current iteration).
   - Take its $d$-th occurrence $\textit{need} = \textit{idxs}[\textit{len} - d]$ and tighten the lower bound $l = \max(l, \textit{need})$.
2. If $l \le \textit{right}$ (while $\textit{right} < r$ also holds), every $t$-th distinct value in $[\textit{left}, \textit{right}]$ appears exactly $t$ times, so increment $\textit{result}$ by $1$ and advance $\textit{right}$ by $1$.

**Complexity Proof**: Fix any right endpoint $\textit{right}$, and consider the set $S$ of all left endpoints whose inner loop reaches $\textit{right}$. Any two $i_1 < i_2 \in S$ must satisfy $\textit{nums}[i_1] \ne \textit{nums}[i_2]$ (otherwise, at $\textit{left} = i_1$ and $d = 1$, $r$ would already have been capped at the next occurrence of $\textit{nums}[i_1]$, which is $\le i_2 \le \textit{right}$, making it impossible to reach $\textit{right}$). Hence all left endpoints in $S$ have pairwise distinct values. Taking $i_1 = \min S$, before reaching $\textit{right}$ it must pass uninterrupted through at least $|S| - 1$ distinct values whose suffix counts are at least $1, 2, \ldots, |S| - 1$, giving $\frac{(|S| - 1)|S|}{2} \le n$, so $|S| \le \sqrt{2n} + 1$. Summing over all $n$ choices of $\textit{right}$, the total number of inner-loop iterations is $O(n \sqrt{n})$.

The time complexity is $O(n \sqrt{n} + M)$, and the space complexity is $O(n + M)$, where $n$ is the length of $\textit{nums}$ and $M = \max \textit{nums}$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大规模数组 nums"]) --> A["预处理每个数值的出现下标列表 lookup[v]"]
    A --> B["倒序枚举左端点 left 从 n - 1 到 0"]
    B --> C["维护当前区间内按首次出现排列的至多 O(√n) 个不同值"]
    C --> D["第 d 个不同值在 lookup 中定位其第 d 次出现右边界"]
    D --> E["逐个推进有效右边界并验证频次是否全部严格匹配"]
    E --> F["合法阶梯右端点计入总答案 result"]
    F --> B
    B -->|"枚举完成"| Z(["返回 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4095 Count Frequency Staircase Subarrays II.js](./4095%20Count%20Frequency%20Staircase%20Subarrays%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-frequency-staircase-subarrays-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var countStaircase = function(nums) {
  const n = nums.length;
  let maxVal = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] > maxVal) maxVal = nums[i];
  }
  const lookup = new Array(maxVal + 1);
  let result = 0;

  for (let left = n - 1; left >= 0; left--) {
    const v = nums[left];
    let arr = lookup[v];
    if (!arr) {
      arr = [];
      lookup[v] = arr;
    }
    arr.push(left);
    let right = left, d = 0, l = -1, r = n;
    while (right < r && l < r) {
      const idxs = lookup[nums[right]];
      const len = idxs.length;
      if (idxs[len - 1] === right) {
        d++;
        if (len < d) break;
        if (len >= d + 1) {
          const bound = idxs[len - 1 - d];
          if (bound < r) r = bound;
        }
        const need = idxs[len - d];
        if (need > l) l = need;
      }
      if (l <= right) result++;
      right++;
    }
  }
  return result;
};
```

### Go

> 源码：[4095 Count Frequency Staircase Subarrays II.go](./4095%20Count%20Frequency%20Staircase%20Subarrays%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-frequency-staircase-subarrays-ii/description/

func countStaircase(nums []int) int {
	n := len(nums)
	maxVal := 0
	for _, x := range nums {
		if x > maxVal {
			maxVal = x
		}
	}
	lookup := make([][]int, maxVal+1)
	result := 0

	for left := n - 1; left >= 0; left-- {
		v := nums[left]
		lookup[v] = append(lookup[v], left)
		right := left
		d := 0
		l := -1
		r := n
		for right < r && l < r {
			idxs := lookup[nums[right]]
			ln := len(idxs)
			if idxs[ln-1] == right {
				d++
				if ln < d {
					break
				}
				if ln >= d+1 {
					if bound := idxs[ln-1-d]; bound < r {
						r = bound
					}
				}
				if need := idxs[ln-d]; need > l {
					l = need
				}
			}
			if l <= right {
				result++
			}
			right++
		}
	}
	return result
}
```

### Rust

> 源码：[4095 Count Frequency Staircase Subarrays II.rs](./4095%20Count%20Frequency%20Staircase%20Subarrays%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-frequency-staircase-subarrays-ii/description/

impl Solution {
    pub fn count_staircase(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let max_val = nums.iter().copied().max().unwrap_or(0) as usize;
        let mut lookup = vec![Vec::new(); max_val + 1];
        let mut result = 0i32;

        for left in (0..n).rev() {
            let v = nums[left] as usize;
            lookup[v].push(left);
            let mut right = left as isize;
            let mut d = 0usize;
            let mut l: isize = -1;
            let mut r = n as isize;

            while right < r && l < r {
                let idxs = &lookup[nums[right as usize] as usize];
                let len = idxs.len();
                if idxs[len - 1] == right as usize {
                    d += 1;
                    if len < d {
                        break;
                    }
                    if len >= d + 1 {
                        let bound = idxs[len - 1 - d] as isize;
                        if bound < r {
                            r = bound;
                        }
                    }
                    let need = idxs[len - d] as isize;
                    if need > l {
                        l = need;
                    }
                }
                if l <= right {
                    result += 1;
                }
                right += 1;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4095](https://leetcode.cn/problems/count-frequency-staircase-subarrays-ii/description/) · [LeetCode #4095](https://leetcode.com/problems/count-frequency-staircase-subarrays-ii/description/)。
