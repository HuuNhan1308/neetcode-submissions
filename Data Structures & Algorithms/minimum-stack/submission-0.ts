class MinStack {
    private array: number[];
    private min: number;
    
    constructor() {
        this.array = new Array<number>();
        this.min = Infinity;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        this.array.push(val);
        this.min = Math.min(this.min, val)
    }

    /**
     * @return {void}
     */
    pop(): void {
        const value = this.array.pop();

        if(this.min === value) {
            this.min = Infinity;
            for(const num of this.array) {
                this.min = Math.min(num, this.min);
            }
        }
    }

    /**
     * @return {number}
     */
    top(): number {
        return this.array[this.array.length - 1];
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.min;
    }
}
