# [2282. 在一个网格中可以看到的人数 (Number of People That Can Be Seen in a Grid) 🔒](https://leetcode.cn/problems/number-of-people-that-can-be-seen-in-a-grid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`矩阵`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-people-that-can-be-seen-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-people-that-can-be-seen-in-a-grid/description/) | 源码：[JavaScript](./2282%20Number%20of%20People%20That%20Can%20Be%20Seen%20in%20a%20Grid.js) · [Go](./2282%20Number%20of%20People%20That%20Can%20Be%20Seen%20in%20a%20Grid.go) · [Rust](./2282%20Number%20of%20People%20That%20Can%20Be%20Seen%20in%20a%20Grid.rs)

## 题目描述

<p>给定一个 <code>m x n</code> <strong>下标从 0 开始</strong>的二维正整数数组 <code>heights</code>，其中 <code>heights[i][j]</code> 是站在位置 <code>(i, j)</code>&nbsp;上的人的高度。</p>

<p>站在 <code>(row<sub>1</sub>, col<sub>1</sub>)</code>&nbsp;位置的人可以看到站在 <code>(row<sub>2</sub>, col<sub>2</sub>)</code> 位置的人，前提是:</p>

<ul>
	<li><code>(row<sub>2</sub>, col<sub>2</sub>)</code>&nbsp;的人在&nbsp;<code>(row<sub>1</sub>, col<sub>1</sub>)</code> 的人的右边&nbsp;<strong>或&nbsp;</strong>下面。更正式地说，要么 <code>row<sub>1</sub> == row<sub>2</sub></code>&nbsp;时&nbsp;<code>col<sub>1</sub> &lt; col<sub>2</sub></code>，要么&nbsp;<code>row<sub>1</sub> &lt; row<sub>2</sub></code><sub>&nbsp;</sub>时 <code>col<sub>1</sub> == col<sub>2</sub></code>。</li>
	<li>他们中间的人&nbsp;<strong>都&nbsp;</strong>比他们两个矮。</li>
</ul>

<p>返回<em>一个&nbsp;<code>m x n</code> 的二维整数数组<code>answer</code>，其中&nbsp;<code>answer[i][j]</code>&nbsp;是位于&nbsp;<code>(i, j)</code> 位置的人可以看到的人数。</em></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>
<img src="./images/image-20220524180458-1.png" style="width: 700px; height: 164px;" />
<pre>
<strong>输入:</strong> heights = [[3,1,4,2,5]]
<strong>输出:</strong> [[2,1,2,1,0]]
<strong>解释:</strong>
- (0,0) 上的人可以看到 (0,1) 和 (0,2) 的人。
  注意，他看不到 (0,4) 上的人，因为 (0,2) 上的人比他高。
- (0,1) 上的人可以看到 (0,2) 上的人。
- (0,2) 上的人可以看到 (0,3) 和 (0,4) 的人。
- (0,3) 上的人可以看到 (0,4) 上的人。
- (0,4) 上的人看不到任何人。</pre>

<p><strong class="example">示例 2:</strong></p>
<img src="./images/image-20220523113533-2.png" style="width: 400px; height: 249px;" />
<pre>
<strong>输入:</strong> heights = [[5,1],[3,1],[4,1]]
<strong>输出:</strong> [[3,1],[2,1],[1,0]]
<strong>解释:</strong>
- (0,0) 上的人可以看到 (0,1)、(1,0) 和 (2,0) 的人。
- (0,1) 上的人可以看到 (1,1) 上的人。
- (1,0) 上的人可以看到 (1,1) 和 (2,0) 的人。
- (1,1) 上的人可以看到 (2,1) 上的人。
- (2,0) 上的人可以看到 (2,1) 上的人。
- (2,1) 上的人看不到任何人。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= heights.length &lt;= 400</code></li>
	<li><code>1 &lt;= heights[i].length &lt;= 400</code></li>
	<li><code>1 &lt;= heights[i][j] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 每人向右、向下看，视线在严格更高的人处终止，相等者只能看到最近一个。行列独立，与「队列中能看到的人数」相同。从右往左（或从下往上）用单调递减栈即可。
