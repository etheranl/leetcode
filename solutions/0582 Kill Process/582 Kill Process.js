/**
 * @desc see:https://leetcode.com/problems/kill-process/description/
 */

function killProcess(pid, ppid, kill) {
    const g = new Map();
    for(let i = 0; i < pid.length; ++i){
        if (!g.has(ppid[i])) {
            g.set(ppid[i], []);
        }
        g.get(ppid[i])?.push(pid[i]);
    }
    const ans = [];
    const dfs = (i)=>{
        ans.push(i);
        for (const j of g.get(i) ?? []){
            dfs(j);
        }
    };
    dfs(kill);
    return ans;
}
