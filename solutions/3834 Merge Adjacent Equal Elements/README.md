# [3834. 合并相邻且相等的元素 (Merge Adjacent Equal Elements)](https://leetcode.cn/problems/merge-adjacent-equal-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/merge-adjacent-equal-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/merge-adjacent-equal-elements/description/) | 源码：[JavaScript](./3834%20Merge%20Adjacent%20Equal%20Elements.js) · [Go](./3834%20Merge%20Adjacent%20Equal%20Elements.go) · [Rust](./3834%20Merge%20Adjacent%20Equal%20Elements.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>你需要&nbsp;<strong>重复</strong>&nbsp;执行以下合并操作，直到无法再进行任何更改：</p>

<ul>
	<li>如果数组中存在<strong>&nbsp;两个相邻且相等的元素</strong>，选择当前数组中&nbsp;<strong>最左侧</strong>&nbsp;的这对相邻元素，并用它们的&nbsp;<strong>和</strong>&nbsp;替换它们。</li>
</ul>

<p>每次合并操作后，数组的大小&nbsp;<strong>减少</strong> 1。对更新后的数组重复此过程，直到无法再进行任何操作。</p>

<p>返回完成所有可能的合并操作后的最终数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">[3,4]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>中间的两个元素相等，将它们合并为 <code>1 + 1 = 2</code>，结果为 <code>[3, 2, 2]</code>。</li>
	<li>最后的两个元素相等，将它们合并为 <code>2 + 2 = 4</code>，结果为 <code>[3, 4]</code>。</li>
	<li>不再存在相邻且相等的元素。因此，答案为 <code>[3, 4]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,2,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">[8]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>前两个元素相等，将它们合并为 <code>2 + 2 = 4</code>，结果为 <code>[4, 4]</code>。</li>
	<li>前两个元素相等，将它们合并为 <code>4 + 4 = 8</code>，结果为 <code>[8]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,7,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">[3,7,5]</span></p>

<p><strong>解释：</strong></p>

<p>数组中没有相邻且相等的元素，因此不执行任何操作。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 反复合并当前最左的相邻相等元为其和，直到不能再合。 $n \le 10^5$，每次从左扫描会平方。
>
> 每次合并只影响新和与其左侧是否再次相等，右侧尚未处理的元素不受影响。栈恰好保存「当前已稳定的左段」。
>
> 从左扫入栈，只要栈顶两元相等就弹出相加再压回，循环直到栈顶不再相等。
>
> 因题目总是合并最左一对，从左处理与反复取最左对等价，且每个元素进出栈常数次。

我们可以使用栈来模拟合并相邻且相等元素的过程。

定义一个栈 $\textit{stk}$，用于存储当前处理后的数组元素。遍历输入数组 $\textit{nums}$ 的每个元素 $x$，将其压入栈中。然后检查栈顶的两个元素是否相等，如果相等，则将它们弹出并将它们的和重新压入栈中。重复此过程，直到栈顶的两个元素不再相等。最后，栈中的元素即为合并后的最终数组。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Stack

> **Thinking**
>
> Repeatedly replace the leftmost adjacent equal pair by their sum. $n \le 10^5$, so rescanning from the left each time is quadratic.
>
> A merge only interacts with the new sum's left neighbor; the unprocessed right side is untouched. A stack holds the already-stable prefix.
>
> Push left to right; while the top two are equal, pop them and push the sum.
>
> Always merging the leftmost pair is equivalent to this left-to-right process, and each value enters and leaves the stack a constant number of times.

We can use a stack to simulate the process of merging adjacent equal elements.

Define a stack $\textit{stk}$ to store the current processed array elements. Traverse each element $x$ of the input array $\textit{nums}$ and push it onto the stack. Then check if the top two elements of the stack are equal. If they are equal, pop them and push their sum back onto the stack. Repeat this process until the top two elements of the stack are no longer equal. Finally, the elements in the stack are the final merged array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化空栈 stk"]
    A --> B["按顺序将元素 x 压入栈 stk"]
    B --> C{"栈长 ≥ 2 且栈顶两元素相等?"}
    C -->|"是"| D["弹出栈顶两元素相加并压回 stk"]
    D --> C
    C -->|"否"| B
    B -->|"数组遍历完毕"| Z(["返回栈内剩余元素列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3834 Merge Adjacent Equal Elements.js](./3834%20Merge%20Adjacent%20Equal%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/merge-adjacent-equal-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function mergeAdjacent(nums) {
    const stk = [];
    for (const x of nums){
        stk.push(x);
        while(stk.length > 1 && stk.at(-1) === stk.at(-2)){
            const a = stk.pop();
            const b = stk.pop();
            stk.push(a + b);
        }
    }
    return stk;
}
```

### Go

> 源码：[3834 Merge Adjacent Equal Elements.go](./3834%20Merge%20Adjacent%20Equal%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/merge-adjacent-equal-elements/description/

func mergeAdjacent(nums []int) []int64 {
	stk := []int64{}
	for _, x := range nums {
		stk = append(stk, int64(x))
		for len(stk) > 1 && stk[len(stk)-1] == stk[len(stk)-2] {
			a := stk[len(stk)-1]
			stk = stk[:len(stk)-1]
			b := stk[len(stk)-1]
			stk = stk[:len(stk)-1]
			stk = append(stk, a+b)
		}
	}
	return stk
}
```

### Rust

> 源码：[3834 Merge Adjacent Equal Elements.rs](./3834%20Merge%20Adjacent%20Equal%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/merge-adjacent-equal-elements/description/

impl Solution {
    pub fn merge_adjacent(nums: Vec<i32>) -> Vec<i64> {
        let mut result = Vec::new();

        for num in nums {
            let mut num = i64::from(num);

            while result.pop_if(|last| *last == num).is_some() {
                num *= 2;
            }

            result.push(num);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3834](https://leetcode.cn/problems/merge-adjacent-equal-elements/description/) · [LeetCode #3834](https://leetcode.com/problems/merge-adjacent-equal-elements/description/)。
