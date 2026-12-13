# [1700. 无法吃午餐的学生数量 (Number of Students Unable to Eat Lunch)](https://leetcode.cn/problems/number-of-students-unable-to-eat-lunch/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`队列`、`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-students-unable-to-eat-lunch/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/description/) | 源码：[JavaScript](./1700%20Number%20of%20Students%20Unable%20to%20Eat%20Lunch.js) · [Go](./1700%20Number%20of%20Students%20Unable%20to%20Eat%20Lunch.go) · [Rust](./1700%20Number%20of%20Students%20Unable%20to%20Eat%20Lunch.rs)

## 题目描述

<p>学校的自助午餐提供圆形和方形的三明治，分别用数字 <code>0</code> 和 <code>1</code> 表示。所有学生站在一个队列里，每个学生要么喜欢圆形的要么喜欢方形的。<br>
餐厅里三明治的数量与学生的数量相同。所有三明治都放在一个 <strong>栈</strong> 里，每一轮：</p>

<ul>
	<li>如果队列最前面的学生 <strong>喜欢</strong> 栈顶的三明治，那么会 <strong>拿走它</strong> 并离开队列。</li>
	<li>否则，这名学生会 <strong>放弃这个三明治</strong> 并回到队列的尾部。</li>
</ul>

<p>这个过程会一直持续到队列里所有学生都不喜欢栈顶的三明治为止。</p>

<p>给你两个整数数组 <code>students</code> 和 <code>sandwiches</code> ，其中 <code>sandwiches[i]</code> 是栈里面第 <code>i<sup>​​​​​​</sup></code> 个三明治的类型（<code>i = 0</code> 是栈的顶部）， <code>students[j]</code> 是初始队列里第 <code>j<sup>​​​​​​</sup></code> 名学生对三明治的喜好（<code>j = 0</code> 是队列的最开始位置）。请你返回无法吃午餐的学生数量。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>students = [1,1,0,0], sandwiches = [0,1,0,1]
<b>输出：</b>0<strong> 
解释：</strong>
- 最前面的学生放弃最顶上的三明治，并回到队列的末尾，学生队列变为 students = [1,0,0,1]。
- 最前面的学生放弃最顶上的三明治，并回到队列的末尾，学生队列变为 students = [0,0,1,1]。
- 最前面的学生拿走最顶上的三明治，剩余学生队列为 students = [0,1,1]，三明治栈为 sandwiches = [1,0,1]。
- 最前面的学生放弃最顶上的三明治，并回到队列的末尾，学生队列变为 students = [1,1,0]。
- 最前面的学生拿走最顶上的三明治，剩余学生队列为 students = [1,0]，三明治栈为 sandwiches = [0,1]。
- 最前面的学生放弃最顶上的三明治，并回到队列的末尾，学生队列变为 students = [0,1]。
- 最前面的学生拿走最顶上的三明治，剩余学生队列为 students = [1]，三明治栈为 sandwiches = [1]。
- 最前面的学生拿走最顶上的三明治，剩余学生队列为 students = []，三明治栈为 sandwiches = []。
所以所有学生都有三明治吃。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>students = [1,1,1,0,0,1], sandwiches = [1,0,0,0,1,1]
<b>输出：</b>3
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= students.length, sandwiches.length &lt;= 100</code></li>
	<li><code>students.length == sandwiches.length</code></li>
	<li><code>sandwiches[i]</code> 要么是 <code>0</code> ，要么是 <code>1</code> 。</li>
	<li><code>students[i]</code> 要么是 <code>0</code> ，要么是 <code>1</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 若用队列模拟学生轮转，每次比较队首与栈顶，不匹配则把学生送到队尾，最坏情况下每人反复绕圈，实现冗长且依赖顺序。
>
> 注意到三明治顺序固定、学生可以任意调位：一旦栈顶种类在剩余学生中为零，后续三明治都无法被取走。因此只需统计两种喜好的人数，再按三明治顺序消耗计数。
>
> 当 $\textit{cnt}[v]=0$ 时，剩余学生全部偏好另一种三明治，即 $\textit{cnt}[v\oplus 1]$。线性扫完即可得到无法用餐的人数。

