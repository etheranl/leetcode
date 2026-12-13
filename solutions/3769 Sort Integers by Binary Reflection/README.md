# [3769. 二进制反射排序 (Sort Integers by Binary Reflection)](https://leetcode.cn/problems/sort-integers-by-binary-reflection/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-integers-by-binary-reflection/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-integers-by-binary-reflection/description/) | 源码：[JavaScript](./3769%20Sort%20Integers%20by%20Binary%20Reflection.js) · [Go](./3769%20Sort%20Integers%20by%20Binary%20Reflection.go) · [Rust](./3769%20Sort%20Integers%20by%20Binary%20Reflection.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p><strong>二进制反射</strong> 是对一个 <strong>正整数</strong> 的二进制表示按顺序反转（忽略前导零）后，将反转得到的二进制数转为十进制的结果。</p>

<p>请按每个元素的二进制反射值的 <strong>升序</strong> 对数组进行排序。如果两个不同的数字具有相同的二进制反射值，则 <strong>较小</strong> 的原始数字应排在前面。</p>

<p>返回排序后的数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,5,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">[4,4,5]</span></p>

<p><strong>解释：</strong></p>

<p>二进制反射值为：</p>

<ul>
	<li>4 -&gt; (二进制) <code>100</code> -&gt; (反转) <code>001</code> -&gt; 1</li>
	<li>5 -&gt; (二进制) <code>101</code> -&gt; (反转) <code>101</code> -&gt; 5</li>
	<li>4 -&gt; (二进制) <code>100</code> -&gt; (反转) <code>001</code> -&gt; 1</li>
</ul>
根据反射值排序为 <code>[4, 4, 5]</code>。</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,6,5,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">[8,3,6,5]</span></p>

<p><strong>解释：</strong></p>

<p>二进制反射值为：</p>

<ul>
	<li>3 -&gt; (二进制) <code>11</code> -&gt; (反转) <code>11</code> -&gt; 3</li>
	<li>6 -&gt; (二进制) <code>110</code> -&gt; (反转) <code>011</code> -&gt; 3</li>
	<li>5 -&gt; (二进制) <code>101</code> -&gt; (反转) <code>101</code> -&gt; 5</li>
	<li>8 -&gt; (二进制) <code>1000</code> -&gt; (反转) <code>0001</code> -&gt; 1</li>
</ul>
根据反射值排序为 <code>[8, 3, 6, 5]</code>。<br />
注意，3 和 6 的反射值相同，因此需要按原始值的升序排列。</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：自定义排序

> **思考**
>
> 排序关键字是「忽略前导零后的二进制反转」以及原值本身。 $n\le 100$，对每个数按位弹出最低位拼成反射值，再以 $(f(x),x)$ 为键排序。

我们定义一个函数 $f(x)$ 来计算整数 $x$ 的二进制反射值。具体地，我们不断取出 $x$ 的最低位，并将其添加到结果 $y$ 的末尾，直到 $x$ 变为 $0$。

然后，我们对数组 $\textit{nums}$ 进行排序，排序的关键字为每个元素的二进制反射值和原始值的元组 $(f(x), x)$。这样可以确保当两个元素的二进制反射值相同时，较小的原始值会排在前面。

最后，我们返回排序后的数组。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Custom Sorting

> **Thinking**
>
> The sort key is the binary reversal that ignores leading zeros, with the original value as a tie-breaker. With $n\le 100$ we peel the lowest bit of each integer to form its reflection and sort by $(f(x),x)$.

We define a function $f(x)$ to calculate the binary reflection value of integer $x$. Specifically, we continuously extract the lowest bit of $x$ and add it to the end of the result $y$ until $x$ becomes $0$.

Then, we sort the array $\textit{nums}$ with the sorting key being the tuple $(f(x), x)$ of each element's binary reflection value and original value. This ensures that when two elements have the same binary reflection value, the smaller original value will be placed first.

Finally, we return the sorted array.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["定义反射函数 f(x): 循环取最低位拼入结果 y"]
    A --> B["对 nums 执行自定义排序"]
    B --> C["优先按反射值 f(a) - f(b) 升序排列"]
    C --> D["反射值相等时按原值 a - b 升序排列"]
    D --> Z(["返回排序后的数组 nums"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3769 Sort Integers by Binary Reflection.js](./3769%20Sort%20Integers%20by%20Binary%20Reflection.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-integers-by-binary-reflection/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function sortByReflection(nums) {
    const f = (x)=>{
        let y = 0;
        for(; x; x >>= 1){
            y = y << 1 | x & 1;
        }
        return y;
    };
    nums.sort((a, b)=>{
        const fa = f(a);
        const fb = f(b);
        if (fa !== fb) {
            return fa - fb;
        }
        return a - b;
    });
    return nums;
}
```

### Go

> 源码：[3769 Sort Integers by Binary Reflection.go](./3769%20Sort%20Integers%20by%20Binary%20Reflection.go)

```go
// @desc see:https://leetcode.com/problems/sort-integers-by-binary-reflection/description/

func sortByReflection(nums []int) []int {
	f := func(x int) int {
		y := 0
		for x != 0 {
			y = (y << 1) | (x & 1)
			x >>= 1
		}
		return y
	}

	sort.Slice(nums, func(i, j int) bool {
		fi := f(nums[i])
		fj := f(nums[j])
		if fi != fj {
			return fi < fj
		}
		return nums[i] < nums[j]
	})

	return nums
}
```

### Rust

> 源码：[3769 Sort Integers by Binary Reflection.rs](./3769%20Sort%20Integers%20by%20Binary%20Reflection.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-integers-by-binary-reflection/description/

impl Solution {
    pub fn sort_by_reflection(nums: Vec<i32>) -> Vec<i32> {
        let mut nums = nums;

        nums.sort_unstable_by_key(|num| {
            let num = num.cast_unsigned();

            ((num << num.leading_zeros()).reverse_bits(), num)
        });

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3769](https://leetcode.cn/problems/sort-integers-by-binary-reflection/description/) · [LeetCode #3769](https://leetcode.com/problems/sort-integers-by-binary-reflection/description/)。
