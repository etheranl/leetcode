/**
 * @desc see:https://leetcode.com/problems/frequency-tracker/description/
 */

class FrequencyTracker {
    cnt;
    freq;
    constructor(){
        this.cnt = new Map();
        this.freq = new Map();
    }
    add(number) {
        const f = this.cnt.get(number) || 0;
        this.freq.set(f, (this.freq.get(f) || 0) - 1);
        this.cnt.set(number, f + 1);
        this.freq.set(f + 1, (this.freq.get(f + 1) || 0) + 1);
    }
    deleteOne(number) {
        const f = this.cnt.get(number) || 0;
        if (f > 0) {
            this.freq.set(f, (this.freq.get(f) || 0) - 1);
            this.cnt.set(number, f - 1);
            this.freq.set(f - 1, (this.freq.get(f - 1) || 0) + 1);
        }
    }
    hasFrequency(frequency) {
        return (this.freq.get(frequency) || 0) > 0;
    }
}
