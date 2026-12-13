# [1598. 文件夹操作日志搜集器 (Crawler Log Folder)](https://leetcode.cn/problems/crawler-log-folder/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/crawler-log-folder/description/) · [LeetCode 英文题面](https://leetcode.com/problems/crawler-log-folder/description/) | 源码：[JavaScript](./1598%20Crawler%20Log%20Folder.js) · [Go](./1598%20Crawler%20Log%20Folder.go) · [Rust](./1598%20Crawler%20Log%20Folder.rs)

## 题目描述

<p>每当用户执行变更文件夹操作时，LeetCode 文件系统都会保存一条日志记录。</p>

<p>下面给出对变更操作的说明：</p>

<ul>
	<li><code>&quot;../&quot;</code> ：移动到当前文件夹的父文件夹。如果已经在主文件夹下，则 <strong>继续停留在当前文件夹</strong> 。</li>
	<li><code>&quot;./&quot;</code> ：继续停留在当前文件夹<strong>。</strong></li>
	<li><code>&quot;x/&quot;</code> ：移动到名为 <code>x</code> 的子文件夹中。题目数据 <strong>保证总是存在文件夹 <code>x</code></strong> 。</li>
</ul>

<p>给你一个字符串列表 <code>logs</code> ，其中 <code>logs[i]</code> 是用户在 <code>i<sup>th</sup></code> 步执行的操作。</p>

<p>文件系统启动时位于主文件夹，然后执行 <code>logs</code> 中的操作。</p>

<p>执行完所有变更文件夹操作后，请你找出 <strong>返回主文件夹所需的最小步数</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/sample_11_1957.png" style="height: 151px; width: 775px;"></p>

<pre><strong>输入：</strong>logs = [&quot;d1/&quot;,&quot;d2/&quot;,&quot;../&quot;,&quot;d21/&quot;,&quot;./&quot;]
<strong>输出：</strong>2
<strong>解释：</strong>执行 &quot;../&quot; 操作变更文件夹 2 次，即可回到主文件夹
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/sample_22_1957.png" style="height: 270px; width: 600px;"></p>

<pre><strong>输入：</strong>logs = [&quot;d1/&quot;,&quot;d2/&quot;,&quot;./&quot;,&quot;d3/&quot;,&quot;../&quot;,&quot;d31/&quot;]
<strong>输出：</strong>3
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>logs = [&quot;d1/&quot;,&quot;../&quot;,&quot;../&quot;,&quot;../&quot;]
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= logs.length &lt;= 10<sup>3</sup></code></li>
	<li><code>2 &lt;= logs[i].length &lt;= 10</code></li>
	<li><code>logs[i]</code> 包含小写英文字母，数字，<code>&#39;.&#39;</code> 和 <code>&#39;/&#39;</code></li>
	<li><code>logs[i]</code> 符合语句中描述的格式</li>
	<li>文件夹名称由小写英文字母和数字组成</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 日志表示进入子目录、停留或返回上一级，求回到根所需的最少 $../$ 次数。日志至多 $10^3$ 条，模拟当前深度即可，不必维护真实路径栈。
>
> 遇到非 $\texttt{./}$ 的目录名深度加一； $\texttt{../}$ 则深度与 $0$ 取最大后减一。最终深度就是还需要返回的步数。

直接模拟，记录深度的变化即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为 $\textit{logs}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Logs move into a folder, stay, or go up one level; we want the fewest $\texttt{../}$ steps back to the root. At most $10^3$ logs, so tracking depth is enough—no real path stack is required.
>
> A real folder name increments the depth; $\texttt{../}$ decrements it but not below zero. The final depth is the number of ups still needed.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入日志列表 logs"]) --> A["初始化目录深度 ans = 0"]
    A --> B{"遍历日志项 x 的操作类型?"}
    B -->|"../"| C["若 ans 大于 0 则减 1（返回上一级）"]
    B -->|"./"| D["停留在当前目录，深度不变"]
    B -->|"子目录名"| E["进入子目录，ans 加 1"]
    C --> B
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回所需步数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1598 Crawler Log Folder.js](./1598%20Crawler%20Log%20Folder.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/crawler-log-folder/description/
 */

/**
 * @param {string[]} logs
 * @return {number}
 */
function minOperations(logs) {
    let ans = 0;
    for (const x of logs) {
        if (x === '../') {
            ans && ans--;
        } else if (x !== './') {
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[1598 Crawler Log Folder.go](./1598%20Crawler%20Log%20Folder.go)

```go
// @desc see:https://leetcode.com/problems/crawler-log-folder/description/

func minOperations(logs []string) int {
	ans := 0
	for _, v := range logs {
		if v == "../" {
			if ans > 0 {
				ans--
			}
		} else if v[0] != '.' {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[1598 Crawler Log Folder.rs](./1598%20Crawler%20Log%20Folder.rs)

```rust
// @desc see:https://leetcode.com/problems/crawler-log-folder/description/

impl Solution {
    pub fn min_operations(logs: Vec<String>) -> i32 {
        let mut depth = 0;
        for log in logs.iter() {
            if log == "../" {
                depth = (0).max(depth - 1);
            } else if log != "./" {
                depth += 1;
            }
        }
        depth
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1598](https://leetcode.cn/problems/crawler-log-folder/description/) · [LeetCode #1598](https://leetcode.com/problems/crawler-log-folder/description/)。
