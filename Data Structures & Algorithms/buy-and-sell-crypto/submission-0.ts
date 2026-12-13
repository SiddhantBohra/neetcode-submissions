class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let left = 0;
        let best = 0
        let minPrice = prices[0]
        for (let i = 1; i < prices.length; i++) {
            best = Math.max(best, prices[i] - minPrice)
            minPrice = Math.min(prices[i], minPrice)
        }
        return best
    }
}
