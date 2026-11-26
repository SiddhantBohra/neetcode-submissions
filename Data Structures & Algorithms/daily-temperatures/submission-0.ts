class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        const res: number[] = Array(temperatures.length).fill(0)
        const stack : number[] = []
        for(let i = 0;i < temperatures.length;i++){
            while(stack.length !== 0 && temperatures[i] > temperatures[stack[stack.length - 1]]){
                const j = stack.pop()
                res[j] = i - j
            }
            stack.push(i)
        }
        return res
    }
}
