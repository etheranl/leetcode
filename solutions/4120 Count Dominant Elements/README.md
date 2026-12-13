# [4120. 统计优势元素的数量 (Count Dominant Elements)](https://leetcode.cn/problems/count-dominant-elements/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/count-dominant-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-dominant-elements/description/) | 源码：[JavaScript](./4120%20Count%20Dominant%20Elements.js) · [Go](./4120%20Count%20Dominant%20Elements.go) · [Rust](./4120%20Count%20Dominant%20Elements.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果 <code>nums</code> 中的某个元素 <strong>大于或等于</strong> 其相邻元素的平均值，则称它为 <strong>优势</strong> 元素。</p>

<p><code>nums[i]</code> 的相邻元素是 <code>nums[i - 1]</code> 和 <code>nums[i + 1]</code>，仅在对应下标存在时计入。</p>

<p>没有相邻元素的单个元素视为 <strong>优势</strong> 元素。</p>

<p>返回 <code>nums</code> 中 <strong>优势</strong> 元素的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,10,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>nums[0] = 1</code>，它唯一的相邻元素是 10。由于 <code>1 &lt; 10</code>，它不是优势元素。</li>
	<li>对于 <code>nums[1] = 10</code>，它的相邻元素是 1 和 2，平均值为 <code>(1 + 2) / 2 = 1.5</code>。由于 <code>10 &gt; 1.5</code>，它是优势元素。</li>
	<li>对于 <code>nums[2] = 2</code>，它唯一的相邻元素是 10。由于 <code>2 &lt; 10</code>，它不是优势元素。</li>
</ul>

<p>因此，答案是 1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [6,4,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>nums[0] = 6</code>，它唯一的相邻元素是 4。由于 <code>6 &gt; 4</code>，它是优势元素。</li>
	<li>对于 <code>nums[1] = 4</code>，它的相邻元素是 6 和 2，平均值为 <code>(6 + 2) / 2 = 4</code>。由于 <code>4 = 4</code>，它是优势元素。</li>
	<li>对于 <code>nums[2] = 2</code>，它唯一的相邻元素是 4。由于 <code>2 &lt; 4</code>，它不是优势元素。</li>
</ul>

<p>因此，答案是 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>nums[0] = 7</code>，它没有相邻元素，因此它是优势元素。</li>
</ul>

<p>因此，答案是 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $n$ 不超过 $100$，逐个元素和相邻位置比较即可。
>
> 优势元素要大于等于相邻元素的平均值。单个元素没有邻居，题目规定它本身就是优势元素。
>
> 邻居个数为 $\textit{cnt}$、邻居之和为 $s$ 时，不小于平均值等价于当前值乘 $\textit{cnt}$ 不小于 $s$。左右邻居是否存在，只看下标是否碰到边界。
>
> 因此一遍扫描累加实际存在的邻居，没有邻居或满足不等式就计数。

我们从左到右枚举下标 $i$，用 $s$ 累加存在的相邻元素，用 $\textit{cnt}$ 记录它们的个数。 $i>0$ 时加上 $\textit{nums}[i-1]$， $i<n-1$ 时加上 $\textit{nums}[i+1]$。 $\textit{cnt}=0$ 时当前元素没有邻居，计入答案。否则当 $\textit{nums}[i]\ge s/\textit{cnt}$ 时计入答案。Python 直接比较商，其余语言比较 $\textit{nums}[i]\times\textit{cnt}$ 与 $s$，两者等价。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> $n$ is at most $100$, so each element can be compared with its neighbors directly.
>
> An element is dominant when it is at least the average of its neighbors. A single element has no neighbor, and the statement counts it as dominant.
>
> If $\textit{cnt}$ neighbors sum to $s$, being at least the average is the same as the current value times $\textit{cnt}$ being at least $s$. Whether the left or right neighbor exists depends only on whether the index is on the border.
>
> One pass therefore adds the neighbors that exist, and counts the index when there is no neighbor or the inequality holds.

Scan index $i$ from left to right. Add the existing neighbors into $s$, and let $\textit{cnt}$ be how many there are. If $i>0$, add $\textit{nums}[i-1]$. If $i<n-1$, add $\textit{nums}[i+1]$. The index counts when $\textit{cnt}=0$, since the element has no neighbor. Otherwise it counts when $\textit{nums}[i]\ge s/\textit{cnt}$. Python compares the quotient. The other languages compare $\textit{nums}[i]\times\textit{cnt}$ with $s$, which is the same test.

The time complexity is $O(n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化计数 ans = 0"]
    A --> B["遍历每个下标 i"]
    B --> C["统计存在的左右邻居个数 cnt 与邻居元素之和 s"]
    C --> D{"cnt == 0 或 nums[i] × cnt ≥ s?"}
    D -->|"是"| E["ans 加 1"]
    D -->|"否"| B
    E --> B
    B -->|"扫描完毕"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4120 Count Dominant Elements.js](./4120%20Count%20Dominant%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-dominant-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countDominantElements(nums) {
    let ans = 0;
    for(let i = 0; i < nums.length; i++){
        let s = 0, cnt = 0;
        if (i > 0) {
            s += nums[i - 1];
            cnt++;
        }
        if (i < nums.length - 1) {
            s += nums[i + 1];
            cnt++;
        }
        if (cnt === 0 || nums[i] * cnt >= s) {
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[4120 Count Dominant Elements.go](./4120%20Count%20Dominant%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/count-dominant-elements/description/

func countDominantElements(nums []int) int {
	ans := 0
	for i, x := range nums {
		s, cnt := 0, 0
		if i > 0 {
			s += nums[i-1]
			cnt++
		}
		if i < len(nums)-1 {
			s += nums[i+1]
			cnt++
		}
		if cnt == 0 || x*cnt >= s {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[4120 Count Dominant Elements.rs](./4120%20Count%20Dominant%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/count-dominant-elements/description/

impl Solution {
    pub fn count_dominant_elements(nums: Vec<i32>) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut iter = nums.iter().copied();

        iter.next().map_or(0, |mut left| {
            iter.next().map_or(1, |mut middle| {
                let mut result = i32::from(left >= middle);

                for right in iter {
                    result += i32::from(middle * 2 >= left + right);
                    left = middle;
                    middle = right;
                }

                result + i32::from(middle >= left)
            })
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4120](https://leetcode.cn/problems/count-dominant-elements/description/) · [LeetCode #4120](https://leetcode.com/problems/count-dominant-elements/description/)。
