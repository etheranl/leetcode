# [3819. 非负元素轮替 (Rotate Non Negative Elements)](https://leetcode.cn/problems/rotate-non-negative-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/rotate-non-negative-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rotate-non-negative-elements/description/) | 源码：[JavaScript](./3819%20Rotate%20Non%20Negative%20Elements.js) · [Go](./3819%20Rotate%20Non%20Negative%20Elements.go) · [Rust](./3819%20Rotate%20Non%20Negative%20Elements.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>将数组中&nbsp;<strong>非负&nbsp;</strong>元素以循环的方式&nbsp;<strong>向左</strong>&nbsp;轮替&nbsp;<code>k</code> 个位置。</p>

<p>所有&nbsp;<strong>负数</strong>&nbsp;元素必须保持在它们原来的位置，不进行移动。</p>

<p>轮替后，将&nbsp;<strong>非负&nbsp;</strong>元素按照新的顺序放回数组中，仅填充原先包含<strong>&nbsp;非负</strong>&nbsp;值的位置，并&nbsp;<strong>跳过所有负数</strong>&nbsp;的位置。</p>

<p>返回处理后的数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,-2,3,-4], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">[3,-2,1,-4]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>非负元素按顺序为 <code>[1, 3]</code>。</li>
	<li>以 <code>k = 3</code> 进行向左轮替，结果为：
	<ul>
		<li><code>[1, 3] -&gt; [3, 1] -&gt; [1, 3] -&gt; [3, 1]</code></li>
	</ul>
	</li>
	<li>将它们放回非负值对应的位置，结果为 <code>[3, -2, 1, -4]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-3,-2,7], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">[-3,-2,7]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>非负元素按顺序为 <code>[7]</code>。</li>
	<li>以 <code>k = 1</code> 进行向左轮替，结果为 <code>[7]</code>。</li>
	<li>将它们放回非负值对应的位置，结果为 <code>[-3, -2, 7]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,4,-9,6], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">[6,5,-9,4]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>非负元素按顺序为 <code>[5, 4, 6]</code>。</li>
	<li>以 <code>k = 2</code> 进行向左轮替，结果为 <code>[6, 5, 4]</code>。</li>
	<li>将它们放回非负值对应的位置，结果为 <code>[6, 5, -9, 4]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 仅非负元素循环左移 $k$ 位，负数位置不动。 $n \le 10^5$，就地交错移动易出错且不必。
>
> 非负元素构成一条独立序列，负数只是占位。先抽出非负序列，在其上做轮换，再按原空位填回。
>
> 新下标为 $((i-k)\bmod m+m)\bmod m$，其中 $m$ 为非负个数。
>
> 第二次扫描只改非负槽位，负数保持原值。

我们先提取出数组中所有的非负元素，存储在一个新的数组 $t$ 中。

然后，我们创建一个与 $t$ 大小相同的数组 $d$，用于存储轮替后的非负元素。对于 $t$ 中的每个元素 $t[i]$，我们将其放置在 $d$ 中的位置为 $((i - k) \bmod m + m) \bmod m$，其中 $m$ 是非负元素的数量。

接下来，我们遍历原始数组 $\textit{nums}$，对于每个非负元素的位置，我们将其替换为 $d$ 中对应位置的元素。

时间复杂度 $O(n)$，空间复杂度 $O(m)$。其中 $n$ 为数组的长度，而 $m$ 为非负元素的数量。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Non-negative values rotate left by $k$; negatives stay put. $n \le 10^5$, and in-place interleaving is error-prone and unnecessary.
>
> Non-negatives form their own sequence; negatives are only placeholders. Extract, rotate that sequence, then write it back into the old non-negative slots.
>
> The new index is $((i-k)\bmod m+m)\bmod m$ for $m$ non-negative entries.
>
> A second scan fills only those slots; negatives keep their original values.

We first extract all non-negative elements from the array and store them in a new array $t$.

Then, we create an array $d$ of the same size as $t$ to store the rotated non-negative elements. For each element $t[i]$ in $t$, we place it in $d$ at position $((i - k) \bmod m + m) \bmod m$, where $m$ is the number of non-negative elements.

Next, we iterate through the original array $\textit{nums}$. For each position containing a non-negative element, we replace it with the element from the corresponding position in $d$.

The time complexity is $O(n)$, and the space complexity is $O(m)$, where $n$ is the length of the array, and $m$ is the number of non-negative elements.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与步数 k"]) --> A["提取所有 ≥ 0 的元素存入数组 t (长度 m)"]
    A --> B["按公式 ((i - k) % m + m) % m 生成轮替数组 d"]
    B --> C["初始化游标 j = 0 并从头扫描 nums"]
    C --> D{"nums[i] ≥ 0?"}
    D -->|"是"| E["用 d[j++] 替换该位置"]
    D -->|"否"| F["保持负数原位不动"]
    E --> C
    F --> C
    C -->|"扫描完毕"| Z(["返回轮替后的 nums"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3819 Rotate Non Negative Elements.js](./3819%20Rotate%20Non%20Negative%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rotate-non-negative-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function rotateElements(nums, k) {
    const t = nums.filter((x)=>x >= 0);
    const m = t.length;
    const d = new Array(m);
    for(let i = 0; i < m; i++){
        d[((i - k) % m + m) % m] = t[i];
    }
    let j = 0;
    for(let i = 0; i < nums.length; i++){
        if (nums[i] >= 0) {
            nums[i] = d[j++];
        }
    }
    return nums;
}
```

### Go

> 源码：[3819 Rotate Non Negative Elements.go](./3819%20Rotate%20Non%20Negative%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/rotate-non-negative-elements/description/

func rotateElements(nums []int, k int) []int {
	t := make([]int, 0)
	for _, x := range nums {
		if x >= 0 {
			t = append(t, x)
		}
	}
	m := len(t)
	d := make([]int, m)
	for i, x := range t {
		d[((i-k)%m+m)%m] = x
	}
	j := 0
	for i, x := range nums {
		if x >= 0 {
			nums[i] = d[j]
			j++
		}
	}
	return nums
}
```

### Rust

> 源码：[3819 Rotate Non Negative Elements.rs](./3819%20Rotate%20Non%20Negative%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/rotate-non-negative-elements/description/

impl Solution {
    pub fn rotate_elements(mut nums: Vec<i32>, k: i32) -> Vec<i32> {
        let mut t: Vec<i32> = nums.iter().copied().filter(|&x| x >= 0).collect();
        let m = t.len();
        if m == 0 {
            return nums;
        }
        let shift = (k as i64).rem_euclid(m as i64) as usize;
        t.rotate_left(shift);
        let mut j = 0;
        for x in nums.iter_mut() {
            if *x >= 0 {
                *x = t[j];
                j += 1;
            }
        }
        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3819](https://leetcode.cn/problems/rotate-non-negative-elements/description/) · [LeetCode #3819](https://leetcode.com/problems/rotate-non-negative-elements/description/)。
