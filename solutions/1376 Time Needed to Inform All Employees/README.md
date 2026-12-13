# [1376. 通知所有员工所需的时间 (Time Needed to Inform All Employees)](https://leetcode.cn/problems/time-needed-to-inform-all-employees/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/time-needed-to-inform-all-employees/description/) · [LeetCode 英文题面](https://leetcode.com/problems/time-needed-to-inform-all-employees/description/) | 源码：[JavaScript](./1376%20Time%20Needed%20to%20Inform%20All%20Employees.js) · [Go](./1376%20Time%20Needed%20to%20Inform%20All%20Employees.go) · [Rust](./1376%20Time%20Needed%20to%20Inform%20All%20Employees.rs)

## 题目描述

<p>公司里有 <code>n</code> 名员工，每个员工的 ID 都是独一无二的，编号从 <code>0</code> 到 <code>n - 1</code>。公司的总负责人通过 <code>headID</code> 进行标识。</p>

<p>在 <code>manager</code> 数组中，每个员工都有一个直属负责人，其中 <code>manager[i]</code> 是第 <code>i</code> 名员工的直属负责人。对于总负责人，<code>manager[headID] = -1</code>。题目保证从属关系可以用树结构显示。</p>

<p>公司总负责人想要向公司所有员工通告一条紧急消息。他将会首先通知他的直属下属们，然后由这些下属通知他们的下属，直到所有的员工都得知这条紧急消息。</p>

<p>第 <code>i</code> 名员工需要 <code>informTime[i]</code> 分钟来通知它的所有直属下属（也就是说在 <code>informTime[i]</code> 分钟后，他的所有直属下属都可以开始传播这一消息）。</p>

<p>返回通知所有员工这一紧急消息所需要的 <strong>分钟数</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 1, headID = 0, manager = [-1], informTime = [0]
<strong>输出：</strong>0
<strong>解释：</strong>公司总负责人是该公司的唯一一名员工。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/graph.png" style="height: 174px; width: 404px;" /></p>

<pre>
<strong>输入：</strong>n = 6, headID = 2, manager = [2,2,-1,2,2,2], informTime = [0,0,1,0,0,0]
<strong>输出：</strong>1
<strong>解释：</strong>id = 2 的员工是公司的总负责人，也是其他所有员工的直属负责人，他需要 1 分钟来通知所有员工。
上图显示了公司员工的树结构。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10^5</code></li>
	<li><code>0 &lt;= headID &lt; n</code></li>
	<li><code>manager.length == n</code></li>
	<li><code>0 &lt;= manager[i] &lt; n</code></li>
	<li><code>manager[headID] == -1</code></li>
	<li><code>informTime.length&nbsp;== n</code></li>
	<li><code>0 &lt;= informTime[i] &lt;= 1000</code></li>
	<li>如果员工 <code>i</code> 没有下属，<code>informTime[i] == 0</code> 。</li>
	<li>题目 <strong>保证</strong> 所有员工都可以收到通知。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 树形汇报关系下，从负责人把消息传到全员的时间，边权为该员工的通知耗时。 $n \le 10^5$，不能对每个叶子单独累加路径。建出下属邻接表后， $\textit{dfs}(i)$ 为 $i$ 通知完其整棵下属树的时间，等于 $\textit{informTime}[i]$ 加上各直接下属 $\textit{dfs}(j)$ 的最大者。答案为 $\textit{dfs}(\textit{headID})$。

我们先根据 $\textit{manager}$ 数组构建邻接表 $g$，其中 $g[i]$ 表示员工 $i$ 的所有直接下属。

接下来，我们设计一个函数 $\textit{dfs}(i)$，表示从员工 $i$ 开始，将消息通知给他的所有下属（包括直接下属、间接下属）所需要的时间，那么答案就是 $\textit{dfs}(\textit{headID})$。

在函数 $\textit{dfs}(i)$ 中，我们需要遍历 $i$ 的所有直接下属 $j$，对于每个下属，员工 $i$ 需要将消息通知给他，这需要花费 $\textit{informTime}[i]$ 的时间，而他的所有下属需要将消息通知给他们的下属，这需要花费 $\textit{dfs}(j)$ 的时间，取 $\textit{informTime}[i] + \textit{dfs}(j)$ 的最大值作为函数 $\textit{dfs}(i)$ 的返回值即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为员工数量。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> In a tree of managers, a message starts at the head; an edge costs that employee's inform time. $n \le 10^5$ forbids summing a path per leaf. After building the child list, $\textit{dfs}(i)$ is the time for $i$ to inform its whole subtree: $\textit{informTime}[i]$ plus the slowest $\textit{dfs}(j)$ among direct reports. The answer is $\textit{dfs}(\textit{headID})$.

