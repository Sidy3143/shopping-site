//tests/Home.test.jsx

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter, Routes, Route } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import Home from '../src/Home';
import Shop from "../src/Shop";


describe("Home Page", ()=>{
    it("renders correct heading", ()=>{
        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        );
        expect(screen.getByRole('heading').textContent).toMatch("Welcome to Our Store!");
    })

    it("directs to shopping page", async ()=>{
        const user = userEvent.setup();
        render(
            <MemoryRouter initialEntries={["/"]}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/shop" element={<Shop />} />
                </Routes>
            </MemoryRouter>
        );

        const button = screen.getByRole("button", { name: /Start Shopping/i });

        await user.click(button);

        expect(screen.getByText(/Shopping Page/i)).toBeInTheDocument();
    })
})