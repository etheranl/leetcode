# [3842. 切换打开灯泡 (Toggle Light Bulbs)](https://leetcode.cn/problems/toggle-light-bulbs/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/toggle-light-bulbs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/toggle-light-bulbs/description/) | 源码：[JavaScript](./3842%20Toggle%20Light%20Bulbs.js) · [Go](./3842%20Toggle%20Light%20Bulbs.go) · [Rust](./3842%20Toggle%20Light%20Bulbs.rs)

## 题目描述

<p>给你一个整数数组 <code>bulbs</code>，其中每个元素的取值范围为 1 到 100。</p>

<p>有 100 个电灯泡，按从 1 到 100 编号，初始时所有灯泡均为关闭状态。</p>

<p>对于数组 <code>bulbs</code> 中的每一个元素 <code>bulbs[i]</code>，执行以下操作：</p>

<ul>
	<li>如果第 <code>bulbs[i]</code>&nbsp;个灯泡当前是关闭状态，将其打开。</li>
	<li>如果第 <code>bulbs[i]</code>&nbsp;个灯泡当前是打开状态，将其关闭。</li>
</ul>

<p>返回一个整数列表，表示最终处于打开状态的灯泡编号，<strong>按升序排列</strong>。如果没有灯泡是打开的，返回一个空列表。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> bulbs<span class="example-io"> = [10,30,20,10]</span></p>

<p><strong>输出：</strong> <span class="example-io">[20,30]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第 <code>bulbs[0] = 10</code>&nbsp;个灯泡当前是关闭状态，将其打开。</li>
	<li>第 <code>bulbs[1] = 30</code>&nbsp;个灯泡当前是关闭状态，将其打开。</li>
	<li>第 <code>bulbs[2] = 20</code>&nbsp;个灯泡当前是关闭状态，将其打开。</li>
	<li>第 <code>bulbs[3] = 10</code> 个灯泡当前是打开状态，将其关闭。</li>
	<li>最终，第 20 个和第 30 个灯泡处于打开状态。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> bulbs<span class="example-io"> = [100,100]</span></p>

<p><strong>输出：</strong> <span class="example-io">[]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第 <code>bulbs[0] = 100</code>&nbsp;个灯泡当前是关闭状态，将其打开。</li>
	<li>第 <code>bulbs[1] = 100</code>&nbsp;个灯泡当前是打开状态，将其关闭。</li>
	<li>最终，没有灯泡处于打开状态。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= bulbs.length &lt;= 100</code></li>
	<li><code>1 &lt;= bulbs[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 灯泡编号 $1$ 到 $100$，每次遇到编号则开关翻转。数组长度 $\le 100$，直接模拟。
>
> 最终状态只取决于每个编号出现次数的奇偶。
>
> 用长 $101$ 的数组异或 $1$ 记录翻转，最后收集仍为 $1$ 的下标。
>
> 下标顺序即升序，无需再排序。

我们用一个长度为 $101$ 的数组 $st$ 来记录每个灯泡的状态，初始时所有元素为 $0$，表示所有灯泡均为关闭状态。对于数组 $\textit{bulbs}$ 中的每一个元素 $\textit{bulbs}[i]$，我们将 $st[\textit{bulbs}[i]]$ 的值取反（即 $0$ 变为 $1$， $1$ 变为 $0$）。最后，我们遍历 $st$ 数组，将值为 $1$ 的索引加入结果列表中，并返回结果。

时间复杂度 $O(n)$，空间复杂度 $O(M)$。其中 $n$ 是数组 $\textit{bulbs}$ 的长度，而 $M$ 是灯泡的最大编号。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Bulbs are numbered $1$ to $100$; each listing toggles that bulb. The array length is at most $100$, so we simulate.
>
> The final state depends only on the parity of each number's occurrences.
>
> XOR $1$ into a length-$101$ array and collect indices that remain $1$.
>
> Those indices are already in increasing order.

We use an array $st$ of length $101$ to record the state of each light bulb. Initially, all elements are $0$, indicating that all light bulbs are in the off state. For each element $\textit{bulbs}[i]$ in the array $\textit{bulbs}$, we toggle the value of $st[\textit{bulbs}[i]]$ (i.e., $0$ becomes $1$, and $1$ becomes $0$). Finally, we traverse the $st$ array, add the indices with a value of $1$ to the result list, and return the result.

The time complexity is $O(n)$, and the space complexity is $O(M)$, where $n$ is the length of the array $\textit{bulbs}$, and $M$ is the maximum bulb number.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入开关指令数组 bulbs"]) --> A["初始化长度为 101 的全 0 状态数组 st"]
    A --> B["遍历 bulbs 中每个编号 x"]
    B --> C["通过 st[x] ^= 1 翻转对应灯泡状态"]
    C --> B
    B -->|"遍历结束"| D["按编号 1 至 100 收集状态仍为 1 的灯泡"]
    D --> Z(["返回升序打开灯泡列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3842 Toggle Light Bulbs.js](./3842%20Toggle%20Light%20Bulbs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/toggle-light-bulbs/description/
 */

/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
function toggleLightBulbs(bulbs) {
    const st = new Array(101).fill(0);
    for (const x of bulbs){
        st[x] ^= 1;
    }
    const ans = [];
    for(let i = 0; i < 101; i++){
        if (st[i] === 1) {
            ans.push(i);
        }
    }
    return ans;
}
```

### Go

> 源码：[3842 Toggle Light Bulbs.go](./3842%20Toggle%20Light%20Bulbs.go)

```go
// @desc see:https://leetcode.com/problems/toggle-light-bulbs/description/

func toggleLightBulbs(bulbs []int) []int {
	st := make([]int, 101)
	for _, x := range bulbs {
		st[x] ^= 1
	}
	ans := make([]int, 0)
	for i := 0; i < 101; i++ {
		if st[i] == 1 {
			ans = append(ans, i)
		}
	}
	return ans
}
```

### Rust

> 源码：[3842 Toggle Light Bulbs.rs](./3842%20Toggle%20Light%20Bulbs.rs)

```rust
// @desc see:https://leetcode.com/problems/toggle-light-bulbs/description/

impl Solution {
    pub fn toggle_light_bulbs(bulbs: Vec<i32>) -> Vec<i32> {
        let mut bulbs = bulbs;
        let mut states = [false; 100];

        for bulb in &mut bulbs {
            let state = &mut states[bulb.cast_unsigned() as usize - 1];

            *state = !*state;
        }

        bulbs.clear();
        bulbs.extend((1..).zip(states).filter_map(|(i, on)| on.then_some(i)));

        bulbs
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3842](https://leetcode.cn/problems/toggle-light-bulbs/description/) · [LeetCode #3842](https://leetcode.com/problems/toggle-light-bulbs/description/)。
