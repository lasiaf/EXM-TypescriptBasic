import { sayHello } from "../src/say-hello";

describe('sayHello', function(): void {
    it("Should return hello faisal", function() {
        expect(sayHello('Faisal')).toBe("Hello Faisal")
    })
})