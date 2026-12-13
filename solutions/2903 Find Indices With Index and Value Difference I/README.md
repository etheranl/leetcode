# [2903. 找出满足差值条件的下标 I (Find Indices With Index and Value Difference I)](https://leetcode.cn/problems/find-indices-with-index-and-value-difference-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/find-indices-with-index-and-value-difference-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-indices-with-index-and-value-difference-i/description/) | 源码：[JavaScript](./2903%20Find%20Indices%20With%20Index%20and%20Value%20Difference%20I.js) · [Go](./2903%20Find%20Indices%20With%20Index%20and%20Value%20Difference%20I.go) · [Rust](./2903%20Find%20Indices%20With%20Index%20and%20Value%20Difference%20I.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、长度为 <code>n</code> 的整数数组 <code>nums</code> ，以及整数 <code>indexDifference</code> 和整数 <code>valueDifference</code> 。</p>

<p>你的任务是从范围 <code>[0, n - 1]</code> 内找出&nbsp; <strong>2</strong> 个满足下述所有条件的下标 <code>i</code> 和 <code>j</code> ：</p>

<ul>
	<li><code>abs(i - j) &gt;= indexDifference</code> 且</li>
	<li><code>abs(nums[i] - nums[j]) &gt;= valueDifference</code></li>
</ul>

<p>返回整数数组 <code>answer</code>。如果存在满足题目要求的两个下标，则 <code>answer = [i, j]</code> ；否则，<code>answer = [-1, -1]</code> 。如果存在多组可供选择的下标对，只需要返回其中任意一组即可。</p>

<p><strong>注意：</strong><code>i</code> 和 <code>j</code> 可能 <strong>相等</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,1,4,1], indexDifference = 2, valueDifference = 4
<strong>输出：</strong>[0,3]
<strong>解释：</strong>在示例中，可以选择 i = 0 和 j = 3 。
abs(0 - 3) &gt;= 2 且 abs(nums[0] - nums[3]) &gt;= 4 。
因此，[0,3] 是一个符合题目要求的答案。
[3,0] 也是符合题目要求的答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,1], indexDifference = 0, valueDifference = 0
<strong>输出：</strong>[0,0]
<strong>解释：</strong>
在示例中，可以选择 i = 0 和 j = 0 。 
abs(0 - 0) &gt;= 0 且 abs(nums[0] - nums[0]) &gt;= 0 。 
因此，[0,0] 是一个符合题目要求的答案。 
[0,1]、[1,0] 和 [1,1] 也是符合题目要求的答案。 
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3], indexDifference = 2, valueDifference = 4
<strong>输出：</strong>[-1,-1]
<strong>解释：</strong>在示例中，可以证明无法找出 2 个满足所有条件的下标。
因此，返回 [-1,-1] 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 50</code></li>
	<li><code>0 &lt;= indexDifference &lt;= 100</code></li>
	<li><code>0 &lt;= valueDifference &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针 + 维护最大最小值

> **思考**
>
> $n \le 100$，枚举全部下标对并检查间距与差值即可。注意到合法对必须满足 $|i-j| \ge \textit{indexDifference}$，因此对每个右端点 $i$，只需在 $[0, i-\textit{indexDifference}]$ 中寻找与 $\textit{nums}[i]$ 差值足够大的值。
>
> 该前缀只需维护最小值与最大值的下标 $mi$、 $mx$。扫描时先纳入刚进入窗口的 $\textit{nums}[j]$，再判断 $\textit{nums}[i]-\textit{nums}[mi]$ 或 $\textit{nums}[mx]-\textit{nums}[i]$ 是否达到 $\textit{valueDifference}$。一次遍历即可给出任意一组下标。

我们用两个指针 $i$ 和 $j$ 来维护一个间隔为 $\textit{indexDifference}$ 的滑动窗口，其中指针 $j$ 和 $i$ 分别指向窗口的左右边界。初始时 $i$ 指向 $\textit{indexDifference}$，而 $j$ 指向 $0$。

我们用 $mi$ 和 $mx$ 来维护指针 $j$ 左侧区间的最小值下标和最大值下标。

当指针 $i$ 向右移动时，我们需要更新 $mi$ 和 $mx$。如果 $\textit{nums}[j] < \textit{nums}[mi]$，则 $mi$ 更新为 $j$；如果 $\textit{nums}[j] > \textit{nums}[mx]$，则 $mx$ 更新为 $j$。更新完 $mi$ 和 $mx$ 后，我们就可以判断是否找到了满足条件的下标对。如果 $\textit{nums}[i] - \textit{nums}[mi] \geq \textit{valueDifference}$，则找到了满足条件的下标对 $[mi, i]$；如果 $\textit{nums}[mx] - \textit{nums}[i] \geq \textit{valueDifference}$，则找到了满足条件的下标对 $[mx, i]$。

如果指针 $i$ 移动到了数组的末尾，说明没有找到满足条件的下标对，返回 $[-1, -1]$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers + Maintaining Maximum and Minimum Values

