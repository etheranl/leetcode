# [2149. 按符号重排数组 (Rearrange Array Elements by Sign)](https://leetcode.cn/problems/rearrange-array-elements-by-sign/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/rearrange-array-elements-by-sign/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rearrange-array-elements-by-sign/description/) | 源码：[JavaScript](./2149%20Rearrange%20Array%20Elements%20by%20Sign.js) · [Go](./2149%20Rearrange%20Array%20Elements%20by%20Sign.go) · [Rust](./2149%20Rearrange%20Array%20Elements%20by%20Sign.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> ，数组长度为 <strong>偶数</strong> ，由数目 <strong>相等</strong> 的正整数和负整数组成。</p>

<p>你需要返回满足下述条件的数组&nbsp;<code>nums</code>：</p>

<ol>
	<li>任意&nbsp;<strong>连续</strong> 的两个整数 <strong>符号相反</strong></li>
	<li>对于符号相同的所有整数，<strong>保留</strong> 它们在 <code>nums</code> 中的 <strong>顺序</strong> 。</li>
	<li>重排后数组以正整数开头。</li>
</ol>

<p>重排元素满足上述条件后，返回修改后的数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,1,-2,-5,2,-4]
<strong>输出：</strong>[3,-2,1,-5,2,-4]
<strong>解释：</strong>
nums 中的正整数是 [3,1,2] ，负整数是 [-2,-5,-4] 。
重排的唯一可行方案是 [3,-2,1,-5,2,-4]，能满足所有条件。
像 [1,-2,2,-5,3,-4]、[3,1,2,-2,-5,-4]、[-2,3,-5,1,-4,2] 这样的其他方案是不正确的，因为不满足一个或者多个条件。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [-1,1]
<strong>输出：</strong>[1,-1]
<strong>解释：</strong>
1 是 nums 中唯一一个正整数，-1 是 nums 中唯一一个负整数。
所以 nums 重排为 [1,-1] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>nums.length</code> 是 <strong>偶数</strong></li>
	<li><code>1 &lt;= |nums[i]| &lt;= 10<sup>5</sup></code></li>
	<li><code>nums</code> 由 <strong>相等</strong> 数量的正整数和负整数组成</li>
</ul>

<p>&nbsp;</p>

<p>不需要原地进行修改。</p>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 正负各半，要求交替且各自保持相对顺序。若先拆成两个队列再交错合并，需要额外数组；题目也允许直接按目标下标写入。
>
> 偶数下标放正数、奇数下标放负数，分别用指针 $i$、 $j$ 按原顺序填入。
>
> 一次遍历即可得到新数组。

我们先创建一个长度为 $n$ 的数组 $\textit{ans}$，然后使用两个指针 $i$ 和 $j$ 分别指向 $\textit{ans}$ 的偶数下标和奇数下标，初始时 $i = 0$, $j = 1$。

遍历数组 $\textit{nums}$，如果当前元素 $x$ 为正整数，则将 $x$ 放入 $\textit{ans}[i]$，并将 $i$ 增加 $2$；否则将 $x$ 放入 $\textit{ans}[j]$，并将 $j$ 增加 $2$。

最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> There are equally many positives and negatives; they must alternate and keep their relative order. Splitting into two lists and merging works; we can also write directly to the target indices.
>
> Even indices take positives and odd indices take negatives, advanced by pointers $i$ and $j$ in the original order.
>
> One pass fills the new array.

First, we create an array $\textit{ans}$ of length $n$. Then, we use two pointers $i$ and $j$ to point to the even and odd indices of $\textit{ans}$, respectively, with initial values $i = 0$, $j = 1$.

We iterate through the array $\textit{nums}$. If the current element $x$ is a positive integer, then we place $x$ into $\textit{ans}[i]$ and increase $i$ by $2$; otherwise, we place $x$ into $\textit{ans}[j]$ and increase $j$ by $2$.

Finally, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正负各半的 nums, 设偶指针 i=0, 奇指针 j=1"]) --> A["顺序遍历 nums 中元素 x"]
    A --> B{"x 大于 0?"}
    B -->|"是"| C["写入 ans[i] = x 并令 i += 2"]
    B -->|"否"| D["写入 ans[j] = x 并令 j += 2"]
    C --> E{"数组遍历完毕?"}
    D --> E
    E -->|"否"| A
    E -->|"是"| Z(["返回正负交替排列的数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2149 Rearrange Array Elements by Sign.js](./2149%20Rearrange%20Array%20Elements%20by%20Sign.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rearrange-array-elements-by-sign/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function rearrangeArray(nums) {
    const ans = Array(nums.length);
    let [i, j] = [
        0,
        1
    ];
    for (const x of nums){
        if (x > 0) {
            ans[i] = x;
            i += 2;
        } else {
            ans[j] = x;
            j += 2;
        }
    }
    return ans;
}
```

### Go

> 源码：[2149 Rearrange Array Elements by Sign.go](./2149%20Rearrange%20Array%20Elements%20by%20Sign.go)

```go
// @desc see:https://leetcode.com/problems/rearrange-array-elements-by-sign/description/

func rearrangeArray(nums []int) []int {
	ans := make([]int, len(nums))
	i, j := 0, 1
	for _, x := range nums {
		if x > 0 {
			ans[i] = x
			i += 2
		} else {
			ans[j] = x
			j += 2
		}
	}
	return ans
}
```

### Rust

> 源码：[2149 Rearrange Array Elements by Sign.rs](./2149%20Rearrange%20Array%20Elements%20by%20Sign.rs)

```rust
// @desc see:https://leetcode.com/problems/rearrange-array-elements-by-sign/description/

impl Solution {
    pub fn rearrange_array(nums: Vec<i32>) -> Vec<i32> {
        let mut result = vec![0; nums.len()];
        let mut positive_index = 0;
        let mut negative_index = 1;

        for num in nums {
            let index = if num < 0 {
                &mut negative_index
            } else {
                &mut positive_index
            };

            result[*index] = num;
            *index += 2;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2149](https://leetcode.cn/problems/rearrange-array-elements-by-sign/description/) · [LeetCode #2149](https://leetcode.com/problems/rearrange-array-elements-by-sign/description/)。
