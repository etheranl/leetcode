# [1389. 按既定顺序创建目标数组 (Create Target Array in the Given Order)](https://leetcode.cn/problems/create-target-array-in-the-given-order/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/create-target-array-in-the-given-order/description/) · [LeetCode 英文题面](https://leetcode.com/problems/create-target-array-in-the-given-order/description/) | 源码：[JavaScript](./1389%20Create%20Target%20Array%20in%20the%20Given%20Order.js) · [Go](./1389%20Create%20Target%20Array%20in%20the%20Given%20Order.go) · [Rust](./1389%20Create%20Target%20Array%20in%20the%20Given%20Order.rs)

## 题目描述

<p>给你两个整数数组 <code>nums</code> 和 <code>index</code>。你需要按照以下规则创建目标数组：</p>

<ul>
	<li>目标数组 <code>target</code> 最初为空。</li>
	<li>按从左到右的顺序依次读取 <code>nums[i]</code> 和 <code>index[i]</code>，在 <code>target</code> 数组中的下标 <code>index[i]</code> 处插入值 <code>nums[i]</code> 。</li>
	<li>重复上一步，直到在 <code>nums</code> 和 <code>index</code> 中都没有要读取的元素。</li>
</ul>

<p>请你返回目标数组。</p>

<p>题目保证数字插入位置总是存在。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [0,1,2,3,4], index = [0,1,2,2,1]
<strong>输出：</strong>[0,4,1,3,2]
<strong>解释：</strong>
nums       index     target
0            0        [0]
1            1        [0,1]
2            2        [0,1,2]
3            2        [0,1,3,2]
4            1        [0,4,1,3,2]
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3,4,0], index = [0,1,2,3,0]
<strong>输出：</strong>[0,1,2,3,4]
<strong>解释：</strong>
nums       index     target
1            0        [1]
2            1        [1,2]
3            2        [1,2,3]
4            3        [1,2,3,4]
0            0        [0,1,2,3,4]
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [1], index = [0]
<strong>输出：</strong>[1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length, index.length &lt;= 100</code></li>
	<li><code>nums.length == index.length</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>0 &lt;= index[i] &lt;= i</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 按 $\textit{index}[i]$ 把 $\textit{nums}[i]$ 插入目标数组，题面保证下标合法。 $n \le 100$，直接 $\textit{insert}$ 即可，每次插入把后续元素右移。

我们创建一个列表 $\textit{target}$，用于存储目标数组。由于题目保证数字插入位置总是存在，因此我们可以直接按照给定的顺序插入到对应的位置。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Insert $\textit{nums}[i]$ at $\textit{index}[i]$; the index is always valid. $n \le 100$ allows a plain $\textit{insert}$, which shifts the tail each time.

We create a list $\textit{target}$ to store the target array. Since the problem guarantees that the insertion position always exists, we can directly insert in the given order into the corresponding position.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 index 数组"]) --> A["初始化空的目标数组 ans"]
    A --> B["按顺序遍历 i = 0 到 n - 1"]
    B --> C["在 ans 的 index[i] 位置插入 nums[i]"]
    C --> D["后续元素自动后移"]
    D --> Z(["返回创建好的目标数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1389 Create Target Array in the Given Order.js](./1389%20Create%20Target%20Array%20in%20the%20Given%20Order.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/create-target-array-in-the-given-order/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} index
 * @return {number[]}
 */
function createTargetArray(nums, index) {
    const ans = [];
    for(let i = 0; i < nums.length; i++){
        ans.splice(index[i], 0, nums[i]);
    }
    return ans;
}
```

### Go

> 源码：[1389 Create Target Array in the Given Order.go](./1389%20Create%20Target%20Array%20in%20the%20Given%20Order.go)

```go
// @desc see:https://leetcode.com/problems/create-target-array-in-the-given-order/description/

func createTargetArray(nums []int, index []int) []int {
	target := make([]int, len(nums))
	for i, x := range nums {
		copy(target[index[i]+1:], target[index[i]:])
		target[index[i]] = x
	}
	return target
}
```

### Rust

> 源码：[1389 Create Target Array in the Given Order.rs](./1389%20Create%20Target%20Array%20in%20the%20Given%20Order.rs)

```rust
// @desc see:https://leetcode.com/problems/create-target-array-in-the-given-order/description/

impl Solution {
    pub fn create_target_array(nums: Vec<i32>, index: Vec<i32>) -> Vec<i32> {
        let mut result = Vec::with_capacity(nums.len());

        for (num, index) in nums.into_iter().zip(index) {
            result.insert(index as usize, num);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1389](https://leetcode.cn/problems/create-target-array-in-the-given-order/description/) · [LeetCode #1389](https://leetcode.com/problems/create-target-array-in-the-given-order/description/)。
