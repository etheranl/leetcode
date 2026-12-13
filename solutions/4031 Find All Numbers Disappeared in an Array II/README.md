# [4031. 找到所有数组中消失的数字 II (Find All Numbers Disappeared in an Array II)](https://leetcode.cn/problems/find-all-numbers-disappeared-in-an-array-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-all-numbers-disappeared-in-an-array-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/description/) | 源码：[JavaScript](./4031%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array%20II.js) · [Go](./4031%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array%20II.go) · [Rust](./4031%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，以及两个整数 <code>lower</code> 和 <code>upper</code>。</p>

<p>如果一个整数位于区间 <code>[lower, upper]</code> 内（包含两个端点），但没有出现在 <code>nums</code> 中，则称其为&nbsp;<strong>缺失整数</strong>&nbsp;。</p>

<p>返回一个二维整数数组，其中每个元素的形式为 <code>[start, end]</code>，表示一段由缺失整数组成的<strong>&nbsp;连续区间&nbsp;</strong>。请按<strong>&nbsp;递增</strong>&nbsp;顺序返回这些区间。如果不存在缺失整数，则返回空数组。</p>

<p><strong>注意：</strong>连续的缺失整数应合并为同一个区间。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,9,7], lower = 1, upper = 12</span></p>

<p><strong>输出：</strong> <span class="example-io">[[1,2],[4,6],[8,8],[10,12]]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>缺失整数为 <code>[1, 2, 4, 5, 6, 8, 10, 11, 12]</code>。</li>
	<li>将这些缺失整数合并成最少数量的连续区间后，得到 <code>[1, 2]</code>、<code>[4, 6]</code>、<code>[8, 8]</code> 和 <code>[10, 12]</code>。</li>
	<li>因此，答案为 <code>[[1, 2], [4, 6], [8, 8], [10, 12]]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1], lower = 5, upper = 7</span></p>

<p><strong>输出：</strong> <span class="example-io">[[5,7]]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>缺失整数为 <code>[5, 6, 7]</code>。</li>
	<li>将这些缺失整数合并成最少数量的连续区间后，得到 <code>[5, 7]</code>。</li>
	<li>因此，答案为 <code>[[5, 7]]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,5], lower = 2, upper = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">[]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>不存在缺失整数。</li>
	<li>因此，答案为 <code>[]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= lower &lt;= upper &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 缺失的是 $[\textit{lower},\textit{upper}]$ 中未出现的连续段。若对范围内每个整数查询是否出现，值域可能远大于 $n$。
>
> 将出现值排序去重后，相邻两个落在区间内的数之间的空隙就是一段缺失；再补上相对 $\textit{lower}$ 与 $\textit{upper}$ 的两端空隙。
>
> 用 $\textit{prev}=\textit{lower}-1$ 扫描，遇到 $x-\textit{prev}>1$ 就写入 $[\textit{prev}+1,x-1]$。

我们将数组 $\textit{nums}$ 排序后扫描。用 $\textit{prev}$ 记录上一个已经出现在区间 $[\textit{lower}, \textit{upper}]$ 内的数，初始值为 $\textit{lower} - 1$。

遍历排序后的数组，跳过不在 $[\textit{lower}, \textit{upper}]$ 内的元素。若当前数 $x$ 与 $\textit{prev}$ 之间存在空隙，即 $x - \textit{prev} > 1$，则将缺失区间 $[\textit{prev} + 1, x - 1]$ 加入答案，然后将 $\textit{prev}$ 更新为 $x$。

遍历结束后，若 $\textit{prev} < \textit{upper}$，还需要把末尾区间 $[\textit{prev} + 1, \textit{upper}]$ 加入答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> The missing pieces are the contiguous gaps of $[\textit{lower},\textit{upper}]$ that never appear. Testing every integer in that range would follow the value range rather than $n$.
>
> After sorting and uniquifying the present values, each gap between two consecutive in-range numbers is a missing interval; the two ends relative to $\textit{lower}$ and $\textit{upper}$ are filled in the same way.
>
> Scanning with $\textit{prev}=\textit{lower}-1$, we emit $[\textit{prev}+1,x-1]$ whenever $x-\textit{prev}>1$.

