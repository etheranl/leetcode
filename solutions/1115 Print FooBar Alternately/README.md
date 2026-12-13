# [1115. 交替打印 FooBar (Print FooBar Alternately)](https://leetcode.cn/problems/print-foobar-alternately/description/)

> **难度**：中等 (`Medium`) | **分类**：`Concurrency` | **标签**：`多线程`
>
> [力扣中文题面](https://leetcode.cn/problems/print-foobar-alternately/description/) · [LeetCode 英文题面](https://leetcode.com/problems/print-foobar-alternately/description/) | 源码：[Python](./1115%20Print%20FooBar%20Alternately.py)

## 题目描述

<p>给你一个类：</p>

<pre>
class FooBar {
  public void foo() {
&nbsp; &nbsp; for (int i = 0; i &lt; n; i++) {
&nbsp; &nbsp; &nbsp; print("foo");
&nbsp;   }
  }

  public void bar() {
&nbsp; &nbsp; for (int i = 0; i &lt; n; i++) {
&nbsp; &nbsp; &nbsp; print("bar");
&nbsp; &nbsp; }
  }
}
</pre>

<p>两个不同的线程将会共用一个 <code>FooBar</code>&nbsp;实例：</p>

<ul>
	<li>线程 A 将会调用&nbsp;<code>foo()</code>&nbsp;方法，而</li>
	<li>线程 B 将会调用&nbsp;<code>bar()</code>&nbsp;方法</li>
</ul>

<p>请设计修改程序，以确保 <code>"foobar"</code> 被输出 <code>n</code> 次。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>"foobar"
<strong>解释：</strong>这里有两个线程被异步启动。其中一个调用 foo() 方法, 另一个调用 bar() 方法，"foobar" 将被输出一次。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>"foobarfoobar"
<strong>解释：</strong>"foobar" 将被输出两次。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：多线程 + 信号量

> **思考**
>
> 两线程须严格交替打印 $n$ 次。一对信号量 $f$、 $b$ 初值分别为 $1$ 与 $0$，保证 $\textit{foo}$ 先获得许可；每次打印后释放对方、收回自己，下一轮才能继续。循环 $n$ 次即可得到 `foobar` 重复 $n$ 遍。

我们用两个信号量 $f$ 和 $b$ 来控制两个线程的执行顺序，其中 $f$ 初始值为 $1$，而 $b$ 初始值为 $0$，表示线程 $A$ 先执行。

当线程 $A$ 执行时，首先会执行 $f$ 的 $\textit{acquire}$ 操作，此时 $f$ 的值变为 $0$，线程 $A$ 获得了 $f$ 的使用权，可以执行 $\textit{foo}$ 函数，然后执行 $b$ 的 $\textit{release}$ 操作，此时 $b$ 的值变为 $1$，线程 $B$ 获得了 $b$ 的使用权，可以执行 $\textit{bar}$ 函数。

当线程 $B$ 执行时，首先会执行 $b$ 的 $\textit{acquire}$ 操作，此时 $b$ 的值变为 $0$，线程 $B$ 获得了 $b$ 的使用权，可以执行 $\textit{bar}$ 函数，然后执行 $f$ 的 $\textit{release}$ 操作，此时 $f$ 的值变为 $1$，线程 $A$ 获得了 $f$ 的使用权，可以执行 $\textit{foo}$ 函数。

因此，我们只需要循环 $n$ 次，每次执行 $\textit{foo}$ 和 $\textit{bar}$ 函数时，先执行 $\textit{acquire}$ 操作，再执行 $\textit{release}$ 操作即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Multithreading + Semaphore

> **Thinking**
>
> Two threads must alternate exactly $n$ times. Semaphores $f$ and $b$ start at $1$ and $0$ so $\textit{foo}$ runs first; each print releases the other and withholds itself until the next turn. $n$ rounds produce `foobar` repeated $n$ times.

We use two semaphores $f$ and $b$ to control the execution order of the two threads, where $f$ is initially set to $1$ and $b$ is set to $0$, indicating that thread $A$ executes first.

When thread $A$ executes, it first performs the $\textit{acquire}$ operation on $f$, which changes the value of $f$ to $0$. Thread $A$ then gains the right to use $f$ and can execute the $\textit{foo}$ function. After that, it performs the $\textit{release}$ operation on $b$, changing the value of $b$ to $1$. This allows thread $B$ to gain the right to use $b$ and execute the $\textit{bar}$ function.

When thread $B$ executes, it first performs the $\textit{acquire}$ operation on $b$, which changes the value of $b$ to $0$. Thread $B$ then gains the right to use $b$ and can execute the $\textit{bar}$ function. After that, it performs the $\textit{release}$ operation on $f$, changing the value of $f$ to $1$. This allows thread $A$ to gain the right to use $f$ and execute the $\textit{foo}$ function.

Therefore, we only need to loop $n$ times, each time executing the $\textit{foo}$ and $\textit{bar}$ functions, first performing the $\textit{acquire}$ operation, and then the $\textit{release}$ operation.

The time complexity is $O(n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化信号量 f = 1, b = 0"]) --> A["foo 线程循环 n 次：acquire(f)"]
    A --> B["打印 foo 并执行 release(b) 唤醒 bar"]
    B --> C["bar 线程循环 n 次：acquire(b)"]
    C --> D["打印 bar 并执行 release(f) 唤醒 foo"]
    D -->|"下一轮循环"| A
    D -->|"完成 n 轮"| Z(["交替输出 foobar 共 n 次"])
```

## 代码实现 / Implementation

### Python

> 源码：[1115 Print FooBar Alternately.py](./1115%20Print%20FooBar%20Alternately.py)

```python
# @desc see:https://leetcode.com/problems/print-foobar-alternately/description/

from threading import Semaphore


class FooBar:
    def __init__(self, n):
        self.n = n
        self.f = Semaphore(1)
        self.b = Semaphore(0)

    def foo(self, printFoo: "Callable[[], None]") -> None:
        for _ in range(self.n):
            self.f.acquire()
            # printFoo() outputs "foo". Do not change or remove this line.
            printFoo()
            self.b.release()

    def bar(self, printBar: "Callable[[], None]") -> None:
        for _ in range(self.n):
            self.b.acquire()
            # printBar() outputs "bar". Do not change or remove this line.
            printBar()
            self.f.release()
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1115](https://leetcode.cn/problems/print-foobar-alternately/description/) · [LeetCode #1115](https://leetcode.com/problems/print-foobar-alternately/description/)。
