# [2933. 高访问员工 (High-Access Employees)](https://leetcode.cn/problems/high-access-employees/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/high-access-employees/description/) · [LeetCode 英文题面](https://leetcode.com/problems/high-access-employees/description/) | 源码：[JavaScript](./2933%20High-Access%20Employees.js) · [Go](./2933%20High-Access%20Employees.go) · [Rust](./2933%20High-Access%20Employees.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 、下标从 <strong>0</strong> 开始的二维字符串数组 <code>access_times</code> 。对于每个 <code>i</code>（<code>0 &lt;= i &lt;= n - 1</code> ），<code>access_times[i][0]</code> 表示某位员工的姓名，<code>access_times[i][1]</code> 表示该员工的访问时间。<code>access_times</code> 中的所有条目都发生在同一天内。</p>

<p>访问时间用 <strong>四位</strong> 数字表示， 符合 <strong>24 小时制</strong> ，例如 <code>"0800"</code> 或 <code>"2250"</code> 。</p>

<p>如果员工在 <strong>同一小时内</strong> 访问系统 <strong>三次或更多</strong> ，则称其为 <strong>高访问</strong> 员工。</p>

<p>时间间隔正好相差一小时的时间 <strong>不</strong> 被视为同一小时内。例如，<code>"0815"</code> 和 <code>"0915"</code> 不属于同一小时内。</p>

<p>一天开始和结束时的访问时间不被计算为同一小时内。例如，<code>"0005"</code> 和 <code>"2350"</code> 不属于同一小时内。</p>

<p>以列表形式，按任意顺序，返回所有 <strong>高访问</strong> 员工的姓名。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>access_times = [["a","0549"],["b","0457"],["a","0532"],["a","0621"],["b","0540"]]
<strong>输出：</strong>["a"]
<strong>解释：</strong>"a" 在时间段 [05:32, 06:31] 内有三条访问记录，时间分别为 05:32 、05:49 和 06:21 。
但是 "b" 的访问记录只有两条。
因此，答案是 ["a"] 。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>access_times = [["d","0002"],["c","0808"],["c","0829"],["e","0215"],["d","1508"],["d","1444"],["d","1410"],["c","0809"]]
<strong>输出：</strong>["c","d"]
<strong>解释：</strong>"c" 在时间段 [08:08, 09:07] 内有三条访问记录，时间分别为 08:08 、08:09 和 08:29 。
"d" 在时间段 [14:10, 15:09] 内有三条访问记录，时间分别为 14:10 、14:44 和 15:08 。
然而，"e" 只有一条访问记录，因此不能包含在答案中，最终答案是 ["c","d"] 。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>access_times = [["cd","1025"],["ab","1025"],["cd","1046"],["cd","1055"],["ab","1124"],["ab","1120"]]
<strong>输出：</strong>["ab","cd"]
<strong>解释：</strong>"ab"在时间段 [10:25, 11:24] 内有三条访问记录，时间分别为 10:25 、11:20 和 11:24 。
"cd" 在时间段 [10:25, 11:24] 内有三条访问记录，时间分别为 10:25 、10:46 和 10:55 。
因此，答案是 ["ab","cd"] 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= access_times.length &lt;= 100</code></li>
	<li><code>access_times[i].length == 2</code></li>
	<li><code>1 &lt;= access_times[i][0].length &lt;= 10</code></li>
	<li><code>access_times[i][0]</code> 仅由小写英文字母组成。</li>
	<li><code>access_times[i][1].length == 4</code></li>
	<li><code>access_times[i][1]</code> 采用24小时制表示时间。</li>
	<li><code>access_times[i][1]</code> 仅由数字 <code>'0'</code> 到 <code>'9'</code> 组成。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 排序

> **思考**
>
> 高访问指一小时内至少三次访问。按员工分组后，将 $\textit{HHMM}$ 换成当日分钟数并排序，则「存在连续三次落在 $60$ 分钟内」等价于 $t[i]-t[i-2] < 60$。
>
> 哈希表收集每人的时间戳，排序后做一次线性检查。 $n \le 100$，分组与排序的开销可忽略。

我们用一个哈希表 $d$ 来存储每个员工的所有访问时间，其中键为员工的姓名，值为一个整数数组，表示该员工的所有访问时间，该时间为从当天 00:00 开始的分钟数。

