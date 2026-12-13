# [2191. 将杂乱无章的数字排序 (Sort the Jumbled Numbers)](https://leetcode.cn/problems/sort-the-jumbled-numbers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-the-jumbled-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-the-jumbled-numbers/description/) | 源码：[JavaScript](./2191%20Sort%20the%20Jumbled%20Numbers.js) · [Go](./2191%20Sort%20the%20Jumbled%20Numbers.go) · [Rust](./2191%20Sort%20the%20Jumbled%20Numbers.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>mapping</code>&nbsp;，它表示一个十进制数的映射规则，<code>mapping[i] = j</code>&nbsp;表示这个规则下将数位&nbsp;<code>i</code>&nbsp;映射为数位 <code>j</code>&nbsp;。</p>

<p>一个整数 <strong>映射后的值</strong>&nbsp;为将原数字每一个数位 <code>i</code>&nbsp;（<code>0 &lt;= i &lt;= 9</code>）映射为&nbsp;<code>mapping[i]</code>&nbsp;。</p>

<p>另外给你一个整数数组&nbsp;<code>nums</code>&nbsp;，请你将数组<em>&nbsp;</em><code>nums</code>&nbsp;中每个数按照它们映射后对应数字非递减顺序排序后返回。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>如果两个数字映射后对应的数字大小相同，则将它们按照输入中的 <strong>相对顺序</strong>&nbsp;排序。</li>
	<li><code>nums</code>&nbsp;中的元素只有在排序的时候需要按照映射后的值进行比较，返回的值应该是输入的元素本身。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>mapping = [8,9,4,0,2,1,3,5,7,6], nums = [991,338,38]
<b>输出：</b>[338,38,991]
<b>解释：</b>
将数字 991 按照如下规则映射：
1. mapping[9] = 6 ，所有数位 9 都会变成 6 。
2. mapping[1] = 9 ，所有数位 1 都会变成 9 。
所以，991 映射的值为 669 。
338 映射为 007 ，去掉前导 0 后得到 7 。
38 映射为 07 ，去掉前导 0 后得到 7 。
由于 338 和 38 映射后的值相同，所以它们的前后顺序保留原数组中的相对位置关系，338 在 38 的前面。
所以，排序后的数组为 [338,38,991] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>mapping = [0,1,2,3,4,5,6,7,8,9], nums = [789,456,123]
<b>输出：</b>[123,456,789]
<b>解释：</b>789 映射为 789 ，456 映射为 456 ，123 映射为 123 。所以排序后数组为 [123,456,789] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>mapping.length == 10</code></li>
	<li><code>0 &lt;= mapping[i] &lt;= 9</code></li>
	<li><code>mapping[i]</code>&nbsp;的值 <strong>互不相同</strong>&nbsp;。</li>
	<li><code>1 &lt;= nums.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt; 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：自定义排序

> **思考**
>
> 按映射后的十进制值排序，映射值相同则保持原相对顺序。需稳定地比较映射值。
>
> 对每个原数按位换成映射数字得到 $y$，与原下标组成键 $(y,i)$ 排序，再按下标取回原数。 $0$ 单独映射，避免空循环。
>
> 从低位拼 $y$ 时用权 $k$ 保证数位顺序。

我们遍历数组 $\textit{nums}$ 中的每个元素 $\textit{nums}[i]$，将其映射后的值 $y$ 与下标 $i$ 一起存入数组 $\textit{arr}$ 中，然后对数组 $\textit{arr}$ 进行排序，最后将排序后的数组 $\textit{arr}$ 中的下标 $i$ 取出，转换为原数组 $\textit{nums}$ 中的元素 $\textit{nums}[i]$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Custom Sorting

> **Thinking**
>
> Sort by the mapped decimal value, keeping the original order on ties. We need a stable comparison on that mapped key.
>
> Map each number digit-wise to $y$, sort pairs $(y,i)$, and gather $\textit{nums}[i]$. Zero is mapped on its own so the loop is not skipped.
>
> A place weight $k$ rebuilds $y$ from the least significant digit.

We traverse each element $\textit{nums}[i]$ in the array $\textit{nums}$, store its mapped value $y$ and index $i$ into the array $\textit{arr}$, then sort the array $\textit{arr}$. Finally, we extract the index $i$ from the sorted array $\textit{arr}$, convert it to the element $\textit{nums}[i]$ in the original array $\textit{nums}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 mapping 与数组 nums"]) --> A["遍历 nums[i]，按 mapping 逐位映射为新值 y（0 单独映射）"]
    A --> B["将二元组 (y, 原下标 i) 存入辅助数组 arr"]
    B --> C["按 y 升序、相同时按原下标 i 升序稳定排序 arr"]
    C --> D["按排序后的下标 i 还原对应原数字"]
    D --> Z(["返回排序后数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2191 Sort the Jumbled Numbers.js](./2191%20Sort%20the%20Jumbled%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-the-jumbled-numbers/description/
 */

/**
 * @param {number[]} mapping
 * @param {number[]} nums
 * @return {number[]}
 */
var sortJumbled = function (mapping, nums) {
    const n = nums.length;
    const f = x => {
        if (x === 0) {
            return mapping[0];
        }
        let y = 0;
        for (let k = 1; x; x = (x / 10) | 0) {
            const v = mapping[x % 10];
            y += v * k;
            k *= 10;
        }
        return y;
    };
    const arr = nums.map((x, i) => [f(x), i]);
    arr.sort((a, b) => (a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]));
    return arr.map(x => nums[x[1]]);
};
```

### Go

> 源码：[2191 Sort the Jumbled Numbers.go](./2191%20Sort%20the%20Jumbled%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/sort-the-jumbled-numbers/description/

func sortJumbled(mapping []int, nums []int) (ans []int) {
	n := len(nums)
	f := func(x int) (y int) {
		if x == 0 {
			return mapping[0]
		}
		for k := 1; x > 0; x /= 10 {
			v := mapping[x%10]
			y = k*v + y
			k *= 10
		}
		return
	}
	arr := make([][2]int, n)
	for i, x := range nums {
		arr[i] = [2]int{f(x), i}
	}
	sort.Slice(arr, func(i, j int) bool { return arr[i][0] < arr[j][0] || arr[i][0] == arr[j][0] && arr[i][1] < arr[j][1] })
	for _, p := range arr {
		ans = append(ans, nums[p[1]])
	}
	return
}
```

### Rust

> 源码：[2191 Sort the Jumbled Numbers.rs](./2191%20Sort%20the%20Jumbled%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-the-jumbled-numbers/description/

impl Solution {
    pub fn sort_jumbled(mapping: Vec<i32>, nums: Vec<i32>) -> Vec<i32> {
        let f = |x: i32| -> i32 {
            if x == 0 {
                return mapping[0];
            }
            let mut y = 0;
            let mut k = 1;
            let mut num = x;
            while num != 0 {
                let v = mapping[(num % 10) as usize];
                y = k * v + y;
                k *= 10;
                num /= 10;
            }
            y
        };

        let n = nums.len();
        let mut arr: Vec<(i32, usize)> = Vec::with_capacity(n);
        for i in 0..n {
            arr.push((f(nums[i]), i));
        }
        arr.sort();

        let mut ans: Vec<i32> = Vec::with_capacity(n);
        for (_, i) in arr {
            ans.push(nums[i]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2191](https://leetcode.cn/problems/sort-the-jumbled-numbers/description/) · [LeetCode #2191](https://leetcode.com/problems/sort-the-jumbled-numbers/description/)。
