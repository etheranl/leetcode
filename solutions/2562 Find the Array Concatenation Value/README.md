# [2562. 找出数组的串联值 (Find the Array Concatenation Value)](https://leetcode.cn/problems/find-the-array-concatenation-value/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-array-concatenation-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-array-concatenation-value/description/) | 源码：[JavaScript](./2562%20Find%20the%20Array%20Concatenation%20Value.js) · [Go](./2562%20Find%20the%20Array%20Concatenation%20Value.go) · [Rust](./2562%20Find%20the%20Array%20Concatenation%20Value.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组&nbsp;<code>nums</code> 。</p>

<p>现定义两个数字的 <strong>串联</strong>&nbsp;是由这两个数值串联起来形成的新数字。</p>

<ul>
	<li>例如，<code>15</code><span style="">&nbsp;和&nbsp;</span><code>49</code>&nbsp;的串联是&nbsp;<code>1549</code> 。</li>
</ul>

<p><code>nums</code>&nbsp;的 <strong>串联值</strong>&nbsp;最初等于 <code>0</code> 。执行下述操作直到&nbsp;<code>nums</code>&nbsp;变为空：</p>

<ul>
	<li>如果&nbsp;<code>nums</code>&nbsp;的长度大于 1，分别选中 <code>nums</code> 中的第一个元素和最后一个元素，将二者串联得到的值加到&nbsp;<code>nums</code>&nbsp;的 <strong>串联值</strong> 上，然后从&nbsp;<code>nums</code>&nbsp;中删除第一个和最后一个元素。例如，如果&nbsp;<code>nums</code> 是 <code>[1, 2, 4, 5, 6]</code>，将 16 添加到串联值。</li>
	<li>如果&nbsp;<code>nums</code>&nbsp;中仅存在一个元素，则将该元素的值加到&nbsp;<code>nums</code> 的串联值上，然后删除这个元素。</li>
</ul>

<p>返回执行完所有操作后<em>&nbsp;</em><code>nums</code> 的串联值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [7,52,2,4]
<b>输出：</b>596
<b>解释：</b>在执行任一步操作前，nums 为 [7,52,2,4] ，串联值为 0 。
 - 在第一步操作中：
我们选中第一个元素 7 和最后一个元素 4 。
二者的串联是 74 ，将其加到串联值上，所以串联值等于 74 。
接着我们从 nums 中移除这两个元素，所以 nums 变为 [52,2] 。
 - 在第二步操作中： 
我们选中第一个元素 52 和最后一个元素 2 。 
二者的串联是 522 ，将其加到串联值上，所以串联值等于 596 。
接着我们从 nums 中移除这两个元素，所以 nums 变为空。
由于串联值等于 596 ，所以答案就是 596 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [5,14,13,8,12]
<b>输出：</b>673
<b>解释：</b>在执行任一步操作前，nums 为 [5,14,13,8,12] ，串联值为 0 。 
- 在第一步操作中： 
我们选中第一个元素 5 和最后一个元素 12 。 
二者的串联是 512 ，将其加到串联值上，所以串联值等于 512 。 
接着我们从 nums 中移除这两个元素，所以 nums 变为 [14,13,8] 。
- 在第二步操作中：
我们选中第一个元素 14 和最后一个元素 8 。
二者的串联是 148 ，将其加到串联值上，所以串联值等于 660 。
接着我们从 nums 中移除这两个元素，所以 nums 变为 [13] 。 
- 在第三步操作中：
nums 只有一个元素，所以我们选中 13 并将其加到串联值上，所以串联值等于 673 。
接着我们从 nums 中移除这个元素，所以 nums 变为空。 
由于串联值等于 673 ，所以答案就是 673 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 反复取两端元素拼接成一个整数并累加，奇数长度时最后剩下中间值。 $n$ 不大，按题意用双指针模拟，字符串拼接后再转回整数即可。

从数组两端开始，每次取出一个元素，将其与另一个元素拼接，然后将拼接后的结果加到答案中。重复这个过程，直到数组为空。

时间复杂度 $O(n \log M)$，空间复杂度 $O(\log M)$。其中 $n$ 和 $M$ 分别是数组的长度和数组中的最大值。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Repeatedly concatenate the two ends into one integer and add it; a leftover middle value is added as-is. $n$ is small, so two pointers plus string concatenation implement the statement.

Starting from both ends of the array, we take out one element at a time, concatenate it with another element, and then add the concatenated result to the answer. We repeat this process until the array is empty.

The time complexity is $O(n \log M)$, and the space complexity is $O(\log M)$, where $n$ and $M$ are the length of the array and the maximum value in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["初始化左右指针 i=0、j=n-1 与结果 ans=0"]
    A --> B{"i 小于 j?"}
    B -->|"是"| C["将 nums[i] 与 nums[j] 字符拼接转数值累加"]
    C --> D["左指针 i 加 1，右指针 j 减 1"]
    D --> B
    B -->|"否"| E{"是否余下单个中间元素 i == j?"}
    E -->|"是"| F["将中间元素 nums[i] 累加至 ans"]
    E -->|"否"| Z(["返回数组串联总值 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2562 Find the Array Concatenation Value.js](./2562%20Find%20the%20Array%20Concatenation%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-array-concatenation-value/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function findTheArrayConcVal(nums) {
    const n = nums.length;
    let ans = 0;
    let i = 0;
    let j = n - 1;
    while(i < j){
        ans += Number(`${nums[i]}${nums[j]}`);
        i++;
        j--;
    }
    if (i === j) {
        ans += nums[i];
    }
    return ans;
}
```

### Go

> 源码：[2562 Find the Array Concatenation Value.go](./2562%20Find%20the%20Array%20Concatenation%20Value.go)

```go
// @desc see:https://leetcode.com/problems/find-the-array-concatenation-value/description/

func findTheArrayConcVal(nums []int) (ans int64) {
	i, j := 0, len(nums)-1
	for ; i < j; i, j = i+1, j-1 {
		x, _ := strconv.Atoi(strconv.Itoa(nums[i]) + strconv.Itoa(nums[j]))
		ans += int64(x)
	}
	if i == j {
		ans += int64(nums[i])
	}
	return
}
```

### Rust

> 源码：[2562 Find the Array Concatenation Value.rs](./2562%20Find%20the%20Array%20Concatenation%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-array-concatenation-value/description/

impl Solution {
    pub fn find_the_array_conc_val(nums: Vec<i32>) -> i64 {
        let n = nums.len();
        let mut ans = 0;
        let mut i = 0;
        let mut j = n - 1;
        while i < j {
            ans += format!("{}{}", nums[i], nums[j]).parse::<i64>().unwrap();
            i += 1;
            j -= 1;
        }
        if i == j {
            ans += nums[i] as i64;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2562](https://leetcode.cn/problems/find-the-array-concatenation-value/description/) · [LeetCode #2562](https://leetcode.com/problems/find-the-array-concatenation-value/description/)。
