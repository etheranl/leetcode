# [3511. 构造正数组 (Make a Positive Array) 🔒](https://leetcode.cn/problems/make-a-positive-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/make-a-positive-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-a-positive-array/description/) | 源码：[JavaScript](./3511%20Make%20a%20Positive%20Array.js) · [Go](./3511%20Make%20a%20Positive%20Array.go) · [Rust](./3511%20Make%20a%20Positive%20Array.rs)

## 题目描述

<p>给定一个数组&nbsp;<code>nums</code>。一个数组被认为是 <strong>正</strong> 的，如果每个包含 <strong>超过两个</strong> 元素的 <strong><span data-keyword="subarray">子数组</span></strong> 的所有数字之和都是正数。</p>

<p>您可以执行以下操作任意多次：</p>

<ul>
	<li>用 -10<sup>18</sup> 和 10<sup>18&nbsp;</sup>之间的任意整数替换&nbsp;<code>nums</code>&nbsp;中的 <strong>一个</strong>&nbsp;元素。</li>
</ul>

<p>找到使 <code>nums</code> 变为正数组所需的最小操作数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [-10,15,-12]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p>唯一有超过 2 个元素的子数组是这个数组本身。所有元素的和是&nbsp;<code>(-10) + 15 + (-12) = -7</code>。通过将&nbsp;<code>nums[0]</code>&nbsp;替换为 0，新的和变为&nbsp;<code>0 + 15 + (-12) = 3</code>。因此，现在数组是正的。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [-1,-2,3,-1,2,6]</span></p>

<p><strong>输出：</strong><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>具有 2 个以上元素且和非正的子数组是：</p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">子数组下标</th>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">和</th>
			<th style="border: 1px solid black;">替换后的子数组（令 nums[1] = 1）</th>
			<th style="border: 1px solid black;">新的和</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0...2]</td>
			<td style="border: 1px solid black;">[-1, -2, 3]</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[-1, 1, 3]</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[0...3]</td>
			<td style="border: 1px solid black;">[-1, -2, 3, -1]</td>
			<td style="border: 1px solid black;">-1</td>
			<td style="border: 1px solid black;">[-1, 1, 3, -1]</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">nums[1...3]</td>
			<td style="border: 1px solid black;">[-2, 3, -1]</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[1, 3, -1]</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>nums</code>&nbsp;在一次操作后是正的。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>数组已经是正的，所以不需要操作。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 「长度超过 $2$ 的子数组之和皆为正」若逐段检查，需要 $O(n^2)$ 个区间，而 $n \le 10^5$。一次替换可将某位置改成任意值，等价于在该处切断此前的前缀约束。
>
> 从左扫描前缀和，维护窗口左端与此前长度至少 $2$ 的前缀最大值 $\textit{pre\_mx}$。若当前前缀和 $\le \textit{pre\_mx}$，则出现非正区间，将当前位置视为一次替换并重置窗口。贪心在冲突处切断，操作次数最少。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Checking every subarray of length at least $3$ is $O(n^2)$, and $n \le 10^5$. Replacing a value with an arbitrary integer cuts the prefix constraint at that index.
>
> Scan prefix sums from the left, keeping the window start and $\textit{pre\_mx}$, the maximum prefix sum of length at least $2$ inside the window. If the current prefix is at most $\textit{pre\_mx}$, a non-positive subarray appeared: count one replacement and reset the window. Cutting at the conflict minimizes operations.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化窗口起点、前缀和 s 与 preMx"]
    A --> B["向右扫描元素并累加 s"]
    B --> C{"长度大于 2 且 s ≤ preMx?"}
    C -->|"是"| D["操作数加 1，在当前位置切断并重置窗口"]
    C -->|"否"| E["若长度 ≥ 2 则更新 preMx"]
    D --> F{"是否遍历结束?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回最少替换次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3511 Make a Positive Array.js](./3511%20Make%20a%20Positive%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-a-positive-array/description/
 */

function makeArrayPositive(nums) {
    let l = -1;
    let [ans, preMx, s] = [
        0,
        0,
        0
    ];
    for(let r = 0; r < nums.length; r++){
        const x = nums[r];
        s += x;
        if (r - l > 2 && s <= preMx) {
            ans++;
            l = r;
            preMx = 0;
            s = 0;
        } else if (r - l >= 2) {
            preMx = Math.max(preMx, s - x - nums[r - 1]);
        }
    }
    return ans;
}
```

### Go

> 源码：[3511 Make a Positive Array.go](./3511%20Make%20a%20Positive%20Array.go)

```go
// @desc see:https://leetcode.com/problems/make-a-positive-array/description/

func makeArrayPositive(nums []int) (ans int) {
	l := -1
	preMx := 0
	s := 0
	for r, x := range nums {
		s += x
		if r-l > 2 && s <= preMx {
			ans++
			l = r
			preMx = 0
			s = 0
		} else if r-l >= 2 {
			preMx = max(preMx, s-x-nums[r-1])
		}
	}
	return
}
```

### Rust

> 源码：[3511 Make a Positive Array.rs](./3511%20Make%20a%20Positive%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/make-a-positive-array/description/

impl Solution {
    pub fn make_array_positive(nums: Vec<i32>) -> i32 {
        let mut ans = 0i32;
        let mut l = -1isize;
        let mut pre_mx = 0i64;
        let mut s = 0i64;

        for r in 0..nums.len() {
            let x = nums[r] as i64;
            s += x;
            let len = r as isize - l;
            if len > 2 && s <= pre_mx {
                ans += 1;
                l = r as isize;
                pre_mx = 0;
                s = 0;
            } else if len >= 2 {
                pre_mx = pre_mx.max(s - x - nums[r - 1] as i64);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3511](https://leetcode.cn/problems/make-a-positive-array/description/) · [LeetCode #3511](https://leetcode.com/problems/make-a-positive-array/description/)。
