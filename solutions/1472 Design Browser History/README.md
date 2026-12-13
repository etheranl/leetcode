# [1472. 设计浏览器历史记录 (Design Browser History)](https://leetcode.cn/problems/design-browser-history/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`设计`、`数组`、`链表`、`数据流`、`双向链表`
>
> [力扣中文题面](https://leetcode.cn/problems/design-browser-history/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-browser-history/description/) | 源码：[JavaScript](./1472%20Design%20Browser%20History.js) · [Go](./1472%20Design%20Browser%20History.go) · [Rust](./1472%20Design%20Browser%20History.rs)

## 题目描述

<p>你有一个只支持单个标签页的 <strong>浏览器</strong>&nbsp;，最开始你浏览的网页是&nbsp;<code>homepage</code>&nbsp;，你可以访问其他的网站&nbsp;<code>url</code>&nbsp;，也可以在浏览历史中后退&nbsp;<code>steps</code>&nbsp;步或前进&nbsp;<code>steps</code>&nbsp;步。</p>

<p>请你实现&nbsp;<code>BrowserHistory</code> 类：</p>

<ul>
	<li><code>BrowserHistory(string homepage)</code>&nbsp;，用&nbsp;<code>homepage</code>&nbsp;初始化浏览器类。</li>
	<li><code>void visit(string url)</code>&nbsp;从当前页跳转访问 <code>url</code> 对应的页面&nbsp;&nbsp;。执行此操作会把浏览历史前进的记录全部删除。</li>
	<li><code>string back(int steps)</code>&nbsp;在浏览历史中后退&nbsp;<code>steps</code>&nbsp;步。如果你只能在浏览历史中后退至多&nbsp;<code>x</code> 步且&nbsp;<code>steps &gt; x</code>&nbsp;，那么你只后退&nbsp;<code>x</code>&nbsp;步。请返回后退 <strong>至多</strong> <code>steps</code>&nbsp;步以后的&nbsp;<code>url</code>&nbsp;。</li>
	<li><code>string forward(int steps)</code>&nbsp;在浏览历史中前进&nbsp;<code>steps</code>&nbsp;步。如果你只能在浏览历史中前进至多&nbsp;<code>x</code>&nbsp;步且&nbsp;<code>steps &gt; x</code>&nbsp;，那么你只前进 <code>x</code>&nbsp;步。请返回前进&nbsp;<strong>至多</strong>&nbsp;<code>steps</code>步以后的 <code>url</code>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre><strong>输入：</strong>
[&quot;BrowserHistory&quot;,&quot;visit&quot;,&quot;visit&quot;,&quot;visit&quot;,&quot;back&quot;,&quot;back&quot;,&quot;forward&quot;,&quot;visit&quot;,&quot;forward&quot;,&quot;back&quot;,&quot;back&quot;]
[[&quot;leetcode.com&quot;],[&quot;google.com&quot;],[&quot;facebook.com&quot;],[&quot;youtube.com&quot;],[1],[1],[1],[&quot;linkedin.com&quot;],[2],[2],[7]]
<strong>输出：</strong>
[null,null,null,null,&quot;facebook.com&quot;,&quot;google.com&quot;,&quot;facebook.com&quot;,null,&quot;linkedin.com&quot;,&quot;google.com&quot;,&quot;leetcode.com&quot;]

<strong>解释：</strong>
BrowserHistory browserHistory = new BrowserHistory(&quot;leetcode.com&quot;);
browserHistory.visit(&quot;google.com&quot;);       // 你原本在浏览 &quot;leetcode.com&quot; 。访问 &quot;google.com&quot;
browserHistory.visit(&quot;facebook.com&quot;);     // 你原本在浏览 &quot;google.com&quot; 。访问 &quot;facebook.com&quot;
browserHistory.visit(&quot;youtube.com&quot;);      // 你原本在浏览 &quot;facebook.com&quot; 。访问 &quot;youtube.com&quot;
browserHistory.back(1);                   // 你原本在浏览 &quot;youtube.com&quot; ，后退到 &quot;facebook.com&quot; 并返回 &quot;facebook.com&quot;
browserHistory.back(1);                   // 你原本在浏览 &quot;facebook.com&quot; ，后退到 &quot;google.com&quot; 并返回 &quot;google.com&quot;
browserHistory.forward(1);                // 你原本在浏览 &quot;google.com&quot; ，前进到 &quot;facebook.com&quot; 并返回 &quot;facebook.com&quot;
browserHistory.visit(&quot;linkedin.com&quot;);     // 你原本在浏览 &quot;facebook.com&quot; 。 访问 &quot;linkedin.com&quot;
browserHistory.forward(2);                // 你原本在浏览 &quot;linkedin.com&quot; ，你无法前进任何步数。
browserHistory.back(2);                   // 你原本在浏览 &quot;linkedin.com&quot; ，后退两步依次先到 &quot;facebook.com&quot; ，然后到 &quot;google.com&quot; ，并返回 &quot;google.com&quot;
browserHistory.back(7);                   // 你原本在浏览 &quot;google.com&quot;， 你只能后退一步到 &quot;leetcode.com&quot; ，并返回 &quot;leetcode.com&quot;
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= homepage.length &lt;= 20</code></li>
	<li><code>1 &lt;= url.length &lt;= 20</code></li>
	<li><code>1 &lt;= steps &lt;= 100</code></li>
	<li><code>homepage</code> 和&nbsp;<code>url</code>&nbsp;都只包含&nbsp;&#39;.&#39; 或者小写英文字母。</li>
	<li>最多调用&nbsp;<code>5000</code>&nbsp;次&nbsp;<code>visit</code>，&nbsp;<code>back</code>&nbsp;和&nbsp;<code>forward</code>&nbsp;函数。</li>
</ul>

## 解题思路（中文）

### 方法一：双栈

> **思考**
>
> $\textit{visit}$ 会丢掉前进历史， $\textit{back}$/$\textit{forward}$ 在一条时间线上移动。用栈 $\textit{stk1}$ 保存到当前页的路径， $\textit{stk2}$ 保存前进页。访问新页时压入 $\textit{stk1}$ 并清空 $\textit{stk2}$；后退把页弹到 $\textit{stk2}$，前进则反向弹回。

我们可以使用两个栈 $\textit{stk1}$ 和 $\textit{stk2}$ 分别存储浏览后退页面和前进页面。初始时 $\textit{stk1}$ 包含 $\textit{homepage}$，而 $\textit{stk2}$ 为空。

调用 $\textit{visit}(\textit{url})$ 时，我们将 $\textit{url}$ 加入 $\textit{stk1}$，并清空 $\textit{stk2}$。时间复杂度 $O(1)$。

调用 $\textit{back}(\textit{steps})$ 时，我们将 $\textit{stk1}$ 的栈顶元素弹出并加入 $\textit{stk2}$，重复这一操作 $\textit{steps}$ 次，直到 $\textit{stk1}$ 的长度为 $1$ 或者 $\textit{steps}$ 为 $0$。最后返回 $\textit{stk1}$ 的栈顶元素。时间复杂度 $O(\textit{steps})$。

调用 $\textit{forward}(\textit{steps})$ 时，我们将 $\textit{stk2}$ 的栈顶元素弹出并加入 $\textit{stk1}$，重复这一操作 $\textit{steps}$ 次，直到 $\textit{stk2}$ 为空或者 $\textit{steps}$ 为 $0$。最后返回 $\textit{stk1}$ 的栈顶元素。时间复杂度 $O(\textit{steps})$。

空间复杂度 $O(n)$。其中 $n$ 是浏览历史记录的长度。

## Solution Explanation (English)

### Solution 1: Two Stacks

> **Thinking**
>
> $\textit{visit}$ drops forward history; $\textit{back}$/$\textit{forward}$ walk a timeline. $\textit{stk1}$ holds the path to the current page, $\textit{stk2}$ the forward pages. A visit pushes onto $\textit{stk1}$ and clears $\textit{stk2}$; back pops onto $\textit{stk2}$, forward pops back.

We can use two stacks, $\textit{stk1}$ and $\textit{stk2}$, to store the back and forward pages, respectively. Initially, $\textit{stk1}$ contains the $\textit{homepage}$, and $\textit{stk2}$ is empty.

When calling $\textit{visit}(\textit{url})$, we add $\textit{url}$ to $\textit{stk1}$ and clear $\textit{stk2}$. The time complexity is $O(1)$.

When calling $\textit{back}(\textit{steps})$, we pop the top element from $\textit{stk1}$ and push it to $\textit{stk2}$. We repeat this operation $\textit{steps}$ times until the length of $\textit{stk1}$ is $1$ or $\textit{steps}$ is $0$. Finally, we return the top element of $\textit{stk1}$. The time complexity is $O(\textit{steps})$.

When calling $\textit{forward}(\textit{steps})$, we pop the top element from $\textit{stk2}$ and push it to $\textit{stk1}$. We repeat this operation $\textit{steps}$ times until $\textit{stk2}$ is empty or $\textit{steps}$ is $0$. Finally, we return the top element of $\textit{stk1}$. The time complexity is $O(\textit{steps})$.

The space complexity is $O(n)$, where $n$ is the length of the browsing history.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入操作与参数"]) --> A{"操作类型?"}
    A -->|"visit"| B["url 压入 stk1 并清空 stk2"]
    A -->|"back"| C["从 stk1 弹出至多 steps 步到 stk2（保留栈底）"]
    A -->|"forward"| D["从 stk2 弹回至多 steps 步到 stk1"]
    B --> Z(["返回 stk1 栈顶页面"])
    C --> Z
    D --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1472 Design Browser History.js](./1472%20Design%20Browser%20History.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-browser-history/description/
 */

/**
 * @param {string} homepage
 */
class BrowserHistory {
    stk1 = [];
    stk2 = [];
    constructor(homepage){
        this.visit(homepage);
    }
    visit(url) {
        this.stk1.push(url);
        this.stk2 = [];
    }
    back(steps) {
        for(let i = 0; i < steps && this.stk1.length > 1; ++i){
            this.stk2.push(this.stk1.pop());
        }
        return this.stk1.at(-1);
    }
    forward(steps) {
        for(let i = 0; i < steps && this.stk2.length; ++i){
            this.stk1.push(this.stk2.pop());
        }
        return this.stk1.at(-1);
    }
}
```

### Go

> 源码：[1472 Design Browser History.go](./1472%20Design%20Browser%20History.go)

```go
// @desc see:https://leetcode.com/problems/design-browser-history/description/

type BrowserHistory struct {
	stk1 []string
	stk2 []string
}

func Constructor(homepage string) BrowserHistory {
	t := BrowserHistory{[]string{}, []string{}}
	t.Visit(homepage)
	return t
}

func (this *BrowserHistory) Visit(url string) {
	this.stk1 = append(this.stk1, url)
	this.stk2 = []string{}
}

func (this *BrowserHistory) Back(steps int) string {
	for i := 0; i < steps && len(this.stk1) > 1; i++ {
		this.stk2 = append(this.stk2, this.stk1[len(this.stk1)-1])
		this.stk1 = this.stk1[:len(this.stk1)-1]
	}
	return this.stk1[len(this.stk1)-1]
}

func (this *BrowserHistory) Forward(steps int) string {
	for i := 0; i < steps && len(this.stk2) > 0; i++ {
		this.stk1 = append(this.stk1, this.stk2[len(this.stk2)-1])
		this.stk2 = this.stk2[:len(this.stk2)-1]
	}
	return this.stk1[len(this.stk1)-1]
}

/**
 * Your BrowserHistory object will be instantiated and called as such:
 * obj := Constructor(homepage);
 * obj.Visit(url);
 * param_2 := obj.Back(steps);
 * param_3 := obj.Forward(steps);
 */
```

### Rust

> 源码：[1472 Design Browser History.rs](./1472%20Design%20Browser%20History.rs)

```rust
// @desc see:https://leetcode.com/problems/design-browser-history/description/

pub struct BrowserHistory {
    homepage: Box<str>,
    history: Vec<String>,
    cursor: usize,
}

impl BrowserHistory {
    fn new(homepage: String) -> Self {
        Self {
            homepage: homepage.into_boxed_str(),
            history: Vec::new(),
            cursor: 0,
        }
    }

    fn visit(&mut self, url: String) {
        self.history.splice(self.cursor.., [url]);
        self.cursor += 1;
    }

    fn go_to(&mut self, cursor: usize) -> String {
        let result = self
            .history
            .get(cursor.wrapping_sub(1))
            .map_or_else(|| self.homepage.as_ref(), String::as_str)
            .to_string();

        self.cursor = cursor;

        result
    }

    fn back(&mut self, steps: i32) -> String {
        self.go_to(self.cursor.saturating_sub(steps as _))
    }

    fn forward(&mut self, steps: i32) -> String {
        self.go_to((self.cursor + steps as usize).min(self.history.len()))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1472](https://leetcode.cn/problems/design-browser-history/description/) · [LeetCode #1472](https://leetcode.com/problems/design-browser-history/description/)。