对于每个员工，我们将其所有访问时间按照从小到大的顺序进行排序。然后我们遍历该员工的所有访问时间，如果存在连续的三个访问时间 $t_1, t_2, t_3$，满足 $t_3 - t_1 < 60$，则该员工为高访问员工，我们将其姓名加入答案数组中。

最后，返回答案数组即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为访问记录的数量。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting

> **Thinking**
>
> High access means at least three visits in one hour. After grouping by name, convert $\textit{HHMM}$ to minutes and sort; three consecutive times lie in a $60$-minute window iff $t[i]-t[i-2] < 60$.
>
> A hash map stores the timestamps, then one linear pass after sorting decides. $n \le 100$ makes grouping and sorting cheap.

We use a hash table $d$ to store all access times of each employee, where the key is the employee's name, and the value is an integer array, representing all access times of the employee, which are the number of minutes from the start of the day at 00:00.

For each employee, we sort all their access times in ascending order. Then we traverse all access times of the employee. If there are three consecutive access times $t_1, t_2, t_3$ that satisfy $t_3 - t_1 < 60$, then the employee is a high-frequency visitor, and we add their name to the answer array.

Finally, we return the answer array.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of access records.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入访问记录 access_times"]) --> A["哈希表按姓名将 HHMM 转为分钟数"]
    A --> B["遍历每位员工的时间列表并升序排序"]
    B --> C["检查是否存在 t[i] - t[i-2] 小于 60"]
    C --> D{"存在一小时内 3 次访问?"}
    D -->|"是"| E["将该员工姓名加入结果集"]
    D -->|"否"| F["检查下一位员工"]
    E --> F
    F --> Z(["返回高访问员工名单"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2933 High-Access Employees.js](./2933%20High-Access%20Employees.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/high-access-employees/description/
 */

/**
 * @param {string[][]} access_times
 * @return {string[]}
 */
function findHighAccessEmployees(access_times) {
    const d = new Map();
    for (const [name, s] of access_times){
        const h = parseInt(s.slice(0, 2), 10);
        const m = parseInt(s.slice(2), 10);
        const t = h * 60 + m;
        if (!d.has(name)) {
            d.set(name, []);
        }
        d.get(name).push(t);
    }
    const ans = [];
    for (const [name, ts] of d){
        ts.sort((a, b)=>a - b);
        for(let i = 2; i < ts.length; ++i){
            if (ts[i] - ts[i - 2] < 60) {
                ans.push(name);
                break;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2933 High-Access Employees.go](./2933%20High-Access%20Employees.go)

```go
// @desc see:https://leetcode.com/problems/high-access-employees/description/

func findHighAccessEmployees(access_times [][]string) (ans []string) {
	d := map[string][]int{}
	for _, e := range access_times {
		name, s := e[0], e[1]
		h, _ := strconv.Atoi(s[:2])
		m, _ := strconv.Atoi(s[2:])
		t := h*60 + m
		d[name] = append(d[name], t)
	}
	for name, ts := range d {
		sort.Ints(ts)
		for i := 2; i < len(ts); i++ {
			if ts[i]-ts[i-2] < 60 {
				ans = append(ans, name)
				break
			}
		}
	}
	return
}
```

### Rust

> 源码：[2933 High-Access Employees.rs](./2933%20High-Access%20Employees.rs)

```rust
// @desc see:https://leetcode.com/problems/high-access-employees/description/

use std::collections::HashMap;

impl Solution {
    pub fn find_high_access_employees(access_times: Vec<Vec<String>>) -> Vec<String> {
        let mut d: HashMap<String, Vec<i32>> = HashMap::new();
        for e in access_times {
            let h: i32 = e[1][..2].parse().unwrap();
            let m: i32 = e[1][2..].parse().unwrap();
            d.entry(e[0].clone()).or_default().push(h * 60 + m);
        }
        let mut ans = Vec::new();
        for (name, mut ts) in d {
            ts.sort_unstable();
            if ts.windows(3).any(|w| w[2] - w[0] < 60) {
                ans.push(name);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2933](https://leetcode.cn/problems/high-access-employees/description/) · [LeetCode #2933](https://leetcode.com/problems/high-access-employees/description/)。
