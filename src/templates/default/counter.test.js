// @vitest-environment jsdom

import { expect, test } from "vitest";
import { setupCounter } from "./counter.js"

test("Counter increases count", () => {
    const button = document.createElement("button");
    document.body.appendChild(button);

    setupCounter(button);
    expect(button.textContent).toBe("count is 0");

    button.click();
    expect(button.textContent).toBe("count is 1");

    button.click();
    expect(button.textContent).toBe("count is 2");
})