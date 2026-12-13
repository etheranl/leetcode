# [636. 函数的独占时间 (Exclusive Time of Functions)](https://leetcode.cn/problems/exclusive-time-of-functions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/exclusive-time-of-functions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/exclusive-time-of-functions/description/) | 源码：[JavaScript](./636%20Exclusive%20Time%20of%20Functions.js) · [Go](./636%20Exclusive%20Time%20of%20Functions.go) · [Rust](./636%20Exclusive%20Time%20of%20Functions.rs)

## 题目描述

<p>有一个 <strong>单线程</strong> CPU 正在运行一个含有 <code>n</code> 道函数的程序。每道函数都有一个位于&nbsp;0 和 <code>n-1</code> 之间的唯一标识符。</p>

<p>函数调用 <strong>存储在一个 <a href="https://baike.baidu.com/item/%E8%B0%83%E7%94%A8%E6%A0%88/22718047?fr=aladdin" target="_blank">调用栈</a> 上</strong> ：当一个函数调用开始时，它的标识符将会推入栈中。而当一个函数调用结束时，它的标识符将会从栈中弹出。标识符位于栈顶的函数是 <strong>当前正在执行的函数</strong> 。每当一个函数开始或者结束时，将会记录一条日志，包括函数标识符、是开始还是结束、以及相应的时间戳。</p>

<p>给你一个由日志组成的列表 <code>logs</code> ，其中 <code>logs[i]</code> 表示第 <code>i</code> 条日志消息，该消息是一个按 <code>"{function_id}:{"start" | "end"}:{timestamp}"</code> 进行格式化的字符串。例如，<code>"0:start:3"</code> 意味着标识符为 0 的函数调用在时间戳 3 的 <strong>起始开始执行</strong> ；而 <code>"1:end:2"</code> 意味着标识符为 1 的函数调用在时间戳 2 的 <strong>末尾结束执行</strong>。注意，函数可以 <strong>调用多次，可能存在递归调用 </strong>。</p>

<p>函数的 <strong>独占时间</strong> 定义是在这个函数在程序所有函数调用中执行时间的总和，调用其他函数花费的时间不算该函数的独占时间。例如，如果一个函数被调用两次，一次调用执行 <code>2</code> 单位时间，另一次调用执行 <code>1</code> 单位时间，那么该函数的 <strong>独占时间</strong> 为 <code>2 + 1 = 3</code> 。</p>

<p>以数组形式返回每个函数的 <strong>独占时间</strong> ，其中第 <code>i</code> 个下标对应的值表示标识符 <code>i</code> 的函数的独占时间。</p>
&nbsp;

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/diag1b.png" style="width: 550px; height: 239px;" />
<pre>
<strong>输入：</strong>n = 2, logs = ["0:start:0","1:start:2","1:end:5","0:end:6"]
<strong>输出：</strong>[3,4]
<strong>解释：</strong>
函数 0 在时间戳 0 的起始开始执行，执行 2 个单位时间，于时间戳 1 的末尾结束执行。 
函数 1 在时间戳 2 的起始开始执行，执行 4 个单位时间，于时间戳 5 的末尾结束执行。 
函数 0 在时间戳 6 的开始恢复执行，执行 1 个单位时间。 
所以函数 0 总共执行 2 + 1 = 3 个单位时间，函数 1 总共执行 4 个单位时间。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1, logs = ["0:start:0","0:start:2","0:end:5","0:start:6","0:end:6","0:end:7"]
<strong>输出：</strong>[8]
<strong>解释：</strong>
函数 0 在时间戳 0 的起始开始执行，执行 2 个单位时间，并递归调用它自身。
函数 0（递归调用）在时间戳 2 的起始开始执行，执行 4 个单位时间。
函数 0（初始调用）恢复执行，并立刻再次调用它自身。
函数 0（第二次递归调用）在时间戳 6 的起始开始执行，执行 1 个单位时间。
函数 0（初始调用）在时间戳 7 的起始恢复执行，执行 1 个单位时间。
所以函数 0 总共执行 2 + 4 + 1 + 1 = 8 个单位时间。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 2, logs = ["0:start:0","0:start:2","0:end:5","1:start:6","1:end:6","0:end:7"]
<strong>输出：</strong>[7,1]
<strong>解释：</strong>
函数 0 在时间戳 0 的起始开始执行，执行 2 个单位时间，并递归调用它自身。
函数 0（递归调用）在时间戳 2 的起始开始执行，执行 4 个单位时间。
函数 0（初始调用）恢复执行，并立刻调用函数 1 。
函数 1 在时间戳 6 的起始开始执行，执行 1 个单位时间，于时间戳 6 的末尾结束执行。
函数 0（初始调用）在时间戳 7 的起始恢复执行，执行 1 个单位时间，于时间戳 7 的末尾结束执行。
所以函数 0 总共执行 2 + 4 + 1 = 7 个单位时间，函数 1 总共执行 1 个单位时间。 </pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>2 &lt;= logs.length &lt;= 500</code></li>
	<li><code>0 &lt;= function_id &lt; n</code></li>
	<li><code>0 &lt;= timestamp &lt;= 10<sup>9</sup></code></li>
	<li>两个开始事件不会在同一时间戳发生</li>
	<li>两个结束事件不会在同一时间戳发生</li>
	<li>每道函数都有一个对应&nbsp;<code>"start"</code> 日志的 <code>"end"</code> 日志</li>
