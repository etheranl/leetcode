# [3731. 找出缺失的元素 (Find Missing Elements)](https://leetcode.cn/problems/find-missing-elements/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-missing-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-missing-elements/description/) | 源码：[JavaScript](./3731%20Find%20Missing%20Elements.js) · [Go](./3731%20Find%20Missing%20Elements.go) · [Rust](./3731%20Find%20Missing%20Elements.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，数组由若干&nbsp;<b>互不相同</b> 的整数组成。</p>

<p>数组 <code>nums</code> 原本包含了某个范围内的&nbsp;<strong>所有整数&nbsp;</strong>。但现在，其中可能 <strong>缺失</strong> 部分整数。</p>

<p>该范围内的&nbsp;<strong>最小&nbsp;</strong>整数和&nbsp;<strong>最大&nbsp;</strong>整数仍然存在于 <code>nums</code> 中。</p>

<p>返回一个&nbsp;<strong>有序&nbsp;</strong>列表，包含该范围内缺失的所有整数，并&nbsp;<strong>按从小到大排序</strong>。如果没有缺失的整数，返回一个&nbsp;<strong>空&nbsp;</strong>列表。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,2,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">[3]</span></p>

<p><strong>解释：</strong></p>

<p>最小整数为 1，最大整数为 5，因此完整的范围应为 <code>[1,2,3,4,5]</code>。其中只有 3 缺失。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7,8,6,9]</span></p>

<p><strong>输出：</strong> <span class="example-io">[]</span></p>

<p><strong>解释：</strong></p>

<p>最小整数为 6，最大整数为 9，因此完整的范围为 <code>[6,7,8,9]</code>。所有整数均已存在，因此没有缺失的整数。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,3,4]</span></p>

<p><strong>解释：</strong></p>

<p>最小整数为 1，最大整数为 5，因此完整的范围应为 <code>[1,2,3,4,5]</code>。缺失的整数为 2、3 和 4。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 范围由数组最小、最大值确定，缺失值即该闭区间中未出现者。 $n\le 100$，放入集合后扫描 $(mn,mx)$ 即可按升序列出。

我们先找出数组 $\textit{nums}$ 中的最小值和最大值，记为 $mn$ 和 $mx$。然后我们使用哈希表存储数组 $\textit{nums}$ 中的所有元素。

接下来，我们遍历区间 $[mn + 1, mx - 1]$，对于每个整数 $x$，如果 $x$ 不在哈希表中，我们就将其加入答案列表中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> The range is determined by the minimum and maximum of the array; missing values are the integers inside that interval that never appear. With $n\le 100$, a set plus a scan of $(mn,mx)$ lists them in order.

We first find the minimum and maximum values in the array $\textit{nums}$, denoted as $mn$ and $mx$. Then we use a hash table to store all elements in the array $\textit{nums}$.

Next, we iterate through the interval $[mn + 1, mx - 1]$. For each integer $x$, if $x$ is not in the hash table, we add it to the answer list.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["遍历求最小值 mn、最大值 mx 并存入集合 s"]
    A --> B{"枚举区间 (mn, mx) 内的整数 x?"}
    B -->|"是"| C{"x 不在集合 s 中?"}
    C -->|"是"| D["将 x 加入结果列表 ans"]
    D --> B
    C -->|"否"| B
    B -->|"否"| Z(["返回升序缺失列表 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3731 Find Missing Elements.js](./3731%20Find%20Missing%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-missing-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function findMissingElements(nums) {
    let [mn, mx] = [
        100,
        0
    ];
    const s = new Set();
    for (const x of nums){
        mn = Math.min(mn, x);
        mx = Math.max(mx, x);
        s.add(x);
    }
    const ans = [];
    for(let x = mn + 1; x < mx; ++x){
        if (!s.has(x)) {
            ans.push(x);
        }
    }
    return ans;
}
```

### Go

> 源码：[3731 Find Missing Elements.go](./3731%20Find%20Missing%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/find-missing-elements/description/

func findMissingElements(nums []int) (ans []int) {
	mn, mx := 100, 0
	s := make(map[int]bool)
	for _, x := range nums {
        mn = min(mn, x)
        mx = max(mx, x)
		s[x] = true
	}
	for x := mn + 1; x < mx; x++ {
		if !s[x] {
			ans = append(ans, x)
		}
	}
	return
}
```

### Rust

> 源码：[3731 Find Missing Elements.rs](./3731%20Find%20Missing%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/find-missing-elements/description/

impl Solution {
    pub fn find_missing_elements(nums: Vec<i32>) -> Vec<i32> {
        let mut nums = nums;
        let mut exists = [false; 100];
        let mut min = u32::MAX;
        let mut max = 0;

        while let Some(num) = nums.pop() {
            let num = num.cast_unsigned();

            min = min.min(num);
            max = max.max(num);
            exists[num as usize - 1] = true;
        }

        nums.extend(
            (min..=max)
                .zip(&exists[min as usize - 1..])
                .filter_map(|(x, &exists)| (!exists).then_some(x.cast_signed())),
        );

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3731](https://leetcode.cn/problems/find-missing-elements/description/) · [LeetCode #3731](https://leetcode.com/problems/find-missing-elements/description/)。
