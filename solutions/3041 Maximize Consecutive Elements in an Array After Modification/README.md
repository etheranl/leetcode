# [3041. 修改数组后最大化数组中的连续元素数目 (Maximize Consecutive Elements in an Array After Modification)](https://leetcode.cn/problems/maximize-consecutive-elements-in-an-array-after-modification/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-consecutive-elements-in-an-array-after-modification/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-consecutive-elements-in-an-array-after-modification/description/) | 源码：[JavaScript](./3041%20Maximize%20Consecutive%20Elements%20in%20an%20Array%20After%20Modification.js) · [Go](./3041%20Maximize%20Consecutive%20Elements%20in%20an%20Array%20After%20Modification.go) · [Rust](./3041%20Maximize%20Consecutive%20Elements%20in%20an%20Array%20After%20Modification.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始只包含 <strong>正</strong>&nbsp;整数的数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>一开始，你可以将数组中 <strong>任意数量</strong> 元素增加 <strong>至多</strong> <code>1</code> 。</p>

<p>修改后，你可以从最终数组中选择 <strong>一个或者更多</strong>&nbsp;元素，并确保这些元素升序排序后是 <strong>连续</strong>&nbsp;的。比方说，<code>[3, 4, 5]</code> 是连续的，但是&nbsp;<code>[3, 4, 6]</code> 和&nbsp;<code>[1, 1, 2, 3]</code>&nbsp;不是连续的。<!-- notionvc: 312f8c5d-40d0-4cd1-96cc-9e96a846735b --></p>

<p>请你返回 <strong>最多</strong>&nbsp;可以选出的元素数目。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [2,1,5,1,1]
<b>输出：</b>3
<b>解释：</b>我们将下标 0 和 3 处的元素增加 1 ，得到结果数组 nums = [3,1,5,2,1] 。
我们选择元素 [<em><strong>3</strong></em>,<em><strong>1</strong></em>,5,<em><strong>2</strong></em>,1] 并将它们排序得到 [1,2,3] ，是连续元素。
最多可以得到 3 个连续元素。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,4,7,10]
<b>输出：</b>1
<b>解释：</b>我们可以选择的最多元素数目是 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 动态规划

> **思考**
>
> 每个元素至多加 $1$，再从修改后的值里选出一段连续整数。 $n \le 10^5$，若枚举连续段的起点再逐个匹配，时间上过不了这组约束。
>
> 排序之后，尚未处理的值都不会更小。连续段一旦断开，更早的结尾长度就不会再被用到，状态可以只留在上一个原始值附近。
>
> 一个数要么保持原值，要么变成比它大 $1$ 的数，所以相对上一个原始值，只需要「以原值结尾」和「以原值加一结尾」两条长度。
>
> 新元素与上一个原始值的差决定它能接到哪一条上。相等时只能作为加一接上去；相差 $1$ 时两条都能延长；相差 $2$ 时只能接上加一那条；再大就重新起段。因此先排序，再按这个顺序扫一遍即可。

我们将数组 $\textit{nums}$ 从小到大排序，然后从左到右扫描。记上一个原始值为 $\textit{prev}$。 $f_0$ 是以 $\textit{prev}$ 结尾的最长连续长度， $f_1$ 是以 $\textit{prev}+1$ 结尾的最长连续长度。每个元素只能保持原值或加 $1$，连续段中同一个值至多出现一次，因此比 $\textit{prev}$ 更早的结尾不必再保存。

设当前元素为 $x$。按 $x$ 与 $\textit{prev}$ 的差转移；转移结束后把 $\textit{prev}$ 更新为 $x$，两条长度改成相对这个新值：

- 若 $x = \textit{prev}$，当前元素不能再作为 $\textit{prev}$。把它加 $1$ 后接到以 $\textit{prev}$ 结尾的连续段上，得到 $f_1 = f_0 + 1$。
- 若 $x = \textit{prev}+1$，保持原值可以延长以 $\textit{prev}$ 结尾的段，加 $1$ 可以延长以 $\textit{prev}+1$ 结尾的段，因此 $f_0$ 与 $f_1$ 都增加 $1$。
- 若 $x = \textit{prev}+2$，只有以 $\textit{prev}+1$ 结尾的段能接上当前原值，新的 $f_0 = f_1 + 1$。把当前元素加 $1$ 则单独成段， $f_1 = 1$。
- 否则两段都无法衔接， $f_0$ 与 $f_1$ 都重置为 $1$。

扫描过程中 $f_0$ 与 $f_1$ 的最大值就是答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Dynamic Programming

> **Thinking**
>
> Each element may increase by at most $1$, and we then select the longest run of consecutive integers. With $n \le 10^5$, matching a candidate run from every possible start is too slow.
>
> After sorting, every unseen value is at least as large as the current one. Once a run breaks, endings from earlier values are useless, so the state only needs to sit next to the previous raw value.
>
> A number either stays unchanged or becomes one larger, which means two lengths are enough relative to the previous raw value: one ending at that value, and one ending at that value plus one.
>
> The gap from the previous raw value decides which length the new element can extend. An equal value can only be appended after it is increased; a gap of $1$ extends both lengths; a gap of $2$ extends only the increased ending; a larger gap starts a new run. Sorting first and then scanning once follows that order.

