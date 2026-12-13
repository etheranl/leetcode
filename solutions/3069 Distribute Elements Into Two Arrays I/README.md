# [3069. 将元素分配到两个数组中 I (Distribute Elements Into Two Arrays I)](https://leetcode.cn/problems/distribute-elements-into-two-arrays-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/distribute-elements-into-two-arrays-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distribute-elements-into-two-arrays-i/description/) | 源码：[JavaScript](./3069%20Distribute%20Elements%20Into%20Two%20Arrays%20I.js) · [Go](./3069%20Distribute%20Elements%20Into%20Two%20Arrays%20I.go) · [Rust](./3069%20Distribute%20Elements%20Into%20Two%20Arrays%20I.rs)

## 题目描述

<p>给你一个下标从 <strong>1</strong> 开始、包含<strong> 不同 </strong>整数的数组 <code>nums</code> ，数组长度为 <code>n</code> 。</p>

<p>你需要通过 <code>n</code> 次操作，将 <code>nums</code> 中的所有元素分配到两个数组 <code>arr1</code> 和 <code>arr2</code> 中。在第一次操作中，将 <code>nums[1]</code> 追加到 <code>arr1</code> 。在第二次操作中，将 <code>nums[2]</code> 追加到 <code>arr2</code> 。之后，在第 <code>i</code> 次操作中：</p>

<ul>
	<li>如果 <code>arr1</code> 的最后一个元素 <strong>大于 </strong><code>arr2</code> 的最后一个元素，就将 <code>nums[i]</code> 追加到 <code>arr1</code> 。否则，将 <code>nums[i]</code> 追加到 <code>arr2</code> 。</li>
</ul>

<p>通过连接数组 <code>arr1</code> 和 <code>arr2</code> 形成数组 <code>result</code> 。连接两个数组是将第二个数组追加到第一个数组的末尾；例如，将 <code>[1,2,3]</code> 与 <code>[4,5,6]</code> 连接得到 <code>[1,2,3,4,5,6]</code>。</p>

<p>返回数组 <code>result</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,1,3]
<strong>输出：</strong>[2,3,1]
<strong>解释：</strong>在前两次操作后，arr1 = [2] ，arr2 = [1] 。
在第 3 次操作中，由于 arr1 的最后一个元素大于 arr2 的最后一个元素（2 &gt; 1），将 nums[3] 追加到 arr1 。
3 次操作后，arr1 = [2,3] ，arr2 = [1] 。
因此，连接形成的数组 result 是 [2,3,1] 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,4,3,8]
<strong>输出：</strong>[5,3,4,8]
<strong>解释：</strong>在前两次操作后，arr1 = [5] ，arr2 = [4] 。
在第 3 次操作中，由于 arr1 的最后一个元素大于 arr2 的最后一个元素（5 &gt; 4），将 nums[3] 追加到 arr1 ，因此 arr1 变为 [5,3] 。
在第 4 次操作中，由于 arr2 的最后一个元素大于 arr1 的最后一个元素（4 &gt; 3），将 nums[4] 追加到 arr2 ，因此 arr2 变为 [4,8] 。
4 次操作后，arr1 = [5,3] ，arr2 = [4,8] 。
因此，连接形成的数组 result 是 [5,3,4,8] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>nums</code>中的所有元素都互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 前两个元素分到两数组，之后总是追加到当前末项较大的那一边。 $n \le 50$，按规则模拟。
>
> 只需比较两数组的最后一个元素，不必回顾历史。
>
> 扫完后拼接 $\textit{arr}_1+\textit{arr}_2$。

我们创建两个数组 $\textit{arr1}$ 和 $\textit{arr2}$，分别存放数组 $\textit{nums}$ 中的元素，初始时 $\textit{arr1}$ 中只有 $\textit{nums}[0]$， $\textit{arr2}$ 中只有 $\textit{nums}[1]$。

然后遍历 $\textit{nums}$ 下标从 $2$ 开始的元素，如果 $\textit{arr1}$ 的最后一个元素大于 $\textit{arr2}$ 的最后一个元素，就将当前元素追加到 $\textit{arr1}$，否则追加到 $\textit{arr2}$。

最后将 $\textit{arr2}$ 中的元素追加到 $\textit{arr1}$ 中，返回 $\textit{arr1}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The first two values seed the two arrays; later values go to the array whose current tail is larger. $n \le 50$, so we follow the rule.
>
> Only the two tails matter; earlier history is irrelevant.
>
> After the scan we concatenate $\textit{arr}_1+\textit{arr}_2$.

We create two arrays $\textit{arr1}$ and $\textit{arr2}$ to store the elements of $\textit{nums}$. Initially, $\textit{arr1}$ contains only $\textit{nums}[0]$, and $\textit{arr2}$ contains only $\textit{nums}[1]$.

Then we iterate over the elements of $\textit{nums}$ starting from index $2$. If the last element of $\textit{arr1}$ is greater than the last element of $\textit{arr2}$, we append the current element to $\textit{arr1}$; otherwise, we append it to $\textit{arr2}$.

Finally, we append the elements of $\textit{arr2}$ to $\textit{arr1}$ and return $\textit{arr1}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 arr1 = [nums[0]], arr2 = [nums[1]]"]
    A --> B["从下标 2 遍历后续元素 x"]
    B --> C{"arr1 末尾元素大于 arr2 末尾元素?"}
    C -->|"是"| D["将 x 追加到 arr1"]
    C -->|"否"| E["将 x 追加到 arr2"]
    D --> F{"还有剩余元素?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["返回 arr1 + arr2 拼接结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3069 Distribute Elements Into Two Arrays I.js](./3069%20Distribute%20Elements%20Into%20Two%20Arrays%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distribute-elements-into-two-arrays-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function resultArray(nums) {
    const arr1 = [
        nums[0]
    ];
    const arr2 = [
        nums[1]
    ];
    for (const x of nums.slice(2)){
        if (arr1.at(-1) > arr2.at(-1)) {
            arr1.push(x);
        } else {
            arr2.push(x);
        }
    }
    return arr1.concat(arr2);
}
```

### Go

> 源码：[3069 Distribute Elements Into Two Arrays I.go](./3069%20Distribute%20Elements%20Into%20Two%20Arrays%20I.go)

```go
// @desc see:https://leetcode.com/problems/distribute-elements-into-two-arrays-i/description/

func resultArray(nums []int) []int {
	arr1 := []int{nums[0]}
	arr2 := []int{nums[1]}
	for _, x := range nums[2:] {
		if arr1[len(arr1)-1] > arr2[len(arr2)-1] {
			arr1 = append(arr1, x)
		} else {
			arr2 = append(arr2, x)
		}
	}
	return append(arr1, arr2...)
}
```

### Rust

> 源码：[3069 Distribute Elements Into Two Arrays I.rs](./3069%20Distribute%20Elements%20Into%20Two%20Arrays%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/distribute-elements-into-two-arrays-i/description/

impl Solution {
    pub fn result_array(nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut arr1 = vec![nums[0]];
        let mut arr2 = vec![nums[1]];
        for k in 2..n {
            if arr1[arr1.len() - 1] > arr2[arr2.len() - 1] {
                arr1.push(nums[k]);
            } else {
                arr2.push(nums[k]);
            }
        }
        arr1.extend(arr2);
        arr1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3069](https://leetcode.cn/problems/distribute-elements-into-two-arrays-i/description/) · [LeetCode #3069](https://leetcode.com/problems/distribute-elements-into-two-arrays-i/description/)。
