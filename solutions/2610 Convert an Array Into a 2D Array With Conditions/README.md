# [2610. 转换二维数组 (Convert an Array Into a 2D Array With Conditions)](https://leetcode.cn/problems/convert-an-array-into-a-2d-array-with-conditions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/convert-an-array-into-a-2d-array-with-conditions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/convert-an-array-into-a-2d-array-with-conditions/description/) | 源码：[JavaScript](./2610%20Convert%20an%20Array%20Into%20a%202D%20Array%20With%20Conditions.js) · [Go](./2610%20Convert%20an%20Array%20Into%20a%202D%20Array%20With%20Conditions.go) · [Rust](./2610%20Convert%20an%20Array%20Into%20a%202D%20Array%20With%20Conditions.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 。请你创建一个满足以下条件的二维数组：</p>

<ul>
	<li>二维数组应该 <strong>只</strong> 包含数组 <code>nums</code> 中的元素。</li>
	<li>二维数组中的每一行都包含 <strong>不同</strong> 的整数。</li>
	<li>二维数组的行数应尽可能 <strong>少</strong> 。</li>
</ul>

<p>返回结果数组。如果存在多种答案，则返回其中任何一种。</p>

<p>请注意，二维数组的每一行上可以存在不同数量的元素。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,3,4,1,2,3,1]
<strong>输出：</strong>[[1,3,4,2],[1,3],[1]]
<strong>解释：</strong>根据题目要求可以创建包含以下几行元素的二维数组：
- 1,3,4,2
- 1,3
- 1
nums 中的所有元素都有用到，并且每一行都由不同的整数组成，所以这是一个符合题目要求的答案。
可以证明无法创建少于三行且符合题目要求的二维数组。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3,4]
<strong>输出：</strong>[[4,3,2,1]]
<strong>解释：</strong>nums 中的所有元素都不同，所以我们可以将其全部保存在二维数组中的第一行。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 200</code></li>
	<li><code>1 &lt;= nums[i] &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：数组或哈希表

> **思考**
>
> 同一行不得出现重复值，行数应尽量少。出现次数最多的值决定最少行数，若按行贪心放置，需反复查找当前行是否已含该值。 $n \le 200$ 尚可，但次数已知时不必搜索。
>
> 值 $x$ 出现 $v$ 次时，必然占用前 $v$ 行各一次。按频次把 $x$ 依次写入第 $0,\ldots,v-1$ 行，即可同时满足无重复与行数最少。

我们先用一个数组或者哈希表 $\textit{cnt}$ 统计数组 $\textit{nums}$ 中每个元素出现的次数。

然后遍历 $\textit{cnt}$，对于每个元素 $x$，我们将其添加到答案列表中的第 $0$ 行，第 $1$ 行，第 $2$ 行，...，第 $\textit{cnt}[x]-1$ 行。

最后返回答案列表即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Array or Hash Table

> **Thinking**
>
> No row may repeat a value, and we want as few rows as possible. The highest frequency is the minimum row count. Placing greedily row by row would rescan occupancy; $n \le 200$ allows it, but frequencies already tell us the layout.
>
> A value $x$ with frequency $v$ must occupy the first $v$ rows once each. Writing $x$ into rows $0,\ldots,v-1$ meets both constraints without search.

We first use an array or hash table $\textit{cnt}$ to count the frequency of each element in the array $\textit{nums}$.

Then we iterate through $\textit{cnt}$. For each element $x$, we add it to the 0th row, 1st row, 2nd row, ..., and $(\textit{cnt}[x]-1)$th row of the answer list.

Finally, we return the answer list.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["统计各数字出现次数 cnt[x]"]
    A --> B["遍历数字 x = 1 到 n"]
    B --> C["按 j = 0 到 cnt[x]-1 依次填入各行"]
    C --> D{"结果数组 ans 行数 ≤ j?"}
    D -->|"是"| E["向 ans 追加新空行"]
    D -->|"否"| F["将 x 放入第 j 行 ans[j]"]
    E --> F
    F -->|"继续遍历"| B
    B -->|"全部处理"| Z(["返回二维数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2610 Convert an Array Into a 2D Array With Conditions.js](./2610%20Convert%20an%20Array%20Into%20a%202D%20Array%20With%20Conditions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/convert-an-array-into-a-2d-array-with-conditions/description/
 */

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
function findMatrix(nums) {
    const ans = [];
    const n = nums.length;
    const cnt = Array(n + 1).fill(0);
    for (const x of nums){
        ++cnt[x];
    }
    for(let x = 1; x <= n; ++x){
        for(let j = 0; j < cnt[x]; ++j){
            if (ans.length <= j) {
                ans.push([]);
            }
            ans[j].push(x);
        }
    }
    return ans;
}
```

### Go

> 源码：[2610 Convert an Array Into a 2D Array With Conditions.go](./2610%20Convert%20an%20Array%20Into%20a%202D%20Array%20With%20Conditions.go)

```go
// @desc see:https://leetcode.com/problems/convert-an-array-into-a-2d-array-with-conditions/description/

func findMatrix(nums []int) (ans [][]int) {
	n := len(nums)
	cnt := make([]int, n+1)
	for _, x := range nums {
		cnt[x]++
	}
	for x, v := range cnt {
		for j := 0; j < v; j++ {
			if len(ans) <= j {
				ans = append(ans, []int{})
			}
			ans[j] = append(ans[j], x)
		}
	}
	return
}
```

### Rust

> 源码：[2610 Convert an Array Into a 2D Array With Conditions.rs](./2610%20Convert%20an%20Array%20Into%20a%202D%20Array%20With%20Conditions.rs)

```rust
// @desc see:https://leetcode.com/problems/convert-an-array-into-a-2d-array-with-conditions/description/

impl Solution {
    pub fn find_matrix(nums: Vec<i32>) -> Vec<Vec<i32>> {
        let n = nums.len();
        let mut cnt = vec![0; n + 1];
        let mut ans: Vec<Vec<i32>> = Vec::new();

        for &x in &nums {
            cnt[x as usize] += 1;
        }

        for x in 1..=n as i32 {
            for j in 0..cnt[x as usize] {
                if ans.len() <= j {
                    ans.push(Vec::new());
                }
                ans[j].push(x);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2610](https://leetcode.cn/problems/convert-an-array-into-a-2d-array-with-conditions/description/) · [LeetCode #2610](https://leetcode.com/problems/convert-an-array-into-a-2d-array-with-conditions/description/)。