>
> 弹栈时统计被挡住的更矮的人；若栈非空再加一（看到下一个不低于自己的人）；再弹出等高的，避免后面重复看见。对每行、每列各做一次后相加。

我们观察发现，对于第 $i$ 个人来说，他能看到的人一定是按从左到右（或者从上到下）高度严格单调递增的。

因此，对于每一行，我们可以用单调栈来求出每个人能看到的人数。

具体地，我们可以倒序遍历数组，用一个从栈顶到栈底单调递增的栈 $\textit{stk}$ 记录已经遍历过的人的高度。

对于第 $i$ 个人，如果栈不为空并且栈顶元素小于 $\textit{heights}[i]$，累加当前第 $i$ 个人能看到的人数，然后将栈顶元素出栈，直到栈为空或者栈顶元素大于等于 $\textit{heights}[i]$。如果此时栈不为空，说明栈顶元素大于等于 $\textit{heights}[i]$，那么第 $i$ 个人能看到的人数还要再加 $1$。接下来，如果栈不为空并且栈顶元素等于 $\textit{heights}[i]$，那么栈顶元素出栈。最后，将 $\textit{heights}[i]$ 入栈，继续遍历下一个人。

这样处理过后，我们就可以得到每一行每个人能看到的人数。

同理，我们可以对每一列进行处理，得到每一列每个人能看到的人数。最后，我们将每一行和每一列的答案相加，就可以得到最终的答案。

时间复杂度 $O(mn)$，空间复杂度 $O(\max(m, n))$。其中 $m$ 和 $n$ 分别是数组 $\textit{heights}$ 的行数和列数。

相似题目：

