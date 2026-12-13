# [228. 汇总区间 (Summary Ranges)](https://leetcode.cn/problems/summary-ranges/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/summary-ranges/description/) · [LeetCode 英文题面](https://leetcode.com/problems/summary-ranges/description/) | 源码：[JavaScript](./228%20Summary%20Ranges.js) · [Go](./228%20Summary%20Ranges.go) · [Rust](./228%20Summary%20Ranges.rs)

## 题目描述

<p>给定一个 &nbsp;<strong>无重复元素</strong> 的&nbsp;<strong>有序</strong> 整数数组 <code>nums</code> 。</p>

<p>区间 <code>[a,b]</code> 是从 <code>a</code> 到 <code>b</code>（包含）的所有整数的集合。</p>

<p>返回 <em><strong>恰好覆盖数组中所有数字</strong> 的 <strong>最小有序</strong> 区间范围列表&nbsp;</em>。也就是说，<code>nums</code> 的每个元素都恰好被某个区间范围所覆盖，并且不存在属于某个区间但不属于 <code>nums</code> 的数字 <code>x</code> 。</p>

<p>列表中的每个区间范围 <code>[a,b]</code> 应该按如下格式输出：</p>

<ul>
	<li><code>"a-&gt;b"</code> ，如果 <code>a != b</code></li>
	<li><code>"a"</code> ，如果 <code>a == b</code></li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,1,2,4,5,7]
<strong>输出：</strong>["0-&gt;2","4-&gt;5","7"]
<strong>解释：</strong>区间范围是：
[0,2] --&gt; "0-&gt;2"
[4,5] --&gt; "4-&gt;5"
[7,7] --&gt; "7"
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,2,3,4,6,8,9]
<strong>输出：</strong>["0","2-&gt;4","6","8-&gt;9"]
<strong>解释：</strong>区间范围是：
[0,0] --&gt; "0"
[2,4] --&gt; "2-&gt;4"
[6,6] --&gt; "6"
[8,9] --&gt; "8-&gt;9"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= nums.length &lt;= 20</code></li>
	<li><code>-2<sup>31</sup> &lt;= nums[i] &lt;= 2<sup>31</sup> - 1</code></li>
	<li><code>nums</code> 中的所有值都 <strong>互不相同</strong></li>
	<li><code>nums</code> 按升序排列</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 数组已有序且无重复，连续段即相邻差为 $1$ 的最长区间。一次扫描即可切分。
>
> 双指针 $i,j$ 标出一段，直到 $\textit{nums}[j+1]\neq \textit{nums}[j]+1$，再格式化为单点或 $a{\to}b$。

我们可以用双指针 $i$ 和 $j$ 找出每个区间的左右端点。

遍历数组，当 $j + 1 < n$ 且 $\textit{nums}[j + 1] = \textit{nums}[j] + 1$ 时，指针 $j$ 向右移动，否则区间 $[i, j]$ 已经找到，将其加入答案，然后将指针 $i$ 移动到 $j + 1$ 的位置，继续寻找下一个区间。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> The array is sorted and unique, so a range is a maximal run of neighbors that differ by $1$. One scan can cut the runs.
>
> Pointers $i,j$ mark a segment until $\textit{nums}[j+1]\neq \textit{nums}[j]+1$, then format a singleton or $a{\to}b$.

We can use two pointers $i$ and $j$ to find the left and right endpoints of each interval.

Traverse the array, when $j + 1 < n$ and $\textit{nums}[j + 1] = \textit{nums}[j] + 1$, move $j$ to the right, otherwise the interval $[i, j]$ has been found, add it to the answer, then move $i$ to the position of $j + 1$, and continue to find the next interval.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序无重复数组 nums"]) --> A["初始化指针 i = 0 与结果列表 res"]
    A --> B["记当前段起点 start = nums[i]"]
    B --> C{"nums[i+1] 等于 nums[i] + 1 ?"}
    C -->|"是"| D["指针 i 右移一位继续延伸区间"]
    D --> C
    C -->|"否"| E["格式化为单点或 start→nums[i] 存入 res"]
    E --> F["令 i = i + 1 处理下一段"]
    F --> B
    F --> Z(["遍历完成返回 res"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[228 Summary Ranges.js](./228%20Summary%20Ranges.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/summary-ranges/description/
 */

/**
 * @param {number[]} nums
 * @return {string[]}
 */
var summaryRanges = function (nums) {
  const result = [];
  for (let i = 0; i < nums.length; i++) {
    const start = nums[i];
    while (i + 1 < nums.length && nums[i + 1] === nums[i] + 1) i++;
    result.push(start === nums[i] ? String(start) : start + '->' + nums[i]);
  }
  return result;
};
```

### Go

> 源码：[228 Summary Ranges.go](./228%20Summary%20Ranges.go)

```go
// @desc see:https://leetcode.com/problems/summary-ranges/description/

func summaryRanges(nums []int) (ans []string) {
	f := func(i, j int) string {
		if i == j {
			return strconv.Itoa(nums[i])
		}
		return strconv.Itoa(nums[i]) + "->" + strconv.Itoa(nums[j])
	}
	for i, j, n := 0, 0, len(nums); i < n; i = j + 1 {
		j = i
		for j+1 < n && nums[j+1] == nums[j]+1 {
			j++
		}
		ans = append(ans, f(i, j))
	}
	return
}
```

### Rust

> 源码：[228 Summary Ranges.rs](./228%20Summary%20Ranges.rs)

```rust
// @desc see:https://leetcode.com/problems/summary-ranges/description/

impl Solution {
    #[allow(dead_code)]
    pub fn summary_ranges(nums: Vec<i32>) -> Vec<String> {
        if nums.is_empty() {
            return vec![];
        }

        let mut ret = Vec::new();
        let mut start = nums[0];
        let mut prev = nums[0];
        let mut current = 0;
        let n = nums.len();

        for i in 1..n {
            current = nums[i];
            if current != prev + 1 {
                if start == prev {
                    ret.push(start.to_string());
                } else {
                    ret.push(start.to_string() + "->" + &prev.to_string());
                }
                start = current;
                prev = current;
            } else {
                prev = current;
            }
        }

        if start == prev {
            ret.push(start.to_string());
        } else {
            ret.push(start.to_string() + "->" + &prev.to_string());
        }

        ret
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #228](https://leetcode.cn/problems/summary-ranges/description/) · [LeetCode #228](https://leetcode.com/problems/summary-ranges/description/)。
