// tests/Shop.test.jsx
import { render, screen } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { MemoryRouter, Routes, Route } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import Shop from "../src/Shop";

describe("Shopping Page", ()=>{
    beforeEach(() => {
        // Mock fetch for every product ID
        global.fetch = vi.fn(() =>
            Promise.resolve({
                status: 200,
                json: () =>
                    Promise.resolve({
                        title: "Test Product",
                        price: 99,
                        image: "./Blank-T-shirt-Mockup",
                    }),
            })
        );
    });

    it("renders shopping items", async ()=>{
        render(
            <MemoryRouter initialEntries={["/shop"]}>
                <Shop />
            </MemoryRouter>
        );
        expect(await screen.findByRole('heading', { level: 2 })).toHaveTextContent(/Shopping Page/i);
        
        const images = await screen.findAllByRole("img");
        expect(images.length).toBe(12);

    })

    it("Calls addToCart when button is clicked", async ()=>{
        const mockAddToCart = vi.fn();
        const user = userEvent.setup();

        render(
            <MemoryRouter initialEntries={["/shop"]}>
                <Shop addToCart={mockAddToCart} />
            </MemoryRouter>
        );

        const buttons = await screen.findAllByRole("button", { name: /Add To Cart/i });
        expect(buttons.length).toBe(12);
        await user.click(buttons[0]);

        expect(mockAddToCart).toHaveBeenCalled();
    })
})