</ul>

## 解题思路（中文）

### 方法一：栈 + 模拟

> **思考**
>
> 函数可嵌套，日志给出起止时刻，要求每函数的独占时间。若按时间轴逐秒模拟，区间可达 $10^9$。
>
> 嵌套结构对应栈：新函数启动时，把栈顶已跑过的片段结算到 $\textit{pre}$；结束时把闭区间 $[\textit{pre}, \textit{cur}]$ 加给自己，并把 $\textit{pre}$ 接到 $\textit{cur}+1$。一次扫完日志。

我们定义一个栈 $\textit{stk}$，用于存储当前正在执行的函数的标识符。同时，我们定义一个数组 $\textit{ans}$，用于存储每个函数的独占时间，初始时每个函数的独占时间都为 $0$。用一个变量 $\textit{pre}$ 记录上一个时间戳。

遍历日志数组，对于每一条日志，我们首先将其按照冒号分隔，得到函数标识符 $i$，操作类型 $op$ 和时间戳 $t$。

如果 $op$ 为 $\textit{start}$，则表示函数 $i$ 开始执行，我们需要判断栈是否为空，如果不为空，则将栈顶函数的独占时间增加 $\textit{cur} - \textit{pre}$，然后将 $i$ 入栈，更新 $\textit{pre}$ 为 $\textit{cur}$；如果 $op$ 为 $\textit{end}$，则表示函数 $i$ 结束执行，我们将栈顶函数的独占时间增加 $\textit{cur} - \textit{pre} + 1$，然后将栈顶元素出栈，更新 $\textit{pre}$ 为 $\textit{cur} + 1$。

最后返回数组 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为日志数组的长度。

## Solution Explanation (English)

### Solution 1: Stack + Simulation

> **Thinking**
>
> Functions nest and we need exclusive time. Stepping the timeline second-by-second is impossible for large timestamps.
>
> A stack matches the nesting: on $\textit{start}$, credit the top with $[\textit{pre}, \textit{cur})$; on $\textit{end}$, credit $[\textit{pre}, \textit{cur}]$ and set $\textit{pre}=\textit{cur}+1$. One pass over the logs.

We define a stack $\textit{stk}$ to store the identifiers of the currently executing functions. We also define an array $\textit{ans}$ to store the exclusive time of each function, initially setting the exclusive time of each function to $0$. We use a variable $\textit{pre}$ to record the previous timestamp.

We traverse the log array. For each log entry, we first split it by colons to get the function identifier $i$, the operation type $op$, and the timestamp $t$.

