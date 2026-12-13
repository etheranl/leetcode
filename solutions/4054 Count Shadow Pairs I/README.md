# [4054. 统计影子数对 I (Count Shadow Pairs I)](https://leetcode.cn/problems/count-shadow-pairs-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/count-shadow-pairs-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-shadow-pairs-i/description/) | 源码：[JavaScript](./4054%20Count%20Shadow%20Pairs%20I.js) · [Go](./4054%20Count%20Shadow%20Pairs%20I.go) · [Rust](./4054%20Count%20Shadow%20Pairs%20I.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>如果一对下标 <code>(i, j)</code> 满足以下所有条件，则称其为一个<strong>影子对</strong>&nbsp;：</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt; n</code></li>
	<li><code>nums[i] &lt; nums[j]</code></li>
	<li><strong>不存在</strong>&nbsp;下标 <code>k</code>，使得 <code>i &lt; k &lt; j</code> 且 <code>nums[k] &lt; nums[i] &lt; nums[j]</code>。</li>
</ul>

<p>返回&nbsp;<strong>影子对</strong>&nbsp;的总数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,4,1,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<table style="border-collapse: collapse; text-align: center; width: 70%;">
	<thead>
		<tr>
			<th style="padding: 8px;"><code>(i, j)</code></th>
			<th style="padding: 8px;"><code>nums[i]</code></th>
			<th style="padding: 8px;"><code>nums[j]</code></th>
			<th style="padding: 8px;">为何是影子对</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>(1, 2)</td>
			<td>1</td>
			<td>4</td>
			<td>不存在满足 <code>1 &lt; k &lt; 2</code> 的下标 <code>k</code></td>
		</tr>
		<tr>
			<td>(1, 4)</td>
			<td>1</td>
			<td>5</td>
			<td><code>nums[2] = 4</code> 和 <code>nums[3] = 1</code> 都不小于 1</td>
		</tr>
		<tr>
			<td>(3, 4)</td>
			<td>1</td>
			<td>5</td>
			<td>不存在满足 <code>3 &lt; k &lt; 4</code> 的下标 <code>k</code></td>
		</tr>
	</tbody>
</table>

