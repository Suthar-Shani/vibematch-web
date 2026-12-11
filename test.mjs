
import { bench, suite } from 'node:bench';

suite('Array Performance Comparison', () => {
    const arr = Array.from({ length: 10000 }, (_, i) => i);

    function mapMethod() {
        return arr.map(x => x * 2);
    }

    function forMethod() {
        const result = [];

        for (let i = 0; i < arr.length; i++) {
            result.push(arr[i] * 2);
        }

        return result;
    }

    function forPreallocatedMethod() {
        const result = new Array(arr.length);

        for (let i = 0; i < arr.length; i++) {
            result[i] = arr[i] * 2;
        }

        return result;
    }

    function forOfMethod() {
        const result = [];

        for (const item of arr) {
            result.push(item * 2);
        }

        return result;
    }

    function forEachMethod() {
        const result = [];

        arr.forEach(x => {
            result.push(x * 2);
        });

        return result;
    }

    function whileMethod() {
        const result = [];
        let i = 0;

        while (i < arr.length) {
            result.push(arr[i] * 2);
            i++;
        }

        return result;
    }

    function reduceMethod() {
        return arr.reduce((result, x) => {
            result.push(x * 2);
            return result;
        }, []);
    }

    function arrayFromMethod() {
        return Array.from(arr, x => x * 2);
    }

    function filterMethod() {
        return arr.filter(x => x >= 0).map(x => x * 2);
    }

    function flatMapMethod() {
        return arr.flatMap(x => [x * 2]);
    }

    const methods = {
        'Array.map()': mapMethod,
        'For loop': forMethod,
        'For preallocated': forPreallocatedMethod,
        'For...of': forOfMethod,
        'forEach()': forEachMethod,
        'while loop': whileMethod,
        'reduce()': reduceMethod,
        'Array.from()': arrayFromMethod,
        'filter() + map()': filterMethod,
        'flatMap()': flatMapMethod,
    };

    // Verify that every method returns the same result.
    const expected = mapMethod();

    for (const [name, method] of Object.entries(methods)) {
        const result = method();

        if (
            result.length !== expected.length ||
            result.some((value, index) => value !== expected[index])
        ) {
            throw new Error(`${name} returned an incorrect result`);
        }
    }

    // Benchmark each implementation under identical conditions.
    for (const [name, method] of Object.entries(methods)) {
        bench(name, {
            samples: 30,
        }, (b) => {
            b.start();

            for (let i = 0; i < 100; i++) {
                method();
            }

            b.end(100);
        });
    }
});
