# [690. 员工的重要性 (Employee Importance)](https://leetcode.cn/problems/employee-importance/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/employee-importance/description/) · [LeetCode 英文题面](https://leetcode.com/problems/employee-importance/description/) | 源码：[JavaScript](./690%20Employee%20Importance.js) · [Go](./690%20Employee%20Importance.go)

## 题目描述

<p>你有一个保存员工信息的数据结构，它包含了员工唯一的 id ，重要度和直系下属的 id 。</p>

<p>给定一个员工数组&nbsp;<code>employees</code>，其中：</p>

<ul>
	<li><code>employees[i].id</code> 是第&nbsp;<code>i</code>&nbsp;个员工的 ID。</li>
	<li><code>employees[i].importance</code>&nbsp;是第&nbsp;<code>i</code>&nbsp;个员工的重要度。</li>
	<li><code>employees[i].subordinates</code> 是第 <code>i</code> 名员工的直接下属的 ID 列表。</li>
</ul>

<p>给定一个整数&nbsp;<code>id</code>&nbsp;表示一个员工的 ID，返回这个员工和他所有下属的重要度的 <strong>总和</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/1716170448-dKZffb-image.png" style="width: 400px; height: 258px;" /></strong></p>

<pre>
<strong>输入：</strong>employees = [[1,5,[2,3]],[2,3,[]],[3,3,[]]], id = 1
<strong>输出：</strong>11
<strong>解释：</strong>
员工 1 自身的重要度是 5 ，他有两个直系下属 2 和 3 ，而且 2 和 3 的重要度均为 3 。因此员工 1 的总重要度是 5 + 3 + 3 = 11 。
</pre>

<p>&nbsp;</p>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/1716170929-dkWpra-image.png" style="width: 362px; height: 361px;" /></strong></p>

<pre>
<strong>输入：</strong>employees = [[1,2,[5]],[5,-3,[]]], id = 5
<strong>输出：</strong>-3
<strong>解释：</strong>员工 5 的重要度为 -3 并且没有直接下属。
因此，员工 5 的总重要度为 -3。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= employees.length &lt;= 2000</code></li>
	<li><code>1 &lt;= employees[i].id &lt;= 2000</code></li>
	<li>所有的&nbsp;<code>employees[i].id</code>&nbsp;<strong>互不相同</strong>。</li>
	<li><code>-100 &lt;= employees[i].importance &lt;= 100</code></li>
	<li>一名员工最多有一名直接领导，并可能有多名下属。</li>
	<li><code>employees[i].subordinates</code>&nbsp;中的 ID 都有效。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + DFS

> **思考**
>
> 重要度是自身加全部下属的递归和。员工以列表给出，按 id 查找下属是线性。
>
> 先把 id 映到对象，再从给定 id DFS：返回 `importance` 加上各下属递归结果之和。

我们用一个哈希表 $d$ 存储所有员工的信息，其中键是员工的 ID，值是员工对象。然后我们从给定的员工 ID 开始深度优先搜索，每次遍历到一个员工时，将该员工的重要度加到答案中，并递归遍历该员工的所有下属，将下属的重要度也加到答案中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是员工的数量。

## Solution Explanation (English)

### Solution 1: Hash Table + DFS

> **Thinking**
>
> Importance is the employee plus every subordinate. Looking up ids in the raw list is linear per hop.
>
> Map id to the object, then DFS from the given id: `importance` plus the sum of recursive calls on subordinates.

We use a hash table $d$ to store all employee information, where the key is the employee's ID, and the value is the employee object. Then we start a depth-first search from the given employee ID. Each time we traverse to an employee, we add the employee's importance to the answer, and recursively traverse all the subordinates of the employee, adding the importance of the subordinates to the answer as well.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of employees.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入员工列表 employees 与目标 id"]) --> A["建立哈希表 map：员工 id → 员工对象"]
    A --> B["从目标 id 调用递归函数 dfs(curId)"]
    B --> C["从 map 取出员工信息，初始总和 ans = importance"]
    C --> D{"遍历下属列表 subordinates?"}
    D -->|"有下属 subId"| E["累加 ans += dfs(subId)"]
    E --> D
    D -->|"遍历完毕"| Z(["返回当前子树重要度总和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[690 Employee Importance.js](./690%20Employee%20Importance.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/employee-importance/description/
 */

/**
 * Definition for Employee.
 * function Employee(id, importance, subordinates) {
 *     this.id = id;
 *     this.importance = importance;
 *     this.subordinates = subordinates;
 * }
 */

/**
 * @param {Employee[]} employees
 * @param {number} id
 * @return {number}
 */
var GetImportance = function (employees, id) {
    const d = new Map();
    for (const e of employees) {
        d.set(e.id, e);
    }
    const dfs = i => {
        let s = d.get(i).importance;
        for (const j of d.get(i).subordinates) {
            s += dfs(j);
        }
        return s;
    };
    return dfs(id);
};
```

### Go

> 源码：[690 Employee Importance.go](./690%20Employee%20Importance.go)

```go
// @desc see:https://leetcode.com/problems/employee-importance/description/

/**
 * Definition for Employee.
 * type Employee struct {
 *     Id int
 *     Importance int
 *     Subordinates []int
 * }
 */

func getImportance(employees []*Employee, id int) int {
	d := map[int]*Employee{}
	for _, e := range employees {
		d[e.Id] = e
	}
	var dfs func(int) int
	dfs = func(i int) int {
		s := d[i].Importance
		for _, j := range d[i].Subordinates {
			s += dfs(j)
		}
		return s
	}
	return dfs(id)
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #690](https://leetcode.cn/problems/employee-importance/description/) · [LeetCode #690](https://leetcode.com/problems/employee-importance/description/)。