We sort $\textit{nums}$ in non-decreasing order and scan from left to right. Let $\textit{prev}$ be the previous raw value. $f_0$ is the longest consecutive length ending at $\textit{prev}$, and $f_1$ is the longest consecutive length ending at $\textit{prev}+1$. Each element may stay unchanged or increase by $1$, and a consecutive run contains each value at most once, so endings older than $\textit{prev}$ do not need to be kept.

Let the current element be $x$. The transition depends on the gap between $x$ and $\textit{prev}$. Afterwards $\textit{prev}$ becomes $x$, and the two lengths are read relative to this new value:

- If $x = \textit{prev}$, the current element cannot be used as $\textit{prev}$ again. Increase it by $1$ and append it to the run ending at $\textit{prev}$, which gives $f_1 = f_0 + 1$.
- If $x = \textit{prev}+1$, keeping the raw value extends the run ending at $\textit{prev}$, and increasing it extends the run ending at $\textit{prev}+1$, so both $f_0$ and $f_1$ grow by $1$.
- If $x = \textit{prev}+2$, only the run ending at $\textit{prev}+1$ can take the raw value, so the new $f_0 = f_1 + 1$. Increasing the current element starts a run by itself, so $f_1 = 1$.
- Otherwise neither run can be extended, and both $f_0$ and $f_1$ reset to $1$.

The answer is the maximum of $f_0$ and $f_1$ over the scan.

The time complexity is $O(n \log n)$ and the space complexity is $O(\log n)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["升序排序, 初始化 prev, f0 = 1, f1 = 1, ans = 1"]
    A --> B["遍历当前值 x, 计算与 prev 之差"]
    B --> C{"x - prev ≤ 2?"}
    C -->|"是"| D["按差 0/1/2 分别衔接更新 f0(不加1) 与 f1(加1)"]
    C -->|"否"| E["连续段断开, 重置 f0 = 1, f1 = 1"]
    D --> F["更新 prev = x 与全局最大长度 ans"]
    E --> F
    F --> G{"还有元素?"}
    G -->|"是"| B
    G -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3041 Maximize Consecutive Elements in an Array After Modification.js](./3041%20Maximize%20Consecutive%20Elements%20in%20an%20Array%20After%20Modification.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-consecutive-elements-in-an-array-after-modification/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSelectedElements(nums) {
    nums.sort((a, b)=>a - b);
    let ans = 1;
    let prev = -Infinity;
    let f0 = 1;
    let f1 = 1;
    for (const x of nums){
        if (x === prev) {
            f1 = f0 + 1;
        } else if (x === prev + 1) {
            ++f0;
            ++f1;
        } else if (x === prev + 2) {
            f0 = f1 + 1;
            f1 = 1;
        } else {
            f0 = 1;
            f1 = 1;
        }
        ans = Math.max(ans, f0, f1);
        prev = x;
    }
    return ans;
}
```

### Go

> 源码：[3041 Maximize Consecutive Elements in an Array After Modification.go](./3041%20Maximize%20Consecutive%20Elements%20in%20an%20Array%20After%20Modification.go)

```go
// @desc see:https://leetcode.com/problems/maximize-consecutive-elements-in-an-array-after-modification/description/

func maxSelectedElements(nums []int) int {
	sort.Ints(nums)
	ans, prev := 1, math.MinInt32
	f0, f1 := 1, 1
	for _, x := range nums {
		if x == prev {
			f1 = f0 + 1
		} else if x == prev+1 {
			f0++
			f1++
		} else if x == prev+2 {
			f0 = f1 + 1
			f1 = 1
		} else {
			f0, f1 = 1, 1
		}
		ans = max(ans, f0, f1)
		prev = x
	}
	return ans
}
```

### Rust

> 源码：[3041 Maximize Consecutive Elements in an Array After Modification.rs](./3041%20Maximize%20Consecutive%20Elements%20in%20an%20Array%20After%20Modification.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-consecutive-elements-in-an-array-after-modification/description/

impl Solution {
    pub fn max_selected_elements(mut nums: Vec<i32>) -> i32 {
        nums.sort_unstable();
        let mut ans = 1;
        let mut prev = i32::MIN;
        let mut f0 = 1;
        let mut f1 = 1;
        for &x in &nums {
            if x == prev {
                f1 = f0 + 1;
            } else if x == prev + 1 {
                f0 += 1;
                f1 += 1;
            } else if x == prev + 2 {
                f0 = f1 + 1;
                f1 = 1;
            } else {
                f0 = 1;
                f1 = 1;
            }
            ans = ans.max(f0).max(f1);
            prev = x;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3041](https://leetcode.cn/problems/maximize-consecutive-elements-in-an-array-after-modification/description/) · [LeetCode #3041](https://leetcode.com/problems/maximize-consecutive-elements-in-an-array-after-modification/description/)。