> **Thinking**
>
> $n \le 100$ allows checking every index pair. A valid pair needs $|i-j| \ge \textit{indexDifference}$, so for each right endpoint $i$ it suffices to search $[0, i-\textit{indexDifference}]$ for a value far enough from $\textit{nums}[i]$.
>
> That prefix is fully described by the indices $mi$ and $mx$ of its minimum and maximum. After folding in the newly eligible $\textit{nums}[j]$, test $\textit{nums}[i]-\textit{nums}[mi]$ and $\textit{nums}[mx]-\textit{nums}[i]$. One scan yields any valid pair.

We use two pointers $i$ and $j$ to maintain a sliding window with a gap of $\textit{indexDifference}$, where $j$ and $i$ point to the left and right boundaries of the window, respectively. Initially, $i$ points to $\textit{indexDifference}$, and $j$ points to $0$.

We use $mi$ and $mx$ to maintain the indices of the minimum and maximum values to the left of pointer $j$.

When pointer $i$ moves to the right, we need to update $mi$ and $mx$. If $\textit{nums}[j] \lt \textit{nums}[mi]$, then $mi$ is updated to $j$; if $\textit{nums}[j] \gt \textit{nums}[mx]$, then $mx$ is updated to $j$. After updating $mi$ and $mx$, we can determine whether we have found a pair of indices that satisfy the condition. If $\textit{nums}[i] - \textit{nums}[mi] \ge \textit{valueDifference}$, then we have found a pair of indices $[mi, i]$ that satisfy the condition; if $\textit{nums}[mx] - \textit{nums}[i] \ge \textit{valueDifference}$, then we have found a pair of indices $[mx, i]$ that satisfy the condition.

If pointer $i$ moves to the end of the array and we have not found a pair of indices that satisfy the condition, we return $[-1, -1]$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与两个差值阈值"]) --> A["初始化前缀最值下标 mi=0, mx=0"]
    A --> B["从 i = indexDifference 起遍历"]
    B --> C["用 j = i - indexDifference 更新 mi 与 mx"]
    C --> D{"与 nums[i] 的差 ≥ valueDifference?"}
    D -->|"是"| Z1(["直接返回匹配下标对"])
    D -->|"否"| E{"遍历完数组?"}
    E -->|"否"| B
    E -->|"是"| Z2(["未找到返回 [-1, -1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2903 Find Indices With Index and Value Difference I.js](./2903%20Find%20Indices%20With%20Index%20and%20Value%20Difference%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-indices-with-index-and-value-difference-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} indexDifference
 * @param {number} valueDifference
 * @return {number[]}
 */
function findIndices(nums, indexDifference, valueDifference) {
    let [mi, mx] = [
        0,
        0
    ];
    for(let i = indexDifference; i < nums.length; ++i){
        const j = i - indexDifference;
        if (nums[j] < nums[mi]) {
            mi = j;
        }
        if (nums[j] > nums[mx]) {
            mx = j;
        }
        if (nums[i] - nums[mi] >= valueDifference) {
            return [
                mi,
                i
            ];
        }
        if (nums[mx] - nums[i] >= valueDifference) {
            return [
                mx,
                i
            ];
        }
    }
    return [
        -1,
        -1
    ];
}
```

### Go

> 源码：[2903 Find Indices With Index and Value Difference I.go](./2903%20Find%20Indices%20With%20Index%20and%20Value%20Difference%20I.go)

```go
// @desc see:https://leetcode.com/problems/find-indices-with-index-and-value-difference-i/description/

func findIndices(nums []int, indexDifference int, valueDifference int) []int {
	mi, mx := 0, 0
	for i := indexDifference; i < len(nums); i++ {
		j := i - indexDifference
		if nums[j] < nums[mi] {
			mi = j
		}
		if nums[j] > nums[mx] {
			mx = j
		}
		if nums[i]-nums[mi] >= valueDifference {
			return []int{mi, i}
		}
		if nums[mx]-nums[i] >= valueDifference {
			return []int{mx, i}
		}
	}
	return []int{-1, -1}
}
```

### Rust

> 源码：[2903 Find Indices With Index and Value Difference I.rs](./2903%20Find%20Indices%20With%20Index%20and%20Value%20Difference%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/find-indices-with-index-and-value-difference-i/description/

impl Solution {
    pub fn find_indices(nums: Vec<i32>, index_difference: i32, value_difference: i32) -> Vec<i32> {
        let index_difference = index_difference as usize;
        let mut mi = 0;
        let mut mx = 0;

        for i in index_difference..nums.len() {
            let j = i - index_difference;

            if nums[j] < nums[mi] {
                mi = j;
            }

            if nums[j] > nums[mx] {
                mx = j;
            }

            if nums[i] - nums[mi] >= value_difference {
                return vec![mi as i32, i as i32];
            }

            if nums[mx] - nums[i] >= value_difference {
                return vec![mx as i32, i as i32];
            }
        }

        vec![-1, -1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2903](https://leetcode.cn/problems/find-indices-with-index-and-value-difference-i/description/) · [LeetCode #2903](https://leetcode.com/problems/find-indices-with-index-and-value-difference-i/description/)。