我们观察发现，学生位置可调整，而三明治位置不可调整。也就是说，若前面的三明治没被拿走，则往后的所有三明治也无法被拿走。

因此，我们先用计数器 $\textit{cnt}$ 统计学生喜欢的三明治种类和对应的数量。

然后遍历三明治，若在 $\textit{cnt}$ 中找不到喜欢此三明治的学生，说明后面的三明治也无法被拿走，返回当前剩余的学生数量。

遍历结束。，说明所有学生都有三明治吃，返回 $0$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为三明治数量。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Simulating the student queue with rotations compares the front student with the top sandwich each time. Students who refuse go to the back, so the process can cycle many times and depends on order.
>
> Sandwich order is fixed while students can be reordered. Once the top type has no remaining takers, every later sandwich is stuck as well. It therefore suffices to count the two preferences and consume the counts in sandwich order.
>
> When $\textit{cnt}[v]=0$, all leftover students prefer the other type, namely $\textit{cnt}[v\oplus 1]$. A linear scan yields the number who cannot eat.

We observe that the positions of the students can be adjusted, but the positions of the sandwiches cannot be adjusted. That is to say, if the sandwich in front is not taken, then all the sandwiches behind cannot be taken.

Therefore, we first use a counter $\textit{cnt}$ to count the types of sandwiches that students like and their corresponding quantities.

Then we traverse the sandwiches. If we cannot find a student who likes this sandwich in $\textit{cnt}$, it means that the sandwiches behind cannot be taken, and we return the current number of remaining students.

If the traversal is over, it means that all students have sandwiches to eat, and we return $0$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of sandwiches.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 students 与 sandwiches"]) --> A["统计偏好 0 和 1 的学生人数 count[0], count[1]"]
    A --> B["按顺序遍历栈中三明治类型 v"]
    B --> C{"count[v] == 0?"}
    C -->|"是"| D(["无法继续匹配，返回 count[v ^ 1]"])
    C -->|"否"| E["count[v] 减 1，继续下一个三明治"]
    E --> B
    B --> Z(["全部分发完毕，返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1700 Number of Students Unable to Eat Lunch.js](./1700%20Number%20of%20Students%20Unable%20to%20Eat%20Lunch.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/description/
 */

/**
 * @param {number[]} students
 * @param {number[]} sandwiches
 * @return {number}
 */
function countStudents(students, sandwiches) {
    const count = [
        0,
        0
    ];
    for (const v of students){
        count[v]++;
    }
    for (const v of sandwiches){
        if (count[v] === 0) {
            return count[v ^ 1];
        }
        count[v]--;
    }
    return 0;
}
```

### Go

> 源码：[1700 Number of Students Unable to Eat Lunch.go](./1700%20Number%20of%20Students%20Unable%20to%20Eat%20Lunch.go)

```go
// @desc see:https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/description/

func countStudents(students []int, sandwiches []int) int {
	cnt := [2]int{}
	for _, v := range students {
		cnt[v]++
	}
	for _, v := range sandwiches {
		if cnt[v] == 0 {
			return cnt[v^1]
		}
		cnt[v]--
	}
	return 0
}
```

### Rust

> 源码：[1700 Number of Students Unable to Eat Lunch.rs](./1700%20Number%20of%20Students%20Unable%20to%20Eat%20Lunch.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/description/

impl Solution {
    pub fn count_students(students: Vec<i32>, sandwiches: Vec<i32>) -> i32 {
        let mut count = [0, 0];
        for &v in students.iter() {
            count[v as usize] += 1;
        }
        for &v in sandwiches.iter() {
            let v = v as usize;
            if count[v as usize] == 0 {
                return count[v ^ 1];
            }
            count[v] -= 1;
        }
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1700](https://leetcode.cn/problems/number-of-students-unable-to-eat-lunch/description/) · [LeetCode #1700](https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/description/)。