We first build an adjacent list $g$ according to the $\textit{manager}$ array, where $g[i]$ represents all direct subordinates of employee $i$.

Next, we design a function $\textit{dfs}(i)$, which means the time required for employee $i$ to notify all his subordinates (including direct subordinates and indirect subordinates), and then the answer is $\textit{dfs}(\textit{headID})$.

In function $\textit{dfs}(i)$, we need to traverse all direct subordinates $j$ of $i$. For each subordinate, employee $i$ needs to notify him, which takes $\textit{informTime}[i]$ time, and his subordinates need to notify their subordinates, which takes $\textit{dfs}(j)$ time. We take the maximum value of $\textit{informTime}[i] + \textit{dfs}(j)$ as the return value of function $\textit{dfs}(i)$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of employees.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入员工数 n、headID、manager 与 informTime"]) --> A["由 manager 构建下属邻接表 g"]
    A --> B["定义 dfs(i) 求通知完 i 整棵下属树的时间"]
    B --> C["递归取所有直接下属 dfs(j) 的最大值"]
    C --> D["返回 informTime[i] + max(dfs(j))"]
    D --> Z(["调用并返回 dfs(headID)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1376 Time Needed to Inform All Employees.js](./1376%20Time%20Needed%20to%20Inform%20All%20Employees.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/time-needed-to-inform-all-employees/description/
 */

/**
 * @param {number} n
 * @param {number} headID
 * @param {number[]} manager
 * @param {number[]} informTime
 * @return {number}
 */
function numOfMinutes(n, headID, manager, informTime) {
    const g = new Array(n).fill(0).map(()=>[]);
    for(let i = 0; i < n; ++i){
        if (manager[i] !== -1) {
            g[manager[i]].push(i);
        }
    }
    const dfs = (i)=>{
        let ans = 0;
        for (const j of g[i]){
            ans = Math.max(ans, dfs(j) + informTime[i]);
        }
        return ans;
    };
    return dfs(headID);
}
```

### Go

> 源码：[1376 Time Needed to Inform All Employees.go](./1376%20Time%20Needed%20to%20Inform%20All%20Employees.go)

```go
// @desc see:https://leetcode.com/problems/time-needed-to-inform-all-employees/description/

func numOfMinutes(n int, headID int, manager []int, informTime []int) int {
	g := make([][]int, n)
	for i, x := range manager {
		if x != -1 {
			g[x] = append(g[x], i)
		}
	}
	var dfs func(int) int
	dfs = func(i int) (ans int) {
		for _, j := range g[i] {
			ans = max(ans, dfs(j)+informTime[i])
		}
		return
	}
	return dfs(headID)
}
```

### Rust

> 源码：[1376 Time Needed to Inform All Employees.rs](./1376%20Time%20Needed%20to%20Inform%20All%20Employees.rs)

```rust
// @desc see:https://leetcode.com/problems/time-needed-to-inform-all-employees/description/

impl Solution {
    fn helper(managers: &[i32], inform_times: &[i32], employee: usize, states: &mut [u32]) -> u32 {
        let state = &mut states[employee];

        if *state == u32::MAX {
            let manager = managers[employee] as usize;

            let result = inform_times.get(manager).map_or(0, |&inform_time| {
                Self::helper(managers, inform_times, manager, states) + inform_time.cast_unsigned()
            });

            states[employee] = result;

            result
        } else {
            *state
        }
    }

    pub fn num_of_minutes(n: i32, head_id: i32, manager: Vec<i32>, inform_time: Vec<i32>) -> i32 {
        let _ = (n, head_id);
        let n = manager.len();
        let managers = manager.as_slice();
        let inform_times = inform_time.as_slice();
        let mut result = 0;
        let mut states = vec![u32::MAX; n];
        let states = states.as_mut_slice();

        for employee in 0..n {
            result = result.max(Self::helper(managers, inform_times, employee, states));
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1376](https://leetcode.cn/problems/time-needed-to-inform-all-employees/description/) · [LeetCode #1376](https://leetcode.com/problems/time-needed-to-inform-all-employees/description/)。
