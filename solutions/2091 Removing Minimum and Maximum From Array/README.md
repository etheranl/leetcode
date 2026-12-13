# [2091. 从数组中移除最大值和最小值 (Removing Minimum and Maximum From Array)](https://leetcode.cn/problems/removing-minimum-and-maximum-from-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/removing-minimum-and-maximum-from-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/removing-minimum-and-maximum-from-array/description/) | 源码：[JavaScript](./2091%20Removing%20Minimum%20and%20Maximum%20From%20Array.js) · [Go](./2091%20Removing%20Minimum%20and%20Maximum%20From%20Array.go) · [Rust](./2091%20Removing%20Minimum%20and%20Maximum%20From%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的数组 <code>nums</code> ，数组由若干 <strong>互不相同</strong> 的整数组成。</p>

<p><code>nums</code> 中有一个值最小的元素和一个值最大的元素。分别称为 <strong>最小值</strong> 和 <strong>最大值</strong> 。你的目标是从数组中移除这两个元素。</p>

<p>一次 <strong>删除</strong> 操作定义为从数组的 <strong>前面</strong> 移除一个元素或从数组的 <strong>后面</strong> 移除一个元素。</p>

<p>返回将数组中 <strong>最小值</strong> 和 <strong>最大值</strong> <strong>都</strong> 移除需要的 <strong>最小</strong> 删除次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,<em><strong>10</strong></em>,7,5,4,<em><strong>1</strong></em>,8,6]
<strong>输出：</strong>5
<strong>解释：</strong>
数组中的最小元素是 nums[5] ，值为 1 。
数组中的最大元素是 nums[1] ，值为 10 。
将最大值和最小值都移除需要从数组前面移除 2 个元素，从数组后面移除 3 个元素。
结果是 2 + 3 = 5 ，这是所有可能情况中的最小删除次数。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,<em><strong>-4</strong></em>,<em><strong>19</strong></em>,1,8,-2,-3,5]
<strong>输出：</strong>3
<strong>解释：</strong>
数组中的最小元素是 nums[1] ，值为 -4 。
数组中的最大元素是 nums[2] ，值为 19 。
将最大值和最小值都移除需要从数组前面移除 3 个元素。
结果是 3 ，这是所有可能情况中的最小删除次数。 
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [<em><strong>101</strong></em>]
<strong>输出：</strong>1
<strong>解释：</strong>
数组中只有这一个元素，那么它既是数组中的最小值又是数组中的最大值。
移除它只需要 1 次删除操作。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>nums</code> 中的整数 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次只能删两端，要删掉最小值与最大值所在位置。三种策略：只从左删到更靠右的那个，只从右删到更靠左的那个，或两端各删一段。
>
> 先定位 $mi,mx$ 并令 $mi<mx$，再取 $mx+1$、 $n-mi$、 $mi+1+n-mx$ 的最小。一次遍历定位最值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Deletions happen only at the ends; both the minimum and maximum indices must go. Three plans: delete from the left through the righter index, from the right through the lefter, or from both ends.
>
> Locate $mi,mx$, order them, and take $\min(mx+1,\,n-mi,\,mi+1+n-mx)$. One scan finds the extrema.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["定位最小值与最大值下标并排序为 left ≤ right"]
    A --> B["计算全从左端删步数 right + 1"]
    B --> C["计算全从右端删步数 n - left"]
    C --> D["计算两端分别删步数 left + 1 + n - right"]
    D --> Z(["返回三种删除策略的最小值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2091 Removing Minimum and Maximum From Array.js](./2091%20Removing%20Minimum%20and%20Maximum%20From%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/removing-minimum-and-maximum-from-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minimumDeletions(nums) {
    const n = nums.length;
    if (n == 1) return 1;
    let i = nums.indexOf(Math.min(...nums));
    let j = nums.indexOf(Math.max(...nums));
    let left = Math.min(i, j);
    let right = Math.max(i, j);
    return Math.min(left + 1 + n - right, right + 1, n - left);
}
```

### Go

> 源码：[2091 Removing Minimum and Maximum From Array.go](./2091%20Removing%20Minimum%20and%20Maximum%20From%20Array.go)

```go
// @desc see:https://leetcode.com/problems/removing-minimum-and-maximum-from-array/description/

func minimumDeletions(nums []int) int {
	mi, mx, n := 0, 0, len(nums)
	for i, num := range nums {
		if num < nums[mi] {
			mi = i
		}
		if num > nums[mx] {
			mx = i
		}
	}
	if mi > mx {
		mi, mx = mx, mi
	}
	return min(min(mx+1, n-mi), mi+1+n-mx)
}
```

### Rust

> 源码：[2091 Removing Minimum and Maximum From Array.rs](./2091%20Removing%20Minimum%20and%20Maximum%20From%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/removing-minimum-and-maximum-from-array/description/

impl Solution {
    fn min_max(nums: &[i32]) -> (usize, usize) {
        let mut iter = nums.iter().copied().enumerate();
        let mut min = iter.next().unwrap();
        let mut max = min;

        while let Some(left) = iter.next() {
            if let Some(right) = iter.next() {
                let (new_min, new_max) = if right.1 < left.1 { (right, left) } else { (left, right) };

                if new_min.1 < min.1 {
                    min = new_min;
                }

                if new_max.1 > max.1 {
                    max = new_max;
                }
            } else {
                if left.1 < min.1 {
                    min = left;
                } else if left.1 > max.1 {
                    max = left;
                }

                break;
            }
        }

        (min.0, max.0)
    }

    pub fn minimum_deletions(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let (i, j) = Self::min_max(&nums);
        let (i, j) = if j < i { (j, i) } else { (i, j) };
        let candidate_1 = j + 1;
        let candidate_2 = n - i;
        let candidate_3 = i + 1 + (n - j);

        candidate_1.min(candidate_2).min(candidate_3) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2091](https://leetcode.cn/problems/removing-minimum-and-maximum-from-array/description/) · [LeetCode #2091](https://leetcode.com/problems/removing-minimum-and-maximum-from-array/description/)。