We sort $\textit{nums}$ and then scan it. Let $\textit{prev}$ be the previous number that appears in $[\textit{lower}, \textit{upper}]$, initially $\textit{lower} - 1$.

Iterate over the sorted array and skip values outside $[\textit{lower}, \textit{upper}]$. If there is a gap between the current number $x$ and $\textit{prev}$, i.e. $x - \textit{prev} > 1$, append the missing range $[\textit{prev} + 1, x - 1]$ to the answer, then set $\textit{prev}$ to $x$.

After the scan, if $\textit{prev} < \textit{upper}$, append the trailing range $[\textit{prev} + 1, \textit{upper}]$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与范围 [lower, upper]"]) --> A["将 nums 升序排序并初始化 prev = lower - 1"]
    A --> B["遍历 nums 中落在 [lower, upper] 内的元素 x"]
    B --> C{"x - prev 大于 1?"}
    C -->|"是"| D["将缺失区间 [prev+1, x-1] 写入答案"]
    C -->|"否"| E["跳过空隙"]
    D --> F["更新 prev = x 并继续遍历"]
    E --> F
    F --> G["补齐末尾 [prev+1, upper] 缺失区间并返回"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4031 Find All Numbers Disappeared in an Array II.js](./4031%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} lower
 * @param {number} upper
 * @return {number[][]}
 */
function findDisappearedNumbers(nums, lower, upper) {
    nums.sort((a, b)=>a - b);
    const ans = [];
    let prev = lower - 1;
    for (const x of nums){
        if (x < lower || x > upper) {
            continue;
        }
        if (x - prev > 1) {
            ans.push([
                prev + 1,
                x - 1
            ]);
        }
        prev = x;
    }
    if (prev < upper) {
        ans.push([
            prev + 1,
            upper
        ]);
    }
    return ans;
}
```

### Go

> 源码：[4031 Find All Numbers Disappeared in an Array II.go](./4031%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/description/

func findDisappearedNumbers(nums []int, lower int, upper int) (ans [][]int) {
	sort.Ints(nums)
	prev := lower - 1
	for _, x := range nums {
		if x < lower || x > upper {
			continue
		}
		if x-prev > 1 {
			ans = append(ans, []int{prev + 1, x - 1})
		}
		prev = x
	}
	if prev < upper {
		ans = append(ans, []int{prev + 1, upper})
	}
	return
}
```

### Rust

> 源码：[4031 Find All Numbers Disappeared in an Array II.rs](./4031%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/description/

impl Solution {
    fn three_way_partition(nums: &mut [u32], lower: u32, upper: u32) -> (usize, usize) {
        let mut middle_start = 0;
        let mut middle_end = 0;
        let mut greater_start = nums.len();

        while middle_end < greater_start {
            let num = nums[middle_end];

            if num < lower {
                nums.swap(middle_start, middle_end);
                middle_start += 1;
            } else if upper < num {
                greater_start -= 1;
                nums.swap(middle_end, greater_start);

                continue;
            }

            middle_end += 1;
        }

        (middle_start, middle_end)
    }

    pub fn find_disappeared_numbers(nums: Vec<i32>, lower: i32, upper: i32) -> Vec<Vec<i32>> {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let lower = lower.cast_unsigned();
        let upper = upper.cast_unsigned();
        let (middle_start, middle_end) = Self::three_way_partition(&mut nums, lower, upper);
        let middle = &mut nums[middle_start..middle_end];

        middle.sort_unstable();

        let mut result = Vec::new();
        let mut expected = lower;

        for &num in &*middle {
            if num > expected {
                result.push(vec![expected.cast_signed(), num.cast_signed() - 1]);
            }

            expected = num + 1;
        }

        if upper + 1 != expected {
            result.push(vec![expected.cast_signed(), upper.cast_signed()]);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4031](https://leetcode.cn/problems/find-all-numbers-disappeared-in-an-array-ii/description/) · [LeetCode #4031](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/description/)。