<p>因此，答案为 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [6,7,6,6,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<table style="border-collapse: collapse; text-align: center; width: 70%;">
	<thead>
		<tr>
			<th style="padding: 8px;"><code>(i, j)</code></th>
			<th style="padding: 8px;"><code>nums[i]</code></th>
			<th style="padding: 8px;"><code>nums[j]</code></th>
			<th style="padding: 8px;">为何是影子对</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>(0, 1)</td>
			<td>6</td>
			<td>7</td>
			<td>不存在满足 <code>0 &lt; k &lt; 1</code> 的下标 <code>k</code></td>
		</tr>
		<tr>
			<td>(0, 4)</td>
			<td>6</td>
			<td>7</td>
			<td><code>nums[1] = 7</code>、<code>nums[2] = 6</code> 和 <code>nums[3] = 6</code> 都不小于 6</td>
		</tr>
		<tr>
			<td>(2, 4)</td>
			<td>6</td>
			<td>7</td>
			<td><code>nums[3] = 6</code> 不小于 6</td>
		</tr>
		<tr>
			<td>(3, 4)</td>
			<td>6</td>
			<td>7</td>
			<td>不存在满足 <code>3 &lt; k &lt; 4</code> 的下标 <code>k</code></td>
		</tr>
	</tbody>
</table>

<p>因此，答案为 4。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<table style="border-collapse: collapse; text-align: center; width: 70%;">
	<thead>
		<tr>
			<th style="padding: 8px;"><code>(i, j)</code></th>
			<th style="padding: 8px;"><code>nums[i]</code></th>
			<th style="padding: 8px;"><code>nums[j]</code></th>
			<th style="padding: 8px;">为何是影子对</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>(0, 1)</td>
			<td>1</td>
			<td>2</td>
			<td>不存在满足 <code>0 &lt; k &lt; 1</code> 的下标 <code>k</code></td>
		</tr>
		<tr>
			<td>(0, 2)</td>
			<td>1</td>
			<td>3</td>
			<td><code>nums[1] = 2</code> 不小于 1</td>
		</tr>
		<tr>
			<td>(0, 3)</td>
			<td>1</td>
			<td>4</td>
			<td><code>nums[1] = 2</code> 和 <code>nums[2] = 3</code> 都不小于 1</td>
		</tr>
		<tr>
			<td>(1, 2)</td>
			<td>2</td>
			<td>3</td>
			<td>不存在满足 <code>1 &lt; k &lt; 2</code> 的下标 <code>k</code></td>
		</tr>
		<tr>
			<td>(1, 3)</td>
			<td>2</td>
			<td>4</td>
			<td><code>nums[2] = 3</code> 不小于 2</td>
		</tr>
		<tr>
			<td>(2, 3)</td>
			<td>3</td>
			<td>4</td>
			<td>不存在满足 <code>2 &lt; k &lt; 3</code> 的下标 <code>k</code></td>
		</tr>
	</tbody>
</table>

<p>因此，答案为 6。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 在已知 $\textit{nums}[i] < \textit{nums}[j]$ 的前提下，条件「不存在 $i < k < j$ 使得 $\textit{nums}[k] < \textit{nums}[i] < \textit{nums}[j]$」等价于「不存在 $i < k < j$ 使得 $\textit{nums}[k] < \textit{nums}[i]$」。也就是说，只要在 $i$ 之后出现了一个严格小于 $\textit{nums}[i]$ 的元素，下标 $i$ 之后就再也无法作为影子对的左端点。
>
> 按右端点从左到右扫描：当遇到当前元素 $x$ 时，之前所有严格大于 $x$ 的元素都会被 $x$「淘汰」，且它们本身也不满足 $\textit{nums}[i] < x$，可以直接从候选集合中弹出。
>
> 弹出之后，所有仍存活的元素都满足 $\le x$ 且值单调不降。将相同值的计数合并存储在栈中，就能在 $O(1)$ 时间内算出严格小于 $x$ 的存活左端点数量。

我们维护一个值严格递增的单调栈，用两个并行数组 $\textit{stkVal}$ 和 $\textit{stkCnt}$ 分别记录栈中每个值及其对应的存活下标个数，同时用 $\textit{total}$ 维护当前栈内所有存活下标的总数。

从左到右遍历数组 $\textit{nums}$，对当前元素 $x = \textit{nums}[i]$：

1. 当栈非空且栈顶值 $\textit{stkVal}[\text{top}] > x$ 时，弹出栈顶元素，并将 $\textit{total}$ 减去对应的 $\textit{stkCnt}[\text{top}]$，因为这些元素已被 $x$ 阻断。
2. 此时栈内剩余的所有元素都满足 $\le x$ 且在当前下标之前未被更小元素阻断：
   - 若栈顶值恰好等于 $x$，则除栈顶这批与 $x$ 相等的元素外，其余 $\textit{total} - \textit{stkCnt}[\text{top}]$ 个存活下标都严格小于 $x$，累加到答案 $\textit{result}$ 中，并将 $\textit{stkCnt}[\text{top}]$ 加 $1$。
   - 否则，栈内全部 $\textit{total}$ 个存活下标的值都严格小于 $x$，将 $\textit{total}$ 累加到 $\textit{result}$ 中，并将值 $x$ 与计数 $1$ 入栈。
3. 将 $\textit{total}$ 加 $1$，表示当前下标加入存活集合。

遍历结束后返回 $\textit{result}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> Given $\textit{nums}[i] < \textit{nums}[j]$, the condition "there is no $i < k < j$ such that $\textit{nums}[k] < \textit{nums}[i] < \textit{nums}[j]$" is equivalent to "there is no $i < k < j$ such that $\textit{nums}[k] < \textit{nums}[i]$". That is, as soon as an element strictly smaller than $\textit{nums}[i]$ appears after index $i$, index $i$ can never serve as the left endpoint of a shadow pair again.
>
> Scanning the right endpoint from left to right: when encountering the current element $x$, all earlier elements strictly greater than $x$ are "eliminated" by $x$, and they also fail $\textit{nums}[i] < x$, so they can be popped directly from the candidate set.
>
> After popping, all remaining surviving elements satisfy $\le x$ and are non-decreasing in value. By merging counts of equal values on the stack, we can compute the number of surviving left endpoints strictly less than $x$ in $O(1)$ time.

We maintain a strictly increasing monotonic stack using two parallel arrays $\textit{stkVal}$ and $\textit{stkCnt}$ to record each value on the stack and its number of surviving indices, while using $\textit{total}$ to track the total number of surviving indices currently in the stack.

Traverse the array $\textit{nums}$ from left to right; for each current element $x = \textit{nums}[i]$:

1. While the stack is non-empty and the top value satisfies $\textit{stkVal}[\text{top}] > x$, pop the top element and subtract its corresponding $\textit{stkCnt}[\text{top}]$ from $\textit{total}$, as those elements have been blocked by $x$.
2. At this point, all elements remaining in the stack are $\le x$ and have not been blocked by any smaller element prior to the current index:
   - If the top value equals $x$, then excluding the batch of elements at the top equal to $x$, the remaining $\textit{total} - \textit{stkCnt}[\text{top}]$ surviving indices are all strictly less than $x$. Add this count to $\textit{result}$ and increment $\textit{stkCnt}[\text{top}]$ by $1$.
   - Otherwise, all $\textit{total}$ surviving indices in the stack are strictly less than $x$. Add $\textit{total}$ to $\textit{result}$, and push value $x$ with count $1$ onto the stack.
3. Increment $\textit{total}$ by $1$ to include the current index in the surviving set.

Return $\textit{result}$ after the traversal finishes.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["维护单调递增栈 stkVal 及计数 stkCnt 与 total"]
    A --> B["扫描元素 x, 弹出所有严格大于 x 的栈顶并减 total"]
    B --> C["将严格小于 x 的存活栈内元素个数累加至 ans"]
    C --> D["合并相等值计数或将新元素 x 压栈并更新 total"]
    D --> E{"遍历完数组?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回影子数对总对数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4054 Count Shadow Pairs I.js](./4054%20Count%20Shadow%20Pairs%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-shadow-pairs-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var shadowPairs = function(nums) {
    let result = 0;
    const stkVal = [];
    const stkCnt = [];
    let total = 0;
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        while (stkVal.length > 0 && stkVal[stkVal.length - 1] > x) {
            stkVal.pop();
            total -= stkCnt.pop();
        }
        if (stkVal.length > 0 && stkVal[stkVal.length - 1] === x) {
            result += total - stkCnt[stkCnt.length - 1];
            stkCnt[stkCnt.length - 1]++;
        } else {
            result += total;
            stkVal.push(x);
            stkCnt.push(1);
        }
        total++;
    }
    return result;
};
```

### Go

> 源码：[4054 Count Shadow Pairs I.go](./4054%20Count%20Shadow%20Pairs%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-shadow-pairs-i/description/

func shadowPairs(nums []int) int64 {
	var result int64
	var stkVal, stkCnt []int
	total := 0
	for _, x := range nums {
		for len(stkVal) > 0 && stkVal[len(stkVal)-1] > x {
			stkVal = stkVal[:len(stkVal)-1]
			total -= stkCnt[len(stkCnt)-1]
			stkCnt = stkCnt[:len(stkCnt)-1]
		}
		if len(stkVal) > 0 && stkVal[len(stkVal)-1] == x {
			result += int64(total - stkCnt[len(stkCnt)-1])
			stkCnt[len(stkCnt)-1]++
		} else {
			result += int64(total)
			stkVal = append(stkVal, x)
			stkCnt = append(stkCnt, 1)
		}
		total++
	}
	return result
}
```

### Rust

> 源码：[4054 Count Shadow Pairs I.rs](./4054%20Count%20Shadow%20Pairs%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-shadow-pairs-i/description/

impl Solution {
    pub fn shadow_pairs(nums: Vec<i32>) -> i64 {
        let mut result = 0_i64;
        let mut stk_val: Vec<i32> = Vec::new();
        let mut stk_cnt: Vec<i64> = Vec::new();
        let mut total = 0_i64;

        for x in nums {
            while let Some(&top) = stk_val.last() {
                if top > x {
                    stk_val.pop();
                    total -= stk_cnt.pop().unwrap();
                } else {
                    break;
                }
            }
            if stk_val.last() == Some(&x) {
                let last_cnt = *stk_cnt.last().unwrap();
                result += total - last_cnt;
                *stk_cnt.last_mut().unwrap() += 1;
            } else {
                result += total;
                stk_val.push(x);
                stk_cnt.push(1);
            }
            total += 1;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4054](https://leetcode.cn/problems/count-shadow-pairs-i/description/) · [LeetCode #4054](https://leetcode.com/problems/count-shadow-pairs-i/description/)。
