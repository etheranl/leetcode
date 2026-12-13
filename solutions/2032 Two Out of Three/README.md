# [2032. 至少在两个数组中出现的值 (Two Out of Three)](https://leetcode.cn/problems/two-out-of-three/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/two-out-of-three/description/) · [LeetCode 英文题面](https://leetcode.com/problems/two-out-of-three/description/) | 源码：[JavaScript](./2032%20Two%20Out%20of%20Three.js) · [Go](./2032%20Two%20Out%20of%20Three.go) · [Rust](./2032%20Two%20Out%20of%20Three.rs)

## 题目描述

给你三个整数数组 <code>nums1</code>、<code>nums2</code> 和 <code>nums3</code> ，请你构造并返回一个 <strong>元素各不相同的</strong> 数组，且由 <strong>至少</strong> 在 <strong>两个</strong> 数组中出现的所有值组成<em>。</em>数组中的元素可以按 <strong>任意</strong> 顺序排列。
<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,1,3,2], nums2 = [2,3], nums3 = [3]
<strong>输出：</strong>[3,2]
<strong>解释：</strong>至少在两个数组中出现的所有值为：
- 3 ，在全部三个数组中都出现过。
- 2 ，在数组 nums1 和 nums2 中出现过。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [3,1], nums2 = [2,3], nums3 = [1,2]
<strong>输出：</strong>[2,3,1]
<strong>解释：</strong>至少在两个数组中出现的所有值为：
- 2 ，在数组 nums2 和 nums3 中出现过。
- 3 ，在数组 nums1 和 nums2 中出现过。
- 1 ，在数组 nums1 和 nums3 中出现过。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,2,2], nums2 = [4,3,3], nums3 = [5]
<strong>输出：</strong>[]
<strong>解释：</strong>不存在至少在两个数组中出现的值。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length, nums2.length, nums3.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums1[i], nums2[j], nums3[k] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：数组 + 枚举

> **思考**
>
> 值域仅 $[1,100]$，三个数组长度也 $\le 100$。先各自去重，再枚举 $1..100$，看它落入几个集合。出现不少于两次即加入答案。
>
> 实现不依赖位运算，与约束完全吻合。

我们可以先将每个数组中的元素放入数组中，然后枚举 $1$ 到 $100$ 中的每个数 $i$，判断 $i$ 是否在至少两个数组中出现过。若是，则将 $i$ 加入答案数组中。

时间复杂度 $O(n_1 + n_2 + n_3)$，空间复杂度 $O(n_1 + n_2 + n_3)$。其中 $n_1, n_2, n_3$ 分别为数组 $\textit{nums1}$、 $\textit{nums2}$ 和 $\textit{nums3}$ 的长度。

## Solution Explanation (English)

### Solution 1: Array + Enumeration

> **Thinking**
>
> Values lie in $[1,100]$ and each array has length $\le 100$. Deduplicate, then test how many of the three sets contain each $i \in [1,100]$. Keep those present at least twice.
>
> No bit tricks are required under these bounds.

We can first put each element of the arrays into an array, then enumerate each number $i$ from $1$ to $100$, and check whether $i$ appears in at least two arrays. If so, add $i$ to the answer array.

The time complexity is $O(n_1 + n_2 + n_3)$, and the space complexity is $O(n_1 + n_2 + n_3)$, where $n_1, n_2, n_3$ are the lengths of the arrays $\textit{nums1}$, $\textit{nums2}$, and $\textit{nums3}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1, nums2, nums3"]) --> A["分别映射为长度 101 的存在标记数组 s1, s2, s3"]
    A --> B["枚举值 v 从 1 到 100"]
    B --> C{"s1[v] + s2[v] + s3[v] ≥ 2?"}
    C -->|"是"| D["将 v 加入结果数组 ans"]
    C -->|"否"| E["跳过当前值 v"]
    D --> B
    E --> B
    B -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2032 Two Out of Three.js](./2032%20Two%20Out%20of%20Three.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/two-out-of-three/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[]} nums3
 * @return {number[]}
 */
function twoOutOfThree(nums1, nums2, nums3) {
    const get = (nums)=>{
        const s = new Array(101).fill(0);
        for (const v of nums){
            s[v] = 1;
        }
        return s;
    };
    const s1 = get(nums1), s2 = get(nums2), s3 = get(nums3);
    const ans = [];
    for(let i = 1; i <= 100; i++){
        if (s1[i] + s2[i] + s3[i] > 1) {
            ans.push(i);
        }
    }
    return ans;
}
```

### Go

> 源码：[2032 Two Out of Three.go](./2032%20Two%20Out%20of%20Three.go)

```go
// @desc see:https://leetcode.com/problems/two-out-of-three/description/

func twoOutOfThree(nums1 []int, nums2 []int, nums3 []int) (ans []int) {
	get := func(nums []int) (s [101]int) {
		for _, v := range nums {
			s[v] = 1
		}
		return
	}
	s1, s2, s3 := get(nums1), get(nums2), get(nums3)
	for i := 1; i <= 100; i++ {
		if s1[i]+s2[i]+s3[i] > 1 {
			ans = append(ans, i)
		}
	}
	return
}
```

### Rust

> 源码：[2032 Two Out of Three.rs](./2032%20Two%20Out%20of%20Three.rs)

```rust
// @desc see:https://leetcode.com/problems/two-out-of-three/description/

impl Solution {
    pub fn two_out_of_three(nums1: Vec<i32>, nums2: Vec<i32>, nums3: Vec<i32>) -> Vec<i32> {
        let get = |nums: Vec<i32>| -> [i32; 101] {
            let mut s = [0; 101];
            for v in nums {
                s[v as usize] = 1;
            }
            s
        };

        let s1 = get(nums1);
        let s2 = get(nums2);
        let s3 = get(nums3);
        let mut ans = Vec::new();

        for i in 1..=100 {
            if s1[i] + s2[i] + s3[i] > 1 {
                ans.push(i as i32);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2032](https://leetcode.cn/problems/two-out-of-three/description/) · [LeetCode #2032](https://leetcode.com/problems/two-out-of-three/description/)。