- [1944. 队列中可以看到的人数](https://github.com/doocs/leetcode/blob/main/solution/1900-1999/1944.Number%20of%20Visible%20People%20in%20a%20Queue/README.md)

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> Each person looks right and down; a strictly taller person blocks the rest, and an equal person is visible only as the nearest one. Rows and columns are independent, the same as counting visible people in a queue. A decreasing stack from the right (or bottom) solves one line.
>
> Pop shorter people and count them; if the stack is non-empty add one more; then pop equals. Run the helper on every row and every column and add.

We observe that for the $i$-th person, the people he can see must have heights that are strictly monotonically increasing from left to right (or from top to bottom).

Therefore, for each row, we can use a monotonic stack to find the number of people each person can see.

Specifically, we can traverse the array in reverse order, using a stack $\textit{stk}$ that is monotonically increasing from top to bottom to record the heights of the people we have traversed.

For the $i$-th person, if the stack is not empty and the top element of the stack is less than $\textit{heights}[i]$, we increment the number of people the $i$-th person can see, and then pop the top element of the stack, repeating this until the stack is empty or the top element of the stack is greater than or equal to $\textit{heights}[i]$. If the stack is not empty at this point, it means the top element of the stack is greater than or equal to $\textit{heights}[i]$, so we increment the number of people the $i$-th person can see by 1. Next, if the stack is not empty and the top element of the stack is equal to $\textit{heights}[i]$, we pop the top element of the stack. Finally, we push $\textit{heights}[i]$ onto the stack and continue to the next person.

After processing this way, we can get the number of people each person can see for each row.

Similarly, we can process each column to get the number of people each person can see for each column. Finally, we add the answers for each row and each column to get the final answer.

The time complexity is $O(mn)$, and the space complexity is $O(\max(m, n))$, where $m$ and $n$ are the number of rows and columns of the array $\textit{heights}$, respectively.

Similar problems:

- [1944. Number of Visible People in a Queue](https://github.com/doocs/leetcode/blob/main/solution/1900-1999/1944.Number%20of%20Visible%20People%20in%20a%20Queue/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维身高矩阵 heights"]) --> A["对每行倒序扫、每列倒序扫"]
    A --> B["维护高度单调递减栈"]
    B --> C["弹出严格矮于当前者并累加可见人数"]
    C --> D["若栈非空再加一（看到最近不矮者）"]
    D --> E["弹出等高者防后人重复看见并入栈"]
    E --> B
    B -->|"行列均完成"| Z(["汇总行列可见矩阵并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2282 Number of People That Can Be Seen in a Grid.js](./2282%20Number%20of%20People%20That%20Can%20Be%20Seen%20in%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-people-that-can-be-seen-in-a-grid/description/
 */

function seePeople(heights) {
    const f = (nums)=>{
        const n = nums.length;
        const ans = new Array(n).fill(0);
        const stk = [];
        for(let i = n - 1; ~i; --i){
            while(stk.length && stk.at(-1) < nums[i]){
                stk.pop();
                ++ans[i];
            }
            if (stk.length) {
                ++ans[i];
            }
            while(stk.length && stk.at(-1) === nums[i]){
                stk.pop();
            }
            stk.push(nums[i]);
        }
        return ans;
    };
    const ans = [];
    for (const row of heights){
        ans.push(f(row));
    }
    const n = heights[0].length;
    for(let j = 0; j < n; ++j){
        const col = [];
        for (const row of heights){
            col.push(row[j]);
        }
        const add = f(col);
        for(let i = 0; i < ans.length; ++i){
            ans[i][j] += add[i];
        }
    }
    return ans;
}
```

### Go

> 源码：[2282 Number of People That Can Be Seen in a Grid.go](./2282%20Number%20of%20People%20That%20Can%20Be%20Seen%20in%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/number-of-people-that-can-be-seen-in-a-grid/description/

func seePeople(heights [][]int) (ans [][]int) {
	f := func(nums []int) []int {
		n := len(nums)
		ans := make([]int, n)
		stk := []int{}
		for i := n - 1; i >= 0; i-- {
			for len(stk) > 0 && stk[len(stk)-1] < nums[i] {
				ans[i]++
				stk = stk[:len(stk)-1]
			}
			if len(stk) > 0 {
				ans[i]++
			}
			for len(stk) > 0 && stk[len(stk)-1] == nums[i] {
				stk = stk[:len(stk)-1]
			}
			stk = append(stk, nums[i])
		}
		return ans
	}
	for _, row := range heights {
		ans = append(ans, f(row))
	}
	n := len(heights[0])
	for j := 0; j < n; j++ {
		col := make([]int, len(heights))
		for i := range heights {
			col[i] = heights[i][j]
		}
		for i, v := range f(col) {
			ans[i][j] += v
		}
	}
	return
}
```

### Rust

> 源码：[2282 Number of People That Can Be Seen in a Grid.rs](./2282%20Number%20of%20People%20That%20Can%20Be%20Seen%20in%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-people-that-can-be-seen-in-a-grid/description/

impl Solution {
    pub fn see_people(heights: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        fn count_visible(nums: &[i32]) -> Vec<i32> {
            let n = nums.len();
            let mut res = vec![0i32; n];
            let mut stk: Vec<i32> = Vec::new();
            for i in (0..n).rev() {
                while let Some(&top) = stk.last() {
                    if top < nums[i] {
                        res[i] += 1;
                        stk.pop();
                    } else {
                        break;
                    }
                }
                if !stk.is_empty() {
                    res[i] += 1;
                }
                while let Some(&top) = stk.last() {
                    if top == nums[i] {
                        stk.pop();
                    } else {
                        break;
                    }
                }
                stk.push(nums[i]);
            }
            res
        }

        let m = heights.len();
        let n = heights[0].len();
        let mut ans: Vec<Vec<i32>> = heights.iter().map(|row| count_visible(row)).collect();
        let mut col = vec![0i32; m];
        for j in 0..n {
            for i in 0..m {
                col[i] = heights[i][j];
            }
            for (i, v) in count_visible(&col).into_iter().enumerate() {
                ans[i][j] += v;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2282](https://leetcode.cn/problems/number-of-people-that-can-be-seen-in-a-grid/description/) · [LeetCode #2282](https://leetcode.com/problems/number-of-people-that-can-be-seen-in-a-grid/description/)。