If $op$ is $\textit{start}$, it means function $i$ starts executing. We need to check if the stack is empty. If it is not empty, we add $\textit{cur} - \textit{pre}$ to the exclusive time of the function at the top of the stack, then push $i$ onto the stack and update $\textit{pre}$ to $\textit{cur}$. If $op$ is $\textit{end}$, it means function $i$ finishes executing. We add $\textit{cur} - \textit{pre} + 1$ to the exclusive time of the function at the top of the stack, then pop the top element from the stack and update $\textit{pre}$ to $\textit{cur} + 1$.

Finally, we return the array $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the log array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入函数数 n 与日志数组 logs"]) --> A["初始化 ans 数组、空栈 stk 与 pre = 0"]
    A --> B{"遍历每条日志 id:op:cur?"}
    B -->|"日志处理完"| Z(["返回独占时间数组 ans"])
    B -->|"op 为 start"| C["若栈非空则栈顶 ans 累加 cur - pre"]
    C --> D["id 入栈并更新 pre = cur"]
    D --> B
    B -->|"op 为 end"| E["弹出栈顶并将 ans[top] 累加 cur - pre + 1"]
    E --> F["更新 pre = cur + 1"]
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[636 Exclusive Time of Functions.js](./636%20Exclusive%20Time%20of%20Functions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/exclusive-time-of-functions/description/
 */

/**
 * @param {number} n
 * @param {string[]} logs
 * @return {number[]}
 */
function exclusiveTime(n, logs) {
    const ans = Array(n).fill(0);
    let pre = 0;
    const stk = [];
    for (const log of logs){
        const [i, op, cur] = log.split(':');
        if (op[0] === 's') {
            if (stk.length) {
                ans[stk.at(-1)] += +cur - pre;
            }
            stk.push(+i);
            pre = +cur;
        } else {
            ans[stk.pop()] += +cur - pre + 1;
            pre = +cur + 1;
        }
    }
    return ans;
}
```

### Go

> 源码：[636 Exclusive Time of Functions.go](./636%20Exclusive%20Time%20of%20Functions.go)

```go
// @desc see:https://leetcode.com/problems/exclusive-time-of-functions/description/

func exclusiveTime(n int, logs []string) []int {
	ans := make([]int, n)
	stk := []int{}
	pre := 0
	for _, log := range logs {
		parts := strings.Split(log, ":")
		i, _ := strconv.Atoi(parts[0])
		cur, _ := strconv.Atoi(parts[2])
		if parts[1][0] == 's' {
			if len(stk) > 0 {
				ans[stk[len(stk)-1]] += cur - pre
			}
			stk = append(stk, i)
			pre = cur
		} else {
			ans[stk[len(stk)-1]] += cur - pre + 1
			stk = stk[:len(stk)-1]
			pre = cur + 1
		}
	}
	return ans
}
```

### Rust

> 源码：[636 Exclusive Time of Functions.rs](./636%20Exclusive%20Time%20of%20Functions.rs)

```rust
// @desc see:https://leetcode.com/problems/exclusive-time-of-functions/description/

impl Solution {
    pub fn exclusive_time(n: i32, logs: Vec<String>) -> Vec<i32> {
        let mut result = vec![0; n as _];
        let mut stack = Vec::new();

        for log in logs {
            let mut iter = log.split(':');
            let id = iter.next().unwrap().parse::<usize>().unwrap();
            let is_start = iter.next().unwrap().starts_with('s');
            let mut timestamp = iter.next().unwrap().parse::<i32>().unwrap();

            if is_start {
                if let Some(&(top_id, top_timestamp)) = stack.last() {
                    result[top_id] += timestamp - top_timestamp;
                }

                stack.push((id, timestamp));
            } else {
                let top_timestamp = stack.pop().unwrap().1;

                timestamp += 1;
                result[id] += timestamp - top_timestamp;

                if let Some((_, top_timestamp)) = stack.last_mut() {
                    *top_timestamp = timestamp;
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #636](https://leetcode.cn/problems/exclusive-time-of-functions/description/) · [LeetCode #636](https://leetcode.com/problems/exclusive-time-of-functions/description/)。
