# [2905. 找出满足差值条件的下标 II (Find Indices With Index and Value Difference II)](https://leetcode.cn/problems/find-indices-with-index-and-value-difference-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/find-indices-with-index-and-value-difference-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-indices-with-index-and-value-difference-ii/description/) | 源码：[JavaScript](./2905%20Find%20Indices%20With%20Index%20and%20Value%20Difference%20II.js) · [Go](./2905%20Find%20Indices%20With%20Index%20and%20Value%20Difference%20II.go) · [Rust](./2905%20Find%20Indices%20With%20Index%20and%20Value%20Difference%20II.rs)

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
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= indexDifference &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= valueDifference &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 题意与 I 相同，但 $n \le 10^5$，双重循环不可行。合法右端点 $i$ 对应的左端集合仍是前缀 $[0, i-\textit{indexDifference}]$，该前缀的最值随 $i$ 单调扩张。
>
> 为此只需在扫描过程中维护前缀最小值、最大值的下标，并随时检验与 $\textit{nums}[i]$ 的差。时间 $O(n)$，与 I 的实现一致，仅数据范围迫使必须采用这一线性写法。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The statement matches part I, but $n \le 10^5$ rules out a double loop. For each right index $i$ the admissible left set is still the prefix $[0, i-\textit{indexDifference}]$, whose extrema grow monotonically.
>
> Maintain the indices of the prefix minimum and maximum while scanning, and test the difference against $\textit{nums}[i]$. The $O(n)$ implementation is the same as part I; only the constraints force this linear form.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长数组 nums 与差值阈值"]) --> A["初始化前缀极值下标 mi=0, mx=0"]
    A --> B["指针 i 从 indexDifference 线性推进"]
    B --> C["将左侧新进元素 j 纳入 mi, mx 更新"]
    C --> D{"nums[i] 与极值差 ≥ valueDifference?"}
    D -->|"是"| Z1(["立即返回合法下标对"])
    D -->|"否"| E{"i 到达末尾?"}
    E -->|"否"| B
    E -->|"是"| Z2(["返回无解 [-1, -1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2905 Find Indices With Index and Value Difference II.js](./2905%20Find%20Indices%20With%20Index%20and%20Value%20Difference%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-indices-with-index-and-value-difference-ii/description/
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

> 源码：[2905 Find Indices With Index and Value Difference II.go](./2905%20Find%20Indices%20With%20Index%20and%20Value%20Difference%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-indices-with-index-and-value-difference-ii/description/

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

> 源码：[2905 Find Indices With Index and Value Difference II.rs](./2905%20Find%20Indices%20With%20Index%20and%20Value%20Difference%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-indices-with-index-and-value-difference-ii/description/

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
- 题目来源：[力扣中文 #2905](https://leetcode.cn/problems/find-indices-with-index-and-value-difference-ii/description/) · [LeetCode #2905](https://leetcode.com/problems/find-indices-with-index-and-value-difference-ii/description/)。
